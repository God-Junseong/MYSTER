/* MYSTER — renders data/content.js: mobile menu, next meeting, program timeline, notices, gallery, lightbox */
(function () {
  'use strict';

  var DATA = window.MYSTER || {};
  ['meetings', 'notices', 'members', 'albums', 'institutions'].forEach(function (k) { DATA[k] = DATA[k] || []; });
  var PAGE = document.body.getAttribute('data-page') || 'home';
  var ROOT = document.body.getAttribute('data-root') || '';
  var IMG = ROOT + 'assets/img/';
  var NAV_OFFSET = 96;
  var WEEK = ['일', '월', '화', '수', '목', '금', '토'];

  /* Old single-page links (…/MYSTER/#about, #notice/web, #gallery/2412) → new pages */
  function legacyRedirect() {
    var old = (location.hash || '').replace(/^#\/?/, '').split('/');
    var map = { about: '', program: '', members: '', notice: '', gallery: 'album-', contact: '' };
    if (old[0] && map.hasOwnProperty(old[0])) {
      location.replace(old[0] + '/' + (old[1] ? '#' + map[old[0]] + old[1] : ''));
      return true;
    }
    return false;
  }
  if (PAGE === 'home') {
    if (legacyRedirect()) return;
    window.addEventListener('hashchange', legacyRedirect);
  }

  var ICON_RIGHT = '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14"></path><path d="m12 5 7 7-7 7"></path></svg>';
  var ICON_UPRIGHT = '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 7h10v10"></path><path d="M7 17 17 7"></path></svg>';
  var ICON_CAL = '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="4" width="18" height="18"></rect><path d="M16 2v4M8 2v4M3 10h18"></path></svg>';

  function $(sel) { return document.querySelector(sel); }
  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function hashArg() { return decodeURIComponent((location.hash || '').slice(1)); }

  /* ---------- dates ---------- */
  function parseDate(s) { var p = String(s).split('-'); return new Date(+p[0], +p[1] - 1, +p[2]); }
  var TODAY = (function () { var d = new Date(); return new Date(d.getFullYear(), d.getMonth(), d.getDate()); })();
  function pad(n) { return (n < 10 ? '0' : '') + n; }
  function dotDate(s) { var d = parseDate(s); return d.getFullYear() + '.' + pad(d.getMonth() + 1) + '.' + pad(d.getDate()); }
  function weekday(s) { return WEEK[parseDate(s).getDay()]; }
  function daysLeft(s) { return Math.round((parseDate(s) - TODAY) / 86400000); }
  function ddayLabel(n) { return n === 0 ? 'D-DAY' : 'D-' + n; }
  function isUpcoming(m) { return parseDate(m.date) >= TODAY; }
  function meetingName(m) { return '제' + m.no + '회 정기 모임' + (m.title ? ' · ' + m.title : ''); }

  /* albums: newest first by 'YYYY.MM' regardless of order in content.js */
  var ALBUMS = DATA.albums.slice().sort(function (a, b) { return String(b.date).localeCompare(String(a.date)); });
  var MEETINGS = DATA.meetings.slice().sort(function (a, b) { return parseDate(a.date) - parseDate(b.date); });
  var NEXT = MEETINGS.filter(isUpcoming)[0] || null;
  var PAST = MEETINGS.filter(function (m) { return !isUpcoming(m); });

  /* ---------- image slots ---------- */
  function photoSrc(p) { return typeof p === 'string' ? p : (p && p.src) || ''; }
  function slot(photo, alt, cls, albumKey, idx) {
    var src = photoSrc(photo);
    var fit = photo && photo.fit === 'contain' ? ' contain' : '';
    var data = albumKey != null ? ' data-album="' + esc(albumKey) + '" data-index="' + idx + '"' : '';
    return '<div class="slot' + fit + (cls ? ' ' + cls : '') + '"' + data + ' role="img" aria-label="' + esc(alt) + '">' +
      (src ? '<img src="' + esc(IMG + src) + '" alt="' + esc(alt) + '" loading="lazy">' : '') + '</div>';
  }
  function wireImages() {
    document.querySelectorAll('.slot > img').forEach(function (img) {
      var parent = img.parentNode;
      function fail() { img.remove(); }
      function ok() { parent.removeAttribute('role'); parent.removeAttribute('aria-label'); parent.classList.add('zoomable'); }
      if (img.complete) { img.naturalWidth ? ok() : fail(); }
      else { img.addEventListener('error', fail); img.addEventListener('load', ok); }
    });
  }

  /* ---------- lightbox: popup with prev/next within the same album ---------- */
  var box, lbList = [], lbIndex = 0, lastFocus = null;
  function lbRender() {
    var item = lbList[lbIndex], many = lbList.length > 1;
    var img = box.querySelector('.lb-img');
    img.src = item.src; img.alt = item.alt;
    box.querySelector('.lb-cap').textContent = item.caption;
    box.querySelector('.lb-count').textContent = many ? (lbIndex + 1) + ' / ' + lbList.length : '';
    box.querySelectorAll('.lb-nav').forEach(function (b) { b.hidden = !many; });
  }
  function lbStep(d) { if (lbList.length > 1) { lbIndex = (lbIndex + d + lbList.length) % lbList.length; lbRender(); } }
  function openLightbox(list, index) {
    if (!box) {
      box = document.createElement('div');
      box.className = 'lightbox';
      box.hidden = true;
      box.innerHTML =
        '<div class="lb-panel" role="dialog" aria-modal="true" aria-label="사진 보기" tabindex="-1">' +
        '<div class="lb-stage"><img class="lb-img" alt="">' +
        '<button type="button" class="lb-nav lb-prev" aria-label="이전 사진"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m15 18-6-6 6-6"/></svg></button>' +
        '<button type="button" class="lb-nav lb-next" aria-label="다음 사진"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m9 18 6-6-6-6"/></svg></button></div>' +
        '<div class="lb-bar"><span class="lb-cap"></span><span class="lb-count"></span>' +
        '<button type="button" class="lb-close" aria-label="닫기"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M18 6 6 18M6 6l12 12"/></svg></button></div></div>';
      box.addEventListener('click', function (e) {
        if (e.target.closest('.lb-prev')) return lbStep(-1);
        if (e.target.closest('.lb-next')) return lbStep(1);
        if (e.target.closest('.lb-close') || !e.target.closest('.lb-panel')) closeLightbox();
      });
      var x0 = null;
      box.addEventListener('touchstart', function (e) { x0 = e.touches[0].clientX; }, { passive: true });
      box.addEventListener('touchend', function (e) {
        if (x0 === null) return;
        var dx = e.changedTouches[0].clientX - x0; x0 = null;
        if (Math.abs(dx) > 40) lbStep(dx < 0 ? 1 : -1);
      });
      document.body.appendChild(box);
    }
    lbList = list; lbIndex = index || 0;
    lastFocus = document.activeElement;
    lbRender();
    box.hidden = false;
    document.body.style.overflow = 'hidden';
    box.querySelector('.lb-panel').focus();
  }
  function closeLightbox() {
    if (!box || box.hidden) return;
    box.hidden = true; document.body.style.overflow = '';
    if (lastFocus && lastFocus.focus) lastFocus.focus();
  }
  document.addEventListener('keydown', function (e) {
    if (box && !box.hidden) {
      if (e.key === 'ArrowLeft') lbStep(-1);
      if (e.key === 'ArrowRight') lbStep(1);
    }
    if (e.key === 'Escape') { closeLightbox(); closeMenu(); }
  });
  function albumList(al) {
    return (al.photos || []).map(function (ph, i) {
      return { src: IMG + photoSrc(ph), alt: al.date + ' ' + al.title + ' 사진 ' + (i + 1), caption: al.date + ' · ' + al.title };
    });
  }
  document.addEventListener('click', function (e) {
    var pst = e.target.closest('[data-poster]');
    if (pst) { e.preventDefault(); return openLightbox([{ src: pst.getAttribute('data-poster'), alt: pst.getAttribute('data-caption'), caption: pst.getAttribute('data-caption') }], 0); }
    var z = e.target.closest('.slot.zoomable');
    if (!z || e.target.closest('a')) return;
    var key = z.getAttribute('data-album');
    var al = key && ALBUMS.filter(function (a) { return a.key === key; })[0];
    if (al) return openLightbox(albumList(al), +z.getAttribute('data-index') || 0);
    var img = z.querySelector('img');
    if (img) openLightbox([{ src: img.src, alt: img.alt, caption: img.alt }], 0);
  });

  /* ---------- mobile menu ---------- */
  var nav = $('.nav'), toggle = $('.nav-toggle');
  function closeMenu() {
    if (!nav || !nav.classList.contains('open')) return;
    nav.classList.remove('open');
    toggle.setAttribute('aria-expanded', 'false');
    toggle.setAttribute('aria-label', '메뉴 열기');
  }
  if (toggle) {
    toggle.addEventListener('click', function () {
      var open = !nav.classList.contains('open');
      nav.classList.toggle('open', open);
      toggle.setAttribute('aria-expanded', String(open));
      toggle.setAttribute('aria-label', open ? '메뉴 닫기' : '메뉴 열기');
    });
    document.addEventListener('click', function (e) { if (!e.target.closest('.nav')) closeMenu(); });
    window.addEventListener('resize', function () { if (window.innerWidth > 860) closeMenu(); });
  }

  /* ---------- talks ---------- */
  function talksList(talks) {
    if (!talks || !talks.length) return '';
    return '<ul class="talks">' + talks.map(function (t) {
      return '<li><span class="t">' + esc(t.title || '제목 추후 안내') + (t.tentative ? '<span class="tag">예정</span>' : '') + '</span>' +
        '<span class="s">' + esc(t.speaker) + (t.affiliation ? ' · ' + esc(t.affiliation) : '') + '</span></li>';
    }).join('') + '</ul>';
  }

  /* ---------- home ---------- */
  function renderHome() {
    var wrap = $('#home-next');
    if (NEXT) {
      var n = daysLeft(NEXT.date);
      wrap.innerHTML = '<a class="next-card" href="' + ROOT + 'program/#next">' +
        '<span class="dday"><small>NEXT</small><strong>' + ddayLabel(n) + '</strong></span>' +
        '<span class="next-body"><span class="kicker">Next Meeting</span>' +
        '<span class="title">' + esc(meetingName(NEXT)) + '</span>' +
        '<span class="meta">' + dotDate(NEXT.date) + ' (' + weekday(NEXT.date) + ') ' + esc(NEXT.time || '') + (NEXT.venue ? ' · ' + esc(NEXT.venue) : '') + '</span></span>' +
        '<span class="next-go"><span>자세히 보기</span>' + ICON_RIGHT + '</span></a>';
      wrap.hidden = false;
    }

    $('#home-notices').innerHTML = DATA.notices.slice(0, 3).map(function (n) {
      return '<a class="notice-card" href="' + ROOT + 'notice/#' + esc(n.id) + '">' +
        '<span class="title">' + esc(n.title) + '</span>' +
        '<span class="date">' + esc(n.date) + '</span></a>';
    }).join('');

    var picks = [];
    ALBUMS.forEach(function (al) { (al.photos || []).forEach(function (ph, i) { if (picks.length < 3) picks.push({ al: al, i: i }); }); });
    function feat(p, cls) {
      if (!p) return '<div class="slot' + (cls ? ' ' + cls : '') + '"></div>';
      var cap = '<a class="caption" href="' + ROOT + 'gallery/#album-' + esc(p.al.key) + '"><span>' +
        esc(p.al.date) + ' · ' + esc(p.al.title) + '</span>' + ICON_RIGHT + '</a>';
      return slot(p.al.photos[p.i], p.al.date + ' ' + p.al.title + ' 사진 ' + (p.i + 1), cls, p.al.key, p.i).replace(/<\/div>$/, cap + '</div>');
    }
    $('#home-gallery').innerHTML = feat(picks[0], 'feat-main') + '<div class="feat-stack">' + feat(picks[1]) + feat(picks[2]) + '</div>';
  }

  /* ---------- about ---------- */
  function renderAbout() {
    var talks = PAST.reduce(function (s, m) { return s + (m.talks ? m.talks.length : 0); }, 0);
    var since = MEETINGS.length ? parseDate(MEETINGS[0].date).getFullYear() : '';
    var stats = [
      ['Since', since, ''],
      ['정기 모임', PAST.length, '회'],
      ['발표', talks, '번'],
      ['참여 기관', DATA.institutions.length, '곳'],
    ];
    $('#about-stats').innerHTML = stats.map(function (s) {
      return '<div><dt>' + s[0] + '</dt><dd>' + esc(s[1]) + (s[2] ? '<small>' + s[2] + '</small>' : '') + '</dd></div>';
    }).join('');
    $('#about-schedule').textContent = DATA.schedule || '';
    $('#about-institutions').innerHTML = DATA.institutions.map(function (i) { return '<li>' + esc(i) + '</li>'; }).join('');
  }

  /* ---------- program ---------- */
  function renderProgram() {
    var box = $('#program-next');
    var schedule = DATA.schedule ? '<p class="schedule-note">' + ICON_CAL + '<span>정기 모임은 ' + esc(DATA.schedule) + '에 열립니다.</span></p>' : '';
    if (NEXT) {
      var n = daysLeft(NEXT.date);
      box.innerHTML =
        '<div class="pn-date"><span class="kicker">Next Meeting</span>' +
        '<span class="no">제' + NEXT.no + '회 정기 모임' + (NEXT.title ? ' · ' + esc(NEXT.title) : '') + '</span>' +
        '<span class="big">' + dotDate(NEXT.date) + '</span>' +
        '<span class="when">' + weekday(NEXT.date) + '요일 ' + esc(NEXT.time || '') + '</span>' +
        '<span class="pill">' + ddayLabel(n) + '</span></div>' +
        '<div class="pn-body"><dl class="pn-info">' +
        '<dt>장소</dt><dd>' + esc(NEXT.venue || '추후 안내') + (NEXT.venueNote ? '<small>' + esc(NEXT.venueNote) + '</small>' : '') + '</dd>' +
        (NEXT.host ? '<dt>주관</dt><dd>' + esc(NEXT.host) + '</dd>' : '') +
        '</dl><div><h3>Program</h3>' + (talksList(NEXT.talks) || '<p class="s">프로그램은 추후 안내합니다.</p>') + '</div>' + schedule + '</div>';
    } else {
      box.innerHTML = '<div class="pn-body">' + schedule + '<p>다음 모임 일정은 확정되는 대로 안내합니다.</p></div>';
    }

    var years = {};
    MEETINGS.forEach(function (m) { var y = parseDate(m.date).getFullYear(); (years[y] = years[y] || []).push(m); });
    var order = Object.keys(years).sort(function (a, b) { return b - a; });

    $('#year-chips').innerHTML = order.map(function (y) { return '<a href="#y' + y + '">' + y + '</a>'; }).join('');
    $('#timeline').innerHTML = order.map(function (y) {
      var items = years[y].slice().sort(function (a, b) { return parseDate(b.date) - parseDate(a.date); });
      return '<section class="tl-year" id="y' + y + '"><div class="tl-year-label"><span>' + y + '</span></div><ol class="tl-entries">' +
        items.map(function (m) {
          var up = isUpcoming(m);
          var d = parseDate(m.date);
          var meta = [m.venue, m.online ? '온라인 병행' : ''].filter(Boolean)
            .map(function (x) { return '<span>' + esc(x) + '</span>'; }).join('');
          return '<li class="tl-entry reveal' + (up ? ' upcoming' : '') + '"><div class="tl-main">' +
            '<span class="tl-date">' + pad(d.getMonth() + 1) + '.' + pad(d.getDate()) + ' (' + weekday(m.date) + ')' + (up ? '<span class="tag tag-soon">예정</span>' : '') + '</span>' +
            '<span class="tl-title">' + esc(meetingName(m)) + '</span>' +
            (meta ? '<span class="tl-meta">' + meta + '</span>' : '') + talksList(m.talks) + '</div></li>';
        }).join('') + '</ol></section>';
    }).join('');

    if ('IntersectionObserver' in window) {
      var chips = document.querySelectorAll('#year-chips a');
      var yearObs = new IntersectionObserver(function (entries) {
        entries.forEach(function (en) {
          en.target.classList.toggle('in-view', en.isIntersecting);
          if (en.isIntersecting) chips.forEach(function (c) { c.classList.toggle('active', c.getAttribute('href') === '#' + en.target.id); });
        });
      }, { rootMargin: '-40% 0px -55% 0px' });
      document.querySelectorAll('.tl-year').forEach(function (el) { yearObs.observe(el); });
    }
    if (location.hash) scrollToHash();
  }

  /* ---------- members ---------- */
  var ICON_PLUS = '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><path d="M12 5v14M5 12h14"/></svg>';
  /* Alternate layout for comparison: /members/?view=profile — large photo + bio rows, revealed on scroll */
  function renderProfiles() {
    var grid = $('#members-grid');
    grid.className = 'profiles';
    grid.innerHTML = DATA.members.map(function (m, k) {
      var full = m.name;
      var interests = (m.interests || []).filter(Boolean);
      var link = function (label, href) {
        return href ? '<a class="link-btn" href="' + esc(href) + '"' + (href !== '#' ? ' target="_blank" rel="noopener"' : '') + '><span>' + label + '</span>' + ICON_UPRIGHT + '</a>' : '';
      };
      var links = link('Home', m.home) + link('ORCID', m.orcid);
      var step = 0;
      function rv(html) { step++; return '<div class="pf-item reveal" style="transition-delay:' + (120 + step * 90) + 'ms">' + html + '</div>'; }
      return '<article class="profile' + (k % 2 ? ' flip' : '') + '">' +
        '<div class="pf-photo-wrap reveal"><span class="pf-frame" aria-hidden="true"></span><div class="pf-photo">' +
          (m.photo ? '<img src="' + esc(IMG + m.photo) + '" alt="' + esc(full) + '" loading="lazy" onerror="this.remove()">' : '') +
        '</div></div>' +
        '<div class="pf-text">' +
          '<span class="pf-no reveal" aria-hidden="true">' + pad(k + 1) + '</span>' +
          rv('<h2 class="pf-name">' + esc(full) + (m.degree ? '<span>' + esc(m.degree) + '</span>' : '') + '</h2>' +
             '<p class="pf-affil">' + esc(m.affiliation) + '</p>') +
          (m.major ? rv('<h3 class="pf-label">Major</h3><p class="pf-major">' + esc(m.major) + '</p>') : '') +
          (interests.length ? rv('<h3 class="pf-label">Research Interests</h3><ul class="pf-list">' + interests.map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ul>') : '') +
          (links ? rv('<div class="links">' + links + '</div>') : '') +
        '</div></article>';
    }).join('');
  }
  function renderMembers() {
    if (/[?&]view=profile\b/.test(location.search)) return renderProfiles();
    $('#members-grid').innerHTML = DATA.members.map(function (m, k) {
      var link = function (label, href) {
        if (!href) return '';
        return '<a class="link-btn" href="' + esc(href) + '"' + (href !== '#' ? ' target="_blank" rel="noopener"' : '') + '><span>' + label + '</span>' + ICON_UPRIGHT + '</a>';
      };
      var links = link('Home', m.home) + link('ORCID', m.orcid);
      var full = m.name + (m.degree ? ', ' + m.degree : '');
      var interests = (m.interests || []).filter(Boolean);
      var detail =
        (m.major ? '<span class="md-label">Major</span><p class="md-major">' + esc(m.major) + '</p>' : '') +
        (interests.length ? '<span class="md-label">Research Interests</span><ul class="md-list">' + interests.map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ul>' : '');
      var id = 'member-detail-' + k;
      return '<article class="member reveal" style="transition-delay:' + (k % 4) * 90 + 'ms">' +
        '<div class="member-photo">' +
          (m.photo ? '<img src="' + esc(IMG + m.photo) + '" alt="' + esc(full) + '" loading="lazy" onerror="this.remove()">' : '') +
          (detail ? '<div class="member-detail" id="' + id + '">' + detail + '</div>' +
            '<button type="button" class="member-toggle" aria-expanded="false" aria-controls="' + id + '" aria-label="' + esc(full) + ' 전공·관심 분야 보기">' + ICON_PLUS + '</button>' : '') +
        '</div>' +
        '<div class="info"><span class="name">' + esc(full) + (m.role ? '<span class="tag role">' + esc(m.role) + '</span>' : '') + '</span>' +
        '<span class="affil">' + esc(m.affiliation) + '</span></div>' +
        (links ? '<div class="links">' + links + '</div>' : '') + '</article>';
    }).join('');
    $('#members-grid').addEventListener('click', function (e) {
      var photo = e.target.closest('.member-photo');
      if (!photo || !photo.querySelector('.member-detail')) return;
      var open = !photo.classList.contains('open');
      document.querySelectorAll('.member-photo.open').forEach(function (p) {
        p.classList.remove('open'); p.querySelector('.member-toggle').setAttribute('aria-expanded', 'false');
      });
      photo.classList.toggle('open', open);
      photo.querySelector('.member-toggle').setAttribute('aria-expanded', String(open));
    });
  }

  /* ---------- notice: one open at a time, click again to close ---------- */
  var openNotice = null;
  function koTime(t) {
    if (!t) return '';
    var p = t.split(':'), h = +p[0], m = +p[1];
    return (h < 12 ? '오전 ' : '오후 ') + ((h % 12) || 12) + '시' + (m ? ' ' + m + '분' : '');
  }
  function koDate(s) { var d = parseDate(s); return d.getFullYear() + '년 ' + (d.getMonth() + 1) + '월 ' + d.getDate() + '일(' + weekday(s) + ')'; }
  function noticeBody(n) {
    var m = n.meeting ? DATA.meetings.filter(function (x) { return x.no === n.meeting; })[0] : null;
    if (!m) return withPoster(n, '<p>' + esc(n.body) + '</p>');
    var info = '<dl class="nb-info"><dt>일시</dt><dd>' + koDate(m.date) + ' ' + koTime(m.time) + '</dd>' +
      '<dt>장소</dt><dd>' + esc(m.venue || '추후 안내') + (m.online ? ' (온라인 병행)' : '') + (m.venueNote ? ' · ' + esc(m.venueNote) : '') + '</dd>' +
      (m.host ? '<dt>주관</dt><dd>' + esc(m.host) + '</dd>' : '') + '</dl>';
    var talks = (m.talks || []).map(function (t, i) {
      return '<div class="nb-talk"><span class="n">' + pad(i + 1) + '</span><div><span class="t">' + esc(t.title || '제목 추후 안내') +
        (t.tentative ? '<span class="tag">예정</span>' : '') + '</span><span class="s">' + esc(t.speaker) + (t.affiliation ? ' · ' + esc(t.affiliation) : '') + '</span></div></div>';
    }).join('');
    var main = (n.body ? '<p>' + esc(n.body) + '</p>' : '') + info + talks +
      '<a class="nb-more" href="' + ROOT + 'program/#y' + parseDate(m.date).getFullYear() + '"><span>Program에서 보기</span>' + ICON_RIGHT + '</a>';
    return withPoster(n, main);
  }
  function withPoster(n, main) {
    if (!n.poster) return main;
    return '<div class="nb-grid"><div class="nb-main">' + main + '</div>' +
      '<button type="button" class="nb-poster" data-poster="' + esc(IMG + n.poster) + '" data-caption="' + esc(n.title + ' 포스터') + '" aria-label="포스터 크게 보기">' +
      '<img src="' + esc(IMG + n.poster) + '" alt="' + esc(n.title + ' 포스터') + '" onerror="this.parentNode.remove()"></button></div>';
  }
  function renderNotices() {
    $('#notice-list').innerHTML = DATA.notices.map(function (n, i) {
      var isOpen = openNotice === n.id;
      return '<div class="notice-item">' +
        '<a class="notice-toggle notice-row-grid" href="#' + esc(n.id) + '" data-notice="' + esc(n.id) + '" aria-expanded="' + isOpen + '">' +
        '<span class="no">' + (DATA.notices.length - i) + '</span><span class="title">' + esc(n.title) + '</span><span class="date">' + esc(n.date) + '</span></a>' +
        (isOpen ? '<div class="notice-body">' + noticeBody(n) + '</div>' : '') +
        '</div>';
    }).join('');
  }
  function initNotice() {
    openNotice = hashArg() || null;
    renderNotices();
    document.addEventListener('click', function (e) {
      var t = e.target.closest('[data-notice]');
      if (!t) return;
      e.preventDefault();
      var id = t.getAttribute('data-notice');
      openNotice = openNotice === id ? null : id;
      history.replaceState(null, '', location.pathname + location.search + (openNotice ? '#' + encodeURIComponent(openNotice) : ''));
      renderNotices();
    });
    window.addEventListener('hashchange', function () { openNotice = hashArg() || null; renderNotices(); });
  }

  /* ---------- gallery ---------- */
  function renderGallery() {
    if (!ALBUMS.length) { $('#gallery-wrap').innerHTML = '<p class="empty-note">사진을 준비하고 있습니다.</p>'; return; }
    $('#gallery-wrap').innerHTML = ALBUMS.map(function (al) {
      return '<section class="album" id="album-' + esc(al.key) + '">' +
        '<div class="album-head"><span class="date">' + esc(al.date) + '</span><span class="title">' + esc(al.title) + '</span></div>' +
        '<div class="album-grid">' + al.photos.map(function (p, i) {
          return slot(p, al.date + ' ' + al.title + ' 사진 ' + (i + 1), '', al.key, i);
        }).join('') + '</div></section>';
    }).join('');
  }

  /* scroll to #id below the sticky nav (content is rendered by JS, so the browser can't do it on load) */
  function scrollToHash() {
    var el = document.getElementById(hashArg());
    if (!el) return;
    var offset = Math.max(NAV_OFFSET, $('.nav').offsetHeight + 16);
    requestAnimationFrame(function () {
      window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - offset, behavior: 'smooth' });
    });
  }

  if (PAGE === 'home') renderHome();
  if (PAGE === 'about') renderAbout();
  if (PAGE === 'program') { renderProgram(); window.addEventListener('hashchange', scrollToHash); }
  if (PAGE === 'members') renderMembers();
  if (PAGE === 'notice') initNotice();
  if (PAGE === 'gallery') {
    renderGallery();
    if (location.hash) { window.scrollTo({ top: 0, behavior: 'instant' }); scrollToHash(); }
    window.addEventListener('hashchange', scrollToHash);
  }
  wireImages();

  /* fade-up on scroll for anything marked .reveal */
  (function () {
    var els = document.querySelectorAll('.reveal');
    if (!('IntersectionObserver' in window)) { els.forEach(function (el) { el.classList.add('shown'); }); return; }
    var obs = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add('shown'); obs.unobserve(en.target); } });
    }, { rootMargin: '0px 0px -10% 0px' });
    els.forEach(function (el) { obs.observe(el); });
  })();
})();
