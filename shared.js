// Thinking Smart Workshop — shared.js
// All pages include this file. index.html has overview-grid; chapter pages do not.

const CHAPTERS = [
  { ch:"1", en:{title:"The Thinking Revolution",         sub:"Why Smart Problem-Solving Matters",          tool:"6 Pillars · PS Cycle"},    bm:{title:"Revolusi Pemikiran",                   sub:"Mengapa Penyelesaian Masalah Pintar Penting",   tool:"6 Teras · Kitaran PS"} },
  { ch:"2", en:{title:"Defining the Problem",             sub:"The Art of Problem Framing",                 tool:"5W1H Framework"},          bm:{title:"Mendefinisikan Masalah",               sub:"Seni Pembingkaian Masalah",                     tool:"Rangka Kerja 5W1H"} },
  { ch:"3", en:{title:"Root Cause Analysis",              sub:"Dig Deeper — Find What Actually Went Wrong", tool:"5 Whys · Fishbone"},       bm:{title:"Analisis Punca Akar",                  sub:"Gali Lebih Dalam — Cari Punca Sebenar",         tool:"5 Sebab · Fishbone"} },
  { ch:"4", en:{title:"Creative Ideation",                sub:"Generate Breakthrough Solutions",            tool:"SCAMPER · Reverse Brain"}, bm:{title:"Ideasi Kreatif",                       sub:"Jana Penyelesaian Terobosan",                   tool:"SCAMPER · Otak Terbalik"} },
  { ch:"5", en:{title:"Evaluating Solutions",             sub:"Choose the Right Option with Evidence",      tool:"Impact Grid · W. Matrix"}, bm:{title:"Menilai Penyelesaian",                 sub:"Pilih Pilihan Yang Betul dengan Bukti",         tool:"Grid Impak · M. Berwajaran"} },
  { ch:"6", en:{title:"Communicating Solutions",          sub:"SCR Framework for Executive Audiences",      tool:"SCR Framework"},           bm:{title:"Berkomunikasi Penyelesaian",            sub:"Rangka Kerja SCR untuk Khalayak Eksekutif",     tool:"Rangka Kerja SCR"} },
  { ch:"7", en:{title:"Building a Thinking Smart Culture",sub:"From Individual to Institutional",           tool:"70-20-10 Model"},          bm:{title:"Membina Budaya Pemikiran Pintar",       sub:"Dari Kecemerlangan Individu ke Keupayaan Institusi", tool:"Model 70-20-10"} }
];

// ── LANGUAGE TOGGLE ───────────────────────────────────────────────────────
function getLang() { return document.documentElement.lang || 'en'; }

function setLang(lang) {
  document.documentElement.lang = lang;
  localStorage.setItem('ts_lang', lang);
  const enBtn = document.getElementById('lt-en');
  const bmBtn = document.getElementById('lt-bm');
  if (enBtn) enBtn.classList.toggle('active', lang === 'en');
  if (bmBtn) bmBtn.classList.toggle('active', lang === 'bm');
  // Update select options (spans don't work inside <option>)
  const genderSel = document.getElementById('rf-gender');
  if (genderSel) {
    genderSel.options[0].text = lang === 'bm' ? '— Pilih —' : '— Select —';
    genderSel.options[1].text = lang === 'bm' ? 'Lelaki' : 'Male';
    genderSel.options[2].text = lang === 'bm' ? 'Perempuan' : 'Female';
  }
  renderContent();
}

function initLang() {
  const lang = localStorage.getItem('ts_lang') || 'en';
  setLang(lang);
}

function renderContent() {
  const lang = getLang();

  // Build overview grid — only on index.html
  const grid = document.getElementById('overview-grid');
  if (grid) {
    grid.innerHTML = '';
    CHAPTERS.forEach(c => {
      const d = c[lang];
      const card = document.createElement('div');
      card.className = 'overview-card';
      card.innerHTML = `<div class="oc-num">${lang==='bm'?'Bab':'Chapter'} ${c.ch}</div><div class="oc-title">${d.title}</div><div class="oc-sub">${d.sub}</div><div class="oc-tagline">${d.tool}</div><div class="oc-arrow">${lang==='bm'?'→ Lihat bab':'→ View chapter'}</div>`;
      card.addEventListener('click', () => switchChapter(c.ch));
      grid.appendChild(card);
    });
  }

  // Build progress bar — present on all pages
  const cpGrid = document.getElementById('cp-grid');
  if (cpGrid) {
    cpGrid.innerHTML = '';
    CHAPTERS.forEach(c => {
      const d = c[lang];
      const cell = document.createElement('div');
      cell.className = 'cp-cell';
      cell.id = 'cp-' + c.ch;
      cell.innerHTML = `<div class="cpn">${lang==='bm'?'Bab':'Ch'} ${c.ch}</div><div class="cpt">${d.title.split(' ').slice(0,4).join(' ')}</div>`;
      cell.addEventListener('click', () => switchChapter(c.ch));
      cpGrid.appendChild(cell);
    });
  }

  restoreCompletions();

  // Re-mark current chapter active after re-render
  if (typeof THIS_CHAPTER !== 'undefined' && THIS_CHAPTER) {
    const cpCell = document.getElementById('cp-' + THIS_CHAPTER);
    if (cpCell) cpCell.classList.add('active-ch');
  }
}

// ── NAVIGATION ────────────────────────────────────────────────────────────
function switchChapter(ch) {
  if (ch === 'home') {
    window.location.href = 'index.html';
  } else {
    window.location.href = 'chapter-' + ch + '.html';
  }
}

// ── LMS TRACKING ─────────────────────────────────────────────────────────
// Replace https://script.google.com/macros/s/AKfycbxpVhFHKNlaEeFlPo7TC5X2EOjXA0oGrLJGRXVwTjqU0242rpFjonT0QgIzOnQ9cU7s/exec with your Apps Script deployment URL
const GAS_URL = 'https://script.google.com/macros/s/AKfycbxpVhFHKNlaEeFlPo7TC5X2EOjXA0oGrLJGRXVwTjqU0242rpFjonT0QgIzOnQ9cU7s/exec';
const LS_KEY  = 'ts_workshop_participant';
let _profile  = null;

function tsPost(payload) {
  if (!GAS_URL.startsWith('https://')) return; // skip until GAS URL configured
  try { fetch(GAS_URL, { method:'POST', mode:'no-cors',
    headers:{'Content-Type':'application/json'}, body:JSON.stringify(payload) }); } catch(e) {}
}

function loadProfile() {
  try { return JSON.parse(localStorage.getItem(LS_KEY) || 'null'); } catch(e) { return null; }
}

function showChip(p) {
  const initials = p.name.trim().split(/\s+/).map(w=>w[0]).join('').slice(0,2).toUpperCase();
  document.getElementById('pc-avatar').textContent = initials;
  document.getElementById('pc-name').textContent   = p.name.split(/\s+/).slice(0,2).join(' ');
  document.getElementById('pc-id').textContent     = p.staff_id.toUpperCase();
  document.getElementById('pc-chip').classList.add('show');
}

function handleRegister(e) {
  e.preventDefault();
  const p = {
    name:        document.getElementById('rf-name').value.trim(),
    staff_id:    document.getElementById('rf-id').value.trim().toUpperCase(),
    email:       document.getElementById('rf-email').value.trim().toLowerCase(),
    gender:      document.getElementById('rf-gender').value,
    institution: document.getElementById('rf-institution').value.trim(),
    department:  document.getElementById('rf-dept').value.trim(),
    registered_at: new Date().toISOString()
  };
  localStorage.setItem(LS_KEY, JSON.stringify(p));
  _profile = p;
  tsPost({ event:'register', participant:p });
  document.getElementById('reg-overlay').classList.add('hidden');
  showChip(p);
  renderContent();
}

function trackVisit(ch) {
  if (!_profile) return;
  tsPost({ event:'chapter_visit', chapter:ch,
    staff_id:_profile.staff_id, name:_profile.name,
    institution:_profile.institution, department:_profile.department,
    timestamp:new Date().toISOString() });
}

function markComplete(ch) {
  const btn = document.getElementById('cc-'+ch);
  if (!btn || btn.classList.contains('done')) return;
  btn.classList.add('done');
  btn.innerHTML = `<span class="lang-en">✓ Chapter ${ch} Completed</span><span class="lang-bm">✓ Bab ${ch} Selesai</span>`;
  const done = JSON.parse(localStorage.getItem('ts_completed')||'[]');
  if (!done.includes(ch)) { done.push(ch); localStorage.setItem('ts_completed', JSON.stringify(done)); }
  const cpCell = document.getElementById('cp-'+ch);
  if (cpCell) cpCell.classList.add('ch-done');
  if (!_profile) return;
  tsPost({ event:'chapter_complete', chapter:ch,
    staff_id:_profile.staff_id, name:_profile.name,
    institution:_profile.institution, department:_profile.department,
    timestamp:new Date().toISOString() });
}

function restoreCompletions() {
  const done = JSON.parse(localStorage.getItem('ts_completed')||'[]');
  done.forEach(ch => {
    const btn = document.getElementById('cc-'+ch);
    if (btn) {
      btn.classList.add('done');
      btn.innerHTML = `<span class="lang-en">✓ Chapter ${ch} Completed</span><span class="lang-bm">✓ Bab ${ch} Selesai</span>`;
    }
    const cpCell = document.getElementById('cp-'+ch);
    if (cpCell) cpCell.classList.add('ch-done');
  });
}

function initLMS() {
  _profile = loadProfile();
  if (_profile) {
    document.getElementById('reg-overlay').classList.add('hidden');
    showChip(_profile);
  }
  initLang(); // calls setLang → renderContent → restoreCompletions

  // On chapter pages: highlight this chapter in progress bar & track visit
  if (typeof THIS_CHAPTER !== 'undefined' && THIS_CHAPTER) {
    const cpCell = document.getElementById('cp-' + THIS_CHAPTER);
    if (cpCell) cpCell.classList.add('active-ch');
    const navLink = document.querySelector(`[data-nav="${THIS_CHAPTER}"]`);
    if (navLink) navLink.classList.add('active');
    trackVisit(THIS_CHAPTER);
  }
}

document.addEventListener('DOMContentLoaded', initLMS);
