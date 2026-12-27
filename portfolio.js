const groups={'service-grid':[['Cloud automation','Azure infrastructure, Terraform modules and environment provisioning.'],['Kubernetes & platform engineering','AKS, Helm, deployment workflows and cluster troubleshooting.'],['CI/CD optimization','Azure DevOps, GitHub Actions and reusable delivery templates.'],['Mobile DevOps','Android and iOS build, signing and release automation.'],['DevSecOps','Secret management, scanning integration and least-privilege workflows.'],['Reliability consulting','Monitoring, incident investigation and operational improvements.']],'project-grid':[['Dental insurance delivery','Enterprise CI/CD, Kubernetes, infrastructure provisioning and monitoring.'],['Multi-tenant Kubernetes lab','Practice environment for namespaces, RBAC, quotas and network policies.'],['PG Connect','Property management application project with FastAPI and PostgreSQL.'],['Mobile release automation','Android and iOS build and release workflows.']]};for(const [id,items] of Object.entries(groups)){for(const [name,desc] of items){let el=document.createElement('article');el.className='card';let h=document.createElement('h3');h.textContent=name;let p=document.createElement('p');p.textContent=desc;el.append(h,p);document.getElementById(id).append(el)}}for(const s of ['Azure','AKS','Kubernetes','Terraform','Docker','Helm','Azure DevOps','GitHub Actions','GitLab CI/CD','Azure Key Vault','Datadog','Grafana','Linux','Android CI/CD','iOS CI/CD','Azure OpenAI platform enablement','Trivy','SonarQube','Prometheus','Python','Bash','PowerShell','AWS · EC2 · EKS · CodeDeploy','GCP · GKE · Cloud Build · Cloud Deploy']){let e=document.createElement('span');e.className='tag';e.textContent=s;document.getElementById('skills').append(e)};
for(const [id,value] of [["book-call","interview"],["get-quote","freelance"]])document.getElementById(id).addEventListener("click",()=>{const k=document.getElementById("lead-kind");k.value=value;k.dispatchEvent(new Event("change"));document.querySelector("#lead-form input[name=name]").focus()});;
(()=>{const business=document.getElementById('business-mode'),recruiter=document.getElementById('recruiter-mode'),heading=document.querySelector('.hero h1'),cta=document.querySelector('.hero-actions a');const original="DevOps &amp; Cloud Infrastructure<span class=\"gradient\">for growing tech teams</span>";function mode(isRecruiter){business.setAttribute('aria-pressed',String(!isRecruiter));recruiter.setAttribute('aria-pressed',String(isRecruiter));heading.innerHTML=isRecruiter?'Gurumohan Reddy Dadana<span class="gradient">DevOps &amp; Platform Engineer</span>':original;cta.textContent=isRecruiter?'Discuss a job opportunity':'Discuss your infrastructure';window.grdTranslate();document.getElementById('lead-kind').value=isRecruiter?'recruiter':'freelance';document.getElementById('lead-kind').dispatchEvent(new Event('change'));}business.addEventListener('click',()=>mode(false));recruiter.addEventListener('click',()=>mode(true));const run=document.getElementById('run-demo'),cards=[...document.querySelectorAll('#pipeline-demo article')],status=document.getElementById('demo-status');run.addEventListener('click',async()=>{run.disabled=true;for(const c of cards){c.dataset.state='';c.querySelector('p').textContent='Waiting'}for(const c of cards){c.dataset.state='running';c.querySelector('p').textContent='Running simulation';await new Promise(resolve=>setTimeout(resolve,matchMedia('(prefers-reduced-motion: reduce)').matches?0:550));c.dataset.state='passed';c.querySelector('p').textContent='Passed (simulated)'}status.textContent='Simulation complete';run.disabled=false});})();
;(()=>{
 const filters=document.getElementById('app-filters');
 if(!filters)return;
 const show=platform=>{
  for(const button of filters.querySelectorAll('button')){
   button.setAttribute('aria-pressed',String(button.dataset.store===platform));
  }
  for(const group of document.querySelectorAll('#apps .store-group')){
   group.hidden=platform!=='all' && group.id!=='apps-'+platform;
  }
 };
 for(const button of filters.querySelectorAll('button')){
  button.addEventListener('click',()=>show(button.dataset.store));
 }
 filters.hidden=false;
 document.addEventListener('click',e=>{
  if(e.target.closest('a[href="#apps"]'))show('all');
 });
 for(const img of document.querySelectorAll('.app-thumb img')){
  img.addEventListener('error',()=>{img.hidden=true});
  if(img.complete&&!img.naturalWidth)img.hidden=true;
 }
})();
