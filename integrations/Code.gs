// Install as a private, owner-run Apps Script project. Never deploy as a public web app.
function syncLeads(){
 const lock=LockService.getScriptLock();if(!lock.tryLock(1000))return;
 try{const p=PropertiesService.getScriptProperties(), base=p.getProperty('PORTFOLIO_URL'), token=p.getProperty('ADMIN_TOKEN'), owner=p.getProperty('OWNER_EMAIL');
 const res=UrlFetchApp.fetch(base.replace(/\/$/,'')+'/api/admin/leads',{headers:{Authorization:'Bearer '+token}});const leads=JSON.parse(res.getContentText());
 const book=SpreadsheetApp.openById(p.getProperty('SHEET_ID'));const sheet=book.getSheetByName('Leads')||book.insertSheet('Leads');
 const headers=['ID','Created','Type','Name','Email','Company','Requirements','Interview UTC','Timezone','Status','Notified','24h reminder','1h reminder','Follow-up reminder'];sheet.getRange(1,1,1,headers.length).setValues([headers]);
 const old=sheet.getDataRange().getValues();const index=new Map(old.slice(1).map((r,i)=>[String(r[0]),{row:i+2,data:r}]));
 const safe=v=>typeof v==='string'&&/^[=+\-@\t\r]/.test(v)?"'"+v:v||'';
 for(const l of leads){let prev=index.get(l.id), row=prev?prev.row:sheet.getLastRow()+1;let flags=prev?prev.data.slice(10,14):['','','',''];if(prev&&(String(prev.data[7])!==String(l.preferred_time||'')||prev.data[9]!==l.status)) {flags[1]='';flags[2]='';}
 sheet.getRange(row,1,1,14).setValues([[l.id,l.created_at,l.kind,l.name,l.email,l.company,l.details,l.preferred_time,l.timezone,l.status].map(safe).concat(flags)]);
 if(!flags[0]){GmailApp.sendEmail(owner,'New portfolio enquiry: '+l.kind,'Reference: '+l.id+'\nOpen your private lead tracker for details.');sheet.getRange(row,11).setValue(new Date());}
 if(l.status==='pending'&&!flags[3]&&Date.now()-Date.parse(l.created_at.replace(' ','T')+'Z')>48*3600000){GmailApp.sendEmail(owner,'Portfolio lead follow-up due','Review pending enquiry '+l.id+' in your private tracker.');sheet.getRange(row,14).setValue(new Date());}
 if(l.kind==='interview'&&l.status==='confirmed'){const hours=(Date.parse(l.preferred_time)-Date.now())/3600000;const col=hours>0&&hours<=1&&!flags[2]?13:hours>1&&hours<=24&&!flags[1]?12:0;if(col){GmailApp.sendEmail(owner,'Confirmed interview reminder','Interview with '+l.name+' at '+l.preferred_time+' ('+l.timezone+'). Reference: '+l.id);sheet.getRange(row,col).setValue(new Date());}}
 }
 }finally{lock.releaseLock();}
}
function installTrigger(){ScriptApp.getProjectTriggers().filter(t=>t.getHandlerFunction()==='syncLeads').forEach(t=>ScriptApp.deleteTrigger(t));ScriptApp.newTrigger('syncLeads').timeBased().everyMinutes(15).create();}
