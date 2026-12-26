const $t=id=>document.getElementById(id);
async function analyze(path,data,id,render){
 const out=$t(id);
 out.textContent='Analyzing…';
 try{
  const r=await fetch('/api/'+path,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(data)});
  const b=await r.json();
  if(!r.ok)throw Error(b.error);
  out.textContent=render(b);
 }catch(e){out.textContent=e.message}
}
$t('match-run').onclick=()=>analyze('match',{jd:$t('jd').value},'match-result',b=>
 (b.score==null?'Insufficient keywords':b.score+'% skill coverage across '+(b.matched.length+b.gaps.length)+' recognized terms')+
 '\nLimited keyword list, excludes years and unrecognized requirements.\nOverlap: '+(b.matched.join(', ')||'None')+'\nVerify: '+(b.gaps.join(', ')||'No additional terms identified')+'\n\n'+b.analysis);
function calculate(){
 const [h,r,f]=['hours','rate','fx'].map(id=>Number($t(id).value));
 const range=(n,c)=>[n,n*1.25].map(v=>v.toLocaleString('en-IN',{style:'currency',currency:c})).join(' – ');
 $t('estimate-result').textContent=h>=1&&h<=2000&&r>=10&&r<=500&&f>0&&f<10000?
 range(h*r,'USD')+' / '+range(h*r*f,'INR')+' including up to 25% contingency. Indicative only.':'Check hours, hourly rate and currency conversion.';
}
$t('estimate-run').onclick=calculate;
$t('suggest').onclick=()=>analyze('estimate',{scope:$t('scope').value},'assumptions',b=>{
 $t('hours').value=b.hours;calculate();return 'AI estimate · '+b.hours+' hours. '+b.assumptions;
});
