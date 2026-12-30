(() => {
  'use strict';
  // Count only navigation selections, not words typed in search or any reader identity.
  // Owner mode remains authoritative; normal links never wait for Analytics.
  const navigationEvents=new Set(['nb_home_article_select','nb_home_category_select','nb_archive_article_select','nb_post_article_select','nb_post_category_select']);
  function recordNavigation(event){
    if(event.defaultPrevented||(event.type==='auxclick'&&event.button!==1))return;
    if(window['ga-disable-G-ES29SR5VKE']||typeof window.gtag!=='function')return;
    const link=event.target instanceof Element?event.target.closest('a[href]'):null;
    if(!link)return;
    let name=link.dataset.nbEvent;
    if(!name){
      if(link.matches('.nb-home .first-reads a,.nb-home .nb-hero,.nb-home .nb-row,.nb-home #random-read'))name='nb_home_article_select';
      else if(link.matches('.nb-archive .nb-row'))name='nb_archive_article_select';
      else if(link.matches('.post-content .nb-neighbours a'))name='nb_post_article_select';
    }
    if(!navigationEvents.has(name))return;
    try{
      const destination=new URL(link.href,location.href);
      if(destination.origin!==location.origin)return;
      // Standard GA4 dimensions: the page and public destination, never an entered search word.
      let linkUrl=destination.origin+destination.pathname;
      if(name.endsWith('_category_select')){
        const category=destination.searchParams.get('category');
        if(!['クラシック','ビール','暮らしと社会','留学日記','エッセイ'].includes(category))return;
        linkUrl+='?category='+encodeURIComponent(category);
      }
      window.gtag('event',name,{transport_type:'beacon',page_location:location.origin+location.pathname,link_url:linkUrl});
    }catch(_){}
  }
  document.addEventListener('click',recordNavigation);
  document.addEventListener('auxclick',recordNavigation);
  const q = (s,e=document)=>e.querySelector(s), qa=(s,e=document)=>Array.from(e.querySelectorAll(s));
  const archive=q('.nb-archive');
  if(archive){
    const items=qa('.nb-reader-item',archive),form=q('#nb-search'),input=q('#nb-q'),filters=qa('[data-filter]',archive),pages=q('#nb-pages'),count=q('#nb-count'),empty=q('#nb-empty');
    const norm=t=>(t||'').normalize('NFKC').toLowerCase().replace(/[ァ-ヶ]/g,c=>String.fromCharCode(c.charCodeAt(0)-96)).replace(/[‐‑–―]/g,'-');
    let params=new URL(location.href).searchParams,category=params.get('category')||'すべて',page=Number(params.get('p'))||1;
    const perPage=6;
    if(!filters.some(f=>f.dataset.filter===category))category='すべて';
    input.value=params.get('q')||'';
    const cache=items.map(item=>({item,text:norm([item.dataset.keywords,item.dataset.tags,item.innerText].join(' '))}));
    form.hidden=false; q('#nb-quick').hidden=false; q('#nb-filters').hidden=false;
    function updateURL(){
      try{const url=new URL(location.href); for(const k of ['q','category','p'])url.searchParams.delete(k);
      if(input.value.trim())url.searchParams.set('q',input.value.trim());if(category!=='すべて')url.searchParams.set('category',category);if(page>1)url.searchParams.set('p',String(page));history.replaceState(history.state,'',url)}catch(_){}
    }
    function render(scroll=false){
      const words=norm(input.value.trim()).split(/\s+/).filter(Boolean);
      const found=cache.filter(r=>(category==='すべて'||r.item.dataset.category===category)&&words.every(w=>r.text.includes(w)));
      const max=Math.max(1,Math.ceil(found.length/perPage));page=Math.max(1,Math.min(max,Math.floor(page)));
      const visible=new Set(found.slice((page-1)*perPage,page*perPage).map(r=>r.item));items.forEach(i=>i.hidden=!visible.has(i));
      filters.forEach(f=>f.setAttribute('aria-pressed',String(f.dataset.filter===category)));
      count.textContent=found.length?(found.length===items.length?'全':'該当 ')+found.length+'記事　｜　'+((page-1)*perPage+1)+'〜'+Math.min(page*perPage,found.length)+'件目':'該当する記事：0本';
      empty.hidden=Boolean(found.length);pages.replaceChildren();
      function add(label,n,current=false,aria=n+'ページ目'){
        const b=document.createElement('button');b.type='button';b.textContent=label;b.setAttribute('aria-label',aria);if(current)b.setAttribute('aria-current','page');
        b.addEventListener('click',()=>{page=n;render(true);const active=q('[aria-current="page"]',pages);if(active)active.focus({preventScroll:true})});pages.append(b);
      }
      if(max>1){if(page>1)add('‹',page-1,false,'前のページ');for(let n=1;n<=max;n++)add(String(n),n,n===page);if(page<max)add('›',page+1,false,'次のページ')}
      updateURL();if(scroll)count.scrollIntoView({block:'start'});
    }
    function search(){page=1;render()}
    input.addEventListener('input',e=>{if(!e.isComposing)search()});input.addEventListener('compositionend',search);
    form.addEventListener('submit',e=>{e.preventDefault();search()});
    filters.forEach(f=>f.addEventListener('click',()=>{category=f.dataset.filter;page=1;render()}));
    qa('[data-word]',archive).forEach(b=>b.addEventListener('click',()=>{input.value=b.dataset.word;category='すべて';search()}));
    q('#nb-reset').addEventListener('click',()=>{input.value='';category='すべて';search()});
    if(location.hash==='#nb-search')requestAnimationFrame(()=>form.scrollIntoView({block:'center'}));
    render();
  }
  const reactions=q('.nb-reactions');
  if(reactions) {
    const buttons=qa('[data-reaction]',reactions),key='nb-reader-reactions:v1:'+reactions.dataset.article, note=q('#nb-reaction-note');
    let selected=[],storage=true;
    try{const parsed=JSON.parse(localStorage.getItem(key)||'[]');if(Array.isArray(parsed))selected=parsed.filter(x=>buttons.some(b=>b.dataset.reaction===x));}catch(_){storage=false}
    const draw=()=>buttons.forEach(b=>b.setAttribute('aria-pressed',String(selected.includes(b.dataset.reaction))));
    function localNote(){if(!storage)note.textContent='反応はこの画面だけに残ります。ブラウザーへの保存やサイト全体の集計は行われません。'}
    buttons.forEach(b=>b.addEventListener('click',()=>{const id=b.dataset.reaction;selected=selected.includes(id)?selected.filter(x=>x!==id):[...selected,id];draw();try{localStorage.setItem(key,JSON.stringify(selected))}catch(_){storage=false}localNote()}));draw();localNote();
  }
})();
