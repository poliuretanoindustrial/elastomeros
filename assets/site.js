
(function(){
  function ready(fn){ if(document.readyState!=='loading') fn(); else document.addEventListener('DOMContentLoaded',fn); }
  function rootFromCss(){var links=document.querySelectorAll('link[rel="stylesheet"]');for(var i=0;i<links.length;i++){var h=links[i].getAttribute('href')||'';if(h.indexOf('assets/style.css')>-1){return h.replace(/assets\/style\.css.*$/,'');}}return '';}
  ready(function(){
    var input=document.querySelector('#globalSearch'), box=document.querySelector('#searchResults');
    if(!input||!box||!window.SITE_INDEX) return; var root=rootFromCss();
    input.addEventListener('input',function(){var q=input.value.trim().toLowerCase();box.innerHTML=''; if(q.length<2){box.style.display='none';return;} var hits=window.SITE_INDEX.filter(function(p){return (p.title+' '+p.description+' '+(p.keywords||[]).join(' ')).toLowerCase().includes(q);}).slice(0,16); hits.forEach(function(p){var a=document.createElement('a');a.className='result';a.href=root+(p.file||p.url||'');a.innerHTML='<strong>'+p.title+'</strong><br><span>'+p.description+'</span>';box.appendChild(a);}); if(!hits.length){box.innerHTML='<div class="result">Sin resultados. Prueba NBR, EPDM, FKM, vulcanización, negro de humo, D2240, aceite, vapor, rodillos o sellos.</div>';} box.style.display='block';});
    document.addEventListener('click',function(e){if(!box.contains(e.target)&&e.target!==input){box.style.display='none';}});
  });
})();


(function(){
  function ready(fn){ if(document.readyState!=='loading') fn(); else document.addEventListener('DOMContentLoaded',fn); }
  function rootFromCss(){var links=document.querySelectorAll('link[rel="stylesheet"]');for(var i=0;i<links.length;i++){var h=links[i].getAttribute('href')||'';if(h.indexOf('assets/style.css')>-1){return h.replace(/assets\/style\.css.*$/,'');}}return '';}
  ready(function(){
    var root=rootFromCss();
    // Barra de progreso de lectura
    var bar=document.createElement('div');bar.className='read-progress';document.body.appendChild(bar);
    function setBar(){var h=document.documentElement;var max=h.scrollHeight-h.clientHeight;bar.style.width=(max>0?(h.scrollTop/max*100):0)+'%';}
    document.addEventListener('scroll',setBar,{passive:true});setBar();
    // Enlaces extra sin tocar todos los HTML
    var nav=document.querySelector('.navlinks');
    if(nav && !nav.querySelector('[data-extra="mapa"]')){
      var extras=[['Mapa','mapa/index.html'],['Rutas','rutas/index.html'],['Selector','herramientas/selector-rapido/index.html']];
      extras.forEach(function(e){var a=document.createElement('a');a.textContent=e[0];a.href=root+e[1];a.setAttribute('data-extra','mapa');nav.insertBefore(a,nav.firstChild&&nav.children[1]?nav.children[1]:null);});
    }
    // Dock flotante
    if(!document.querySelector('.quickdock')){
      var dock=document.createElement('div');dock.className='quickdock';
      dock.innerHTML='<a title="Inicio" href="'+root+'index.html">⌂</a><a title="Mapa" href="'+root+'mapa/index.html">🗺️</a><a title="Rutas" href="'+root+'rutas/index.html">🧭</a><a title="Selector" href="'+root+'herramientas/selector-rapido/index.html">⚙️</a><button title="Tema claro/oscuro" id="themeToggle">◐</button><button title="Arriba" id="toTop">↑</button>';
      document.body.appendChild(dock);
    }
    var saved=localStorage.getItem('elasto-theme'); if(saved==='dark') document.body.classList.add('theme-dark');
    var theme=document.getElementById('themeToggle'); if(theme) theme.addEventListener('click',function(){document.body.classList.toggle('theme-dark');localStorage.setItem('elasto-theme',document.body.classList.contains('theme-dark')?'dark':'light');});
    var top=document.getElementById('toTop'); if(top) top.addEventListener('click',function(){window.scrollTo({top:0,behavior:'smooth'});});
    // Cmd/Ctrl+K enfoca buscador
    document.addEventListener('keydown',function(e){if((e.ctrlKey||e.metaKey)&&String(e.key).toLowerCase()==='k'){var input=document.querySelector('#globalSearch');if(input){e.preventDefault();input.focus();input.select();}}});
    // Metadatos de lectura en artículos
    var article=document.querySelector('article.article');
    if(article && !article.querySelector('.reading-meta')){
      var words=(article.innerText||'').trim().split(/\s+/).filter(Boolean).length;
      var mins=Math.max(1,Math.round(words/220));
      var h2=article.querySelectorAll('h2').length;
      var meta=document.createElement('div');meta.className='reading-meta';
      meta.innerHTML='<span>⏱ '+mins+' min lectura</span><span>📚 '+h2+' secciones</span><a class="print-link" href="#" onclick="window.print();return false;">🖨️ imprimir</a>';
      var lead=article.querySelector('.lead'); if(lead) lead.insertAdjacentElement('afterend',meta); else article.insertBefore(meta,article.firstChild);
    }
    // TOC activo por scroll
    var tocLinks=[].slice.call(document.querySelectorAll('.toc a[href^="#"]'));
    if(tocLinks.length){
      var ids=tocLinks.map(function(a){return document.querySelector(a.getAttribute('href'));}).filter(Boolean);
      var obs=new IntersectionObserver(function(entries){entries.forEach(function(entry){if(entry.isIntersecting){tocLinks.forEach(function(a){a.classList.toggle('active',a.getAttribute('href')==='#'+entry.target.id);});}});},{rootMargin:'-15% 0px -70% 0px',threshold:0});
      ids.forEach(function(el){obs.observe(el);});
    }
  });
})();
