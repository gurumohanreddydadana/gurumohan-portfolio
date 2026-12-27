const byId=id=>document.getElementById(id);
const person=byId('person');
const patients=new Set(), visits=new Map();
const slots=['09:00','09:30','10:00','10:30','11:00','11:30'];
let selected=null, last=null;

function record(status,detail){
 byId('result').textContent=detail;
 const item=document.createElement('li');
 item.textContent=status;
 const log=byId('logs');
 log.prepend(item);
 if(log.children.length>5)log.lastChild.remove();
}
function render(){
 const registered=patients.has(person.value);
 byId('register').disabled=registered;
 byId('register').textContent=registered?'Registered':'Register patient';
 byId('book').disabled=!registered||!selected;
 byId('conflict').disabled=!last;
 byId('patients').replaceChildren();
 for(const label of patients.size?patients:['No patients yet']){
  const item=document.createElement('li');
  item.textContent=label;
  byId('patients').append(item);
 }
 for(const button of byId('slots').children){
  const value=visits.get(button.value);
  button.disabled=Boolean(value);
  button.setAttribute('aria-pressed',String(button.value===selected));
  button.querySelector('span').textContent=value?'Booked · '+value.split(' ')[0]:'Available';
 }
}
for(const slot of slots){
 const button=document.createElement('button');
 button.value=slot;
 button.append(slot,document.createElement('span'));
 button.onclick=()=>{
  selected=slot;
  byId('result').textContent=patients.has(person.value)?'Selected '+slot+' IST. Book to reserve it.':'Register the selected patient first.';
  render();
 };
 byId('slots').append(button);
}
person.onchange=render;
byId('register').onclick=()=>{
 patients.add(person.value);
 record('201 · Patient registered',person.value+' is ready. Choose a visit time.');
 render();
};
function reserve(slot,patient){
 if(!slot||!patients.has(patient))return;
 const utc=new Date('2030-01-01T'+slot+':00+05:30').toISOString().slice(11,16);
 if(visits.has(slot)){
  record('409 · Conflict at '+utc+' UTC','Time already reserved. The original booking is unchanged.');
  return;
 }
 visits.set(slot,patient);
 last=slot;
 selected=null;
 record('201 · Visit at '+utc+' UTC',patient+' booked for '+slot+' IST. Try the double booking test.');
 render();
}
byId('book').onclick=()=>reserve(selected,person.value);
byId('conflict').onclick=()=>reserve(last,visits.get(last));
const stages=[
 ['1 · Compose','Nginx routes requests to FastAPI patient and appointment services. A smoke test exercises the clinic against MongoDB.'],
 ['2 · Build','Azure Pipelines builds the frontend and API images and pushes them to Azure Container Registry.'],
 ['3 · AKS dev','Deploy to the development cluster and run a smoke test through the frontend before promotion.'],
 ['4 · AKS staging','Promote the tested images to the staging cluster. Run the checks again before handing off the build.']
];
function step(index){
 [...byId('steps').children].forEach((b,i)=>b.setAttribute('aria-pressed',String(index===i)));
 byId('explain').textContent=stages[index][1];
}
stages.forEach(([title],i)=>{
 const button=document.createElement('button');
 button.textContent=title;
 button.onclick=()=>step(i);
 byId('steps').append(button);
});
function reset(){
 patients.clear();visits.clear();selected=last=null;person.selectedIndex=0;
 byId('logs').replaceChildren();
 byId('result').textContent='Start by registering a sample patient.';
 step(0);render();
}
byId('reset').onclick=reset;
reset();
