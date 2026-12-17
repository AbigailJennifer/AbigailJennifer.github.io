/* ===========================================================================
   Comments and likes for blog posts.
   - readers give a name and a comment; an email is optional and only you can see it
   - the only reaction is a thumbs-up like (on the post and on each comment)
   - new comments appear immediately (no approval); the commenter sees a short thank-you
     that fades away after a few seconds
   - readers can reply to a comment (shown indented under it), and the person who wrote a comment
     can add to it later from the same browser (shown inside the comment with its date).
     Replies and additions are saved as new entries; nothing already posted is ever changed.
   Until you paste your Firebase details below, it runs in PREVIEW MODE: everything is kept in the
   visitor's own browser, so you can see and try the layout before setting anything up.
   =========================================================================== */

/* Firebase console > Project settings (gear icon) > General > Your apps > Web app > "SDK setup and configuration" > Config.
   Paste your four values between the quotes. These values are safe to be public; your Firestore rules protect the data. */
const FIREBASE_CONFIG = {
  apiKey: "AIzaSyAUGWH1TA8xaVrJ29BjW4dkzWnjavj7DVw",
  authDomain: "abigail-blog.firebaseapp.com",
  projectId: "abigail-blog",
  storageBucket: "abigail-blog.firebasestorage.app",
  messagingSenderId: "1037631465956",
  appId: "1:1037631465956:web:30e844ca6a94838395fff1"
};

const LIVE = !!FIREBASE_CONFIG.projectId, FB = '10.12.2', cdn = f => `https://www.gstatic.com/firebasejs/${FB}/${f}.js`;
const THUMB = '<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path fill="currentColor" d="M1 21h4V9H1v12zm22-11c0-1.1-.9-2-2-2h-6.31l.95-4.57.03-.32c0-.41-.17-.79-.44-1.06L14.17 1 7.59 7.59C7.22 7.95 7 8.45 7 9v10c0 1.1.9 2 2 2h9c.83 0 1.54-.5 1.84-1.22l3.02-7.05c.09-.23.14-.47.14-.73v-2z"/></svg>';

/* how long the thank-you stays visible (milliseconds) */
const THANKS_MS = 30000;

/* ---------- preview mode: everything stays in this browser ---------- */
const ls = (k, d) => { try { return JSON.parse(localStorage.getItem(k)) ?? d } catch (e) { return d } };
const sv = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)) } catch (e) {} };
const demo = {
  preview: true,
  uid: 'local',
  async list(post) { return ls('cm:comments', []).filter(c => c.post === post) },
  async add(post, c) { const a = ls('cm:comments', []); const x = { id: 'c' + Date.now(), post, name: c.name, text: c.text, t: Date.now(), uid: 'local' }; if (c.parentId) x.parentId = c.parentId; if (c.replyTo) x.replyTo = c.replyTo; if (c.addTo) x.addTo = c.addTo; a.push(x); sv('cm:comments', a); return true },
  async count(t) { return (ls('cm:likes', {})[t] || 0) },
  async liked(t) { return !!ls('cm:mine', {})[t] },
  async setLike(t, on) { const l = ls('cm:likes', {}), m = ls('cm:mine', {}); l[t] = Math.max(0, (l[t] || 0) + (on ? 1 : -1)); if (on) m[t] = 1; else delete m[t]; sv('cm:likes', l); sv('cm:mine', m) }
};

/* ---------- live mode: Firebase (Firestore for data, anonymous sign-in so each visitor can like once) ---------- */
let backendP;
function backend() {
  if (!LIVE) return Promise.resolve(demo);
  return backendP ||= (async () => {
    const [app, fs, au] = await Promise.all([import(cdn('firebase-app')), import(cdn('firebase-firestore')), import(cdn('firebase-auth'))]);
    const a = app.initializeApp(FIREBASE_CONFIG), db = fs.getFirestore(a), auth = au.getAuth(a);
    let uid = null;
    const ready = new Promise(r => { au.onAuthStateChanged(auth, u => { if (u) { uid = u.uid; r() } }); setTimeout(r, 7000) });
    au.signInAnonymously(auth).catch(() => {});
    return {
      async list(post) {
        const s = await fs.getDocs(fs.query(fs.collection(db, 'comments'), fs.where('post', '==', post), fs.where('approved', '==', true)));
        return s.docs.map(d => { const x = d.data(); return { id: d.id, post: x.post, name: x.name, text: x.text, t: x.createdAt?.toMillis?.() || 0, uid: x.uid || null, parentId: x.parentId || null, replyTo: x.replyTo || null, addTo: x.addTo || null } }).sort((p, q) => p.t - q.t)
      },
      async add(post, c) {
        /* approved: true = published straight away. To bring moderation back, set it to false and return false below. */
        await ready;
        const doc = { post, name: c.name, text: c.text, createdAt: fs.serverTimestamp(), approved: true };
        if (uid) doc.uid = uid;                 // lets the same browser add to its own comment later
        if (c.parentId) doc.parentId = c.parentId; // a reply: the thread it belongs to
        if (c.replyTo) doc.replyTo = c.replyTo;    // a reply: the comment or reply it answers
        if (c.addTo) doc.addTo = c.addTo;          // an addition: the comment it extends
        await fs.addDoc(fs.collection(db, 'comments'), doc);
        if (c.email) await fs.addDoc(fs.collection(db, 'emails'), { post, name: c.name, email: c.email, createdAt: fs.serverTimestamp() });
        return true   // true = shows straight away
      },
      get uid() { return uid },
      async count(t) { return (await fs.getCountFromServer(fs.query(fs.collection(db, 'likes'), fs.where('target', '==', t)))).data().count },
      async liked(t) { await ready; return !!uid && (await fs.getDoc(fs.doc(db, 'likes', t + '_' + uid))).exists() },
      async setLike(t, on) { await ready; if (!uid) throw new Error('no user'); const r = fs.doc(db, 'likes', t + '_' + uid); on ? await fs.setDoc(r, { target: t, uid }) : await fs.deleteDoc(r) }
    };
  })();
}

/* ---------- look (uses the site's colours, so dark mode works too) ---------- */
function style() {
  if (document.getElementById('cm-style')) return;
  const s = document.createElement('style'); s.id = 'cm-style';
  s.textContent = `
.cm{margin:18px 0 0;border-top:2px solid var(--line);padding-top:18px;font-family:var(--b,Georgia,serif)}
.cm *{box-sizing:border-box}
.cm-top{margin:0 0 6px}
.cm-lk{display:flex;justify-content:space-between;align-items:center;gap:10px 16px;flex-wrap:wrap;color:var(--mut);font-size:15px;padding:6px 0 2px}
.cm-q{display:block;font:800 22px var(--h,sans-serif);color:var(--ink)}.cm-s{display:block;color:var(--mut);font-size:15px;margin-top:2px}
.cm-like{display:inline-flex;align-items:center;gap:8px;border:1px solid var(--line);background:var(--bg);color:var(--ink);border-radius:99px;padding:8px 16px;font:700 15px var(--h,sans-serif);cursor:pointer;transition:.2s}
.cm-like:hover{border-color:var(--teal);color:var(--teal)}
.cm-like[aria-pressed=true]{background:var(--teal);border-color:var(--teal);color:#fff}
.cm-like.sm{padding:4px 11px;font-size:13px}.cm-like.sm svg{width:15px;height:15px}
.cm-like:disabled{opacity:.55;cursor:default}
.cm-c{display:grid;grid-template-columns:42px 1fr;gap:4px 14px;padding:14px 0;border-top:1px solid var(--line)}
.cm-c:first-of-type{border-top:0}
.cm-list{margin:0}
.cm-av{width:42px;height:42px;border-radius:50%;background:color-mix(in srgb,var(--teal) 16%,var(--card));color:var(--teal);display:grid;place-items:center;font:800 17px var(--h,sans-serif)}
.cm-n{font:800 16px var(--h,sans-serif);color:var(--ink)}.cm-d{font:500 14px var(--h,sans-serif);color:var(--mut);margin-left:10px}
.cm-t{margin:6px 0 0;white-space:pre-wrap;overflow-wrap:anywhere;font-size:17px;line-height:1.6}
.cm-empty{color:var(--mut);font-style:italic;padding:10px 0 4px}
.cm-f{display:grid;gap:10px;background:var(--card);border:1px solid var(--line);border-radius:16px;padding:16px 18px;margin-top:12px}
.cm-f h4{font:800 18px var(--h,sans-serif);margin:0}
.cm-f label{display:block;font:700 14px var(--h,sans-serif);margin-bottom:4px}.cm-f label i{font-weight:500;color:var(--mut);font-style:normal}
.cm-f input,.cm-f textarea{width:100%;font:16px var(--b,serif);padding:9px 12px;border:1px solid var(--line);border-radius:10px;background:var(--bg);color:var(--ink)}
.cm-f textarea{min-height:84px;resize:vertical}
.cm-f .hint{font-size:13.5px;color:var(--mut);margin-top:3px}
.cm-f button[type=submit]{justify-self:start;border:0;border-radius:99px;background:var(--ink);color:var(--bg);font:700 15px var(--h,sans-serif);padding:10px 22px;cursor:pointer}
.cm-f button[type=submit]:disabled{opacity:.6;cursor:default}
.cm-hp{position:absolute!important;left:-9999px!important;height:0;overflow:hidden}
.cm-msg{font:600 15px var(--h,sans-serif);color:var(--teal);min-height:1.2em;transition:opacity .6s}.cm-msg.err{color:#c2410c}.cm-msg.cm-fade{opacity:0}
.cm-to{font:600 13px var(--h,sans-serif);color:var(--teal);margin-left:10px;white-space:nowrap}
.cm-acts{display:flex;gap:16px;margin-top:6px}
.cm-act{border:0;background:none;padding:2px 0;font:600 13.5px var(--h,sans-serif);color:var(--teal);cursor:pointer}
.cm-act:hover{text-decoration:underline}
.cm-add{margin:10px 0 0;padding:8px 0 0 12px;border-left:3px solid color-mix(in srgb,var(--amber) 60%,var(--line))}
.cm-add .cm-ad{display:block;font:600 12.5px var(--h,sans-serif);color:var(--mut)}
.cm-add p{margin:2px 0 0;white-space:pre-wrap;overflow-wrap:anywhere;font-size:16.5px;line-height:1.6}
.cm-reps{margin:6px 0 0;padding-left:16px;border-left:2px solid var(--line)}
.cm-reps .cm-c{grid-template-columns:34px 1fr;padding:12px 0}
.cm-reps .cm-av{width:34px;height:34px;font-size:14px}
.cm-reps .cm-c:first-child{border-top:0}
.cm-mini{display:grid;gap:8px;margin-top:10px;padding:12px 14px;background:var(--card);border:1px solid var(--line);border-radius:12px}
.cm-mini input,.cm-mini textarea{width:100%;font:16px var(--b,serif);padding:8px 11px;border:1px solid var(--line);border-radius:9px;background:var(--bg);color:var(--ink)}
.cm-mini textarea{min-height:70px;resize:vertical}
.cm-mini .row{display:flex;gap:10px;align-items:center;flex-wrap:wrap}
.cm-mini button{border:0;border-radius:99px;background:var(--ink);color:var(--bg);font:700 14px var(--h,sans-serif);padding:8px 18px;cursor:pointer}
.cm-mini button.cancel{background:none;color:var(--mut);padding:8px 6px}
.cm-mini button:disabled{opacity:.6;cursor:default}
.cm-mini .cm-msg{font-size:14px}
.cm-pv{font:600 13px var(--h,sans-serif);color:var(--mut);background:color-mix(in srgb,var(--amber) 22%,var(--card));border-radius:10px;padding:8px 12px;margin-top:14px}`;
  document.head.append(s);
}

/* ---------- the widget ---------- */
const dt = t => t ? new Date(t).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' }) : '';
function like(b, target, be) {
  b.className = 'cm-like' + (b.dataset.sm ? ' sm' : ''); b.type = 'button'; b.setAttribute('aria-pressed', 'false');
  b.innerHTML = THUMB + '<span>0</span>'; const n = b.querySelector('span'); let on = false, c = 0, busy = false;
  const paint = () => { b.setAttribute('aria-pressed', on); n.textContent = c; b.title = on ? 'Remove my like' : 'Like' };
  Promise.all([be.count(target), be.liked(target)]).then(r => { c = r[0]; on = r[1]; paint() }).catch(() => { b.disabled = true; b.title = 'Likes are not available right now' });
  b.onclick = async () => { if (busy) return; busy = true; const was = on; on = !on; c += on ? 1 : -1; paint(); try { await be.setLike(target, on) } catch (e) { on = was; c += on ? 1 : -1; paint() } busy = false };
}
export async function mountComments(el, postId) {
  const post = String(postId).replace(/[\/\s]+/g, '-'); style();
  let be;
  try { be = await backend() }
  catch (e) { console.error('Comments: could not start', e); el.className = 'cm'; el.innerHTML = '<div class="cm-empty">Comments are not available right now. Please check back soon.</div>'; return }
  el.classList.add('cm');
  el.innerHTML = `<div class="cm-top"><b class="cm-q">Share Your Perspectives</b><span class="cm-s">An open space for thoughts and discussion.</span></div>
<div class="cm-lk"><span>If you found this read worthwhile, you’re welcome to leave a like.</span><button data-t="post"></button></div>
<div class="cm-list"></div>
<form class="cm-f" novalidate><h4>Leave a comment</h4>
<div><label for="cmn-${post}">Name</label><input id="cmn-${post}" name="name" maxlength="80" autocomplete="name" required></div>
<div><label for="cme-${post}">Email <i>(optional)</i></label><input id="cme-${post}" name="email" type="email" maxlength="200" autocomplete="email"><div class="hint">Never shown on this site. Only I can see it, so I can write back to you.</div></div>
<div><label for="cmt-${post}">Comment</label><textarea id="cmt-${post}" name="text" maxlength="3000" required></textarea></div>
<input class="cm-hp" name="website" tabindex="-1" autocomplete="off" aria-hidden="true">
<button type="submit">Post comment</button><div class="cm-msg" role="status"></div></form>${be.preview ? '<div class="cm-pv">Preview mode: comments and likes are stored only in this browser until Firebase is connected.</div>' : ''}`;
  like(el.querySelector('[data-t=post]'), 'post:' + post, be);
  const list = el.querySelector('.cm-list');
  const mine = c => !!c.uid && c.uid === be.uid;
  const savedName = () => ls('cm:name', '');
  async function render() {
    let cs = []; try { cs = await be.list(post) } catch (e) { list.innerHTML = '<div class="cm-empty">Comments could not be loaded right now.</div>'; return }
    const byId = {}; cs.forEach(c => byId[c.id] = c);
    const adds = {}, reps = {}, top = [];
    cs.forEach(c => {
      if (c.addTo && byId[c.addTo]) (adds[c.addTo] ||= []).push(c);
      else if (c.parentId && byId[c.parentId]) { const root = byId[c.parentId].parentId && byId[byId[c.parentId].parentId] ? byId[c.parentId].parentId : c.parentId; (reps[root] ||= []).push(c) }
      else top.push(c);   // older comments (and anything whose parent is missing) stay at the top level
    });
    list.innerHTML = top.length ? '' : '<div class="cm-empty">No comments yet. Be the first to share a thought.</div>';
    const card = (c, rootId) => {
      const row = document.createElement('div'); row.className = 'cm-c'; row.id = 'comment-' + c.id;
      const av = document.createElement('div'); av.className = 'cm-av'; av.textContent = (c.name || '?').trim().charAt(0).toUpperCase();
      const body = document.createElement('div'), head = document.createElement('div'), nm = document.createElement('span'), d = document.createElement('span'), tx = document.createElement('p');
      nm.className = 'cm-n'; nm.textContent = c.name; d.className = 'cm-d'; d.textContent = dt(c.t); tx.className = 'cm-t'; tx.textContent = c.text;
      head.append(nm, d);
      const to = byId[c.replyTo] || (c.parentId ? byId[c.parentId] : null);
      if (rootId !== c.id && to) { const t = document.createElement('span'); t.className = 'cm-to'; t.textContent = '↪ to ' + (to.name || 'comment'); head.append(t) }
      body.append(head, tx);
      (adds[c.id] || []).forEach(a => {
        const box = document.createElement('div'), when = document.createElement('span'), p = document.createElement('p');
        box.className = 'cm-add'; when.className = 'cm-ad'; when.textContent = 'Added ' + dt(a.t); p.textContent = a.text; box.append(when, p); body.append(box);
      });
      const acts = document.createElement('div'); acts.className = 'cm-acts';
      const rb = document.createElement('button'); rb.type = 'button'; rb.className = 'cm-act'; rb.textContent = 'Reply';
      rb.onclick = () => openMini(body, 'reply', rootId, c);   // replies always join the thread of the top-level comment
      acts.append(rb);
      if (mine(c)) { const ab = document.createElement('button'); ab.type = 'button'; ab.className = 'cm-act'; ab.textContent = 'Add to my comment'; ab.onclick = () => openMini(body, 'add', c.id, c); acts.append(ab) }
      body.append(acts);
      row.append(av, body);
      return row;
    };
    top.forEach(c => {
      const row = card(c, c.id); list.append(row);
      if (reps[c.id]) { const r = document.createElement('div'); r.className = 'cm-reps'; reps[c.id].forEach(x => r.append(card(x, c.id))); row.lastChild.append(r) }
    });
  }

  /* a small form under a comment, for a reply or an addition */
  function openMini(body, kind, targetId, c) {
    const open = body.querySelector(':scope > .cm-mini'); if (open) { open.remove(); if (open.dataset.kind === kind) return }
    const m = document.createElement('form'); m.className = 'cm-mini'; m.dataset.kind = kind; m.noValidate = true;
    m.innerHTML = (kind === 'reply' ? '<input name="name" maxlength="80" autocomplete="name" placeholder="Your name" required>' : '') +
      '<textarea name="text" maxlength="3000" required placeholder="' + (kind === 'reply' ? 'Your reply to ' + (c.name || 'this comment').replace(/"/g, '') : 'What would you like to add?') + '"></textarea>' +
      '<input class="cm-hp" name="website" tabindex="-1" autocomplete="off" aria-hidden="true">' +
      '<div class="row"><button type="submit">' + (kind === 'reply' ? 'Post reply' : 'Add to comment') + '</button><button type="button" class="cancel">Cancel</button><span class="cm-msg" role="status"></span></div>';
    const acts = body.querySelector(':scope > .cm-acts'); acts.after(m);
    const F = n => m.elements.namedItem(n);
    if (kind === 'reply') F('name').value = savedName();
    (kind === 'reply' && !F('name').value ? F('name') : F('text')).focus();
    m.querySelector('.cancel').onclick = () => m.remove();
    const out = m.querySelector('.cm-msg'), btn = m.querySelector('[type=submit]');
    const tell = (t, e) => { out.textContent = t; out.className = 'cm-msg' + (e ? ' err' : '') };
    m.onsubmit = async e => {
      e.preventDefault();
      const name = kind === 'reply' ? (F('name').value || '').trim() : c.name, text = (F('text').value || '').trim();
      if (!name || !text) return tell(kind === 'reply' ? 'Please add your name and a reply.' : 'Please write what you would like to add.', 1);
      if (F('website').value) { m.remove(); return say(THANKS, 0, 1) }
      if (Date.now() - +(ls('cm:last', 0)) < 20000) return tell('Please wait a few seconds before posting again.', 1);
      btn.disabled = true; tell('Sending…');
      try {
        await be.add(post, kind === 'reply' ? { name, text, parentId: targetId, replyTo: c.id } : { name, text, addTo: targetId });
        sv('cm:last', Date.now()); if (kind === 'reply') sv('cm:name', name);
        await render();
        const host = list.querySelector('#comment-' + CSS.escape(kind === 'reply' ? targetId : c.id) + ' > div'), note = document.createElement('div');
        note.className = 'cm-msg'; note.setAttribute('role', 'status'); note.style.marginTop = '6px';
        note.textContent = kind === 'reply' ? 'Thank you for your reply!' : 'Your addition has been posted.';
        if (host) { host.append(note); setTimeout(() => { note.classList.add('cm-fade'); setTimeout(() => note.remove(), 600) }, THANKS_MS) }
        else say(note.textContent, 0, 1);
      } catch (err) { console.error('Comments:', err); btn.disabled = false; tell('Sorry, that did not go through. Please try again in a moment.', 1) }
    };
  }
  render();

  const f = el.querySelector('form'), msg = el.querySelector('.cm-msg');
  let hideTimer, clearTimer;
  /* say(text, isError, fadeAway): errors stay until the next action; the thank-you fades after THANKS_MS */
  const say = (t, e, fade) => {
    clearTimeout(hideTimer); clearTimeout(clearTimer);
    msg.textContent = t; msg.className = 'cm-msg' + (e ? ' err' : '');
    if (fade) {
      hideTimer = setTimeout(() => {
        msg.classList.add('cm-fade');
        clearTimer = setTimeout(() => { msg.textContent = ''; msg.className = 'cm-msg' }, 600);
      }, THANKS_MS);
    }
  };
  const THANKS = 'Thank you for your comment!';

  f.addEventListener('submit', async e => {
    e.preventDefault(); const v = Object.fromEntries(new FormData(f)), name = (v.name || '').trim(), text = (v.text || '').trim(), email = (v.email || '').trim();
    if (!name || !text) return say('Please add your name and a comment.', 1);
    if (email && !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) return say('That email address does not look right. You can also leave it empty.', 1);
    if (v.website) return say(THANKS, 0, 1);   // hidden field filled in = bot; look the same, save nothing
    const last = +(ls('cm:last', 0)); if (Date.now() - last < 20000) return say('Please wait a few seconds before posting again.', 1);
    const btn = f.querySelector('[type=submit]'); btn.disabled = true; say('Sending…');
    try {
      await be.add(post, { name, email, text });
      sv('cm:last', Date.now()); sv('cm:name', name); f.reset();
      say(THANKS, 0, 1);
      render();
    }
    catch (err) { say('Sorry, that did not go through. Please try again in a moment.', 1) }
    btn.disabled = false
  })
}
/* any element written as <div data-comments="post-name"></div> is filled in automatically */
document.querySelectorAll('[data-comments]').forEach(el => mountComments(el, el.dataset.comments));
