:root{--ink:#102a43;--bg:#f3f7f7;--card:#fff;--mut:#52667a;--line:#d8e3e6;--teal:#0f766e;--glow:#2dd4bf;--amber:#fbbf24;--r:18px;
--h:'Inter','Segoe UI',system-ui,sans-serif;--d:'Newsreader',Georgia,serif;--b:'Source Serif 4',Georgia,serif}
:root[data-theme=dark]{--ink:#e7f0f4;--bg:#0b1c2c;--card:#122a40;--mut:#9db3c4;--line:#23415a;--teal:#2dd4bf}
*{box-sizing:border-box}html{scroll-behavior:smooth;scroll-padding-top:70px}
body{margin:0;background:var(--bg);color:var(--ink);font:18px/1.65 var(--b)}
h1,h2,h3,h4{font-family:var(--d);line-height:1.15;margin:0}
a{color: var(--teal); text-decoration: none;} a:hover,a:focus-visible {text-decoration: underline;}
.wrap{max-width:1080px;margin:0 auto;padding:0 22px}
section{padding:76px 0}
h2{font-size:clamp(28px,4vw,40px);margin-bottom:8px}
.lead{color:var(--mut);max-width:60ch;margin:0 0 30px}
nav{position:sticky;top:0;z-index:9;background:color-mix(in srgb,var(--bg) 88%,transparent);backdrop-filter:blur(10px);border-bottom:1px solid var(--line)}
nav .wrap{display:flex;align-items:center;gap:18px;height:58px}
nav b{font:800 18px var(--h);margin-right:auto;white-space:nowrap}
nav a{font:500 15px var(--h);color:var(--ink);text-decoration:none;white-space:nowrap}
nav a:hover{color:var(--teal)}
.links{display:flex;gap:18px;overflow-x:auto;scrollbar-width:none}
#th{border:1px solid var(--line);background:var(--card);color:var(--ink);border-radius:99px;width:34px;height:34px;cursor:pointer;font-size:16px}
:focus-visible{outline:3px solid var(--glow);outline-offset:3px}
/* hero */
.hero{padding:70px 0 40px}
.hero .wrap{display:grid;grid-template-columns:1.2fr .8fr;gap:50px;align-items:center}
.hero h1{font-size:clamp(40px,6.2vw,72px);font-weight:800;letter-spacing:-.02em}
.hero .role{font:600 20px var(--h);color:var(--teal);margin:14px 0 18px}
.btns{display:flex;gap:12px;flex-wrap:wrap;margin-top:24px}
.btn{font:700 15px var(--h);padding:12px 20px;border-radius:99px;text-decoration:none;border:2px solid var(--ink);color:var(--ink)}
.btn.p{background:var(--ink);color:var(--bg)}
.chips{display:flex;gap:8px;flex-wrap:wrap;margin-top:22px}
.chip{font:600 13px var(--h);border:1px solid var(--line);background:var(--card);padding:5px 12px;border-radius:99px;color:var(--mut)}
.photo{position:relative;aspect-ratio:1;max-width:380px;margin:auto;width:100%}
.photo .orb{position:absolute;inset:-9%;border:2px solid var(--glow);border-radius:50%;opacity:.55;animation:spin 26s linear infinite}
.photo .orb:nth-child(2){transform:rotate(60deg) scaleY(.45);animation:none;border-color:var(--amber)}
.photo .orb:nth-child(1){transform:rotate(-60deg) scaleY(.45);animation:none}
.photo .orb.o3{inset:-3%;border-style:dashed;opacity:.35;animation:spin 40s linear infinite reverse}
@keyframes spin{to{transform:rotate(360deg)}}
.frame{position:absolute;inset:0;border-radius:50%;overflow:hidden;background:linear-gradient(135deg,var(--teal),var(--ink));display:grid;place-items:center;color:#fff;font:800 90px var(--h);border:6px solid var(--card)}
.frame img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}
/* about */
.two{display:grid;grid-template-columns:1fr 1fr;gap:44px}
.tl{border-left:3px solid var(--line);padding-left:22px;display:grid;gap:22px}
.tl div{position:relative}
.tl div:before{content:"";position:absolute;left:-30px;top:8px;width:13px;height:13px;border-radius:50%;background:var(--teal)}
.tl h4{font-size:19px}.tl small,.sm{color:var(--mut);font-size:15px;display:block}
.tl p{margin:4px 0 0;font-size:16px}
/* cards */
.grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(230px,1fr));gap:16px}
.card{background:var(--card);border:1px solid var(--line);border-radius:var(--r);padding:22px}
.card h3{font-size:20px;margin-bottom:6px}.card p{margin:0;font-size:16px;color:var(--mut)}
/* spotlight */
#spot{background:var(--ink);color:#e7f0f4;border-radius:36px;margin:0 12px}
:root[data-theme=dark] #spot{background:#07131f}
#spot .lead{color:#9db3c4}
.rail{display:flex;gap:18px;overflow-x:auto;scroll-snap-type:x mandatory;padding:6px 2px 18px;scrollbar-width:none}
.slide{flex:0 0 min(560px,86%);scroll-snap-align:start;background:#17364f;border:1px solid #2a4d69;border-radius:26px;padding:30px;display:flex;flex-direction:column;gap:16px}
.slide .tag{font:700 13px var(--h);color:var(--amber)}
.slide q{font:600 clamp(20px,2.4vw,25px)/1.35 var(--h);quotes:none}
.slide p{margin:0;font-size:15px;color:#9db3c4;margin-top:auto}
.slide a{color:var(--glow);font:700 14px var(--h)}
.ctl{display:flex;align-items:center;gap:10px;margin-top:6px}
.ctl button{width:42px;height:42px;border-radius:50%;border:1px solid #2a4d69;background:transparent;color:#e7f0f4;font-size:18px;cursor:pointer}
.ctl button:hover{background:var(--glow);color:#102a43}
.dots{display:flex;gap:7px;margin-left:10px}.dots i{width:9px;height:9px;border-radius:50%;background:#2a4d69;display:block}.dots i.on{background:var(--amber);width:26px;border-radius:9px}
/* pubs */
.filters{display:flex;gap:8px;flex-wrap:wrap;margin-bottom:22px}
.filters button{font:600 14px var(--h);border:1px solid var(--line);background:var(--card);color:var(--ink);padding:8px 15px;border-radius:99px;cursor:pointer}
.filters button[aria-pressed=true]{background:var(--teal);color:#fff;border-color:var(--teal)}
.yr{font:800 15px var(--h);color:var(--mut);margin:26px 0 8px}
.pub{display:grid;grid-template-columns:1fr auto;gap:4px 16px;padding:14px 0;border-top:1px solid var(--line)}
.pub a.t{font-weight:600;text-decoration:none;color:var(--ink);line-height:1.4}.pub a.t:hover{color:var(--teal)}
.pub .j{font-size:15px;color:var(--mut);grid-column:1}
.badge{font:700 12px var(--h);background:var(--amber);color:#102a43;padding:3px 10px;border-radius:99px;align-self:start;white-space:nowrap}
/* awards, talks */
.aw{display:grid;grid-template-columns:70px 1fr;gap:4px 14px;padding:12px 0;border-top:1px solid var(--line)}
.aw b{font-family:var(--h);color:var(--teal)}.aw span{display:block;color:var(--mut);font-size:15px}
.contact a.big{font:700 clamp(20px,3.4vw,34px) var(--h);word-break:break-all}
.news{border-block:1px solid var(--line);background:var(--card)}
.news .wrap{display:flex;align-items:center;gap:16px;padding-block:11px}
.news b{font:800 14px var(--h);background:var(--amber);color:#102a43;padding:4px 12px;border-radius:99px;flex:none}
.mq{overflow:hidden;flex:1;-webkit-mask-image:linear-gradient(90deg,transparent,#000 4%,#000 96%,transparent);mask-image:linear-gradient(90deg,transparent,#000 4%,#000 96%,transparent)}
.mq div{display:flex;gap:44px;width:max-content;animation:mq 50s linear infinite}
.mq:hover div,.mq:focus-within div{animation-play-state:paused}
.mq span{white-space:nowrap;font-size:15px}.mq i{font:700 13px var(--h);color:var(--teal);font-style:normal;margin-right:8px}
@keyframes mq{to{transform:translateX(-50%)}}
.card .how{font:600 13px var(--h);margin-top:12px;color:var(--teal)}
.conf{border-top:1px solid var(--line);padding:20px 0;display:grid;grid-template-columns:150px 1fr;gap:6px 22px}
.conf .d{font:700 15px var(--h);color:var(--teal)}.conf h3{font-size:20px}
.conf .m{color:var(--mut);font-size:15px}.conf .c{margin:6px 0 0;font-size:16px}
.note{margin-top:10px;padding:12px 16px;border-left:3px solid var(--glow);background:var(--card);border-radius:0 12px 12px 0;font-size:16px}
.note.ph{border:2px dashed var(--line);color:var(--mut);font-style:italic;background:transparent;border-radius:12px}
.badge.w{margin-left:8px;vertical-align:middle}
.sc{display:grid;grid-template-columns:repeat(auto-fit,minmax(300px,1fr));gap:16px}
.card a.go{display:inline-block;margin-top:12px;font:700 14px var(--h)}
footer{
  border-top: 1px solid var(--line);
  padding: 34px 0;
  text-align: center;
  color: var(--mut);
  font-size: 14px;
}
@media(max-width:800px){.conf{grid-template-columns:1fr}.hero .wrap,.two{grid-template-columns:1fr}.photo{max-width:280px;order:-1}section{padding:56px 0}nav b{display:none}}
@media(prefers-reduced-motion:reduce){.mq{overflow-x:auto}*{animation:none!important;scroll-behavior:auto!important}}

nav .wrap{max-width:1240px}.links{min-width:0}nav a{font-size:14px}nav b a{font:800 18px var(--h)}
nav a.on{color:var(--teal);box-shadow:0 2px 0 var(--teal)}
.pagehead{padding:56px 0 4px}.pagehead h1{font-size:clamp(34px,5vw,56px);font-weight:800;letter-spacing:-.02em}
.pagehead .lead{margin:12px 0 0;max-width:none}
/* Research page: justified header and card explanations */
.pagehead .lead,
.rs .card p:not(.methods){
  text-align:justify;
  text-justify:inter-word;
  hyphens:none;
  overflow-wrap:normal;
  word-break:normal;
  text-wrap:pretty;
}
@media (max-width:400px){
  .pagehead .lead,
  .rs .card p:not(.methods){font-size:15px;line-height:1.55}
}
.pagehead .wrap{max-width:1240px}
section.s{padding:36px 0}
details{background:var(--card);border:1px solid var(--line);border-radius:var(--r);margin-bottom:12px;padding:0 22px}
summary{cursor:pointer;padding:18px 0;list-style:none;display:flex;justify-content:space-between;gap:16px;align-items:flex-start}
summary::-webkit-details-marker{display:none}summary:after{content:"+";font:700 24px/1 var(--h);color:var(--teal)}
details[open] summary:after{content:"\2212"}
summary h3{font-size:20px}summary small{display:block;color:var(--mut);font-size:15px;margin-top:3px}
details .bd{border-top:1px solid var(--line);padding:14px 0 18px;font-size:16px}
details ul{margin:6px 0 0;padding-left:20px}details li{margin:4px 0}

/* Entry title and year on the same line */
.entry-info {
  flex: 1;
  min-width: 0;
}

.entry-heading {
  display: flex;
  justify-content: space-between;
  align-items: baseline;
  gap: 16px;
  width: 100%;
}

.entry-heading h3 {
  margin: 0;
  font-size: 20px;
  font-weight: 700;
  flex: 1;
}

.entry-year {
  font-family: var(--h);
  font-size: 20px;
  font-weight: 400;
  color: var(--mut);
  white-space: nowrap;
  text-align: right;
}

/* Institution and location */
.institution {
  display: block;
  margin-top: 5px;
  font-size: 15px;
  color: var(--mut);
  line-height: 1.6;
}

.location-symbol {
  font-size: 0.85em;
  margin-right: 3px;
}

.institution a {
  color: inherit;
}

/* Mobile layout */
@media (max-width: 600px) {
  .entry-heading {
    gap: 8px;
  }

  .entry-heading h3,
  .entry-year {
    font-size: 15px;
  }

  .entry-year {
    white-space: normal;
    flex-shrink: 0;
  }
}

.ga{position:relative;aspect-ratio:16/9;border-radius:14px;background:var(--bg);overflow:hidden;margin-bottom:16px;border:1px solid var(--line)}
.ga svg,.ga img{position:absolute;inset:0;width:100%;height:100%}.ga img{object-fit:contain;background:var(--card)}
.tags{display:flex;flex-wrap:wrap;gap:6px;margin-top:14px}
.tl2{font:700 13px var(--h);color:var(--mut);margin:14px 0 4px}
.lu{font:600 14px var(--h);color:var(--mut);margin-top:18px}
.fg{display:grid;gap:12px}
.fg input,.fg textarea{width:100%;font:16px var(--b);padding:12px 14px;border:1px solid var(--line);border-radius:12px;background:var(--card);color:var(--ink)}
.fg label{font:600 14px var(--h)}
.grp{font:800 18px var(--h);margin:34px 0 4px;color:var(--teal)}
.hero{position:relative;overflow:hidden}
.hero #bg{position:absolute;inset:0;width:100%;height:100%;z-index:0;pointer-events:none;-webkit-mask-image:linear-gradient(180deg,#000 70%,transparent);mask-image:linear-gradient(180deg,#000 70%,transparent)}
.hero .wrap{position:relative;z-index:1}

.research-tags {
  font: 500 14px/1.9 var(--h);
  color: var(--mut);
  margin: 12px auto 0;
  max-width: 900px;
  text-align: center;
}

.research-tags span {
  color: var(--teal);
  padding: 0 5px;
}

.hero.c .wr {
  margin-top: 26px;
}

.hero.c{padding:56px 0 30px}.hero.c .wrap{display:block;max-width:760px;text-align:center}
.hero.c .photo{max-width:230px;margin:0 auto 34px}
.hero.c .frame{font-size:64px}
.hero.c .role{font-size:clamp(17px,2.4vw,22px)}
.hero.c .wr {
  text-align: justify;
  margin-top: 26px;
}

.hero.c .wr p {
  text-align: justify;
  text-justify: inter-word;
  hyphens: none;
}

.hero.c .btns{justify-content:center}
#dock{position:fixed;top:72px;right:16px;z-index:8;width:54px;height:54px;border-radius:50%;overflow:hidden;border:3px solid var(--card);box-shadow:0 8px 20px -8px rgba(0,0,0,.5);background:linear-gradient(135deg,var(--teal),var(--ink));color:#fff;font:800 18px/48px var(--h);text-align:center;text-decoration:none;opacity:0;transform:translateY(-10px) scale(.9);pointer-events:none;transition:.3s}
#dock.on{opacity:1;transform:none;pointer-events:auto}
#dock img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}
.board{display:grid;grid-template-columns:repeat(auto-fill,minmax(250px,1fr));gap:22px;margin-top:20px}
.pin{position:relative;background:var(--card);border:1px solid var(--line);border-radius:var(--r);padding:22px 20px 20px;box-shadow:0 8px 20px -12px rgba(16,42,67,.4)}
.pin:before{content:"";position:absolute;top:-6px;left:50%;width:12px;height:12px;margin-left:-6px;border-radius:50%;background:var(--amber);box-shadow:0 1px 3px rgba(0,0,0,.35);z-index:2}
.pin img{display:block;width:calc(100% + 40px);margin:-22px -20px 14px;aspect-ratio:16/9;object-fit:cover;border-radius:var(--r) var(--r) 0 0}
.pin time{font:700 13px var(--h);color:var(--teal)}.pin p{margin:6px 0 0;font-size:16px}.pin a{font:700 14px var(--h)}
.soc{display:flex;gap:12px;margin-top:24px}
.soc a{width:46px;height:46px;border-radius:50%;display:grid;place-items:center;border:1px solid var(--line);background:var(--card);color:var(--ink);transition:.2s}
.soc a:hover{background:var(--teal);color:#fff;border-color:var(--teal)}.soc svg{width:21px;height:21px;fill:currentColor}
#info{position:fixed;right:18px;bottom:18px;z-index:20}
#info button{width:46px;height:46px;border-radius:50%;border:0;background:var(--ink);color:var(--bg);font:800 21px var(--h);cursor:pointer;box-shadow:0 8px 22px -8px rgba(0,0,0,.55)}
#info .pop{position:absolute;right:0;bottom:58px;width:240px;background:var(--card);color:var(--ink);border:1px solid var(--line);border-radius:16px;padding:16px 18px;box-shadow:0 14px 34px -12px rgba(0,0,0,.45);display:none}
#info.open .pop{display:block}.pop b{font:800 15px var(--h)}.pop p{margin:6px 0 0;font-size:15px}.pop small{color:var(--mut)}

summary{align-items:center}summary>div{flex:1}
.lg{flex:none;width:58px;height:58px;border-radius:14px;background:#fff;border:1px solid var(--line);display:grid;place-items:center;font:800 13px var(--h);color:#102a43;position:relative;overflow:hidden}
.lg img{position:absolute;inset:0;width:100%;height:100%;object-fit:contain;padding:6px;background:#fff}

nav .soon{font:500 14px var(--h);color:var(--mut);opacity:.5;cursor:default;white-space:nowrap}

#mn{display:flex;align-items:center;gap:9px;height:36px;padding:0 15px;border-radius:99px;border:1px solid var(--line);background:var(--card);color:var(--ink);font:700 14px var(--h);cursor:pointer}
#mn:hover,#mn[aria-expanded=true]{border-color:var(--teal);color:var(--teal)}
nav{background:color-mix(in srgb,var(--bg) 94%,transparent)}
.plist{position:absolute;right:18px;top:calc(100% + 8px);min-width:270px;background:var(--card);border:1px solid var(--line);border-radius:16px;padding:8px;box-shadow:0 18px 40px -16px rgba(0,0,0,.45)}
.plist[hidden]{display:none}
.plist a,.plist span{display:block;padding:11px 14px;border-radius:10px;font:600 15px var(--h);color:var(--ink);text-decoration:none;white-space:nowrap;opacity:1}
.plist a:hover{background:var(--bg)}.plist a.on{color:var(--teal);background:var(--bg)}.plist .soon{color:var(--mut);opacity:.55;cursor:default}
@media(max-width:800px){nav b{display:block}}
#dock{display:none!important}
.plist a.on{box-shadow:none}

nav:not(.sc) #mn{display:none}
nav.sc .links{display:none}
@media(max-width:1100px){nav .links{display:none}nav:not(.sc) #mn{display:flex}}
/* the bar must be sticky on its wrapper (a sticky child cannot leave its own parent) */
#nav{position:sticky;top:0;z-index:30}
nav{position:relative;top:auto}
nav{display:block}nav .wrap{width:100%;box-sizing:border-box}
nav.sc{background:var(--bg);box-shadow:0 6px 18px -14px rgba(0,0,0,.45)}

.board{display:flex;grid-template-columns:none;gap:22px;overflow-x:auto;scroll-snap-type:x mandatory;scrollbar-width:none;padding:16px 2px 20px;margin-top:6px;cursor:grab;overscroll-behavior-x:contain}
.board::-webkit-scrollbar{display:none}.board.dr{cursor:grabbing;user-select:none}
.board .pin{flex:0 0 calc((100% - 44px)/3);min-width:0;scroll-snap-align:none}
.board .pin:nth-child(3n+1){scroll-snap-align:start}
@media(max-width:900px){.board .pin{flex-basis:calc((100% - 22px)/2)}.board .pin:nth-child(n){scroll-snap-align:none}.board .pin:nth-child(2n+1){scroll-snap-align:start}}
@media(max-width:560px){.board .pin{flex-basis:86%}.board .pin:nth-child(n){scroll-snap-align:start}}
.nc{display:flex;align-items:center;justify-content:center;gap:14px;margin-top:4px}
.nc button{width:42px;height:42px;border-radius:50%;border:1px solid var(--line);background:var(--card);color:var(--ink);font-size:18px;cursor:pointer}
.nc button:hover:not(:disabled){background:var(--teal);color:#fff;border-color:var(--teal)}.nc button:disabled{opacity:.35;cursor:default}
.nd{display:flex;gap:8px}.nd i{width:9px;height:9px;border-radius:50%;background:var(--line);display:block;transition:.25s}.nd i.on{background:var(--teal);width:26px;border-radius:9px}

/* research interests cards (landing page) */
.eyebrow{font:700 13px var(--h);letter-spacing:.16em;text-transform:uppercase;color:var(--teal);margin-bottom:8px}
.ri{display:grid;grid-template-columns:repeat(auto-fit,minmax(235px,1fr));gap:20px;margin-top:26px}
.rc{background:var(--card);border:1px solid var(--line);border-radius:26px;overflow:hidden;display:flex;flex-direction:column;transition:transform .25s,box-shadow .25s}
.rc:hover{transform:translateY(-3px);box-shadow:0 18px 36px -22px rgba(16,42,67,.55)}
.rp{position:relative;aspect-ratio:3/2;background:color-mix(in srgb,var(--teal) 11%,var(--card))}
.rp svg,.rp img{position:absolute;inset:0;width:100%;height:100%}.rp img{object-fit:cover}
.rc h3{font-size:20px;line-height:1.2;margin:22px 24px 10px}
.rc p{margin:0 24px 26px;font-size:15.5px;line-height:1.6;color:var(--mut)}

@media (max-width:600px){
  .wrap{padding:0 16px}
  .rs .card{padding:18px 16px}
  .pagehead .lead,
  .rs .card p:not(.methods),
  .hero.c .wr p{font-size:16px;line-height:1.6}
}
/* Research page text: black in light mode, white in dark mode */
.rs .card p,
.pagehead .lead{
  color:#000;
}
:root[data-theme=dark] .rs .card p,
:root[data-theme=dark] .pagehead .lead{
  color:#fff;
} .rs .card p.methods{color:var(--mut)}

/* ===== Typography: Newsreader for headings, Inter for interface text =====
   To try another heading font, change --d at the top of this file
   and the matching family in each page's Google Fonts link. */
h1,h2,h3,h4{font-weight:600;letter-spacing:-.005em}
h1,h2,.hero h1,.pagehead h1{font-weight:500;letter-spacing:-.01em}
nav b a{font-family:var(--d)!important;font-weight:600!important;font-size:20px!important;letter-spacing:-.01em}

/* logo before the name in the navigation bar */
nav b{display:flex;align-items:center}
nav b a.brand{display:inline-flex;align-items:center;gap:12px;text-decoration:none;line-height:1}
:root[data-theme=dark] nav b a.brand img{box-shadow:0 0 0 1px var(--line)}
nav b a.brand img{width:30px;height:30px;flex:none;border-radius:7px;display:block}
/* the name has tails (g, j) below the line, so its box sits low; nudge the letters to the logo's centre */
nav b a.brand .nm{position:relative;top:2px}
@media(max-width:800px){nav b{display:flex!important}}
