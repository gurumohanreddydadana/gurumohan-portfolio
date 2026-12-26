(()=>{
 const picker=document.getElementById('language');
 const labels=[...document.querySelectorAll('[data-te]')].map(node=>[node,[...node.childNodes]]);
 function render(){
   const lang=picker.value;
   document.documentElement.lang=lang;
   for(const [node,original] of labels){
     if(lang==='en'){node.replaceChildren(...original);continue}
     const parts=node.dataset[lang].split(/(clinic-a|billing)/);
     node.replaceChildren(...parts.map((part,i)=>{
       if(i%2===0)return part;
       const code=document.createElement('code');code.textContent=part;return code;
     }));
   }
   document.title=document.querySelector('h1').textContent+' | GRD Labs';
 }
 try{const saved=localStorage.getItem('grd-lang');if(['te','hi'].includes(saved))picker.value=saved}catch{}
 picker.addEventListener('change',()=>{try{localStorage.setItem('grd-lang',picker.value)}catch{}render()});
 render();
})();