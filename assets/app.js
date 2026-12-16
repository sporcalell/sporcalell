'use strict';
const data={
 skin:{title:'Skincare',description:'Discover skincare essentials for your daily routine, from cleansing to moisturizing.',items:['Facial cleansers','Serums and facial care','Moisturizers']},
 makeup:{title:'Makeup & cosmetics',description:'Explore makeup concepts that let your individual style shine.',items:['Lip products and blush','Complexion products','Eyeshadow and palettes']},
 fragrance:{title:'Fragrances',description:'Explore different fragrance families and the notes that make each scent distinctive.',items:['Fresh and airy fragrances','Floral fragrances','Warm and woody fragrances']},
 hair:{title:'Hair care',description:'Explore hair care essentials and choose products that suit your preferences.',items:['Shampoo','Conditioner','Hair styling essentials']},
 body:{title:'Body care',description:'Discover personal care concepts for your bath, body and everyday routine.',items:['Body lotions and creams','Bath and shower products','Personal care accessories']},
 accessories:{title:'Beauty accessories',description:'Explore useful beauty tools for personal expression and everyday organization.',items:['Makeup brushes','Applicators and sponges','Cosmetic pouches']}
};
const products=[...document.querySelectorAll('.product')],filters=[...document.querySelectorAll('.filter')],favorites=[...document.querySelectorAll('.favorite')],search=document.getElementById('search');
let current='all',saved=new Set(),dialogKey=null,lastTrigger=null;
try{const loaded=JSON.parse(localStorage.getItem('sporcalell-saved')||'[]');if(Array.isArray(loaded))saved=new Set(loaded.filter(k=>Object.hasOwn(data,k)));}catch{}
const dialog=document.getElementById('dialog'),dialogSave=document.getElementById('dialog-save');
function refresh(){
 const query=search.value.trim().toLowerCase();let count=0;
 products.forEach(p=>{const key=p.dataset.key;const visible=(current==='all'||key===current||(current==='saved'&&saved.has(key)))&&p.dataset.search.includes(query);p.hidden=!visible;if(visible)count++;});
 filters.forEach(b=>{const active=b.dataset.filter===current;b.classList.toggle('active',active);b.setAttribute('aria-pressed',String(active));});
 favorites.forEach(b=>{const k=b.dataset.favorite,active=saved.has(k);b.textContent=active?'♥':'♡';b.setAttribute('aria-pressed',String(active));b.setAttribute('aria-label',(active?'Remove ':'Save ')+data[k].title);});
 document.getElementById('saved-count').textContent=saved.size;
 document.getElementById('results').textContent=count+' '+(count===1?'category':'categories');
 document.getElementById('empty').hidden=count!==0;
 document.getElementById('empty-message').textContent=current==='saved'&&!saved.size?'Use the heart buttons to save your favorite categories.':'Try a different search or explore all essentials.';
 if(dialogKey)dialogSave.textContent=saved.has(dialogKey)?'Remove from saved':'Save category';
}
function toggle(key){if(saved.has(key))saved.delete(key);else saved.add(key);try{localStorage.setItem('sporcalell-saved',JSON.stringify([...saved]));}catch{}refresh();}
filters.forEach(b=>b.addEventListener('click',()=>{current=b.dataset.filter;refresh();}));
favorites.forEach(b=>b.addEventListener('click',()=>{toggle(b.dataset.favorite);if(b.closest('.product').hidden)filters.find(f=>f.dataset.filter===current)?.focus();}));
search.addEventListener('input',refresh);
document.getElementById('reset').addEventListener('click',()=>{current='all';search.value='';refresh();filters[0].focus();});
document.getElementById('saved-toggle').addEventListener('click',()=>{current='saved';search.value='';refresh();document.getElementById('collection').scrollIntoView({block:'start'});filters.find(f=>f.dataset.filter==='saved')?.focus({preventScroll:true});});
document.querySelectorAll('.detail').forEach(b=>b.addEventListener('click',()=>{
 const key=b.dataset.detail;dialogKey=key;lastTrigger=b;
 document.getElementById('dialog-title').textContent=data[key].title;
 document.getElementById('dialog-description').textContent=data[key].description;
 const img=document.getElementById('dialog-image');img.src='assets/'+key+'.webp';img.alt=b.closest('.product').querySelector('img').alt;
 document.getElementById('dialog-list').replaceChildren(...data[key].items.map(text=>{const li=document.createElement('li');li.textContent=text;return li;}));
 refresh();dialog.showModal();dialog.querySelector('.close').focus();
}));
dialogSave.addEventListener('click',()=>{if(dialogKey)toggle(dialogKey);});
dialog.querySelector('.close').addEventListener('click',()=>dialog.close());
dialog.addEventListener('click',e=>{if(e.target===dialog)dialog.close();});
dialog.addEventListener('close',()=>{dialogKey=null;if(lastTrigger&&!lastTrigger.closest('.product').hidden)lastTrigger.focus();else filters.find(f=>f.dataset.filter===current)?.focus();});
const nav=document.getElementById('nav'),menu=document.getElementById('menu');
function closeMenu(){nav.classList.remove('open');menu.setAttribute('aria-expanded','false');}
menu.addEventListener('click',()=>{if(nav.classList.toggle('open'))menu.setAttribute('aria-expanded','true');else closeMenu();});
nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',closeMenu));
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&nav.classList.contains('open')){closeMenu();menu.focus();}});
document.getElementById('year').textContent=new Date().getFullYear();
refresh();
