---
---
(() => {
const people = {{ site.data.nb_people | jsonify }};
const root = document.querySelector('.nb-feature, .nb-letter, .post-content');
if (!root || !window.HTMLDialogElement) return;
const box = document.createElement('dialog');
box.lang='ja';
box.style.cssText='width:min(23rem,76vw);padding:1.4rem;border:1px solid #ccbdb5;border-radius:8px;color:#332821;line-height:1.8';
box.innerHTML='<h2 id="nb-title"></h2><i></i><p></p><a>関連記事を読む →</a><form method="dialog" style="margin-top:1em"><button>閉じる</button></form>';
box.setAttribute('aria-labelledby','nb-title');
document.body.append(box);
box.querySelector('a').onclick=()=>box.close();
for(const el of root.querySelectorAll('strong,b,span[data-person],span[style*="color"]')){
 if(el.closest('a,button,summary,h1,h2,h3,h4,h5,h6,[role="heading"]') || el.children.length) continue;
 const p=people.find(x=>x.name===el.textContent.trim());
 if(!p)continue;
 const b=document.createElement('button');
 b.type='button'; b.textContent=p.name;
 b.style.cssText='font:inherit;font-weight:700;color:#941b32;cursor:pointer;padding:0;border:0;background:none;text-decoration:underline dotted;text-underline-offset:4px';
 b.setAttribute('aria-haspopup','dialog');
 b.onclick=()=>{
 box.querySelector('h2').textContent=p.name;
 box.querySelector('i').textContent=p.original;
 box.querySelector('p').textContent=p.bio;
 box.querySelector('a').href="{{ '/beethoven/' | relative_url }}#"+p.link;
 box.showModal();
 };
 el.replaceChildren(b);
}
})();