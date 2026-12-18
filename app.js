'use strict';
const $=s=>document.querySelector(s), esc=v=>String(v??'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;'),fmt=n=>n.toLocaleString('es-AR'),enc=encodeURIComponent,
paths={info:'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M12 11v6m0-10v.1',search:'M18 10a8 8 0 1 1-16 0 8 8 0 1 1 16 0m-2.3 5.7L22 22',user:'M16 7a4 4 0 1 1-8 0 4 4 0 1 1 8 0M4 21v-2a6 6 0 0 1 6-6h4a6 6 0 0 1 6 6v2',down:'M6 9l6 6 6-6',filter:'M3 7h3m4 0h11M3 17h11m4 0h3M10 7a2 2 0 1 1-4 0 2 2 0 1 1 4 0m8 10a2 2 0 1 1-4 0 2 2 0 1 1 4 0',close:'M6 6l12 12M6 18L18 6',hash:'M10 3L6 21M18 3l-4 18M4 8h17M3 16h17',download:'M12 3v12m-5-5 5 5 5-5M3 15v5h18v-5',next:'M9 5l7 7-7 7',prev:'M15 5l-7 7 7 7',first:'M12 5l-7 7 7 7m7-14-7 7 7 7',last:'M5 5l7 7-7 7m7-14 7 7-7 7',save:'M6 3h12a1 1 0 0 1 1 1v17l-7-5-7 5V4a1 1 0 0 1 1-1Z',compare:'M3 7h17l-4-4m5 14H4l4 4',share:'M10 14l4-4m-5 0-3 3a4 4 0 1 0 5 5l3-3m-4-6 3-3a4 4 0 1 1 5 5l-3 3',date:'M3 5h18v16H3zM7 3v5m10-5v5M3 11h18',clock:'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M12 6v6l4 2',piano:'M2 5h20v14H2zM7 5v8m5-8v8m5-8v8M7 13v6m5-6v6m5-6v6',play:'M6 4l13 8-13 8Z',score:'M5 3h14v18H5zM9 8h6m-6 4h6m-6 4h4',star:'M12 2l3 7 7 .5-5 5 1.5 7L12 18l-6.5 3.5 1.5-7-5-5L9 9Z'};
const icon=(k,n=17,on=false)=>'<svg width="'+n+'" height="'+n+'" viewBox="0 0 24 24" fill="'+(on?'currentColor':'none')+'" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true"><path d="'+paths[k]+'"/></svg>';
document.querySelectorAll('[data-i]').forEach(x=>x.outerHTML=icon(x.dataset.i));
$('.wave').innerHTML=Array.from({length:31},(_,i)=>'<path d="M0 '+(74+i*2)+' C125 '+(230-i*6)+' 193 '+(-64+i*8)+' 333 '+(95+i*.6)+' S520 '+(165-i*10)+' 705 '+(60+i*3.5)+'" fill="none" stroke="#dcb06d" stroke-width=".85" opacity="'+(.21+i*.009)+'"/>').join('');
const forms={S:'Piano solo',C:'Cámara y dúos',O:'Piano y orquesta',D:'Varios pianistas'},orig={E:'Evaluación editorial',P:'Nivel de catálogo',M:'Modelo de grabación',F:'Estimación general'},levels=['Inicial','Intermedia','Avanzada','Muy alta','Virtuosa','Extrema'];
const normalize=s=>String(s).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/ł/g,'l').replace(/ß/g,'ss').replace(/♯/g,' sharp ').replace(/♭/g,' flat ').replace(/[^a-z0-9]+/g,' ').replace(/([a-z])([0-9])/g,'$1 $2').trim().replace(/ +/g,' ');
const trans=s=>s.replace(/\b(estudios?|etudes?|studies|study)\b/g,'etude').replace(/\b(rapsodias?|rapsodies?|rhapsod(?:y|ie|ies)|rapsodie)\b/g,'rapsodia').replace(/\b(hungara|hungaras|hungarian|hongroises?)\b/g,'hungara').replace(/\b(preludios?|preludes?)\b/g,'prelude').replace(/\b(conciertos?|concerti|concertos?)\b/g,'concerto').replace(/\b(baladas?|ballades?)\b/g,'ballade').replace(/\b(nocturnos?|nocturnes?)\b/g,'nocturne').replace(/\b(sonaten|sonates?|sonatas?)\b/g,'sonata').replace(/\b(patetica|pathetique)\b/g,'patetica').replace(/\b(trascendentales?|transcendental|transcendante[s]?)\b/g,'transcendante').replace(/\b(vals|valses?|waltz)\b/g,'valse').replace(/\b(rachmaninov|rajmaninov|rachmaninoff)\b/g,'rachmaninoff').replace(/\b(prokofiev|prokofiew|prokofyev)\b/g,'prokofiev').replace(/\b(n|no|nr|numero|num|nos)\b/g,' ').replace(/ +/g,' ').trim();
const count=new Map(),ties=new Map(),data=DB.map(([c,t,s,o,f,src,v,y,d,p,h,n,m,a,b],idx)=>{
 const r=idx+1,cr=(count.get(c)||0)+1;count.set(c,cr);const span=ties.get(s)||[r,r];span[1]=r;ties.set(s,span);
 const l=levels.findIndex((_,i)=>s<[34,50,66,78,90,101][i]),str=trans(normalize([c,t,a,(m||[]).map(i=>i[0]).join(' ')].join(' ')));
 return {r,c,t,s,o,f,src,v,y,d,p,h,n,m,a,b,cr,l,str,main:trans(normalize(c+' '+t+' '+(a||''))),span}
}),names=[...count.keys()].sort((a,b)=>count.get(b)-count.get(a)||a.localeCompare(b,'es')),normC=new Map(names.map(x=>[x,normalize(x)])),get=r=>data[Number(r)-1],dlg=$('#dlg'),q=$('#q'),pop=$('#pop'),small=()=>matchMedia('(max-width:820px)').matches;
const defaults=()=>({f:'',o:'',l:'',video:false,scope:false,reverse:false});
let mode='top',author='',pages=1,items=[],page=1,selected=1,F=defaults(),fav=new Set(),returnRank=0,compareA=0,toastT;
try{fav=new Set(JSON.parse(localStorage.getItem('pianorank-1')||'[]'))}catch{}
const len=40;
function toast(msg){clearTimeout(toastT);$('#toast').textContent=msg;$('#toast').hidden=false;toastT=setTimeout(()=>$('#toast').hidden=true,2400)}
function terms(s){const words=trans(normalize(s)).split(' ').filter(Boolean);return str=>words.every(w=>/^\d+$/.test(w)?(' '+str+' ').includes(' '+w+' '):str.includes(w))}
function findWorks(list,s,local=false){s=s.trim();if(/^#?\s*[0-9.]+$/.test(s)){const r=Number(s.replace(/\D/g,''));return list.filter(x=>(local&&!s.startsWith('#')?x.cr:x.r)===r)}const has=terms(s),cat=s.toLowerCase().match(/(?:^|\s)(s|op|bwv|k|woo|hwv|d)\.?\s*(\d+)\b/);let test=x=>!cat||(' '+x.main+' ').includes(' '+cat[1]+' '+cat[2]+' ');let z=list.filter(x=>test(x)&&has(x.main));return z.length?z:list.filter(x=>test(x)&&has(x.str))}
function meter(x){return '<div class="level"><div class="meter">'+levels.map((l,i)=>'<i class="'+(i<=x.l?'lit':'')+'"></i>').join('')+'</div>'+levels[x.l]+'</div>'}
function heading(){
 const dir=mode==='authors',saved=mode==='saved';
 $('#eyebrow').textContent=dir?'Directorio':saved?'Mi colección':author?'Ranking por compositor':'Dificultad técnica';
 $('#title').innerHTML=dir?'Compositores':saved?'Obras <i>guardadas</i>':author?esc(author):F.scope?'Catálogo <i>global</i>':'Top <i>10.000</i>';
 $('#intro').textContent=dir?fmt(names.length)+' compositores, ordenados por cantidad de entradas.':saved?'Tus favoritas se guardan en este navegador.':author?fmt(count.get(author))+' entradas disponibles, incluidas las que quedan fuera del Top 10.000.':'Obras para piano ordenadas por dificultad técnica estimada.';
 $('#comptxt').textContent=author||'Compositor';$('#form').value=F.f;
 q.placeholder=dir?'Buscar compositor…':author?'Buscar obra, número local o #global':'Buscar obra, compositor, Op. o #puesto';
 for(const k of ['top','authors','saved'])$('#'+k).classList.toggle('on',mode===k);
 for(const k of ['.bar .form','.filter','.comp','#head','#export','#jump'])$(k).hidden=dir;
 $('#detail').hidden=dir;$('#main').style.display=dir?'block':'';$('#rows').className=dir?'authors':'';
 const nf=Object.entries(F).filter(([k,v])=>k!=='f'&&v).length;
 $('#nf').textContent='Filtros'+(nf?' ('+nf+')':'');$('.filter').classList.toggle('act',!!nf);$('.comp').classList.toggle('act',!!author);
}
function update(reset=true){
 heading();if(reset)page=1;
 const str=q.value.trim(),dir=mode==='authors';
 if(dir){const has=terms(str);items=names.filter(n=>has(normC.get(n)))}
 else{
 const all=mode==='saved'||author||F.scope||str;
 const base=data.filter(x=>(all||x.r<=10000)&&(!author||x.c===author)&&(mode!=='saved'||fav.has(x.r))&&(!F.f||x.f===F.f)&&(!F.video||x.v)&&(!F.o||(F.o==='-'?x.o!=='F':x.o===F.o))&&(!F.l||x.l===Number(F.l)-1));
 items=findWorks(base,str,!!author);if(F.reverse)items.reverse();
 }
 pages=Math.ceil(items.length/len)||1;page=Math.min(page,pages);
 $('#clear').hidden=!(str||author||Object.values(F).some(Boolean));
 $('#jump').hidden=dir||mode==='saved';$('#export').disabled=!items.length;
 render()
}
function render(){
 const dir=mode==='authors',off=(page-1)*len,arr=items.slice(off,off+len);
 const label=dir?'compositores':'obras';
 $('#total').innerHTML='<b>'+fmt(items.length)+'</b> '+label+(items.length?' · '+fmt(off+1)+'–'+fmt(off+arr.length):'')+(!dir&&q.value.trim()&&!author&&mode==='top'?' · Catálogo completo':'');
 if(!dir&&!arr.some(x=>x.r===selected))selected=arr[0]?.r||0;
 $('#rows').innerHTML=!arr.length?'<div class="empty" style="grid-column:1/-1"><h2>'+(mode==='saved'&&!fav.size?'Todavía no guardaste obras':'Sin resultados')+'</h2><p class="minor">'+(mode==='saved'&&!fav.size?'Abrí una ficha y tocá el marcador.':'Probá con otro nombre o quitá algún filtro.')+'</p><button class="tool" data-act="home">Volver al Top 10.000</button></div>':arr.map(x=>{
 if(dir)return authorRow(x);
 const n=author?x.cr:x.r;
 return '<button class="row '+(n<4?'podium ':'')+(selected===x.r?'pick':'')+'" data-act="open" data-id="'+x.r+'" aria-pressed="'+(x.r===selected)+'"><span class="rank '+(n>999?'big':'')+'">#'+n+'</span><span><span class="name">'+esc(x.t)+'</span><span class="by">'+(author?'Global #'+fmt(x.r):esc(x.c))+(x.o==='F'?'<span class="dim">Estimación general</span>':'')+(fav.has(x.r)?icon('save',13,true):'')+'</span></span>'+meter(x)+'<span class="arrow">'+icon('next',17)+'</span></button>'
 }).join('');
 $('#page').innerHTML=pages<=1?'':[['first',1,'Primera'],['prev',page-1,'Anterior'],['next',page+1,'Siguiente'],['last',pages,'Última']].map(([k,i,t],a)=>(a===2?'<form id="goto"><span>Pág.</span><input aria-label="Página" type="number" min="1" max="'+pages+'" value="'+page+'"><span>de '+pages+'</span></form>':'')+'<button class="ico" aria-label="'+t+'" data-act="page" data-id="'+i+'" '+(i<1||i>pages||i===page?'disabled':'')+'>'+icon(k)+'</button>').join('');
 $('#detail').innerHTML=dir||!selected?'':card(get(selected));
}
function authorRow(c){return '<button data-act="composer" data-id="'+names.indexOf(c)+'"><span>'+esc(c)+'<small>'+fmt(count.get(c))+' '+(count.get(c)===1?'entrada':'entradas')+'</small></span>'+icon('next')+'</button>'}
function home(m='top',c='',s=''){
 mode=m;author=c;q.value=s;F=defaults();selected=0;close();update();scrollTo(0,0);url()
}
function url(){try{history.replaceState(null,'',location.pathname+location.search+(author?'#compositor='+enc(author):mode!=='top'?'#'+mode:''))}catch{}}
const href=x=>'https://www.youtube.com/'+(x.v?'watch?v='+x.v:'results?search_query='+enc(x.c+' '+x.t+' piano'));
const dur=d=>d>=60?Math.floor(d/60)+' h '+(Math.round(d%60)||'')+(Math.round(d%60)?' min':''):d>=1?String(+d.toFixed(1)).replace('.',',')+' min':Math.round(d*60)+' s';
const ref={P:['Piano Library','https://www.pianolibrary.org/'],F:['GiantMIDI · metadatos','https://github.com/bytedance/GiantMIDI-Piano/tree/master/resources'],M:['GiantMIDI · metadatos','https://github.com/bytedance/GiantMIDI-Piano/tree/master/resources'],L:['IMSLP · Liszt','https://imslp.org/wiki/List_of_works_by_Franz_Liszt'],E:['Buscar en IMSLP','https://imslp.org/']};
const score=x=>'https://www.google.com/search?q='+enc('site:imslp.org '+x.c+' '+x.t+' piano');
function cite(x){
 let [s,u]=ref[x.src];if(x.src==='E'){u=score(x);if(x.c.includes('Sorabji'))[s,u]=['Sorabji Resource Site','https://roberge.mus.ulaval.ca/srs/04-secti.htm']}
 return '<a target="_blank" rel="noopener" href="'+u+'">'+s+' ↗</a>'
}
function detailNote(x){
 if(x.n)return esc(x.n);
 if(x.o==='F')return 'La posición se aproxima por el tipo de pieza y, cuando hay referencias, por el repertorio del autor. Falta evaluar la escritura pianística de esta obra en particular.';
 if(x.o==='M')return 'El modelo estima un nivel de '+fmt(x.b[3])+' sobre 5 a partir de la grabación asociada. El tempo elegido y las coincidencias parciales entre el título y el video pueden alterar el resultado.';
 if(x.o==='P')return 'El nivel de referencia es '+fmt(x.p)+'/5 en Piano Library.'+(x.h?' La referencia de Henle en CIPI es '+x.h+'/9.':'')+' La duración estimada aporta un ajuste pequeño por resistencia.';
 return 'Posición propuesta por comparación editorial con otras obras del repertorio.'+(x.f==='O'||x.f==='C'?' Solo se considera la parte pianística.':'')+' La distancia entre puestos cercanos es orientativa.'
}
function card(x){
 const r=x.r,yes=fav.has(r),large=r>=1000,span=x.span;
 return '<article class="card"><div class="art"><div class="'+(large?'wide':'')+'"><div class="glob">TOP GLOBAL</div><b>#'+r+'</b></div>'+(x.v?'<button class="play flex" data-act="play" data-id="'+r+'">'+icon('play',15,true)+'Ver video</button>':'<a class="play flex" href="'+href(x)+'" target="_blank" rel="noopener">'+icon('search')+'YouTube</a>')+'</div><div class="body"><div class="line"><h2>'+esc(x.t)+'</h2><button class="ico '+(yes?'act':'')+'" title="'+(yes?'Quitar de guardadas':'Guardar obra')+'" aria-label="'+(yes?'Quitar de guardadas':'Guardar obra')+'" data-act="save" data-id="'+r+'">'+icon('save',21,yes)+'</button></div><button class="author" data-act="composer" data-id="'+names.indexOf(x.c)+'">'+esc(x.c)+' · #'+x.cr+' ↗</button>'+
 '<div class="facts"><span>'+icon('piano')+forms[x.f]+'</span>'+(x.y?'<span>'+icon('date',15)+(typeof x.y==='number'&&!Number.isInteger(x.y)?'c. '+Math.round(x.y):esc(x.y))+'</span>':'')+(x.d?'<span>'+icon('clock',15)+'≈ '+dur(x.d)+'</span>':'')+'</div><div class="note"><h3>'+levels[x.l]+' · '+orig[x.o]+'</h3>'+detailNote(x)+'</div>'+
 (span[1]>span[0]?'<p class="source">Mismo puntaje entre los puestos #'+fmt(span[0])+' y #'+fmt(span[1])+'. El orden dentro del empate es alfabético.</p>':'')+
 (x.m?.length?'<details class="source"><summary>Movimientos y secciones ('+x.m.length+')</summary><ul>'+x.m.map(([t,d,p])=>'<li>'+esc(t)+(p?' · '+fmt(p)+'/5':'')+(d?' · '+dur(d):'')+'</li>').join('')+'</ul></details>':'')+
 '<div class="action"><button class="tool" data-act="compare" data-id="'+r+'">'+icon('compare')+'Comparar</button><a class="tool" href="'+score(x)+'" target="_blank" rel="noopener">'+icon('score')+'Partitura ↗</a><button class="ico" data-act="share" data-id="'+r+'" title="Copiar enlace" aria-label="Copiar enlace">'+icon('share')+'</button></div><details class="source"><summary>Datos, enlaces y criterio</summary><p>Índice orientativo de '+fmt(x.s)+'/100 · '+esc(orig[x.o])+'. '+(x.r>10000?'Está fuera del Top 10.000.':'')+'</p>'+
 (x.p?'<p>Piano Library '+fmt(x.p)+'/5'+(x.h?' · Henle vía CIPI '+x.h+'/9':'')+'</p>':'')+(x.b?.length?'<p>Audio asociado · '+dur(x.b[2]/60)+' · complejidad LZ por segundo '+fmt(x.b[0])+' · entropía de alturas '+fmt(x.b[1])+'.</p>':'')+
 '<p>'+cite(x)+' · <a href="'+href(x)+'" target="_blank" rel="noopener">'+(x.v?'Abrir YouTube':'Buscar interpretación')+' ↗</a></p><p>El video puede ser una selección, una versión digital o un ciclo completo. El enlace de partitura busca en IMSLP.</p><button class="link" data-act="method">Ver metodología</button></details></div></article>'
}
function modal(title,html,flush=false){
 $('#dt').textContent=title;pop.className='scroll'+(flush?' flush':'');pop.innerHTML=html;if(!dlg.open)dlg.showModal();pop.scrollTop=0;
 const input=pop.querySelector('input[type="search"],input[type="number"]');if(input)input.focus()
}
function close(){if(dlg.open)dlg.close();pop.replaceChildren();returnRank=0}
function back(){if(returnRank&&small()){let r=returnRank;returnRank=0;modal('Ficha de obra',card(get(r)),true)}else close()}
function openRank(r){
 selected=r;for(const el of document.querySelectorAll('.row')){const on=Number(el.dataset.id)===r;el.classList.toggle('pick',on);el.setAttribute('aria-pressed',String(on))}$('#detail').innerHTML=card(get(r));if(small())modal('Ficha de obra',card(get(r)),true);else if($('#detail').getBoundingClientRect().top<0)$('#detail').scrollIntoView({block:'start'});
}
function goPage(i){page=Math.min(pages,Math.max(1,i));render();$('.sub').scrollIntoView({block:'start'})}
function goRank(r,local=false){
 if(local&&author){let x=data.find(a=>a.c===author&&a.cr===r);if(!x)return;r=x.r}
 if(!get(r))return;
 close();let i=items.findIndex(x=>x.r===r);
 if(i===-1){home('top',local?author:'');F.scope=r>10000;update();i=items.findIndex(x=>x.r===r)}
 page=Math.floor(i/len)+1;render();openRank(r);const row=$('.row.pick');if(row)row.scrollIntoView({block:'center'})
}
function searchBox(id,txt){return '<label class="search">'+icon('search')+'<input id="'+id+'" type="search" autocomplete="off" placeholder="'+txt+'" aria-label="'+txt+'"></label>'}
function choose(){
 modal('Elegí un compositor',searchBox('cq','Buscar entre '+fmt(names.length)+' compositores')+'<div class="chips"><button data-act="all">Todos</button>'+['Franz Liszt','Frédéric Chopin','Ludwig van Beethoven','Johann Sebastian Bach','Sergei Rachmaninoff','Maurice Ravel'].map(n=>'<button data-act="composer" data-id="'+names.indexOf(n)+'">'+n.split(' ').pop()+'</button>').join('')+'</div><div class="choices" id="options"></div>');
 function show(){const has=terms($('#cq').value),ns=names.filter(c=>has(normC.get(c)));$('#options').innerHTML=ns.slice(0,75).map(authorRow).join('')||'Sin coincidencias.'}
 $('#cq').oninput=show;show()
}
function dropdown(name,title,values,cur){
 return '<label>'+title+'<span class="select"><select name="'+name+'">'+Object.entries(values).map(([id,v])=>'<option value="'+id+'" '+(String(cur)===id?'selected':'')+'>'+v+'</option>').join('')+'</select>'+icon('down')+'</span></label>'
}
function filters(){
 modal('Filtros y orden','<form class="options" id="filters">'+dropdown('o','Tipo de evaluación',{'':'Todos','-':'Ocultar estimaciones generales',...orig},F.o)+dropdown('l','Dificultad',Object.fromEntries([['','Todas'],...levels.map((l,i)=>[i+1,l])]),F.l)+dropdown('order','Orden',{desc:'Más difíciles primero',asc:'Más fáciles primero'},F.reverse?'asc':'desc')+'<label style="display:block"><input type="checkbox" name="video" '+(F.video?'checked':'')+'> Solo con video asociado</label>'+(!author&&mode==='top'?'<label style="display:block"><input type="checkbox" name="scope" '+(F.scope?'checked':'')+'> Incluir obras fuera del Top 10.000</label>':'')+'<div class="line"><button type="button" class="link" data-act="clear">Limpiar filtros</button><button class="tool gold">Aplicar</button></div></form>')
}
function compare(r){
 compareA=r;modal('Comparar obras','<div class="minor">Primera obra · #'+r+'</div><h3 style="margin:5px 0 15px">'+esc(get(r).t)+'</h3>'+searchBox('cq','Otra obra o #puesto global')+'<div class="choices" id="options" style="margin-top:15px"></div>');
 function show(){const s=$('#cq').value;const found=s?findWorks(data,s):data.slice(Math.max(0,r-4),r+4);$('#options').innerHTML=found.filter(x=>x.r!==r).slice(0,50).map(x=>'<button data-act="pair" data-id="'+x.r+'"><span>#'+x.r+' · '+esc(x.t)+'<small>'+esc(x.c)+'</small></span>'+icon('next')+'</button>').join('')||'Buscá otra obra.'}
 $('#cq').oninput=show;show()
}
function pair(r){
 let a=get(compareA),b=get(r);const d=Math.abs(a.s-b.s);
 modal('Comparación técnica','<div class="compare">'+[a,b].map(x=>'<div><div class="rank">#'+x.r+'</div><h3>'+esc(x.t)+'</h3><small>'+esc(x.c)+'</small><p>'+forms[x.f]+'</p>'+meter(x)+'<p>'+orig[x.o]+' · '+fmt(x.s)+'/100</p><button class="tool" data-act="go" data-id="'+x.r+'">Ver ficha ↗</button></div>').join('')+'</div><div class="text">'+(!d?'Empate de puntaje. El puesto se desempata por orden alfabético.':d<5?'Puntajes cercanos. La diferencia es demasiado pequeña para afirmar que una sea más difícil para todos.':'La obra #'+Math.min(a.r,b.r)+' tiene mayor dificultad estimada en esta edición.')+([a,b].some(x=>x.o==='F')?' Al menos una obra tiene una estimación general.':'')+'</div><button class="tool" data-act="compare" data-id="'+a.r+'">Cambiar segunda obra</button>')
}
function method(){
 modal('Metodología y fuentes',`<div class="text">
<h3>Qué mide el ranking</h3>
<p>Esta edición ordena ${fmt(data.length)} entradas de ${fmt(names.length)} compositores. El Top muestra las primeras 10.000. El buscador, los filtros por autor y el catálogo ampliado permiten consultar el resto. La cobertura es parcial. Puede haber omisiones, versiones atribuidas de manera distinta o duplicados entre catálogos.</p>
<p>El criterio es la ejecución técnica a tempo de concierto. Cuenta el trabajo del pianista, incluso con orquesta o en música de cámara. En dúos de piano se busca reflejar la parte más exigente. La fama, el valor artístico y la dificultad del resto de los músicos no suman puntos.</p>
<h3>Cómo interpretar los números</h3>
<p>El índice de 0 a 100 sirve para ordenar esta edición. Ninguna fuente establece el orden global. Los empates se ordenan por compositor y título, con números en orden natural. Dos posiciones contiguas pueden ser intercambiables incluso si sus índices difieren. El tamaño de la mano, las digitaciones, la edición y el tempo cambian la experiencia.</p>
<p>Las sonatas suelen figurar completas. Los estudios y otras piezas independientes de colecciones suelen figurar por separado. Se conservan algunos ciclos enteros cuando solo hay información del conjunto. Las obras para otros teclados se consideran en su ejecución al piano. Puede haber movimientos sueltos y versiones alternativas.</p>
<h3>Cuatro tipos de evaluación en el Top</h3>
<p>${Object.keys(orig).map(k=>'<b>'+fmt(data.slice(0,10000).filter(x=>x.o===k).length)+'</b> · '+orig[k]).join('<br>')}</p>
<p><b>Evaluación editorial.</b> Propuesta individual que prioriza velocidades, saltos, octavas, dobles notas, independencia de voces, polirritmia y resistencia. Sustituye el valor automático, cuando existe. No implica una ejecución de prueba ni una votación de pianistas. Sequentia cyclica encabeza esta edición por la combinación de resistencia y contrapunto. <a href="https://www.piano-classics.com/articles/s/sorabji-sequentia-cyclica/" target="_blank">Grabación de Powell</a> · <a href="https://roberge.mus.ulaval.ca/srs/04-secti.htm" target="_blank">Catálogo de Sorabji</a>.</p>
<p><b>Nivel de catálogo.</b> Se parte de 10 + 14 × nivel de <a href="https://www.pianolibrary.org/about/" target="_blank">Piano Library</a> (1–5). Cuando se asocia una nota <a href="https://www.henle.de/levels-of-difficulty/" target="_blank">Henle</a> mediante CIPI se pondera un 25 % de (17 + 7 × nivel). Se suman hasta tres puntos por duración, con 0,63 × log₂(1 + minutos). Son escalas de preparación general y solo aproximan la técnica.</p>
<p><b>Modelo de grabación.</b> Una regresión regularizada estima el nivel de catálogo con la complejidad Lempel–Ziv por segundo, la entropía de alturas y la duración de una interpretación. Se usa el logaritmo de la primera y la tercera variable. El nivel estimado se limita a 1–5, se convierte como arriba y se combina con un 13 % del valor general por tipo de pieza. En 333 asociaciones de prueba, con cinco particiones por compositor, el error medio absoluto fue de 0,43 en la escala 1–5. Es una prueba interna sobre un subconjunto, no una validación de las posiciones. La grabación puede ser parcial o corresponder a otra versión.</p>
<p><b>Estimación general.</b> Aproximación de baja confianza basada en el título y el tipo de obra, con un ajuste limitado por el repertorio conocido del compositor. Muchas obras comparten el mismo valor. No se analizaron sus partituras individualmente. Podés excluirlas en Filtros.</p>
<h3>Datos y créditos</h3>
<p>Metadatos y niveles de <a href="https://github.com/lukau86/uvp-projektna" target="_blank">la recopilación de Piano Library</a> y <a href="https://github.com/kdjames0930/music-difficulty/tree/main/data/raw/cipi" target="_blank">CIPI / RubricNet</a>. Títulos y coincidencias de YouTube de <a href="https://github.com/bytedance/GiantMIDI-Piano" target="_blank">GiantMIDI-Piano, Kong y colaboradores</a>. Variables de audio de <a href="https://github.com/martivera1/S102_MTL/blob/main/BackEnd/api/db/features.csv" target="_blank">My Piano Rank</a>. Referencias de <a href="https://imslp.org/wiki/List_of_works_by_Franz_Liszt" target="_blank">IMSLP</a> y <a href="https://metierrecords.com/recording/finnissy-verdi-transcriptions-2cd/" target="_blank">Métier</a>.</p>
<p>Los enlaces de YouTube pueden incluir extractos, reproducciones digitales o ciclos y no se verificaron uno por uno. Al reproducir un video se carga YouTube. Las favoritas se guardan solo en este dispositivo.</p></div>`)
}
function csv(){
 const rows=[['Puesto global','Puesto del autor','Compositor','Obra','Formación','Nivel','Índice','Evaluación','Piano Library','Henle vía CIPI','YouTube o búsqueda'],...items.map(x=>[x.r,x.cr,x.c,x.t,forms[x.f],levels[x.l],fmt(x.s),orig[x.o],x.p||'',x.h||'',href(x)])];
 const raw=rows.map(row=>row.map(v=>'"'+String(v).replace(/^[=+@-]/,"'$&").replaceAll('"','""')+'"').join(';')).join('\r\n');
 const a=document.createElement('a');a.href=URL.createObjectURL(new Blob(['\uFEFF'+raw],{type:'text/csv;charset=utf-8'}));a.download='PianoRank-'+(author||mode)+'.csv';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),1000)
}
function play(x){
 const local=location.protocol==='file:';
 modal('YouTube',(!local?'<iframe title="'+esc(x.t)+'" src="https://www.youtube-nocookie.com/embed/'+x.v+'?autoplay=1&rel=0" referrerpolicy="strict-origin-when-cross-origin" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen></iframe>':'')+'<div style="padding:18px"><b>'+esc(x.t)+'</b><p class="minor">'+esc(x.c)+' · Puede ser un fragmento o una colección.</p><div class="chips"><a class="tool gold" target="_blank" rel="noopener" href="'+href(x)+'">Abrir en YouTube ↗</a><a class="tool" target="_blank" rel="noopener" href="'+href({...x,v:''})+'">Más versiones ↗</a></div></div>',true)
}
async function copy(r){
 const u='https://flatulenders.github.io/pianorank/#obra='+r;
 try{await navigator.clipboard.writeText(u);if(dlg.open){const b=pop.querySelector('[data-act=share]');if(b)b.textContent='✓'}else toast('Enlace copiado')}catch{modal('Compartir enlace','<label class="search"><input readonly id="copy" value="'+u+'"></label>');$('#copy').select()}
}
function save(r){
 if(fav.has(r))fav.delete(r);else fav.add(r);
 let ok=true;try{localStorage.setItem('pianorank-1',JSON.stringify([...fav]))}catch{ok=false}
 if(mode==='saved')update(false);else render();
 if(dlg.open){if(mode==='saved'&&!fav.has(r))close();else modal('Ficha de obra',card(get(r)),true)}
 if(!ok)toast('Guardado solo durante esta sesión.')
}
document.addEventListener('click',e=>{
 const b=e.target.closest('[data-act]');if(!b)return;const r=Number(b.dataset.id),k=b.dataset.act;
 if(dlg.open&&$('#dt').textContent==='Ficha de obra'&&['method','play','compare'].includes(k))returnRank=selected;
 switch(k){
 case 'home':home();break;case 'authors':case 'saved':home(k);break;case 'all':home('top','',q.value);break;
 case 'composer':home('top',names[r]);break;case 'choose':choose();break;case 'filters':filters();break;
 case 'clear':close();if(!q.value&&!Object.values(F).some(Boolean))author='';F=defaults();q.value='';update();url();break;
 case 'export':csv();break;case 'close':back();break;case 'method':method();break;
 case 'open':openRank(r);break;case 'page':goPage(r);break;case 'go':goRank(r);break;
 case 'save':save(r);break;case 'play':play(get(r));break;case 'share':copy(r);break;
 case 'compare':compare(r);break;case 'pair':pair(r);break;
 case 'jump':modal('Ir al puesto','<form id="jumpform" class="options"><label>Puesto global del 1 al '+fmt(data.length)+'<span class="search"><input type="number" required min="1" max="'+data.length+'" name="rank" placeholder="Ej. 10000"></span></label>'+(author?'<label style="display:block"><input type="checkbox" name="local"> Puesto en '+esc(author)+' (1–'+count.get(author)+')</label>':'')+'<button class="tool gold">Ver obra</button></form>');break
 }
});
document.addEventListener('submit',e=>{
 e.preventDefault();const f=e.target,z=new FormData(f);
 if(f.id==='goto')goPage(Number(f.querySelector('input').value));
 if(f.id==='filters'){F={...F,o:z.get('o'),l:z.get('l'),video:z.has('video'),scope:z.has('scope'),reverse:z.get('order')==='asc'};close();update()}
 if(f.id==='jumpform'){const n=Number(z.get('rank'));if(z.has('local')&&n>count.get(author)){f.querySelector('input').max=count.get(author);f.reportValidity();f.querySelector('input').max=data.length;return}goRank(n,z.has('local'))}
});
dlg.addEventListener('cancel',e=>{e.preventDefault();back()});dlg.addEventListener('click',e=>{if(e.target===dlg&&e.clientX<dlg.getBoundingClientRect().left||e.target===dlg&&e.clientX>dlg.getBoundingClientRect().right)back()});
document.addEventListener('keydown',e=>{
 if(dlg.open||e.ctrlKey||e.metaKey||e.altKey)return;
 if(e.target===q&&e.key==='Enter'&&mode!=='authors'&&items.length){openRank(items[0].r);return}
 if(e.target.matches('input,select,textarea'))return;
 if(e.key==='/'){e.preventDefault();q.focus()}if(mode!=='authors'&&['ArrowDown','ArrowUp'].includes(e.key)&&!small()){
 const i=items.findIndex(x=>x.r===selected)+(e.key==='ArrowUp'?-1:1);if(!items[i])return;
 e.preventDefault();page=Math.floor(i/len)+1;render();openRank(items[i].r);$('.row.pick').scrollIntoView({block:'nearest'})
 }
});
q.oninput=()=>update();$('#form').onchange=e=>{F.f=e.target.value;update()};
function route(){
 const s=location.hash.slice(1),p=new URLSearchParams(s);
 if(p.get('obra')&&get(p.get('obra'))){home();goRank(Number(p.get('obra')));return}
 if(count.has(p.get('compositor')))home('top',p.get('compositor'));else home(['authors','saved'].includes(s)?s:'top')
}
window.onhashchange=route;route()
