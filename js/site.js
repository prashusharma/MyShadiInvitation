/* ==========================================================================
   Prashu & Priya — wedding invitation website
   Everything you might want to change is in CONFIG below.
   ========================================================================== */
var CONFIG = {
  couple: "Prashu & Priya",
  hashtag: "#Prashu_Ki_Sadi",
  /* the countdown runs to this moment (Indian time) */
  countdownLabel: "until Mangal Phere, Tuesday 19 January 2027 at 11:00 PM IST",
  celebrationDates: "18–20 January 2027",

  venue: {
    name: "G.S. Celebration Marriage Hall",
    address: "Maiko, G.T. Road, Sasaram, Bihar",
    maps: "https://www.google.com/maps/search/?api=1&query=G.S.+Celebration+Marriage+Hall+Maiko+GT+Road+Sasaram+Bihar",
    embed: "https://www.google.com/maps?q=G.S.+Celebration+Marriage+Hall+Maiko+GT+Road+Sasaram+Bihar&output=embed"
  },
  home: {
    address: "Kailash Nagar, Diliya, Street No. 3, Ward 38, Sasaram, Rohtas, Bihar 821115",
    maps: "https://maps.app.goo.gl/1dBQxJQadurGUEEK7?g_st=ac"
  },
  contacts: [
    { name: "Mr. Rajkeshwar Prasad Sharma", phone: "+916206785013" }
  ],


  music: "music/shadi_music.mp3",

  events: [
    { id: "sangeet", name: "The Sangeet Affair", date: "2027-01-18", start: "18:30", note: "Followed by dinner" },
    { id: "tilak", name: "Shubh Tilak", date: "2027-01-19", start: "10:30" },
    { id: "haldi", name: "Haldi Hues", date: "2027-01-19", start: "12:00", note: "Followed by lunch" },
    { id: "dwar-puja", name: "Dwar Puja", date: "2027-01-19", start: "18:30" },
    { id: "phere", name: "Mangal Phere", date: "2027-01-19", start: "23:00" },
    { id: "vidai", name: "Sneh Vidayi", date: "2027-01-20", start: "05:30" }
  ]
};

(function () {
  "use strict";
  var C = CONFIG, doc = document;
  var reduce = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;
  function $(s, r) { return (r || doc).querySelector(s); }
  function $$(s, r) { return Array.prototype.slice.call((r || doc).querySelectorAll(s)); }
  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }
  function el(h) { var t = doc.createElement("template"); t.innerHTML = h.trim(); return t.content.firstElementChild; }
  function evById(id) { for (var i = 0; i < C.events.length; i++) if (C.events[i].id === id) return C.events[i]; }

  var params = new URLSearchParams(location.search);
  var guest = (params.get("to") || params.get("guest") || "").replace(/[<>]/g, "").slice(0, 60).trim();

  /* ---------------- icons ---------------- */
  var ICON = {
    cal: '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/><path d="M9 15l2 2 4-4"/>',
    pin: '<path d="M12 22c5-6 7-10 7-13a7 7 0 1 0-14 0c0 3 2 7 7 13z"/><circle cx="12" cy="9" r="2.6"/>',
    phone: '<path d="M5 3h4l2 5-2.5 1.5a11 11 0 0 0 6 6L16 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 5a2 2 0 0 1 2-2z"/>',
    wa: '<path d="M4 20l1.3-4.300A8 8 0 1 1 8.400 18.800z"/><path d="M9.200 8.300c-.8.9-.3 2.700 1.400 4.300s3.400 2.200 4.300 1.400l.6-1.100-1.900-1.100-.9.700c-.6-.3-1.700-1.300-1.900-1.900l.7-.9-1.100-1.900z"/>',
    home: '<path d="M3 11l9-8 9 8"/><path d="M5 10v10h14V10"/><path d="M10 20v-6h4v6"/>',
    events: '<path d="M4 15c1 4 4 6 8 6s7-2 8-6c-3 1-5 1.500-8 1.500S7 16 4 15z"/><path d="M12 13c-2.500-2-2.500-5 0-8 2.500 3 2.500 6 0 8z"/>',
    rsvp: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 6 9-6"/>',
    music: '<path d="M9 18V6l11-2v12"/><circle cx="6.500" cy="18" r="2.500"/><circle cx="17.500" cy="16" r="2.500"/>',
    mute: '<path d="M9 18V6l11-2v12"/><circle cx="6.500" cy="18" r="2.500"/><circle cx="17.500" cy="16" r="2.500"/><path d="M3 3l18 18"/>',
    share: '<circle cx="18" cy="5" r="2.500"/><circle cx="6" cy="12" r="2.500"/><circle cx="18" cy="19" r="2.500"/><path d="M8.300 10.800l7.400-4.300M8.300 13.200l7.400 4.300"/>',
    book: '<path d="M4 5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2z"/><path d="M4 19V5M8 7h7M8 11h7"/>',
    eye: '<path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>'
  };
  function icon(n) { return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.700" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + ICON[n] + "</svg>"; }

  /* ---------------- card pages: layers [name, left, top, width, height, entrance + motion classes] ---------------- */
  var P = {
    1: {
      label: "॥ श्री गणेशाय नमः ॥ Prashu & Priya. #Prashu_Ki_Sadi. The couple arrives under royal umbrellas.",
      layers: [["L00", .5917, .5444, .262, .4333, "right bob"], ["L01", .3694, .6877, .25, .3057, "rise float"],
        ["L02", .0361, .3156, .0463, .1933, "drop sway-top"], ["L03", .9157, .3156, .0463, .1933, "drop sway-top"],
        ["L04", 0, .6483, .0954, .144, "fade sway-top slow"], ["L05", .9009, .6561, .0991, .1433, "fade sway-top slow"],
        ["L06", .1528, .5444, .2472, .4116, "left bob alt"], ["L07", 0, .7791, .1463, .2209, "fade"], ["L08", .8509, .7909, .1491, .2091, "fade"],
        ["L09", .1231, .2091, .0463, .1933, "drop sway-top"], ["L10", .8296, .2091, .0454, .1933, "drop sway-top"],
        ["L11", .0065, .6088, .1157, .0848, "fade sway-bottom"], ["L12", .8907, .6068, .1093, .0848, "fade sway-bottom"],
        ["L13", .1306, .904, .2343, .096, "rise sway-bottom"], ["L14", .4852, .9027, .1676, .0973, "rise sway-bottom"],
        ["L15", .7315, .902, .1722, .098, "rise sway-bottom"], ["L16", .2843, .9034, .3157, .0966, "rise sway-bottom"],
        ["L17", .1046, .925, .163, .075, "rise sway-bottom"], ["L18", .5296, .9099, .2963, .0901, "rise sway-bottom"],
        ["L19", .1676, .9507, .1611, .0493, "rise"], ["L20", .4602, .0585, .0787, .0736, "zoom glow"], ["L21", .2907, .213, .4417, .2959, "zoom sheen"]]
    },
    2: {
      label: "वक्रतुण्ड महाकाय सूर्यकोटि समप्रभ । निर्विघ्नं कुरु मे देव सर्वकार्येषु सर्वदा ॥ शुभ विवाह. Mrs. Kanti Devi & Mr. Rajkeshwar Prasad Sharma invite you to the wedding of their son Prashu and Priya, daughter of Mrs. Munni Devi & Mr. Pradeep Prasad Sharma. Tuesday, 19 January 2027. Venue: G.S. Celebration Marriage Hall, Sasaram.",
      layers: [["L00", .7852, .0007, .2148, .1354, "fade sway-tr"], ["L01", 0, 0, .2065, .1321, "fade sway-tl"],
        ["L02", .263, .0171, .2296, .0237, "fade"], ["L03", .5009, .0178, .238, .023, "fade"], ["L04", .562, .3504, .1167, .0118, "fade"], ["L05", .3204, .3504, .1167, .0118, "fade"],
        ["L06", 0, .7278, .6481, .2722, "rise"], ["L07", .7296, .4372, .2704, .3708, "right sway-right"], ["L08", 0, .4333, .2741, .3695, "left sway-left"],
        ["L09", .787, .9139, .213, .0861, "rise sway-bottom"], ["L10.png", .6306, .6936, .3333, .2959, "right venue-float"], ["L11", .7815, .7416, .1204, .0901, "right venue-float venue-qr"],
        ["L12", .6324, .9224, .1556, .0776, "rise sway-bottom"], ["L13", .7019, .9283, .1593, .0717, "rise sway-bottom"]],
      hot: [{ x: .26, y: .65, w: .50, h: .04, href: C.venue.maps, label: "Directions to " + C.venue.name },
        { x: .64, y: .7, w: .32, h: .28, href: C.venue.maps, label: "Directions to the venue", tag: "Tap for directions", tx: .797, ty: .85 }],
      scratch: true,
      bar: { bg: "#fbf5ea", ink: "#8b292f", items: [["dir"], ["cal", "phere", "Save the date"], ["show"]] }
    },
    3: {
      label: "Come join us in celebrating #Prashu_Ki_Sadi. Haldi Hues. Tuesday, 19 January 2027 at noon. Followed by lunch.",
      layers: [["L00", 0, .8692, 1, .1308, "rise"], ["L01", .3787, .716, .1991, .2419, "rise float"],
        ["L02", 0, 0, .5556, .0828, "drop twinkle"], ["L03", .4194, 0, .5806, .0828, "drop twinkle alt"], ["L04.png", .4417, .6187, .1102, .0723, "zoom glow"]],
      bar: { bg: "#fbf4e6", ink: "#b05f26", items: [["cal", "haldi"]] }
    },
    4: {
      label: "Dwar Puja, Tuesday, 19 January 2027 from 6:30 PM.",
      layers: [["L00", .0102, .0276, .1083, .1867, "drop sway-top"], ["L01", .8824, .0276, .1093, .1867, "drop sway-top"],
        ["L02", .6444, .0329, .1343, .1631, "fade sway-bottom"], ["L03", .2148, .0329, .1343, .1631, "fade sway-bottom"]],
      bar: { bg: "#fffaf6", ink: "#d02a42", items: [["cal", "dwar-puja"]] }
    },
    5: {
      id: "events",
      label: "#Prashu_Ki_Sadi. The Sangeet Affair. Monday, 18 January 2027 at 6:30 PM. Followed by dinner.",
      layers: [["L00", .3009, .5108, .4741, .4793, "rise float"]],
      neon: true,
      sparks: [[.08, .22], [.18, .1], [.31, .17], [.47, .08], [.62, .15], [.79, .1], [.9, .24], [.12, .62], [.22, .7], [.86, .63], [.78, .72], [.05, .8], [.94, .82], [.4, .58], [.62, .6]],
      bar: { bg: "#0d0907", ink: "#e2c48a", items: [["cal", "sangeet"]] }
    },
    8: {
      id: "contact",
      label: "Be our guest. We are excited to have you! #Prashu_Ki_Sadi. From " + C.contacts[0].name + ", " + C.contacts[0].phone + ". " + C.home.address + ".",
      layers: [["L00", 0, .6844, .9954, .3156, "rise"], ["L01", .7889, .6384, .1778, .1269, "zoom glow"],
        ["L02", .0056, 0, .1509, .2216, "drop sway-top"], ["L03", .8491, 0, .1509, .2216, "drop sway-top"],
        ["L04", .0574, 0, .4398, .1183, "drop sway-tl"], ["L05", .4593, 0, .4407, .1183, "drop sway-tr"]],
      hot: [{ x: .18, y: .49, w: .64, h: .055, href: "tel:" + C.contacts[0].phone, label: "Call " + C.contacts[0].name },
        { x: .19, y: .58, w: .54, h: .065, href: C.home.maps, label: "Directions to the Sharma residence" },
        { x: .78, y: .632, w: .2, h: .14, href: C.venue.maps, label: "Directions to the venue", tag: "Tap for venue", tx: .878, ty: .6 }]
    }
  };

  var ritualArtwork = {
    "sangeet": 5, "tilak": "39%", "haldi": 3, "dwar-puja": 4, "phere": "52.5%", "vidai": "65.3%"
  };
  var ritualPages = C.events.map(function (e) { return ritualArtwork[e.id]; });
  var bookPages = [1, 2].concat(ritualPages, [8]);

  function ritualPage(page, event, preview) {
    if (typeof page === "number") return card(page, preview);
    var date = fmt(at(event, "12:00"), { weekday: "long", day: "numeric", month: "long", year: "numeric" });
    var label = event.name + ", " + date + " at " + clock(event.start) + " IST";
    var time = event.id === "tilak" ? '<span class="tilak-time">At ' + clock(event.start) + "</span>" : "";
    var mandap = event.id === "phere" ? '<img class="phere-mandap" src="img/p7_L07.webp" alt="" loading="lazy">' : "";
    return '<section class="ritual-card" aria-label="' + esc(label) + '">' +
      '<div class="ritual-art" aria-hidden="true" style="--ritual-position:' + page + '">' + time + mandap + '</div></section>' +
      (preview ? "" : '<div class="bar"><button type="button" class="chip js-cal" data-ev="' + event.id + '">' + icon("cal") + esc(event.name) + "</button></div>");
  }

  function card(n, preview) {
    var p = P[n];
    var h = '<section class="card' + (preview ? ' in"' : '" id="' + (p.id || "page" + n) + '"') + ' data-page="' + n + '" role="img" aria-label="' + esc(p.label) + '">' +
      '<img class="bg" src="img/p' + n + '.webp" alt="" ' + (n > 1 ? 'loading="lazy"' : "") + ' width="1080" height="1521">';
    p.layers.forEach(function (L, i) {
      var cls = L[5] || "", src = "img/p" + n + "_" + L[0] + (L[0].indexOf(".") === -1 ? ".webp" : "");
      var delayIndex = L[0] === "L11" && n === 2 ? i - 1 : i;
      var style = "left:" + (L[1] * 100) + "%;top:" + (L[2] * 100) + "%;width:" + (L[3] * 100) + "%;height:" + (L[4] * 100) + "%;" +
        "transition-delay:" + (0.08 * (delayIndex % 7)).toFixed(2) + "s;";
      if (cls.indexOf("sheen") > -1) style += "--m:url(" + new URL(src, location.href).href + ");";
      h += '<div class="ly ' + cls + '" style="' + style + '"><img src="' + src + '" alt="" ' + (n > 1 ? 'loading="lazy"' : "") + "></div>";
    });
    if (p.neon) h += '<img class="neon" src="img/p5_neon.webp" alt="" loading="lazy">';
    (p.sparks || []).forEach(function (s, i) {
      h += '<i class="spark" style="left:' + (s[0] * 100) + "%;top:" + (s[1] * 100) + "%;animation-delay:" + (-(i * 0.37) % 2.6).toFixed(2) + 's"></i>';
    });
    if (preview) return h + "</section>";
    (p.hot || []).forEach(function (s) {
      h += '<a class="hot" href="' + esc(s.href) + '"' + (/^http/.test(s.href) ? ' target="_blank" rel="noopener"' : "") +
        ' style="left:' + (s.x * 100) + "%;top:" + (s.y * 100) + "%;width:" + (s.w * 100) + "%;height:" + (s.h * 100) + '%" aria-label="' + esc(s.label) + '"></a>';
      if (s.tag) h += '<span class="hot-tag" style="left:' + (s.tx * 100) + "%;top:" + (s.ty * 100) + '%">' + esc(s.tag) + "</span>";
    });
    if (p.scratch) h += '<div class="scratch" aria-hidden="true"><canvas></canvas></div>';
    h += "</section>";
    if (p.bar) {
      h += '<div class="bar" style="--bar-bg:' + p.bar.bg + ";--chip-ink:" + p.bar.ink + ";--chip-line:" + p.bar.ink + '">' + p.bar.items.map(function (it) {
        if (it[0] === "dir") return '<a class="chip" href="' + esc(C.venue.maps) + '" target="_blank" rel="noopener">' + icon("pin") + "Directions</a>";
        if (it[0] === "show") return '<button type="button" class="chip js-show">' + icon("eye") + "Show the date</button>";
        var e = evById(it[1]);
        return '<button type="button" class="chip js-cal" data-ev="' + e.id + '">' + icon("cal") + esc(it[2] || e.name) + "</button>";
      }).join("") + "</div>";
    }
    return h;
  }

  /* ---------------- dates ---------------- */
  function at(e, t) { return new Date(e.date + "T" + t + ":00+05:30"); }
  function fmt(d, o) { return new Intl.DateTimeFormat("en-IN", Object.assign({ timeZone: "Asia/Kolkata" }, o)).format(d); }
  function clock(t) { var p = t.split(":"), h = +p[0], ap = h >= 12 ? "PM" : "AM"; h = h % 12 || 12; return h + ":" + p[1] + " " + ap; }
  function stamp(d) { return d.toISOString().replace(/[-:]/g, "").replace(/\.\d{3}/, ""); }
  function calendarDates(e) {
    if (!e.start) {
      var nextDay = new Date(Date.parse(e.date) + 864e5).toISOString().slice(0, 10);
      return [e.date.replace(/-/g, ""), nextDay.replace(/-/g, "")];
    }
    var start = at(e, e.start);
    return [stamp(start), stamp(new Date(start.getTime() + 2 * 36e5))];
  }

  /* ---------------- extra sections ---------------- */
  function countdownSec() {
    return '<section class="sec" id="countdown"><p class="kicker">Save the date</p><h2 class="title">Counting the days</h2>' +
      '<div class="orn"><i></i><b></b><i></i></div>' +
      '<div class="cd" role="timer"><div><b data-k="d">0</b><span>Days</span></div><div><b data-k="h">00</b><span>Hours</span></div>' +
      '<div><b data-k="m">00</b><span>Minutes</span></div><div><b data-k="s">00</b><span>Seconds</span></div></div>' +
      '<p class="cd-for">' + esc(C.countdownLabel) + "</p></section>";
  }
  function scheduleSec() {
    var days = {};
    C.events.forEach(function (e) { (days[e.date] = days[e.date] || []).push(e); });
    return '<section class="sec" id="schedule"><p class="kicker">' + esc(C.hashtag) + '</p><h2 class="title">The celebrations</h2>' +
      '<div class="orn"><i></i><b></b><i></i></div><p class="lead">Every function at a glance. Tap the calendar to add one to your phone.</p>' +
      Object.keys(days).map(function (d) {
        var first = at(days[d][0], "12:00");
        return '<div class="day"><h3>' + fmt(first, { weekday: "long" }) + "<span>" + fmt(first, { day: "numeric", month: "long" }) + "</span></h3>" +
          days[d].map(function (e) {
            return '<div class="ev">' + (e.start ? "<time>" + clock(e.start) + "</time>" : "<span>Time TBA</span>") + "<div><strong>" + esc(e.name) + "</strong>" + (e.note ? "<em>" + esc(e.note) + "</em>" : "") +
              '</div><button type="button" class="js-cal" data-ev="' + e.id + '" aria-label="Add ' + esc(e.name) + ' to calendar">' + icon("cal") + "</button></div>";
          }).join("") + "</div>";
      }).join("") +
      '<div class="btns all-cal"><button type="button" class="btn ghost js-all">' + icon("cal") + "Add all functions to calendar</button></div></section>";
  }
  function venueSec() {
    var v = C.venue;
    return '<section class="sec" id="venue"><p class="kicker">Venue</p><h2 class="title">Where to find us</h2><div class="orn"><i></i><b></b><i></i></div>' +
      '<p class="venue-name">' + esc(v.name) + '</p><p class="venue-addr">' + esc(v.address).replace(/\n/g, "<br>") + "</p>" +
      '<div class="map"><iframe title="Map of ' + esc(v.name) + '" src="' + esc(v.embed) + '" loading="lazy" referrerpolicy="no-referrer-when-downgrade"></iframe></div>' +
      '<div class="btns"><a class="btn" href="' + esc(v.maps) + '" target="_blank" rel="noopener">' + icon("pin") + "Get directions</a></div>" +
      "</section>";
  }
  function peopleSec() {
    return '<section class="sec" id="people"><p class="kicker">With love from</p><h2 class="title">The Sharma family</h2><div class="orn"><i></i><b></b><i></i></div>' +
      '<div class="people">' + C.contacts.map(function (p) {
        var digits = p.phone.replace(/\D/g, "");
        return '<div class="person"><div><b>' + esc(p.name) + "</b><span>" + esc(p.phone.replace(/^\+91(\d{5})(\d{5})$/, "+91 $1 $2")) + '</span></div><div class="acts">' +
          '<a class="round" href="tel:' + esc(p.phone) + '" aria-label="Call ' + esc(p.name) + '">' + icon("phone") + "</a>" +
          '<a class="round wa" href="https://wa.me/' + digits + '" target="_blank" rel="noopener" aria-label="WhatsApp ' + esc(p.name) + '">' + icon("wa") + "</a></div></div>";
      }).join("") + "</div>" +
      '<p class="home">' + esc(C.home.address) + '</p><div class="btns"><a class="btn ghost" href="' + esc(C.home.maps) + '" target="_blank" rel="noopener">' + icon("home") + "Directions to the Sharma residence</a></div></section>";
  }
  function footer() {
    return '<footer class="foot"><p class="names">Prashu<span>&amp;</span>Priya</p><p class="tag">' + esc(C.hashtag) + "</p>" +
      '<div class="btns"><button type="button" class="btn js-share">' + icon("share") + 'Share invitation</button><button type="button" class="btn js-book">' + icon("book") + "View the e-card</button></div>" +
      "<small>" + esc(C.celebrationDates) + " · Sasaram</small></footer>";
  }

  /* ---------------- build ---------------- */
  function build() {
    var site = el('<main class="site" id="top"></main>');
    site.innerHTML = card(1) + card(2) + countdownSec() +
      ritualPages.map(function (page, i) { return ritualPage(page, C.events[i], false); }).join("") +
      scheduleSec() + venueSec() + card(8) + peopleSec() + footer();
    doc.body.appendChild(site);
    doc.body.appendChild(el('<button type="button" class="music" aria-label="Play music" aria-pressed="false">' + icon("mute") + "</button>"));
    doc.body.appendChild(el('<nav class="nav" aria-label="Sections">' +
      [["top", "home", "Invite"], ["events", "events", "Events"], ["venue", "pin", "Venue"], ["share", "share", "Share"], ["contact", "phone", "Contact"]].map(function (n) {
        return '<a href="#' + n[0] + '" data-t="' + n[0] + '">' + icon(n[1]) + n[2] + "</a>";
      }).join("") + "</nav>"));
    doc.body.appendChild(el('<canvas id="fx" aria-hidden="true"></canvas>'));
    doc.body.appendChild(el('<div id="toast" role="status" aria-live="polite"></div>'));
  }

  /* ---------------- opening doors ---------------- */
  function gate() {
    if (params.get("gate") === "0") { doc.body.classList.add("open"); return; }
    doc.body.classList.add("locked");
    var strings = [6, 18, 30, 70, 82, 94].map(function (x, i) {
      return '<img src="img/p1_L02.webp" alt="" style="left:' + x + "%;animation-delay:" + (-i * 0.7) + 's">';
    }).join("");
    var g = el('<div class="gate" role="dialog" aria-label="Open the invitation">' +
      '<div class="door door-l"></div><div class="door door-r"></div>' +
      '<div class="gate-toran">' + strings + "</div>" +
      '<div class="gate-center">' +
        '<img class="gate-ganesh" src="img/p1_L20.webp" alt="">' +
        '<p class="gate-shloka">॥ श्री गणेशाय नमः ॥</p>' +
        '<div class="seal"><img src="img/p1_L21.webp" alt="Prashu and Priya monogram"></div>' +
        (guest ? '<p class="gate-dear">Dear <strong>' + esc(guest) + "</strong>,</p>" : "") +
        '<p class="gate-line">You are invited</p>' +
        '<button type="button" class="gate-btn">Tap to open</button>' +
      "</div></div>");
    doc.body.appendChild(g);
    var done = false;
    function open() {
      if (done) return;
      done = true;
      playMusic();
      g.classList.add("opening");
      doc.body.classList.add("opening");
      window.scrollTo(0, 0);
      reveal($(".card"));
      setTimeout(function () {
        doc.body.classList.remove("locked", "opening");
        doc.body.classList.add("open");
        g.classList.add("gone");
        setTimeout(function () { g.remove(); }, 700);
      }, reduce ? 200 : 1800);
    }
    g.addEventListener("click", open);
    setTimeout(function () { $(".gate-btn", g).focus({ preventScroll: true }); }, 60);
  }

  /* ---------------- reveal cards when they scroll in ---------------- */
  function reveal(c) { if (c) c.classList.add("in"); }
  function watch() {
    if (!("IntersectionObserver" in window) || reduce) { $$(".card").forEach(reveal); return; }
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) { reveal(e.target); io.unobserve(e.target); } });
    }, { threshold: 0.12 });
    $$(".card").forEach(function (c) { io.observe(c); });
    /* highlight the nav item for the part on screen */
    var marks = ["top", "events", "venue", "contact"].map(function (id) { return doc.getElementById(id); });
    var nav = new IntersectionObserver(function (es) {
      es.forEach(function (e) {
        if (!e.isIntersecting) return;
        $$(".nav a").forEach(function (a) { a.classList.toggle("on", a.getAttribute("data-t") === e.target.id); });
      });
    }, { rootMargin: "-45% 0px -50% 0px" });
    marks.forEach(function (m) { if (m) nav.observe(m); });
  }

  /* ---------------- scratch the date ---------------- */
  function scratch() {
    var box = $(".scratch");
    if (!box) return;
    var cv = $("canvas", box), ctx = cv.getContext("2d"), done = false, down = false, last = null, moves = 0;
    var dpr = Math.min(window.devicePixelRatio || 1, 2);
    function paint() {
      var w = box.clientWidth, h = box.clientHeight;
      if (!w) return;
      cv.width = w * dpr; cv.height = h * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      var g = ctx.createLinearGradient(0, 0, w, h);
      [["#9a6a2c", 0], ["#f3dca4", .3], ["#b8863f", .5], ["#fff0c4", .72], ["#94642a", 1]].forEach(function (s) { g.addColorStop(s[1], s[0]); });
      ctx.globalCompositeOperation = "source-over"; ctx.fillStyle = g; ctx.fillRect(0, 0, w, h);
      ctx.strokeStyle = "rgba(110,70,20,.35)"; ctx.lineWidth = 1;
      for (var i = -h; i < w; i += 9) { ctx.beginPath(); ctx.moveTo(i, 0); ctx.lineTo(i + h, h); ctx.stroke(); }
      for (var k = 0; k < w * h / 40; k++) { ctx.fillStyle = "rgba(255,255,255," + (Math.random() * .25).toFixed(2) + ")"; ctx.fillRect(Math.random() * w, Math.random() * h, 1.3, 1.3); }
      ctx.fillStyle = "rgba(255,248,226,.92)";
      var pw = w * .84, ph = h * .56;
      ctx.beginPath(); if (ctx.roundRect) ctx.roundRect((w - pw) / 2, (h - ph) / 2, pw, ph, ph / 2); else ctx.rect((w - pw) / 2, (h - ph) / 2, pw, ph); ctx.fill();
      ctx.fillStyle = "#7f1c22"; ctx.textAlign = "center"; ctx.textBaseline = "middle";
      var fs = Math.max(9, Math.min(13, w / 19));
      ctx.font = "600 " + fs + "px Montserrat, sans-serif";
      try { ctx.letterSpacing = "2px"; } catch (e) {}
      ctx.fillText("SCRATCH TO REVEAL", w / 2, h / 2 - fs * .62);
      ctx.fillText("THE DATE", w / 2, h / 2 + fs * .78);
    }
    function pos(e) { var r = cv.getBoundingClientRect(); return { x: e.clientX - r.left, y: e.clientY - r.top }; }
    function rub(p) {
      var r = Math.max(14, box.clientWidth * .09);
      ctx.globalCompositeOperation = "destination-out"; ctx.lineCap = "round"; ctx.lineWidth = r * 2;
      if (last) { ctx.beginPath(); ctx.moveTo(last.x, last.y); ctx.lineTo(p.x, p.y); ctx.stroke(); }
      ctx.beginPath(); ctx.arc(p.x, p.y, r, 0, 7); ctx.fill();
      last = p;
      if (++moves % 5 === 0) check();
    }
    function check() {
      var w = cv.width, h = cv.height, d = ctx.getImageData(0, 0, w, h).data, step = Math.max(4, Math.round(w / 40)), c = 0, t = 0;
      for (var y = 0; y < h; y += step) for (var x = 0; x < w; x += step) { t++; if (d[(y * w + x) * 4 + 3] < 40) c++; }
      if (c / t > .45) show();
    }
    function show() {
      if (done) return;
      done = true;
      box.classList.add("done");
      $$(".js-show").forEach(function (b) { b.remove(); });
      var r = box.getBoundingClientRect();
      burst(r.left + r.width / 2, r.top + r.height / 2);
      chime();
      toast("Tuesday, 19 January 2027");
    }
    cv.addEventListener("pointerdown", function (e) { if (done) return; down = true; last = null; try { cv.setPointerCapture(e.pointerId); } catch (x) {} rub(pos(e)); e.preventDefault(); });
    cv.addEventListener("pointermove", function (e) { if (down && !done) { rub(pos(e)); e.preventDefault(); } });
    ["pointerup", "pointercancel", "pointerleave"].forEach(function (n) { cv.addEventListener(n, function () { down = false; last = null; }); });
    $$(".js-show").forEach(function (b) { b.addEventListener("click", show); });
    paint();
    if (doc.fonts && doc.fonts.ready) doc.fonts.ready.then(function () { if (!done && !moves) paint(); });
    var rt; window.addEventListener("resize", function () { if (!done) { clearTimeout(rt); rt = setTimeout(paint, 200); } });
  }

  /* ---------------- countdown ---------------- */
  function countdown() {
    var target = at(evById("phere"), evById("phere").start), cells = {};
    $$("[data-k]").forEach(function (n) { cells[n.getAttribute("data-k")] = n; });
    function pad(n) { return (n < 10 ? "0" : "") + n; }
    (function tick() {
      var s = Math.floor((target - Date.now()) / 1000);
      if (s <= 0) { $(".cd-for").textContent = "The celebrations have begun!"; ["d", "h", "m", "s"].forEach(function (k) { cells[k].textContent = "0"; }); return; }
      cells.d.textContent = Math.floor(s / 86400); cells.h.textContent = pad(Math.floor(s % 86400 / 3600));
      cells.m.textContent = pad(Math.floor(s % 3600 / 60)); cells.s.textContent = pad(s % 60);
      setTimeout(tick, 1000 - Date.now() % 1000);
    })();
  }

  /* ---------------- calendar ---------------- */
  var where = C.venue.name + ", " + C.venue.address;
  function gcal(e) {
    return "https://calendar.google.com/calendar/render?action=TEMPLATE&text=" + encodeURIComponent(e.name + " · " + C.couple + " " + C.hashtag) +
      "&dates=" + calendarDates(e).join("/") + "&location=" + encodeURIComponent(where) +
      "&details=" + encodeURIComponent((e.note ? e.note + "\n" : "") + location.href.split("?")[0]);
  }
  function ics(list) {
    var o = ["BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//Prashu Ki Sadi//EN"];
    list.forEach(function (e) {
      var dates = calendarDates(e), type = e.start ? ":" : ";VALUE=DATE:";
      o.push("BEGIN:VEVENT", "UID:" + e.id + "-prashu-priya-2027@invite", "DTSTAMP:" + stamp(new Date()), "DTSTART" + type + dates[0], "DTEND" + type + dates[1],
        "SUMMARY:" + (e.name + " · " + C.couple).replace(/([,;])/g, "\\$1"), "LOCATION:" + where.replace(/([,;])/g, "\\$1"),
        "DESCRIPTION:" + (e.note || C.hashtag).replace(/([,;])/g, "\\$1"));
      if (e.start) o.push("BEGIN:VALARM", "TRIGGER:-PT2H", "ACTION:DISPLAY", "DESCRIPTION:" + e.name, "END:VALARM");
      o.push("END:VEVENT");
    });
    o.push("END:VCALENDAR");
    return o.join("\r\n");
  }
  function download(name, text) {
    var a = doc.createElement("a");
    a.href = URL.createObjectURL(new Blob([text], { type: "text/calendar" }));
    a.download = name; doc.body.appendChild(a); a.click();
    setTimeout(function () { URL.revokeObjectURL(a.href); a.remove(); }, 600);
  }
  function calendar() {
    doc.addEventListener("click", function (ev) {
      var b = ev.target.closest(".js-cal");
      if (b) {
        var e = evById(b.getAttribute("data-ev")), date = at(e, "12:00");
        sheet("<h3>" + esc(e.name) + "</h3><p>" + fmt(date, { weekday: "long", day: "numeric", month: "long" }) + (e.start ? ", " + clock(e.start) + " IST" : " · Time TBA") + "</p>" +
          '<a class="btn" target="_blank" rel="noopener" href="' + esc(gcal(e)) + '">Google Calendar</a>' +
          '<button type="button" class="btn ghost js-ics">Apple / Outlook calendar</button>', function (s) {
            $(".js-ics", s).addEventListener("click", function () { download(e.id + ".ics", ics([e])); closeSheet(); });
          });
      }
      if (ev.target.closest(".js-all")) download("prashu-ki-sadi.ics", ics(C.events));
    });
  }

  /* ---------------- sheet + e-card viewer ---------------- */
  var ov;
  function sheet(html, after, cls) {
    closeSheet();
    ov = el('<div class="overlay ' + (cls || "") + '"><div class="sheet" role="dialog" aria-modal="true"><button type="button" class="x" aria-label="Close">×</button>' + html + "</div></div>");
    doc.body.appendChild(ov);
    requestAnimationFrame(function () { ov.classList.add("in"); });
    ov.addEventListener("click", function (e) { if (e.target === ov || e.target.closest(".x")) closeSheet(); });
    $(".x", ov).focus();
    if (after) after($(".sheet", ov));
  }
  function closeSheet() { if (!ov) return; var o = ov; ov = null; o.classList.remove("in"); setTimeout(function () { o.remove(); }, 260); }
  doc.addEventListener("keydown", function (e) { if (e.key === "Escape") closeSheet(); });
  function book(i) {
    i = (i + bookPages.length) % bookPages.length;
    var page = bookPages[i];
    var content = typeof page === "number" ? card(page, true) : ritualPage(page, C.events[i - 2], true);
    sheet('<div class="book-page">' + content + '</div><div class="pager"><button type="button" class="pv" aria-label="Previous page">‹</button>' +
      (i + 1) + ' / ' + bookPages.length + '<button type="button" class="nx" aria-label="Next page">›</button></div>', function (s) {
        $(".pv", s).addEventListener("click", function () { book(i - 1); });
        $(".nx", s).addEventListener("click", function () { book(i + 1); });
        var x0 = null;
        s.addEventListener("touchstart", function (e) { x0 = e.touches[0].clientX; }, { passive: true });
        s.addEventListener("touchend", function (e) { if (x0 === null) return; var dx = e.changedTouches[0].clientX - x0; x0 = null; if (Math.abs(dx) > 40) book(i + (dx < 0 ? 1 : -1)); });
      }, "book");
  }

  /* ---------------- music ---------------- */
  var audio, mbtn, want = false;
  function setupMusic() {
    mbtn = $(".music");
    audio = new Audio(C.music); audio.loop = true; audio.preload = "auto"; audio.volume = .6;
    function sync() {
      var on = !audio.paused;
      mbtn.classList.toggle("on", on); mbtn.setAttribute("aria-pressed", on); mbtn.setAttribute("aria-label", on ? "Pause music" : "Play music");
      mbtn.innerHTML = icon(on ? "music" : "mute");
    }
    audio.addEventListener("play", sync); audio.addEventListener("pause", sync);
    mbtn.addEventListener("click", function () { if (audio.paused) playMusic(); else { want = false; audio.pause(); } });
    doc.addEventListener("visibilitychange", function () { if (doc.hidden) audio.pause(); else if (want) audio.play().catch(function () {}); });
    if (params.get("gate") === "0") {
      doc.addEventListener("click", function (event) {
        if (!mbtn.contains(event.target) && audio.paused) playMusic();
      }, { once: true });
    }
  }
  function playMusic() { want = true; audio.play().catch(function () { want = false; }); }
  function chime() {
    try {
      var A = window.AudioContext || window.webkitAudioContext, ac = new A(), t0 = ac.currentTime;
      [[880, 0], [1318.5, .09], [1760, .18], [2637, .3]].forEach(function (n) {
        var o = ac.createOscillator(), g = ac.createGain();
        o.frequency.value = n[0]; g.gain.setValueAtTime(0, t0 + n[1]); g.gain.linearRampToValueAtTime(.1, t0 + n[1] + .01);
        g.gain.exponentialRampToValueAtTime(.0001, t0 + n[1] + 1.4); o.connect(g); g.connect(ac.destination); o.start(t0 + n[1]); o.stop(t0 + n[1] + 1.5);
      });
      setTimeout(function () { ac.close(); }, 2500);
    } catch (e) {}
  }

  /* ---------------- petals + confetti ---------------- */
  var cv, cx, W = 0, H = 0, petals = [], bits = [], running = false;
  var COLS = ["#f4a300", "#e9731b", "#ffc93c", "#e8889b", "#c72d2d"];
  function rnd(a, b) { return a + Math.random() * (b - a); }
  function petal(top) { return { x: rnd(0, W), y: top ? rnd(-60, -10) : rnd(0, H), s: rnd(5, 10), vy: rnd(.3, .8), vx: rnd(-.2, .2), r: rnd(0, 6), vr: rnd(-.015, .015), f: rnd(0, 6), c: COLS[Math.floor(Math.random() * COLS.length)], a: rnd(.55, .9) }; }
  function shape(s) { cx.beginPath(); cx.moveTo(0, -s); cx.bezierCurveTo(s * .85, -s * .7, s * .75, s * .55, 0, s); cx.bezierCurveTo(-s * .75, s * .55, -s * .85, -s * .7, 0, -s); cx.fill(); }
  function frame() {
    if (!running) return;
    cx.clearRect(0, 0, W, H);
    petals.forEach(function (p, i) {
      p.f += .02; p.r += p.vr; p.y += p.vy; p.x += p.vx + Math.sin(p.f) * .4;
      if (p.y > H + 20) petals[i] = petal(true);
      cx.save(); cx.translate(p.x, p.y); cx.rotate(p.r); cx.scale(1, .4 + .6 * Math.abs(Math.cos(p.f))); cx.globalAlpha = p.a; cx.fillStyle = p.c; shape(p.s); cx.restore();
    });
    for (var j = bits.length - 1; j >= 0; j--) {
      var b = bits[j];
      b.vy += .16; b.vx *= .985; b.x += b.vx; b.y += b.vy; b.r += b.vr; b.l--;
      if (b.l <= 0 || b.y > H + 30) { bits.splice(j, 1); continue; }
      cx.save(); cx.translate(b.x, b.y); cx.rotate(b.r); cx.globalAlpha = Math.min(1, b.l / 30); cx.fillStyle = b.c;
      if (b.p) shape(b.s); else cx.fillRect(-b.s / 2, -b.s / 3, b.s, b.s * .66);
      cx.restore();
    }
    requestAnimationFrame(frame);
  }
  function burst(x, y) {
    var cols = COLS.concat(["#e2c48a", "#fff3dc"]);
    for (var i = 0; i < (reduce ? 20 : 110); i++) {
      var a = rnd(0, 6.28), sp = rnd(2, 9);
      bits.push({ x: x, y: y, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp - 4.5, r: rnd(0, 6), vr: rnd(-.25, .25), s: rnd(5, 10), c: cols[Math.floor(Math.random() * cols.length)], l: rnd(70, 140), p: Math.random() < .5 });
    }
  }
  function fx() {
    cv = $("#fx"); cx = cv.getContext("2d");
    function size() { var d = Math.min(devicePixelRatio || 1, 2); W = innerWidth; H = innerHeight; cv.width = W * d; cv.height = H * d; cx.setTransform(d, 0, 0, d, 0, 0); }
    size(); addEventListener("resize", size);
    if (!reduce) for (var i = 0; i < 12; i++) petals.push(petal(false));
    running = true; requestAnimationFrame(frame);
    doc.addEventListener("visibilitychange", function () { if (doc.hidden) running = false; else if (!running) { running = true; requestAnimationFrame(frame); } });
  }

  /* ---------------- share, toast ---------------- */
  function toast(m) { var t = $("#toast"); t.textContent = m; t.classList.add("in"); clearTimeout(toast.t); toast.t = setTimeout(function () { t.classList.remove("in"); }, 2600); }
  function misc() {
    $$('.js-share, a[href="#share"]').forEach(function (b) { b.addEventListener("click", function (ev) {
      ev.preventDefault();
      var url = location.href.split("?")[0], text = "You are invited to the wedding of Prashu & Priya · " + C.celebrationDates + " · " + C.hashtag;
      if (navigator.share) navigator.share({ title: doc.title, text: text, url: url }).catch(function () {});
      else window.open("https://wa.me/?text=" + encodeURIComponent(text + "\n" + url), "_blank", "noopener");
    }); });
    $(".js-book").addEventListener("click", function () { book(0); });
  }

  function start() {
    doc.documentElement.classList.add("js");
    build();
    gate();
    setupMusic();
    fx();
    watch();
    scratch();
    countdown();
    calendar();
    misc();
    if (doc.body.classList.contains("open")) $$(".card").slice(0, 1).forEach(reveal);
  }
  if (doc.readyState === "loading") doc.addEventListener("DOMContentLoaded", start); else start();
})();
