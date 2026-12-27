
const one=s=>document.querySelector(s),many=s=>[...document.querySelectorAll(s)]
one('.toggle').onclick=e=>{let b=e.currentTarget;b.setAttribute('aria-expanded',b.getAttribute('aria-expanded')==='false'?'true':'false')}
many('pre').forEach(pre=>{let copy=pre.cloneNode(true);copy.querySelectorAll("br").forEach(br=>br.replaceWith("\n"));let text=copy.textContent,b=document.createElement('button');b.textContent='Copiar';pre.prepend(b);b.onclick=async()=>{try{await navigator.clipboard.writeText(text);b.textContent='Copiado'}catch{let t=document.createElement('textarea');document.body.append(t);t.value=text;t.select();b.textContent=document.execCommand('copy')?'Copiado':'Copia manual';t.remove()}setTimeout(()=>b.textContent='Copiar',1800)}})
if(one('article')){
 const heads=many('article h2'),links=many('aside a'),d=one('dialog')
 if(innerWidth<851)one('details').open=false
 function track(){let i=Math.max(0,heads.filter(h=>h.getBoundingClientRect().top<=35).length-1);links.forEach((a,j)=>a.classList.toggle('on',i===j));one('#progress').style.width=100*scrollY/Math.max(1,document.documentElement.scrollHeight-innerHeight)+'%'}
 addEventListener('scroll',track,{passive:true});track()
 many('article img').forEach(im=>{im.tabIndex=0;im.onclick=()=>{let z=d.querySelector('img');z.className='';z.src=im.src;z.alt=im.alt;d.showModal();d.scrollTo(0,0)};im.onkeydown=e=>{if(e.key==='Enter')im.click()}})
 d.querySelector('img').onclick=e=>e.target.classList.toggle('big');d.querySelector('button').onclick=()=>d.close()
 one('#print').onclick=async()=>{await Promise.all(many('article img').map(i=>{i.loading='eager';return i.decode().catch(()=>{})}));window.print()}
}
const normal=v=>v.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'')
function matches(text,q){return normal(q).trim().split(/\s+/).every(word=>normal(text).includes(word))}
if(one('#labs')){
 const f=one('#labs')
 function filterLabs(){
 let n=0
 for(const el of many('.card')){
 el.hidden=!matches(el.textContent+' '+el.dataset.tags,f.q.value)||!!f.cat.value&&el.dataset.cat!==f.cat.value
 if(!el.hidden)n++
 }
 one('#empty').hidden=!!n
 }
 f.oninput=filterLabs;f.onsubmit=e=>{e.preventDefault();filterLabs()};f.onreset=()=>setTimeout(filterLabs)
}
if(one('#libraryForm')){
 const search=one('#librarySearch'),lessons=many('.lesson'),tabs=many('[data-course]'),checks=many('.done')
 let course='',remember=true
 function update(){
 let count=checks.filter(c=>c.checked).length
 one('progress').value=count;one('#count').textContent=count+' de '+checks.length+' completadas'
 one('#storage').textContent=remember?'Progreso en este navegador':'Progreso solo en esta sesión'
 }
 checks.forEach(c=>{
 let key='csl.lesson.'+c.value
 try{c.checked=localStorage.getItem(key)==='1'}catch{remember=false}
 c.onchange=()=>{try{localStorage.setItem(key,c.checked?'1':'0')}catch{remember=false}update()}
 })
 function filter(openFirst=false){
 let n=0,first=true,q=search.value.trim()
 lessons.forEach(el=>{
 let visible=course===''||course===el.dataset.group
 let hit=visible&&matches(el.querySelector('summary').textContent,q)
 let count=0
 el.querySelectorAll('.entry').forEach(row=>{
 row.hidden=!visible||!(hit||matches(el.dataset.group+' '+row.textContent,q))
 if(!row.hidden)count++
 })
 el.hidden=!count
 if(count){n+=count;el.open=!!q||(first&&openFirst);first=false}
 })
 tabs.forEach(b=>{b.classList.toggle('chosen',b.dataset.course===course);b.setAttribute('aria-pressed',String(b.dataset.course===course))})
 one('#hits').textContent=n?(n===1?'1 ficha':n+' fichas'):'Sin resultados. Prueba otro término o selecciona Todos.'
 }
 tabs.forEach(b=>b.onclick=()=>{course=b.dataset.course;filter(true)})
 search.oninput=()=>filter();one('#libraryForm').onsubmit=e=>{e.preventDefault();filter()}
 one('#libraryForm').onreset=()=>{course='';setTimeout(()=>filter())}
 update();filter()
}
