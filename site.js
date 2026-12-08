const $=s=>document.querySelector(s);
const SHOW_PLACEHOLDERS=false; // set to false before publishing to hide the dashed "add your notes" boxes
const LAST_UPDATED=new Date(document.lastModified).toLocaleString('en-IN',{dateStyle:'long',timeStyle:'short'})+' IST';
const PAGES=[['index.html','About'],['work.html','Experience & Education'],['research.html','Research'],['publications.html','Publications'],['scicom.html','Science Communication'],['awards.html','Grants & Honours'],['blog.html','Blog'],];
/* every page exists now. To hide a page from the menu while you work on it, list only the finished pages here, e.g. ['index.html','work.html'] */
const BUILT=PAGES.map(p=>p[0]);
const norm=x=>x.replace('.html','')||'index';
/* pages that belong to a menu section: post.html counts as Blog */
const SECTION={post:'blog'};
const page=norm(location.pathname.split('/').pop());
const cur=SECTION[page]||page;
const items=PAGES.map(p=>BUILT.includes(p[0])?`<a href="${p[0]}"${norm(p[0])===cur?' class="on" aria-current="page"':''}>${p[1]}</a>`:`<span class="soon" title="Coming soon">${p[1]}</span>`).join('');
$('#nav').innerHTML=`<nav><div class="wrap"><b><a class="brand" href="index.html"><img src="favicon.svg" alt="" width="30" height="30"><span class="nm">Abigail Jennifer</span></a></b><div class="links">${items}</div><button id="th" aria-label="Switch light or dark theme">&#9788;</button><button id="mn" aria-expanded="false" aria-controls="pl" aria-label="Open page menu"><svg width="16" height="12" viewBox="0 0 16 12" aria-hidden="true"><path d="M0 1h16M0 6h16M0 11h16" stroke="currentColor" stroke-width="2"/></svg>Menu</button></div><div class="plist" id="pl" hidden>${items}</div></nav>`;
const mn=$('#mn'),pl=$('#pl'),navEl=$('nav');
const menu=o=>{pl.hidden=!o;mn.setAttribute('aria-expanded',o)};
mn.onclick=e=>{e.stopPropagation();menu(pl.hidden)};
document.addEventListener('click',e=>{if(!pl.contains(e.target))menu(false)});
document.addEventListener('keydown',e=>{if(e.key==='Escape')menu(false)});
/* at the top the full page list shows; once you scroll it folds into the Menu button */
const fold=()=>{const f=scrollY>40;navEl.classList.toggle('sc',f);if(!f)menu(false)};
addEventListener('scroll',fold,{passive:true});fold();
$('#foot').innerHTML='<footer>Copyright &copy; Abigail Jennifer G, 2026. All Rights Reserved.</footer>';
const root=document.documentElement,tb=$('#th');
try{const s=localStorage.getItem('theme');if(s)root.dataset.theme=s}catch(e){}
tb.onclick=()=>{const d=root.dataset.theme==='dark'?'light':'dark';root.dataset.theme=d;try{localStorage.setItem('theme',d)}catch(e){}};
if(!SHOW_PLACEHOLDERS)document.querySelectorAll('.ph').forEach(e=>e.remove());
/* links to other websites open in a new tab; links inside your own site stay in the same tab */
document.addEventListener('click',e=>{const a=e.target.closest('a[href]');if(!a)return;let u;try{u=new URL(a.href,location.href)}catch(x){return}
if(/^https?:$/.test(u.protocol)&&u.origin!==location.origin){a.target='_blank';a.rel='noopener noreferrer'}});
/* GoatCounter analytics: no cookies, no personal data */
(function(){var s=document.createElement('script');s.async=true;
s.dataset.goatcounter='https://abigailjennifer.goatcounter.com/count';
s.src='https://gc.zgo.at/count.js';document.head.appendChild(s)})();
