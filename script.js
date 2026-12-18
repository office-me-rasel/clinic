/* সব কনটেন্ট data.js থেকে রেন্ডার হয় — এই ফাইল এডিট করার দরকার নেই */
(function () {
  const $ = s => document.querySelector(s), $$ = s => document.querySelectorAll(s);
  const store = { get(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }, set(k, v) { try { localStorage.setItem(k, v); } catch (e) {} } };

  /* ---------- বাটন/লেবেলের বাংলা-ইংরেজি লেখা ---------- */
  const UI = {
    bn: {
      titleTail: 'হোমিও ডাক্তার', phoneWa: 'ফোন/WhatsApp', call: '📞 কল করুন', callLbl: 'কল করুন',
      waSerial: 'WhatsApp-এ সিরিয়াল দিন', waChat: 'WhatsApp করুন', menu: 'মেনু', close: 'বন্ধ করুন',
      themeAl: 'ডার্ক / লাইট মোড', langAl: 'ভাষা পরিবর্তন (BN/EN)',
      nav_home: 'হোম', nav_doctor: 'ডাক্তার পরিচিতি', nav_services: 'চিকিৎসা সেবা', nav_why: 'কেন হোমিওপ্যাথি?',
      nav_fees: 'ভিজিট ও অনলাইন পরামর্শ', nav_serial: 'সিরিয়াল নিন', nav_reviews: 'রোগীদের মতামত', nav_gallery: 'গ্যালারি',
      nav_articles: 'আর্টিকেল', nav_faq: 'সাধারণ জিজ্ঞাসা', nav_chambers: 'চেম্বার ও সময়সূচি', nav_contact: 'যোগাযোগ',
      h_serial: 'WhatsApp সিরিয়াল ফর্ম', h_articles: 'আর্টিকেল / স্বাস্থ্য টিপস', h_chambers: 'চেম্বারসমূহ ও সময়সূচি',
      searchPh: '🔍 রোগের নাম লিখে খুঁজুন (যেমন: টনসিল)', noResult: 'কোনো রোগ পাওয়া যায়নি। সরাসরি কল করে জানুন।',
      l_degree: 'ডিগ্রি', l_exp: 'অভিজ্ঞতা', l_expertise: 'বিশেষ দক্ষতা', l_reg: 'রেজিস্ট্রেশন', l_cert: 'সনদ / রেজিস্ট্রেশন',
      details: 'বিস্তারিত দেখুন', book: 'সিরিয়াল দিন', feeChamber: 'চেম্বারে ভিজিট', followUp: 'ফলো-আপ', feeOnline: 'অনলাইন পরামর্শ',
      f_name: 'রোগীর নাম', f_age: 'বয়স', f_problem: 'সমস্যা', f_chamber: 'চেম্বার নির্বাচন করুন', f_date: 'পছন্দের তারিখ',
      ph_name: 'আপনার নাম', ph_age: 'যেমন: ২৫', ph_problem: 'সংক্ষেপে সমস্যা লিখুন', pickChamber: '— চেম্বার বাছাই করুন —',
      f_send: 'WhatsApp-এ সিরিয়াল পাঠান', f_note: 'বাটনে চাপ দিলে WhatsApp খুলবে ও বার্তা তৈরি থাকবে — শুধু "Send" চাপুন।',
      read: 'পড়ুন', mapBtn: 'ম্যাপে দেখুন', share: 'শেয়ার করুন:', rights: 'সর্বস্বত্ব সংরক্ষিত।', mapTitle: 'ম্যাপ',
      waHello: 'আসসালামু আলাইকুম, আমি সিরিয়াল নিতে চাই।',
      m_hello: 'আসসালামু আলাইকুম ডাক্তার সাহেব,\nআমি সিরিয়াল নিতে চাই।', m_name: 'নাম', m_age: 'বয়স', ageUnit: 'বছর',
      m_problem: 'সমস্যা', m_chamber: 'চেম্বার', m_date: 'তারিখ', m_thanks: 'ধন্যবাদ।', locale: 'bn-BD',
      cardLbl: 'আমাদের ভিজিটিং কার্ড (বড় করে দেখতে চাপুন)', cardAlt: 'ভিজিটিং কার্ড'
    },
    en: {
      titleTail: 'Homeopathic Doctor', phoneWa: 'Phone/WhatsApp', call: '📞 Call Now', callLbl: 'Call',
      waSerial: 'Book on WhatsApp', waChat: 'Chat on WhatsApp', menu: 'Menu', close: 'Close',
      themeAl: 'Toggle dark / light mode', langAl: 'Change language (BN/EN)',
      nav_home: 'Home', nav_doctor: 'About the Doctor', nav_services: 'Treatments', nav_why: 'Why Homeopathy?',
      nav_fees: 'Fees & Online Consultation', nav_serial: 'Book Appointment', nav_reviews: 'Patient Reviews', nav_gallery: 'Gallery',
      nav_articles: 'Articles', nav_faq: 'FAQ', nav_chambers: 'Chambers & Schedule', nav_contact: 'Contact',
      h_serial: 'WhatsApp Appointment Form', h_articles: 'Articles / Health Tips', h_chambers: 'Chambers & Schedule',
      searchPh: '🔍 Search a condition (e.g. tonsil)', noResult: 'No condition found. Please call us to ask.',
      l_degree: 'Degree', l_exp: 'Experience', l_expertise: 'Expertise', l_reg: 'Registration', l_cert: 'Certificate / Registration',
      details: 'View details', book: 'Book appointment', feeChamber: 'Chamber Visit', followUp: 'Follow-up', feeOnline: 'Online Consultation',
      f_name: 'Patient name', f_age: 'Age', f_problem: 'Problem', f_chamber: 'Select chamber', f_date: 'Preferred date',
      ph_name: 'Your name', ph_age: 'e.g. 25', ph_problem: 'Briefly describe the problem', pickChamber: '— Select a chamber —',
      f_send: 'Send via WhatsApp', f_note: 'WhatsApp will open with your message ready — just press "Send".',
      read: 'Read', mapBtn: 'View on Map', share: 'Share:', rights: 'All rights reserved.', mapTitle: 'Map',
      waHello: 'Hello Doctor, I would like to book an appointment.',
      m_hello: 'Hello Doctor,\nI would like to book an appointment.', m_name: 'Name', m_age: 'Age', ageUnit: 'years',
      m_problem: 'Problem', m_chamber: 'Chamber', m_date: 'Date', m_thanks: 'Thank you.', locale: 'en-GB',
      cardLbl: 'Our visiting card (tap to enlarge)', cardAlt: 'Visiting card'
    }
  };
  const NAV = [['home', '🏠'], ['doctor', '👨‍⚕️'], ['services', '💊'], ['why', '🌿'], ['fees', '💰'], ['serial', '📅'],
               ['reviews', '⭐'], ['gallery', '🖼️'], ['articles', '📰'], ['faq', '❓'], ['chambers', '📍'], ['contact', '📞']];

  // ইংরেজি ডেটা (clinicDataEN) বাংলা ডেটার ওপর মার্জ হয়; যা ইংরেজিতে নেই তা বাংলা থেকে আসে
  const merge = (a, b) => {
    if (b === undefined) return a;
    if (Array.isArray(a) && Array.isArray(b)) return a.map((x, i) => merge(x, b[i])).concat(b.slice(a.length));
    if (a && b && typeof a === 'object' && typeof b === 'object') { const o = { ...a }; for (const k in b) o[k] = merge(a[k], b[k]); return o; }
    return b;
  };
  const img = (src, alt, cls) => `<img src="${src}" alt="${alt}" ${cls ? `class="${cls}"` : ''} loading="lazy" onerror="this.style.visibility='hidden'">`;
  const set = (id, html) => { $(id).innerHTML = html; };

  let lang = store.get('lang') === 'en' ? 'en' : 'bn', d, t, tel, wa;

  /* ---------- থিম (ডার্ক/লাইট) ---------- */
  let theme = document.documentElement.getAttribute('data-theme') || 'light';
  function applyTheme() {
    document.documentElement.setAttribute('data-theme', theme);
    $('#themeBtn').textContent = theme === 'dark' ? '☀️' : '🌙';
    const m = document.querySelector('meta[name="theme-color"]'); if (m) m.content = theme === 'dark' ? '#0f1a15' : '#0a7a42';
  }
  $('#themeBtn').onclick = () => { theme = theme === 'dark' ? 'light' : 'dark'; store.set('theme', theme); applyTheme(); };
  applyTheme();

  /* ---------- সাইডবার ---------- */
  const drawer = $('#drawer'), overlay = $('#overlay');
  function toggleDrawer(open) {
    drawer.classList.toggle('open', open); overlay.classList.toggle('open', open);
    drawer.setAttribute('aria-hidden', String(!open)); document.body.style.overflow = open ? 'hidden' : '';
    (open ? $('#drawerClose') : $('#menuBtn')).focus();
  }
  $('#menuBtn').onclick = () => toggleDrawer(true);
  $('#drawerClose').onclick = overlay.onclick = () => toggleDrawer(false);
  document.addEventListener('keydown', e => { if (e.key === 'Escape' && drawer.classList.contains('open')) toggleDrawer(false); });
  $('#drawerNav').addEventListener('click', e => { if (e.target.closest('a')) toggleDrawer(false); });
  const io = new IntersectionObserver(es => es.forEach(e => {
    if (e.isIntersecting) $$('#drawerNav a').forEach(a => a.classList.toggle('active', a.dataset.nav === e.target.id));
  }), { rootMargin: '-40% 0px -55% 0px' });
  NAV.forEach(([id]) => io.observe($('#' + id)));

  /* ---------- ভাষা ---------- */
  $('#langBtn').onclick = () => { lang = lang === 'bn' ? 'en' : 'bn'; store.set('lang', lang); render(); };

  /* ---------- রোগ কার্ড ---------- */
  const modal = $('#modal');
  function renderDiseases(q) {
    q = q.toLowerCase();
    const list = d.diseases.map((x, i) => ({ x, i })).filter(({ x }) => (x.title + x.short + x.details).toLowerCase().includes(q));
    set('#diseaseGrid', list.map(({ x, i }) => `
      <button class="card dcard" data-i="${i}"><span class="ico">${x.icon}</span><h3>${x.title}</h3><p>${x.short}</p><span class="more">${t('details')}</span></button>`).join(''));
    $('#noResult').hidden = list.length > 0;
  }
  $('#search').addEventListener('input', e => renderDiseases(e.target.value.trim()));
  $('#diseaseGrid').addEventListener('click', e => {
    const b = e.target.closest('.dcard'); if (!b) return;
    const x = d.diseases[b.dataset.i];
    set('#modalBody', `<div class="ico big">${x.icon}</div><h3>${x.title}</h3><p>${x.details}</p>
      <div class="btns"><a class="btn" href="${tel}">${t('call')}</a><a class="btn btn-wa" href="#serial" id="mSerial">${t('book')}</a></div>`);
    modal.showModal();
    $('#mSerial').onclick = () => modal.close();
  });
  $('#closeModal').onclick = () => modal.close();
  modal.addEventListener('click', e => { if (e.target === modal) modal.close(); });

  /* ---------- সিরিয়াল ফর্ম ---------- */
  const today = new Date(); today.setMinutes(today.getMinutes() - today.getTimezoneOffset());
  $('#dateInput').min = today.toISOString().slice(0, 10);
  $('#serialForm').addEventListener('submit', e => {
    e.preventDefault();
    const f = new FormData(e.target);
    const date = new Date(f.get('date')).toLocaleDateString(t('locale'), { day: 'numeric', month: 'long', year: 'numeric', weekday: 'long' });
    const msg = `${t('m_hello')}\n\n👤 ${t('m_name')}: ${f.get('name')}\n🎂 ${t('m_age')}: ${f.get('age')} ${t('ageUnit')}\n🩺 ${t('m_problem')}: ${f.get('problem')}\n🏥 ${t('m_chamber')}: ${f.get('chamber')}\n📅 ${t('m_date')}: ${date}\n\n${t('m_thanks')}`;
    window.open(wa + '?text=' + encodeURIComponent(msg), '_blank');
  });
  $('#cardBtn').addEventListener('click', () => {
    set('#modalBody', `<img src="${d.visitingCard}" alt="${t('cardAlt')}" style="width:100%;border-radius:10px">`);
    modal.showModal();
  });
  $('#heroImg').onerror = function () { this.style.visibility = 'hidden'; };

  /* ---------- মূল রেন্ডার ---------- */
  function render() {
    d = lang === 'en' && typeof clinicDataEN !== 'undefined' ? merge(clinicData, clinicDataEN) : clinicData;
    t = k => UI[lang][k];
    tel = 'tel:' + d.phone; wa = 'https://wa.me/' + d.whatsapp;
    const waNum = '0' + d.whatsapp.replace(/^880/, '');
    document.documentElement.lang = lang;
    document.title = `${d.clinicName} | ${d.area} ${t('titleTail')} – ${d.doctor.name}`;
    $$('[data-i]').forEach(el => el.textContent = t(el.dataset.i));
    $$('[data-ph]').forEach(el => el.placeholder = t(el.dataset.ph));
    $$('[data-al]').forEach(el => el.setAttribute('aria-label', t(el.dataset.al)));
    $$('#langBtn b').forEach(b => b.classList.toggle('on', b.dataset.l === lang));

    const n = $('#notice');
    if (d.notice && d.notice.trim()) { n.textContent = '📢 ' + d.notice; n.hidden = false; } else n.hidden = true;

    ['#headCall', '#heroCall', '#contactCall', '#mCall', '#dCall'].forEach(s => $(s).href = tel);
    ['#heroWa', '#contactWa', '#mWa', '#dWa'].forEach(s => $(s).href = wa + '?text=' + encodeURIComponent(t('waHello')));
    $('#brandName').textContent = d.clinicName; $('#dName').textContent = d.clinicName;
    $('#logoImg').src = d.logo; $('#dLogo').src = d.logo;
    $('#heroClinic').textContent = d.clinicName;
    $('#heroSlogan').textContent = d.slogan;
    $('#heroDoc').textContent = `${d.doctor.name} — 📞 ${d.phone} • WhatsApp: ${waNum}`;
    $('#heroImg').src = d.doctor.photo; $('#heroImg').alt = d.doctor.name;
    $('#coverImg').src = d.clinicPhoto; $('#coverImg').alt = d.clinicName;

    set('#drawerNav', NAV.map(([id, ic]) => `<a href="#${id}" data-nav="${id}"><span>${ic}</span>${t('nav_' + id)}</a>`).join(''));

    set('#docCard', `
      ${img(d.doctor.photo, d.doctor.name, 'doc-img')}
      <div class="doc-info">
        <h3>${d.doctor.name}</h3>
        <p class="phone-line">📞 <a href="${tel}">${d.phone}</a> • <a href="${wa}" target="_blank" rel="noopener">WhatsApp: ${waNum}</a></p>
        <dl>
          <dt>${t('l_degree')}</dt><dd>${d.doctor.degree}</dd>
          <dt>${t('l_exp')}</dt><dd>${d.doctor.experience}</dd>
          <dt>${t('l_expertise')}</dt><dd>${d.doctor.expertise}</dd>
          <dt>${t('l_reg')}</dt><dd>${d.doctor.registration}</dd>
        </dl>
        ${img(d.doctor.certificate, t('l_cert'), 'cert')}
      </div>`);

    const sp = d.special, box = $('#specialBox');
    box.hidden = !(sp && sp.items && sp.items.length);
    if (!box.hidden) box.innerHTML = `<h3>⭐ ${sp.title}</h3><div class="chips">${sp.items.map(i => `<span>${i}</span>`).join('')}</div>${sp.note ? `<p>${sp.note}</p>` : ''}`;
    renderDiseases($('#search').value.trim());

    set('#whyGrid', d.why.map(w => `<div class="card why"><span class="ico">${w.icon}</span><h3>${w.title}</h3><p>${w.text}</p></div>`).join(''));

    set('#feeGrid', `
      <div class="card"><h3>${t('feeChamber')}</h3><p class="price">${d.fees.chamberFee}</p><p>${t('followUp')}: ${d.fees.followUpFee}</p></div>
      <div class="card"><h3>${t('feeOnline')}</h3><p class="price">${d.fees.onlineFee}</p>
        <ol>${d.fees.onlineSteps.map(s => `<li>${s}</li>`).join('')}</ol></div>`);

    const sel = $('#chamberSelect'), keep = sel.selectedIndex;
    sel.innerHTML = `<option value="">${t('pickChamber')}</option>` + d.chambers.map(c => `<option value="${c.name}">${c.name} (${c.days})</option>`).join('');
    sel.selectedIndex = Math.max(keep, 0);

    set('#reviewGrid', d.testimonials.map(x => `<figure class="card quote"><blockquote>“${x.text}”</blockquote><figcaption><strong>${x.name}</strong><span>${x.info}</span></figcaption></figure>`).join(''));
    set('#galleryGrid', d.gallery.map(g => `<figure>${img(g.src, g.caption)}<figcaption>${g.caption}</figcaption></figure>`).join(''));
    set('#articleGrid', d.articles.map(a => `<a class="card acard" href="${a.link}"><h3>${a.title}</h3><p>${a.summary}</p><span class="more">${t('read')}</span></a>`).join(''));
    set('#faqList', d.faq.map(f => `<details class="faq"><summary>${f.q}</summary><p>${f.a}</p></details>`).join(''));

    set('#chamberGrid', d.chambers.map(c => `
      <div class="card chamber"><h3>${c.name}</h3>
        <p>📍 ${c.address}</p><p>🗓️ ${c.days}</p><p>🕒 ${c.time}</p>
        <p>📞 <a href="tel:${c.phone}">${c.phone}</a></p>
        <iframe src="${c.mapEmbed}" loading="lazy" title="${c.name} ${t('mapTitle')}" referrerpolicy="no-referrer-when-downgrade"></iframe>
        <a class="btn btn-block btn-out" href="${c.mapLink}" target="_blank" rel="noopener">${t('mapBtn')}</a>
      </div>`).join(''));

    $('#contactText').textContent = `${d.doctor.name} — 📞 ${d.phone} • WhatsApp: ${waNum}`;
    const hasCard = !!(d.visitingCard && d.visitingCard.trim());
    $('#cardBtn').hidden = $('#cardLbl').hidden = !hasCard;
    if (hasCard) { $('#cardImg').src = d.visitingCard; $('#cardImg').alt = d.clinicName + ' — ' + t('cardAlt'); }
    $('#fName').textContent = d.clinicName; $('#fDoc').textContent = d.doctor.name;
    $('#fPhone').textContent = d.phone; $('#fPhone').href = tel;
    $('#fCopy').textContent = `© ${new Date().getFullYear()} ${d.clinicName}। ${t('rights')}`;
    $('#shFb').href = 'https://www.facebook.com/sharer/sharer.php?u=' + encodeURIComponent(d.siteUrl);
    $('#shWa').href = 'https://wa.me/?text=' + encodeURIComponent(d.clinicName + ' — ' + d.siteUrl);
  }
  render();
})();
