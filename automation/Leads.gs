const OWNER='gurudevopspro@gmail.com';
const props=()=>PropertiesService.getScriptProperties();
function pull(){
 if(Session.getEffectiveUser().getEmail().toLowerCase()!==OWNER)throw Error('Switch Google account');
 const key=props().getProperty('LEAD_SYNC_KEY');
 if(!key||key.length<32)throw Error('Set LEAD_SYNC_KEY in Script properties');
 let rows=[],after='';
 while(true){
  const response=UrlFetchApp.fetch('https://grdlabs.in/api/sync?after='+encodeURIComponent(after),{headers:{Authorization:'Bearer '+key},followRedirects:false,muteHttpExceptions:true});
  if(response.getResponseCode()!==200)throw Error('Lead sync HTTP '+response.getResponseCode());
  const batch=JSON.parse(response.getContentText());
  rows=rows.concat(batch);
  if(batch.length<200)return rows;
  after=batch[batch.length-1].id;
 }
}
function install(){
 pull();
 if(!props().getProperty('BOOK')){
  const book=SpreadsheetApp.getActiveSpreadsheet();
  if(!book||book.getSheets()[0].getName()!=='Leads')throw Error('Open Apps Script from the GRD Labs tracker');
  props().setProperty('BOOK',book.getId());
  const sheet=book.getSheets()[0];
  if(sheet.getRange('A1').getValue()!=='ID')throw Error('Missing tracker headers');
  sheet.setFrozenRows(1);
  sheet.getRange('A1:M1').setBackground('#10263a').setFontColor('#76e3d7').setFontWeight('bold');
  sheet.setColumnWidths(1,13,165);
  sheet.setColumnWidth(7,340);
 }
 if(!ScriptApp.getProjectTriggers().some(t=>t.getHandlerFunction()==='syncLeads'))
  ScriptApp.newTrigger('syncLeads').timeBased().everyMinutes(5).create();
 syncLeads();
}
function syncLeads(){
 const lock=LockService.getScriptLock();
 if(!lock.tryLock(1000))return;
 try{
  const leads=pull();
  const sheet=SpreadsheetApp.openById(props().getProperty('BOOK')).getSheets()[0];
  const values=sheet.getDataRange().getValues();
  const index=new Map(values.map((v,i)=>[v[0],i]));
  const calendar=CalendarApp.getDefaultCalendar();
  const clean=x=>/^[\s]*[=+@-]/.test(x)?"'"+x:String(x??'');
  let failed=0;
  for(const r of leads){
   try{
    let i=index.get(r.id);
    if(i===undefined){
     i=sheet.getLastRow();
     sheet.getRange(i+1,1,1,10).setNumberFormat('@').setValues([[r.id,r.created_at,r.kind,r.name,r.email,r.company,r.details,r.status,r.preferred_time,r.timezone].map(clean)]);
    }
    const old=values[i]||[];
    if(old[7]!==r.status)sheet.getRange(i+1,8).setValue(r.status);
    if(!old[10]){
     MailApp.sendEmail(OWNER,'GRD Labs • '+r.kind+' enquiry','Review '+r.id+' at https://grdlabs.in/admin');
     sheet.getRange(i+1,11).setValue(new Date());
    }
    // Opt in after testing with an address you control. Never acknowledge historical leads.
    const enabledAt=Date.parse(props().getProperty('ACK_ENABLED_AT')||'');
    const created=Date.parse(String(r.created_at).replace(' ','T')+'Z');
    if(Number.isFinite(enabledAt)&&created>=enabledAt&&!old[13]&&r.status==='pending'){
     sheet.getRange(1,14).setValue('Acknowledgement');
     sheet.getRange(i+1,14).setValue('Sending — review manually if interrupted');
     SpreadsheetApp.flush();
     MailApp.sendEmail(r.email,'GRD Labs | Enquiry received','Thank you for contacting GRD Labs. Your enquiry has been received and will be reviewed. This is not a confirmed appointment. Reference: '+r.id);
     sheet.getRange(i+1,14).setValue(new Date());
    }
    if(r.kind!=='interview')continue;
    const start=new Date(r.preferred_time),end=new Date(start.getTime()+3600000);
    if(!(start.getTime()>Date.now()))continue;
    const tag='GRD Labs interview '+r.id;
    if(old[11]){
     if(r.status==='confirmed'&&old[12]==='Invited'&&!String(old[14]||'').startsWith('https://')){const m=Calendar.Events.get('primary',String(old[11]));if(m.hangoutLink)sheet.getRange(i+1,15).setValue(m.hangoutLink);else if(m.conferenceData?.createRequest?.status?.statusCode==='failure')sheet.getRange(i+1,15).setValue('Meet creation failed — review Calendar');}
     if(r.status!=='confirmed'&&old[12]!=='Review cancellation'){
      MailApp.sendEmail(OWNER,'Review calendar cancellation',tag+' is now '+r.status+'. Review the event manually.');
      sheet.getRange(i+1,13).setValue('Review cancellation');
     }
     continue;
    }
    if(r.status!=='confirmed')continue;
    const busy=calendar.getEvents(start,end);
    let event=busy.find(e=>e.getTitle()===tag);
    if(!event&&busy.length){
     if(old[12]!=='Conflict'){
      MailApp.sendEmail(OWNER,'GRD Labs • Scheduling conflict',tag+' overlaps another event. No booking created.');
      sheet.getRange(i+1,13).setValue('Conflict');
     }
     continue;
    }
    const meetEnabled=Date.parse(props().getProperty('MEET_ENABLED_AT')||'');
    const createdAt=Date.parse(String(r.created_at).replace(' ','T').replace(/Z$/,'')+'Z');
    if(Number.isFinite(meetEnabled)&&createdAt>=meetEnabled){
     // Deterministic Calendar event ID prevents duplicate invitations on retries.
     const eventId='grd'+Utilities.computeDigest(Utilities.DigestAlgorithm.SHA_256,String(r.id)).map(b=>('0'+(b&255).toString(16)).slice(-2)).join('');
     let meeting;
     try{meeting=Calendar.Events.get('primary',eventId)}catch(e){if(!/404|not found/i.test(String(e)))throw e}
     if(!meeting&&event){sheet.getRange(i+1,13).setValue('Existing private hold — review manually');continue;}
     if(!meeting)meeting=Calendar.Events.insert({id:eventId,summary:tag,description:'Confirmed GRD Labs interview',start:{dateTime:start.toISOString()},end:{dateTime:end.toISOString()},attendees:[{email:r.email}],conferenceData:{createRequest:{requestId:eventId,conferenceSolutionKey:{type:'hangoutsMeet'}}},visibility:'private',guestsCanInviteOthers:false,guestsCanSeeOtherGuests:false},'primary',{conferenceDataVersion:1,sendUpdates:'all'});
     sheet.getRange(1,15).setValue('Google Meet');
     sheet.getRange(i+1,15).setValue(meeting.hangoutLink||'Conference provisioning — check Calendar');
     sheet.getRange(i+1,12,1,2).setValues([[meeting.id,'Invited']]);
     continue;
    }
    if(!event)event=calendar.createEvent(tag,start,end,{description:'Private interview hold. https://grdlabs.in/admin'});
    event.removeAllReminders().addEmailReminder(1440).addPopupReminder(30);
    sheet.getRange(i+1,12,1,2).setValues([[event.getId(),'Scheduled']]);
   }catch(e){failed++}
  }
  if(failed)throw Error(failed+' leads need retry');
 }finally{SpreadsheetApp.flush();lock.releaseLock()}
}
