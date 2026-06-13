/* @ds-bundle: {"format":3,"namespace":"OomDesignSystem_2ff2db","components":[],"sourceHashes":{"site/App.jsx":"cb066b34fe1e","site/Placeholder.jsx":"cd24958c3bf9","site/content.js":"844d5401f837","site/tweaks-panel.jsx":"57fac7f3caf9","ui_kits/app/Composer.jsx":"69d537bed71b","ui_kits/app/Icon.jsx":"eb66eaaf0672","ui_kits/app/Login.jsx":"8ada07f2f3f4","ui_kits/app/Sidebar.jsx":"a7474881dca7","ui_kits/web/Hero.jsx":"c80e1bb80bb2","ui_kits/web/Nav.jsx":"28dda12813bb","ui_kits/web/Pieces.jsx":"cb7731c6ac7e"},"inlinedExternals":[],"unexposedExports":[]} */

(() => {

const __ds_ns = (window.OomDesignSystem_2ff2db = window.OomDesignSystem_2ff2db || {});

const __ds_scope = {};

(__ds_ns.__errors = __ds_ns.__errors || []);

// site/App.jsx
try { (() => {
// OOM site — main app component
const {
  useState,
  useEffect,
  useRef
} = React;

// ---------- Reveal hook ----------
function useReveal() {
  const ref = useRef(null);
  useEffect(() => {
    if (!ref.current) return;
    const io = new IntersectionObserver(entries => {
      entries.forEach(e => {
        if (e.isIntersecting) e.target.classList.add('in');
      });
    }, {
      threshold: 0.1
    });
    io.observe(ref.current);
    return () => io.disconnect();
  }, []);
  return ref;
}
function Reveal({
  children,
  delay = 0,
  className = ''
}) {
  const ref = useReveal();
  return /*#__PURE__*/React.createElement("div", {
    ref: ref,
    className: `reveal ${className}`,
    style: {
      transitionDelay: `${delay}ms`
    }
  }, children);
}

// ---------- Nav ----------
function Nav({
  lang,
  setLang,
  t
}) {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);
  const langs = [{
    code: 'en',
    label: 'EN'
  }, {
    code: 'th',
    label: 'TH'
  }, {
    code: 'da',
    label: 'DA'
  }, {
    code: 'sv',
    label: 'SV'
  }];
  return /*#__PURE__*/React.createElement("header", {
    className: `nav ${scrolled ? 'scrolled' : ''}`
  }, /*#__PURE__*/React.createElement("div", {
    className: "shell nav-inner"
  }, /*#__PURE__*/React.createElement("a", {
    href: "#top",
    className: "nav-brand",
    "aria-label": "OOM home"
  }, /*#__PURE__*/React.createElement("img", {
    src: "../assets/logo-mark.svg",
    alt: ""
  }), /*#__PURE__*/React.createElement("span", {
    className: "brand-text"
  }, "OOM")), /*#__PURE__*/React.createElement("nav", {
    className: "nav-links"
  }, /*#__PURE__*/React.createElement("a", {
    href: "#approach"
  }, t.nav.method), /*#__PURE__*/React.createElement("a", {
    href: "#services"
  }, t.nav.services), /*#__PURE__*/React.createElement("a", {
    href: "#work"
  }, t.nav.work), /*#__PURE__*/React.createElement("a", {
    href: "#contact"
  }, t.nav.contact)), /*#__PURE__*/React.createElement("div", {
    className: "lang-switch",
    role: "group",
    "aria-label": "Language"
  }, langs.map((l, i) => /*#__PURE__*/React.createElement(React.Fragment, {
    key: l.code
  }, i > 0 && /*#__PURE__*/React.createElement("span", {
    className: "sep"
  }, "/"), /*#__PURE__*/React.createElement("button", {
    className: lang === l.code ? 'active' : '',
    onClick: () => setLang(l.code),
    "aria-pressed": lang === l.code
  }, l.label))))));
}

// ---------- Hero ----------
function Hero({
  t
}) {
  return /*#__PURE__*/React.createElement("section", {
    className: "hero shell",
    id: "top"
  }, /*#__PURE__*/React.createElement(Reveal, null, /*#__PURE__*/React.createElement("div", {
    className: "hero-eyebrow"
  }, /*#__PURE__*/React.createElement("span", {
    className: "dot"
  }), /*#__PURE__*/React.createElement("span", {
    className: "eyebrow"
  }, t.hero.eyebrow))), /*#__PURE__*/React.createElement(Reveal, {
    delay: 80
  }, /*#__PURE__*/React.createElement("h1", {
    className: "hero-title"
  }, t.hero.title_a, /*#__PURE__*/React.createElement("em", null, t.hero.title_em), t.hero.title_b, /*#__PURE__*/React.createElement("em", null, t.hero.title_em2), t.hero.title_c)), /*#__PURE__*/React.createElement(Reveal, {
    delay: 160
  }, /*#__PURE__*/React.createElement("p", {
    className: "hero-sub"
  }, t.hero.sub)), /*#__PURE__*/React.createElement(Reveal, {
    delay: 240
  }, /*#__PURE__*/React.createElement("div", {
    className: "hero-meta"
  }, t.hero.meta.map((m, i) => /*#__PURE__*/React.createElement("div", {
    key: i,
    className: "item"
  }, /*#__PURE__*/React.createElement("span", {
    className: "label"
  }, m.label), /*#__PURE__*/React.createElement("span", {
    className: "val"
  }, m.val))))));
}

// ---------- Marquee ----------
function Marquee({
  items
}) {
  // duplicate the items so it loops seamlessly
  const doubled = [...items, ...items];
  return /*#__PURE__*/React.createElement("div", {
    className: "marquee",
    "aria-hidden": "true"
  }, /*#__PURE__*/React.createElement("div", {
    className: "marquee-track"
  }, doubled.map((s, i) => /*#__PURE__*/React.createElement(React.Fragment, {
    key: i
  }, /*#__PURE__*/React.createElement("span", null, s), /*#__PURE__*/React.createElement("span", {
    className: "dot"
  })))));
}

// ---------- Mission ----------
function Mission({
  t
}) {
  return /*#__PURE__*/React.createElement("section", {
    className: "section shell",
    id: "mission"
  }, /*#__PURE__*/React.createElement("div", {
    className: "mission"
  }, /*#__PURE__*/React.createElement("div", {
    className: "section-num"
  }, t.mission.num), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement(Reveal, null, /*#__PURE__*/React.createElement("h2", {
    className: "section-title",
    style: {
      marginBottom: 48
    }
  }, t.mission.title_a, /*#__PURE__*/React.createElement("em", null, t.mission.title_em), t.mission.title_b, /*#__PURE__*/React.createElement("em", null, t.mission.title_em2), t.mission.title_c)), /*#__PURE__*/React.createElement(Reveal, {
    delay: 120
  }, /*#__PURE__*/React.createElement("div", {
    className: "body"
  }, t.mission.body.map((p, i) => /*#__PURE__*/React.createElement("p", {
    key: i
  }, p)))), /*#__PURE__*/React.createElement(Reveal, {
    delay: 200
  }, /*#__PURE__*/React.createElement("div", {
    className: "signature"
  }, /*#__PURE__*/React.createElement("div", {
    className: "avatar"
  }, "O"), /*#__PURE__*/React.createElement("div", {
    className: "who"
  }, /*#__PURE__*/React.createElement("div", {
    className: "name"
  }, "Oom Noksakul"), /*#__PURE__*/React.createElement("div", {
    className: "role"
  }, t.mission.sig_role)))))));
}

// ---------- Method ----------
function Method({
  t
}) {
  return /*#__PURE__*/React.createElement("section", {
    className: "section shell",
    id: "approach"
  }, /*#__PURE__*/React.createElement("div", {
    className: "section-header"
  }, /*#__PURE__*/React.createElement("div", {
    className: "section-num"
  }, t.method.num), /*#__PURE__*/React.createElement(Reveal, null, /*#__PURE__*/React.createElement("h2", {
    className: "section-title"
  }, t.method.title_a, /*#__PURE__*/React.createElement("em", null, t.method.title_em), t.method.title_b))), /*#__PURE__*/React.createElement(Reveal, {
    delay: 100
  }, /*#__PURE__*/React.createElement("div", {
    className: "method-grid"
  }, t.method.cells.map((c, i) => /*#__PURE__*/React.createElement("div", {
    className: "method-cell",
    key: i
  }, /*#__PURE__*/React.createElement("div", {
    className: "num"
  }, c.num), /*#__PURE__*/React.createElement("h3", null, c.title_a, /*#__PURE__*/React.createElement("em", null, c.title_em)), /*#__PURE__*/React.createElement("p", null, c.desc), /*#__PURE__*/React.createElement("div", {
    className: "balance"
  }, c.tags.map((tg, j) => /*#__PURE__*/React.createElement("span", {
    key: j,
    className: "pill"
  }, tg))))))), /*#__PURE__*/React.createElement(Reveal, {
    delay: 200
  }, /*#__PURE__*/React.createElement("div", {
    className: "method-diagram"
  }, /*#__PURE__*/React.createElement("svg", {
    viewBox: "0 0 600 380",
    xmlns: "http://www.w3.org/2000/svg"
  }, /*#__PURE__*/React.createElement("g", {
    fill: "none",
    strokeWidth: "1.5"
  }, /*#__PURE__*/React.createElement("circle", {
    cx: "220",
    cy: "180",
    r: "140",
    stroke: "#1A1A1A",
    opacity: "0.55"
  }), /*#__PURE__*/React.createElement("circle", {
    cx: "380",
    cy: "180",
    r: "140",
    stroke: "#1A1A1A",
    opacity: "0.55"
  }), /*#__PURE__*/React.createElement("circle", {
    cx: "300",
    cy: "280",
    r: "140",
    stroke: "#12A0BC",
    opacity: "0.7"
  })), /*#__PURE__*/React.createElement("text", {
    x: "160",
    y: "80",
    fontFamily: "var(--font-mono)",
    fontSize: "11",
    fill: "#1A1A1A",
    letterSpacing: "1.5"
  }, "USER NEED"), /*#__PURE__*/React.createElement("text", {
    x: "408",
    y: "80",
    fontFamily: "var(--font-mono)",
    fontSize: "11",
    fill: "#1A1A1A",
    letterSpacing: "1.5"
  }, "BUSINESS VALUE"), /*#__PURE__*/React.createElement("text", {
    x: "232",
    y: "370",
    fontFamily: "var(--font-mono)",
    fontSize: "11",
    fill: "#12A0BC",
    letterSpacing: "1.5"
  }, "SOCIAL SUSTAINABILITY"), /*#__PURE__*/React.createElement("circle", {
    cx: "300",
    cy: "220",
    r: "4",
    fill: "#1A1A1A"
  }), /*#__PURE__*/React.createElement("text", {
    x: "312",
    y: "226",
    fontFamily: "var(--font-serif)",
    fontSize: "14",
    fontStyle: "italic",
    fill: "#1A1A1A"
  }, "where the work lives")), /*#__PURE__*/React.createElement("div", {
    className: "caption"
  }, t.method.diagram_caption))));
}

// ---------- Services ----------
function Services({
  t
}) {
  return /*#__PURE__*/React.createElement("section", {
    className: "section shell",
    id: "services"
  }, /*#__PURE__*/React.createElement("div", {
    className: "section-header"
  }, /*#__PURE__*/React.createElement("div", {
    className: "section-num"
  }, t.services.num), /*#__PURE__*/React.createElement(Reveal, null, /*#__PURE__*/React.createElement("h2", {
    className: "section-title"
  }, t.services.title_a, /*#__PURE__*/React.createElement("em", null, t.services.title_em), t.services.title_b))), /*#__PURE__*/React.createElement(Reveal, {
    delay: 100
  }, /*#__PURE__*/React.createElement("div", {
    className: "services"
  }, t.services.rows.map((r, i) => /*#__PURE__*/React.createElement("a", {
    className: "service-row",
    key: i,
    href: "#contact"
  }, /*#__PURE__*/React.createElement("span", {
    className: "num"
  }, String(i + 1).padStart(2, '0')), /*#__PURE__*/React.createElement("div", {
    className: "name"
  }, r.name), /*#__PURE__*/React.createElement("div", {
    className: "desc"
  }, r.desc), /*#__PURE__*/React.createElement("div", {
    className: "tag"
  }, r.tag))))));
}

// ---------- Work ----------
function Work({
  t
}) {
  return /*#__PURE__*/React.createElement("section", {
    className: "section shell",
    id: "work"
  }, /*#__PURE__*/React.createElement("div", {
    className: "section-header"
  }, /*#__PURE__*/React.createElement("div", {
    className: "section-num"
  }, t.work.num), /*#__PURE__*/React.createElement(Reveal, null, /*#__PURE__*/React.createElement("h2", {
    className: "section-title"
  }, t.work.title_a, /*#__PURE__*/React.createElement("em", null, t.work.title_em), t.work.title_b))), /*#__PURE__*/React.createElement(Reveal, {
    delay: 100
  }, /*#__PURE__*/React.createElement("div", {
    className: "work-grid"
  }, t.work.cards.map((c, i) => /*#__PURE__*/React.createElement("article", {
    className: `work-card size-${c.size}`,
    key: i
  }, /*#__PURE__*/React.createElement("div", {
    className: "img"
  }, /*#__PURE__*/React.createElement(Placeholder, {
    shape: c.shape,
    idx: i
  }), /*#__PURE__*/React.createElement("div", {
    className: "arrow",
    "aria-hidden": "true"
  }, /*#__PURE__*/React.createElement("svg", {
    viewBox: "0 0 16 16",
    fill: "none"
  }, /*#__PURE__*/React.createElement("path", {
    d: "M3 13 L13 3 M13 3 H6 M13 3 V10",
    stroke: "#1A1A1A",
    strokeWidth: "1.5",
    strokeLinecap: "round",
    strokeLinejoin: "round"
  })))), /*#__PURE__*/React.createElement("div", {
    className: "meta"
  }, /*#__PURE__*/React.createElement("div", {
    className: "eyebrow-row"
  }, /*#__PURE__*/React.createElement("span", null, c.eyebrow), /*#__PURE__*/React.createElement("span", null, c.tag)), /*#__PURE__*/React.createElement("h3", null, c.title), /*#__PURE__*/React.createElement("p", null, c.desc)))))));
}

// ---------- Testimonials ----------
function Testimonials({
  t
}) {
  return /*#__PURE__*/React.createElement("section", {
    className: "section shell",
    id: "testimonials"
  }, /*#__PURE__*/React.createElement("div", {
    className: "section-header"
  }, /*#__PURE__*/React.createElement("div", {
    className: "section-num"
  }, t.testimonials.num), /*#__PURE__*/React.createElement(Reveal, null, /*#__PURE__*/React.createElement("h2", {
    className: "section-title"
  }, t.testimonials.title_a, /*#__PURE__*/React.createElement("em", null, t.testimonials.title_em), t.testimonials.title_b))), /*#__PURE__*/React.createElement(Reveal, {
    delay: 100
  }, /*#__PURE__*/React.createElement("div", {
    className: "testimonial-row"
  }, t.testimonials.quotes.map((q, i) => /*#__PURE__*/React.createElement("div", {
    className: "testimonial",
    key: i
  }, /*#__PURE__*/React.createElement("div", {
    className: "quote"
  }, q.quote), /*#__PURE__*/React.createElement("div", {
    className: "who"
  }, /*#__PURE__*/React.createElement("div", {
    className: "avatar"
  }, q.initial), /*#__PURE__*/React.createElement("div", {
    className: "text"
  }, /*#__PURE__*/React.createElement("div", {
    className: "name"
  }, q.name), /*#__PURE__*/React.createElement("div", {
    className: "role"
  }, q.role))))))), /*#__PURE__*/React.createElement(Reveal, {
    delay: 200
  }, /*#__PURE__*/React.createElement("div", {
    className: "client-strip"
  }, /*#__PURE__*/React.createElement("div", {
    className: "label"
  }, t.testimonials.clients_label), /*#__PURE__*/React.createElement("div", {
    className: "logos"
  }, /*#__PURE__*/React.createElement("span", {
    className: "client-logo"
  }, "Nordregio"), /*#__PURE__*/React.createElement("span", {
    className: "client-logo italic"
  }, "Folkh\xE4lsan"), /*#__PURE__*/React.createElement("span", {
    className: "client-logo mono"
  }, "UNDP/TH"), /*#__PURE__*/React.createElement("span", {
    className: "client-logo"
  }, "Roskilde Festival"), /*#__PURE__*/React.createElement("span", {
    className: "client-logo italic"
  }, "Stadsbiblioteket"), /*#__PURE__*/React.createElement("span", {
    className: "client-logo mono"
  }, "CIVITAS")))));
}

// ---------- Contact ----------
function Contact({
  t
}) {
  const [inquiry, setInquiry] = useState(t.contact.form.inquiry_options[0]);
  const [budget, setBudget] = useState('');
  const [timeline, setTimeline] = useState('');
  const [form, setForm] = useState({
    name: '',
    email: '',
    org: '',
    heard: '',
    message: ''
  });
  const onChange = k => e => setForm(f => ({
    ...f,
    [k]: e.target.value
  }));
  const onSubmit = e => {
    e.preventDefault();
    const lines = [`Name: ${form.name}`, `Organisation: ${form.org}`, `Type: ${inquiry}`, `Budget: ${budget}`, `Timeline: ${timeline}`, `How they heard: ${form.heard}`, '', form.message];
    const subject = encodeURIComponent(`${inquiry} — ${form.name || 'New enquiry'}`);
    const body = encodeURIComponent(lines.join('\n'));
    window.location.href = `mailto:mnoksakul@gmail.com?subject=${subject}&body=${body}`;
  };
  return /*#__PURE__*/React.createElement("section", {
    className: "contact shell",
    id: "contact"
  }, /*#__PURE__*/React.createElement("div", {
    className: "lead-col"
  }, /*#__PURE__*/React.createElement(Reveal, null, /*#__PURE__*/React.createElement("h2", null, t.contact.heading_a, /*#__PURE__*/React.createElement("em", null, t.contact.heading_em), t.contact.heading_b)), /*#__PURE__*/React.createElement(Reveal, {
    delay: 120
  }, /*#__PURE__*/React.createElement("p", null, t.contact.lead)), /*#__PURE__*/React.createElement(Reveal, {
    delay: 200
  }, /*#__PURE__*/React.createElement("div", {
    className: "direct"
  }, /*#__PURE__*/React.createElement("div", null, t.contact.direct_label), /*#__PURE__*/React.createElement("a", {
    href: "mailto:mnoksakul@gmail.com"
  }, "mnoksakul@gmail.com")))), /*#__PURE__*/React.createElement(Reveal, {
    delay: 100
  }, /*#__PURE__*/React.createElement("form", {
    className: "form",
    onSubmit: onSubmit
  }, /*#__PURE__*/React.createElement("div", {
    className: "field-row"
  }, /*#__PURE__*/React.createElement("div", {
    className: "field"
  }, /*#__PURE__*/React.createElement("label", {
    htmlFor: "f-name"
  }, t.contact.form.name), /*#__PURE__*/React.createElement("input", {
    id: "f-name",
    type: "text",
    required: true,
    value: form.name,
    onChange: onChange('name')
  })), /*#__PURE__*/React.createElement("div", {
    className: "field"
  }, /*#__PURE__*/React.createElement("label", {
    htmlFor: "f-email"
  }, t.contact.form.email), /*#__PURE__*/React.createElement("input", {
    id: "f-email",
    type: "email",
    required: true,
    value: form.email,
    onChange: onChange('email')
  }))), /*#__PURE__*/React.createElement("div", {
    className: "field"
  }, /*#__PURE__*/React.createElement("label", {
    htmlFor: "f-org"
  }, t.contact.form.org), /*#__PURE__*/React.createElement("input", {
    id: "f-org",
    type: "text",
    value: form.org,
    onChange: onChange('org')
  })), /*#__PURE__*/React.createElement("div", {
    className: "field"
  }, /*#__PURE__*/React.createElement("label", null, t.contact.form.inquiry), /*#__PURE__*/React.createElement("div", {
    className: "chip-group"
  }, t.contact.form.inquiry_options.map(opt => /*#__PURE__*/React.createElement("button", {
    type: "button",
    key: opt,
    className: `chip ${inquiry === opt ? 'active' : ''}`,
    onClick: () => setInquiry(opt)
  }, opt)))), /*#__PURE__*/React.createElement("div", {
    className: "field-row"
  }, /*#__PURE__*/React.createElement("div", {
    className: "field"
  }, /*#__PURE__*/React.createElement("label", {
    htmlFor: "f-budget"
  }, t.contact.form.budget), /*#__PURE__*/React.createElement("select", {
    id: "f-budget",
    value: budget,
    onChange: e => setBudget(e.target.value)
  }, /*#__PURE__*/React.createElement("option", {
    value: ""
  }, "\u2014"), t.contact.form.budget_options.map(o => /*#__PURE__*/React.createElement("option", {
    key: o,
    value: o
  }, o)))), /*#__PURE__*/React.createElement("div", {
    className: "field"
  }, /*#__PURE__*/React.createElement("label", {
    htmlFor: "f-timeline"
  }, t.contact.form.timeline), /*#__PURE__*/React.createElement("select", {
    id: "f-timeline",
    value: timeline,
    onChange: e => setTimeline(e.target.value)
  }, /*#__PURE__*/React.createElement("option", {
    value: ""
  }, "\u2014"), t.contact.form.timeline_options.map(o => /*#__PURE__*/React.createElement("option", {
    key: o,
    value: o
  }, o))))), /*#__PURE__*/React.createElement("div", {
    className: "field"
  }, /*#__PURE__*/React.createElement("label", {
    htmlFor: "f-heard"
  }, t.contact.form.heard), /*#__PURE__*/React.createElement("input", {
    id: "f-heard",
    type: "text",
    value: form.heard,
    onChange: onChange('heard')
  })), /*#__PURE__*/React.createElement("div", {
    className: "field"
  }, /*#__PURE__*/React.createElement("label", {
    htmlFor: "f-msg"
  }, t.contact.form.message), /*#__PURE__*/React.createElement("textarea", {
    id: "f-msg",
    placeholder: t.contact.form.message_ph,
    required: true,
    value: form.message,
    onChange: onChange('message')
  })), /*#__PURE__*/React.createElement("div", {
    className: "submit-row"
  }, /*#__PURE__*/React.createElement("button", {
    type: "submit",
    className: "submit-btn"
  }, t.contact.form.submit, /*#__PURE__*/React.createElement("span", {
    className: "arrow"
  }, /*#__PURE__*/React.createElement("svg", {
    width: "10",
    height: "10",
    viewBox: "0 0 10 10",
    fill: "none"
  }, /*#__PURE__*/React.createElement("path", {
    d: "M1 5h7M5 2l3 3-3 3",
    stroke: "currentColor",
    strokeWidth: "1.5",
    strokeLinecap: "round",
    strokeLinejoin: "round"
  })))), /*#__PURE__*/React.createElement("span", {
    className: "submit-note"
  }, t.contact.form.submit_note)))));
}

// ---------- Footer ----------
function Foot({
  t,
  lang
}) {
  const year = new Date().getFullYear();
  return /*#__PURE__*/React.createElement("footer", {
    className: "foot"
  }, /*#__PURE__*/React.createElement("div", {
    className: "shell"
  }, /*#__PURE__*/React.createElement("div", {
    className: "foot-grid"
  }, /*#__PURE__*/React.createElement("div", {
    className: "col"
  }, /*#__PURE__*/React.createElement("img", {
    src: "../assets/logo-wordmark.svg",
    alt: "OOM"
  }), /*#__PURE__*/React.createElement("p", {
    className: "blurb"
  }, t.footer.blurb)), /*#__PURE__*/React.createElement("div", {
    className: "col"
  }, /*#__PURE__*/React.createElement("div", {
    className: "eyebrow-l"
  }, t.footer.practice), /*#__PURE__*/React.createElement("a", {
    href: "#approach"
  }, t.footer.practice_links[0]), /*#__PURE__*/React.createElement("a", {
    href: "#services"
  }, t.footer.practice_links[1]), /*#__PURE__*/React.createElement("a", {
    href: "#work"
  }, t.footer.practice_links[2]), /*#__PURE__*/React.createElement("a", {
    href: "#contact"
  }, t.footer.practice_links[3])), /*#__PURE__*/React.createElement("div", {
    className: "col"
  }, /*#__PURE__*/React.createElement("div", {
    className: "eyebrow-l"
  }, t.footer.languages), /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 13,
      color: 'var(--ink-soft)',
      lineHeight: 1.7
    }
  }, t.footer.lang_list)), /*#__PURE__*/React.createElement("div", {
    className: "col"
  }, /*#__PURE__*/React.createElement("div", {
    className: "eyebrow-l"
  }, t.footer.elsewhere), /*#__PURE__*/React.createElement("a", {
    href: "#"
  }, "LinkedIn"), /*#__PURE__*/React.createElement("a", {
    href: "#"
  }, "Are.na"), /*#__PURE__*/React.createElement("a", {
    href: "#"
  }, "Substack"))), /*#__PURE__*/React.createElement("div", {
    className: "foot-bottom"
  }, /*#__PURE__*/React.createElement("span", null, t.footer.copyright), /*#__PURE__*/React.createElement("div", {
    className: "right"
  }, /*#__PURE__*/React.createElement("span", null, t.footer.based), /*#__PURE__*/React.createElement("span", null, year)))));
}

// ---------- Tweaks panel ----------
const TWEAK_DEFAULTS = /*EDITMODE-BEGIN*/{
  "accent": "#12A0BC",
  "paper": "#F4EFE6",
  "headlineWeight": 300,
  "density": "comfortable"
} /*EDITMODE-END*/;
function OomTweaks() {
  const [t, setTweak] = useTweaks(TWEAK_DEFAULTS);
  useEffect(() => {
    document.documentElement.style.setProperty('--tide', t.accent);
    document.documentElement.style.setProperty('--paper', t.paper);
  }, [t.accent, t.paper]);
  useEffect(() => {
    const sheet = document.getElementById('tweak-sheet') || (() => {
      const s = document.createElement('style');
      s.id = 'tweak-sheet';
      document.head.appendChild(s);
      return s;
    })();
    const sectionPad = t.density === 'tight' ? '64px' : t.density === 'airy' ? '128px' : '96px';
    sheet.textContent = `
      .hero-title, .section-title, .contact .lead-col h2 { font-weight: ${t.headlineWeight} !important; }
      .section { padding: ${sectionPad} 0 !important; }
    `;
  }, [t.headlineWeight, t.density]);
  return /*#__PURE__*/React.createElement(TweaksPanel, {
    title: "Tweaks"
  }, /*#__PURE__*/React.createElement(TweakSection, {
    title: "Palette"
  }, /*#__PURE__*/React.createElement(TweakColor, {
    label: "Accent",
    value: t.accent,
    onChange: v => setTweak('accent', v)
  }), /*#__PURE__*/React.createElement(TweakColor, {
    label: "Paper",
    value: t.paper,
    onChange: v => setTweak('paper', v)
  })), /*#__PURE__*/React.createElement(TweakSection, {
    title: "Typography"
  }, /*#__PURE__*/React.createElement(TweakRadio, {
    label: "Headline weight",
    value: String(t.headlineWeight),
    options: [{
      value: '200',
      label: '200'
    }, {
      value: '300',
      label: '300'
    }, {
      value: '400',
      label: '400'
    }, {
      value: '500',
      label: '500'
    }],
    onChange: v => setTweak('headlineWeight', Number(v))
  })), /*#__PURE__*/React.createElement(TweakSection, {
    title: "Layout"
  }, /*#__PURE__*/React.createElement(TweakRadio, {
    label: "Density",
    value: t.density,
    options: [{
      value: 'tight',
      label: 'Tight'
    }, {
      value: 'comfortable',
      label: 'Comfy'
    }, {
      value: 'airy',
      label: 'Airy'
    }],
    onChange: v => setTweak('density', v)
  })));
}

// ---------- App ----------
function App() {
  const [lang, setLang] = useState('en');
  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);
  const t = window.OOM_CONTENT[lang];
  return /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement(Nav, {
    lang: lang,
    setLang: setLang,
    t: t
  }), /*#__PURE__*/React.createElement("main", null, /*#__PURE__*/React.createElement(Hero, {
    t: t
  }), /*#__PURE__*/React.createElement(Marquee, {
    items: t.marquee
  }), /*#__PURE__*/React.createElement(Mission, {
    t: t
  }), /*#__PURE__*/React.createElement(Method, {
    t: t
  }), /*#__PURE__*/React.createElement(Services, {
    t: t
  }), /*#__PURE__*/React.createElement(Work, {
    t: t
  }), /*#__PURE__*/React.createElement(Testimonials, {
    t: t
  }), /*#__PURE__*/React.createElement(Contact, {
    t: t
  })), /*#__PURE__*/React.createElement(Foot, {
    t: t,
    lang: lang
  }), /*#__PURE__*/React.createElement(OomTweaks, null));
}
ReactDOM.createRoot(document.getElementById('root')).render(/*#__PURE__*/React.createElement(App, null));
})(); } catch (e) { __ds_ns.__errors.push({ path: "site/App.jsx", error: String((e && e.message) || e) }); }

// site/Placeholder.jsx
try { (() => {
// Image placeholders — abstract editorial shapes that act as work-card hero imagery.
// All use stone/tide palette and feel like printed plates rather than photos.

const Placeholder = ({
  shape,
  idx = 0
}) => {
  const palettes = [{
    bg: '#ECE4D5',
    fg: '#1A1A1A',
    accent: '#12A0BC'
  }, {
    bg: '#D3ECF1',
    fg: '#0C7888',
    accent: '#1A1A1A'
  }, {
    bg: '#DDE3D6',
    fg: '#4F6250',
    accent: '#12A0BC'
  }, {
    bg: '#EFD6CC',
    fg: '#873D27',
    accent: '#1A1A1A'
  }, {
    bg: '#E0D8C7',
    fg: '#1A1A1A',
    accent: '#12A0BC'
  }, {
    bg: '#F4EFE6',
    fg: '#12A0BC',
    accent: '#1A1A1A'
  }];
  const p = palettes[idx % palettes.length];
  if (shape === 'arches') {
    return /*#__PURE__*/React.createElement("svg", {
      viewBox: "0 0 600 450",
      preserveAspectRatio: "xMidYMid slice",
      style: {
        background: p.bg
      }
    }, /*#__PURE__*/React.createElement("g", {
      fill: "none",
      stroke: p.fg,
      strokeWidth: "2"
    }, /*#__PURE__*/React.createElement("path", {
      d: "M 60 360 Q 60 120 180 120 Q 300 120 300 360"
    }), /*#__PURE__*/React.createElement("path", {
      d: "M 180 360 Q 180 80 300 80 Q 420 80 420 360"
    }), /*#__PURE__*/React.createElement("path", {
      d: "M 300 360 Q 300 160 420 160 Q 540 160 540 360"
    })), /*#__PURE__*/React.createElement("line", {
      x1: "40",
      y1: "360",
      x2: "560",
      y2: "360",
      stroke: p.accent,
      strokeWidth: "2"
    }), /*#__PURE__*/React.createElement("circle", {
      cx: "300",
      cy: "80",
      r: "4",
      fill: p.accent
    }));
  }
  if (shape === 'wave') {
    return /*#__PURE__*/React.createElement("svg", {
      viewBox: "0 0 600 450",
      preserveAspectRatio: "xMidYMid slice",
      style: {
        background: p.bg
      }
    }, /*#__PURE__*/React.createElement("path", {
      d: "M 0 280 Q 75 200 150 280 T 300 280 T 450 280 T 600 280",
      fill: "none",
      stroke: p.fg,
      strokeWidth: "2"
    }), /*#__PURE__*/React.createElement("path", {
      d: "M 0 320 Q 75 240 150 320 T 300 320 T 450 320 T 600 320",
      fill: "none",
      stroke: p.fg,
      strokeWidth: "1.5",
      opacity: "0.6"
    }), /*#__PURE__*/React.createElement("path", {
      d: "M 0 360 Q 75 280 150 360 T 300 360 T 450 360 T 600 360",
      fill: "none",
      stroke: p.accent,
      strokeWidth: "1.5",
      opacity: "0.5"
    }), /*#__PURE__*/React.createElement("circle", {
      cx: "150",
      cy: "280",
      r: "6",
      fill: p.accent
    }), /*#__PURE__*/React.createElement("circle", {
      cx: "450",
      cy: "280",
      r: "6",
      fill: p.fg
    }));
  }
  if (shape === 'circles') {
    return /*#__PURE__*/React.createElement("svg", {
      viewBox: "0 0 600 450",
      preserveAspectRatio: "xMidYMid slice",
      style: {
        background: p.bg
      }
    }, /*#__PURE__*/React.createElement("circle", {
      cx: "240",
      cy: "225",
      r: "160",
      fill: "none",
      stroke: p.fg,
      strokeWidth: "2"
    }), /*#__PURE__*/React.createElement("circle", {
      cx: "360",
      cy: "225",
      r: "120",
      fill: "none",
      stroke: p.fg,
      strokeWidth: "2"
    }), /*#__PURE__*/React.createElement("line", {
      x1: "80",
      y1: "225",
      x2: "520",
      y2: "225",
      stroke: p.accent,
      strokeWidth: "2"
    }), /*#__PURE__*/React.createElement("circle", {
      cx: "300",
      cy: "225",
      r: "3",
      fill: p.accent
    }));
  }
  if (shape === 'grid') {
    return /*#__PURE__*/React.createElement("svg", {
      viewBox: "0 0 600 450",
      preserveAspectRatio: "xMidYMid slice",
      style: {
        background: p.bg
      }
    }, /*#__PURE__*/React.createElement("g", {
      fill: "none",
      stroke: p.fg,
      strokeWidth: "1",
      opacity: "0.5"
    }, Array.from({
      length: 6
    }).map((_, i) => /*#__PURE__*/React.createElement("line", {
      key: `h${i}`,
      x1: "60",
      y1: 70 + i * 60,
      x2: "540",
      y2: 70 + i * 60
    })), Array.from({
      length: 9
    }).map((_, i) => /*#__PURE__*/React.createElement("line", {
      key: `v${i}`,
      x1: 60 + i * 60,
      y1: "70",
      x2: 60 + i * 60,
      y2: "370"
    }))), /*#__PURE__*/React.createElement("rect", {
      x: "120",
      y: "130",
      width: "120",
      height: "120",
      fill: p.fg
    }), /*#__PURE__*/React.createElement("rect", {
      x: "300",
      y: "190",
      width: "180",
      height: "120",
      fill: "none",
      stroke: p.accent,
      strokeWidth: "2"
    }), /*#__PURE__*/React.createElement("circle", {
      cx: "360",
      cy: "160",
      r: "12",
      fill: p.accent
    }));
  }
  if (shape === 'lines') {
    return /*#__PURE__*/React.createElement("svg", {
      viewBox: "0 0 600 450",
      preserveAspectRatio: "xMidYMid slice",
      style: {
        background: p.bg
      }
    }, Array.from({
      length: 18
    }).map((_, i) => /*#__PURE__*/React.createElement("line", {
      key: i,
      x1: 60 + i * 28,
      y1: "80",
      x2: 140 + i * 28,
      y2: "370",
      stroke: i % 5 === 0 ? p.accent : p.fg,
      strokeWidth: i % 5 === 0 ? 2 : 1,
      opacity: i % 3 === 0 ? 1 : 0.7
    })), /*#__PURE__*/React.createElement("line", {
      x1: "50",
      y1: "225",
      x2: "550",
      y2: "225",
      stroke: p.fg,
      strokeWidth: "1.5"
    }));
  }
  if (shape === 'spiral') {
    const path = [];
    let r = 4,
      theta = 0;
    for (let i = 0; i < 200; i++) {
      const x = 300 + r * Math.cos(theta);
      const y = 225 + r * Math.sin(theta);
      path.push(`${i === 0 ? 'M' : 'L'} ${x.toFixed(1)} ${y.toFixed(1)}`);
      theta += 0.18;
      r += 0.85;
    }
    return /*#__PURE__*/React.createElement("svg", {
      viewBox: "0 0 600 450",
      preserveAspectRatio: "xMidYMid slice",
      style: {
        background: p.bg
      }
    }, /*#__PURE__*/React.createElement("path", {
      d: path.join(' '),
      fill: "none",
      stroke: p.fg,
      strokeWidth: "1.5"
    }), /*#__PURE__*/React.createElement("circle", {
      cx: "300",
      cy: "225",
      r: "6",
      fill: p.accent
    }));
  }
  return null;
};
window.Placeholder = Placeholder;
})(); } catch (e) { __ds_ns.__errors.push({ path: "site/Placeholder.jsx", error: String((e && e.message) || e) }); }

// site/content.js
try { (() => {
// Multilingual content for OOM (Out of Madness)
// Languages: English (default), Thai, Danish, Swedish

window.OOM_CONTENT = {
  en: {
    nav: {
      method: 'Approach',
      services: 'Services',
      work: 'Work',
      contact: 'Contact'
    },
    hero: {
      eyebrow: 'A design consultancy',
      title_a: 'Designs that meet ',
      title_em: 'people, business,',
      title_b: ' and ',
      title_em2: 'the world',
      title_c: ' they share.',
      sub: 'AI can help anyone make a design. Our work is making sure those designs actually meet user needs, generate business value, and engage with social sustainability.',
      meta: [{
        label: 'Founded',
        val: 'Copenhagen'
      }, {
        label: 'Working in',
        val: 'EN · TH · DA · SV'
      }, {
        label: 'Practice',
        val: 'Independent · since 2019'
      }]
    },
    marquee: ['Service design', 'Systemic challenges', 'Participatory research', 'Public sector', 'Healthcare', 'Climate', 'Education', 'Workshop facilitation', 'Strategy'],
    mission: {
      num: '01 — Mission',
      title_a: 'Anyone can ',
      title_em: 'generate',
      title_b: ' a design. The hard part is ',
      title_em2: 'why',
      title_c: '.',
      body: ['I believe design is responsible for more than the surface of a thing. It is responsible for who it serves, what it asks of them, and what it leaves behind.', 'OOM is a small practice for organisations carrying systemic challenges — in public services, climate, health, and the long second half of digital transformation.', 'My job is to help you slow down enough to design well, and move quickly enough to design at all.'],
      sig_role: 'Founder · OOM (Out of Madness)'
    },
    method: {
      num: '02 — Approach',
      title_a: 'Design thinking, ',
      title_em: 'in conversation with',
      title_b: ' the people it is for.',
      cells: [{
        num: '01',
        title_a: 'Listen ',
        title_em: 'first',
        desc: 'Before a brief, before a Figma file, before AI. Field interviews, lived-experience workshops, journey mapping with the people the system actually touches.',
        tags: ['Research', 'Ethnography']
      }, {
        num: '02',
        title_a: 'Frame the ',
        title_em: 'real problem',
        desc: 'Most briefs describe a symptom. We translate the symptom into the systemic question underneath, and stay with that question longer than is comfortable.',
        tags: ['Strategy', 'Systems mapping']
      }, {
        num: '03',
        title_a: 'Co-design, ',
        title_em: 'don\'t consult',
        desc: 'Solutions are built with users, frontline staff, and stakeholders in the room — not delivered to them. Power is moved, not just heard.',
        tags: ['Participatory', 'Workshops']
      }, {
        num: '04',
        title_a: 'Prototype for ',
        title_em: 'three audiences',
        desc: 'Every prototype is tested against three questions at once: does it meet a real need, does it earn its keep, does it leave the world a little better than we found it?',
        tags: ['Prototyping', 'Pilots']
      }],
      diagram_caption: 'Three constraints, balanced — never optimised for one alone.'
    },
    services: {
      num: '03 — Services',
      title_a: 'How we ',
      title_em: 'work together',
      title_b: '.',
      rows: [{
        name: 'Service & system design',
        desc: 'End-to-end service design for public sector, healthcare, and mission-driven organisations. Journey work, blueprints, governance, the unglamorous middle.',
        tag: '8–24 weeks'
      }, {
        name: 'Strategic research',
        desc: 'Mixed-methods research with a participatory backbone. Field studies, expert interviews, lived-experience panels. Reports that name what is actually going on.',
        tag: '4–12 weeks'
      }, {
        name: 'Workshop facilitation',
        desc: 'Custom workshops for cross-functional teams, public participation, and stakeholder alignment. Bilingual facilitation in English, Thai, Danish, and Swedish.',
        tag: '½ day to 3 days'
      }, {
        name: 'Advisory & coaching',
        desc: 'Ongoing advisory for design leads and programme directors. Monthly retainer or per-project. Bring me the hard call you have been avoiding.',
        tag: 'Monthly'
      }]
    },
    work: {
      num: '04 — Selected work',
      title_a: 'A few ',
      title_em: 'recent',
      title_b: ' engagements.',
      cards: [{
        eyebrow: 'Public sector · 2024',
        tag: 'Service design',
        title: 'Re-imagining how citizens reach a municipality',
        desc: 'Three-year service redesign with a Scandinavian municipality, built with frontline staff and 80+ residents.',
        size: 'lg',
        shape: 'arches'
      }, {
        eyebrow: 'Healthcare · 2023',
        tag: 'Participatory research',
        title: 'Care pathways for chronic conditions',
        desc: 'Patient-led research and co-designed pathways across three clinics.',
        size: 'sm',
        shape: 'wave'
      }, {
        eyebrow: 'Climate · 2024',
        tag: 'Strategy',
        title: 'A small island\'s adaptation roadmap',
        desc: 'A ten-year community-owned roadmap for a coastal town facing rising water.',
        size: 'md',
        shape: 'circles'
      }, {
        eyebrow: 'Education · 2022',
        tag: 'Programme design',
        title: 'A youth design council, run by youth',
        desc: 'A standing council that hires its own facilitators and sets its own brief.',
        size: 'md',
        shape: 'grid'
      }, {
        eyebrow: 'NGO · 2023',
        tag: 'Workshops',
        title: 'Cross-border facilitation in three languages',
        desc: 'A two-week residency moving between Thai, English, and Swedish.',
        size: 'md',
        shape: 'lines'
      }, {
        eyebrow: 'Civic tech · 2025',
        tag: 'Advisory',
        title: 'Quiet review of a public AI deployment',
        desc: 'Six months of advisory work on a contested public-sector AI rollout.',
        size: 'md',
        shape: 'spiral'
      }]
    },
    testimonials: {
      num: '05 — In their words',
      title_a: 'What ',
      title_em: 'partners',
      title_b: ' say.',
      quotes: [{
        quote: 'Oom held space for the hard conversation we had been avoiding for two years. The design came afterwards, and it was the right design because of it.',
        name: 'A. Lindgren',
        role: 'Service Director, Nordic municipality',
        initial: 'A'
      }, {
        quote: 'Rare combination of warmth, rigour, and a refusal to let anyone off the hook — including the steering committee.',
        name: 'P. Saetang',
        role: 'Programme lead, public health network',
        initial: 'P'
      }, {
        quote: 'She translated between three languages and four professions in the same room. The week paid for the year.',
        name: 'M. Holm',
        role: 'Director, civic foundation',
        initial: 'M'
      }],
      clients_label: 'Recent collaborators'
    },
    contact: {
      heading_a: 'Tell me what you are ',
      heading_em: 'working on',
      heading_b: '.',
      lead: 'A short note is fine. I read everything and reply within a few working days. If we are a fit, we will set up a call. If not, I will try to point you toward someone who is.',
      direct_label: 'Or write directly',
      form: {
        name: 'Your name',
        email: 'Email',
        org: 'Organisation',
        inquiry: 'Type of inquiry',
        inquiry_options: ['Project', 'Workshop', 'Advisory', 'Speaking', 'Other'],
        budget: 'Indicative budget',
        budget_options: ['Exploring', '< €25k', '€25–75k', '€75–200k', '€200k+', 'Pro bono / NGO'],
        timeline: 'Timeline',
        timeline_options: ['Within a month', '1–3 months', '3–6 months', 'Later this year', 'Just exploring'],
        heard: 'How did you find me?',
        message: 'What are you working on?',
        message_ph: 'A few sentences is plenty. I read everything.',
        submit: 'Send message',
        submit_note: 'I reply within a few working days.'
      }
    },
    footer: {
      blurb: 'Designs that meet user needs, generate business value, and engage with social sustainability.',
      practice: 'Practice',
      practice_links: ['Approach', 'Services', 'Selected work', 'Contact'],
      languages: 'Languages',
      lang_list: 'English · ภาษาไทย · Dansk · Svenska',
      elsewhere: 'Elsewhere',
      else_links: ['LinkedIn', 'Are.na', 'Substack'],
      copyright: '© OOM (Out of Madness) — designed with care, not noise.',
      based: 'Working between Copenhagen, Bangkok, and Stockholm.'
    }
  },
  th: {
    nav: {
      method: 'แนวทาง',
      services: 'บริการ',
      work: 'ผลงาน',
      contact: 'ติดต่อ'
    },
    hero: {
      eyebrow: 'สตูดิโอออกแบบ',
      title_a: 'การออกแบบที่ตอบรับ ',
      title_em: 'ผู้คน ธุรกิจ',
      title_b: ' และ ',
      title_em2: 'โลกใบเดียว',
      title_c: ' ที่ทุกคนใช้ร่วมกัน',
      sub: 'AI ช่วยให้ใครก็สร้างงานออกแบบได้ — งานของเราคือทำให้งานออกแบบเหล่านั้นตอบโจทย์ผู้ใช้จริง สร้างคุณค่าให้ธุรกิจ และยืนเคียงข้างความยั่งยืนของสังคม',
      meta: [{
        label: 'ตั้งอยู่',
        val: 'โคเปนเฮเกน'
      }, {
        label: 'ภาษา',
        val: 'ไทย · อังกฤษ · เดนมาร์ก · สวีเดน'
      }, {
        label: 'สตูดิโอ',
        val: 'อิสระ · ตั้งแต่ปี 2019'
      }]
    },
    marquee: ['Service design', 'โจทย์เชิงระบบ', 'การวิจัยแบบมีส่วนร่วม', 'ภาครัฐ', 'สาธารณสุข', 'สิ่งแวดล้อม', 'การศึกษา', 'การจัดเวิร์กช็อป', 'กลยุทธ์'],
    mission: {
      num: '01 — พันธกิจ',
      title_a: 'ใครก็ ',
      title_em: 'สร้าง',
      title_b: 'งานออกแบบได้ — สิ่งที่ยากคือ ',
      title_em2: 'ทำไมถึงต้องทำ',
      title_c: '',
      body: ['เราเชื่อว่างานออกแบบรับผิดชอบมากกว่าผิวของสิ่งหนึ่ง — มันรับผิดชอบต่อคนที่ใช้ ต่อสิ่งที่มันเรียกร้องจากเขา และต่อสิ่งที่มันทิ้งไว้ข้างหลัง', 'OOM เป็นสตูดิโอเล็ก ๆ ที่ทำงานกับองค์กรซึ่งกำลังแบกโจทย์เชิงระบบ — บริการสาธารณะ สิ่งแวดล้อม สาธารณสุข และครึ่งหลังของการเปลี่ยนผ่านดิจิทัล', 'หน้าที่ของเราคือช่วยให้คุณช้าลงพอที่จะออกแบบให้ดี และเร็วพอที่จะลงมือทำได้จริง'],
      sig_role: 'ผู้ก่อตั้ง · OOM (Out of Madness)'
    },
    method: {
      num: '02 — แนวทาง',
      title_a: 'Design thinking ',
      title_em: 'ในการสนทนา',
      title_b: 'กับผู้คนที่งานนั้นทำเพื่อ',
      cells: [{
        num: '01',
        title_a: 'ฟัง ',
        title_em: 'ก่อน',
        desc: 'ก่อนจะมีบรีฟ ก่อนจะมี Figma ก่อนจะถาม AI — เราออกภาคสนาม สัมภาษณ์ผู้มีประสบการณ์ตรง ทำ journey map ร่วมกับคนที่ระบบจริง ๆ แตะถึง',
        tags: ['วิจัย', 'ภาคสนาม']
      }, {
        num: '02',
        title_a: 'นิยาม ',
        title_em: 'โจทย์ที่แท้จริง',
        desc: 'บรีฟส่วนใหญ่อธิบายอาการ เราแปลอาการเป็นคำถามเชิงระบบที่อยู่ข้างใต้ และอยู่กับคำถามนั้นนานกว่าที่สบาย',
        tags: ['กลยุทธ์', 'ระบบ']
      }, {
        num: '03',
        title_a: 'Co-design ',
        title_em: 'ไม่ใช่ปรึกษา',
        desc: 'งานสร้างขึ้นร่วมกับผู้ใช้ คนหน้างาน และผู้มีส่วนได้ส่วนเสียในห้องเดียวกัน — ไม่ใช่ส่งมอบให้ อำนาจถูกย้าย ไม่ใช่แค่ถูกได้ยิน',
        tags: ['Participatory', 'Workshop']
      }, {
        num: '04',
        title_a: 'ต้นแบบเพื่อ ',
        title_em: 'สามผู้ฟัง',
        desc: 'ต้นแบบทุกชิ้นถูกทดสอบกับสามคำถามพร้อมกัน — ตอบความต้องการจริงไหม คุ้มค่าที่จะมีอยู่ไหม และทำให้โลกดีกว่าเดิมได้ไหม',
        tags: ['Prototype', 'Pilot']
      }],
      diagram_caption: 'ข้อจำกัดสามด้าน — ปรับสมดุลกัน ไม่เคยเลือกข้างใดเพียงด้านเดียว'
    },
    services: {
      num: '03 — บริการ',
      title_a: 'เรา ',
      title_em: 'ทำงานร่วมกัน',
      title_b: 'อย่างไร',
      rows: [{
        name: 'Service & system design',
        desc: 'ออกแบบบริการครบวงจรสำหรับภาครัฐ สาธารณสุข และองค์กรที่มีพันธกิจชัดเจน — journey, blueprint, ธรรมาภิบาล รวมถึงงานตรงกลางที่ไม่หรูหรา',
        tag: '8–24 สัปดาห์'
      }, {
        name: 'งานวิจัยเชิงกลยุทธ์',
        desc: 'การวิจัยหลายวิธีบนฐาน participatory — ภาคสนาม สัมภาษณ์ผู้เชี่ยวชาญ panel ของผู้มีประสบการณ์ตรง รายงานที่เรียกชื่อสิ่งที่กำลังเกิดขึ้นจริง',
        tag: '4–12 สัปดาห์'
      }, {
        name: 'การจัดเวิร์กช็อป',
        desc: 'เวิร์กช็อปเฉพาะทีม การมีส่วนร่วมของประชาชน และการประสานผู้มีส่วนได้ส่วนเสีย จัดได้สี่ภาษา — ไทย อังกฤษ เดนมาร์ก สวีเดน',
        tag: 'ครึ่งวัน – 3 วัน'
      }, {
        name: 'ที่ปรึกษาและโค้ช',
        desc: 'ที่ปรึกษาต่อเนื่องสำหรับ design lead และผู้อำนวยการโครงการ — รายเดือนหรือรายโปรเจกต์ บอกเล่าการตัดสินใจยาก ๆ ที่คุณเลี่ยงอยู่ได้เลย',
        tag: 'รายเดือน'
      }]
    },
    work: {
      num: '04 — ผลงานล่าสุด',
      title_a: 'งานในช่วง ',
      title_em: 'ที่ผ่านมา',
      title_b: '',
      cards: [{
        eyebrow: 'ภาครัฐ · 2024',
        tag: 'Service design',
        title: 'การติดต่อเทศบาล ที่คิดใหม่ทั้งระบบ',
        desc: 'งานสามปีร่วมกับเทศบาลในสแกนดิเนเวีย — ทำกับคนหน้างานและประชาชนกว่า 80 คน',
        size: 'lg',
        shape: 'arches'
      }, {
        eyebrow: 'สาธารณสุข · 2023',
        tag: 'Participatory',
        title: 'เส้นทางการดูแลโรคเรื้อรัง',
        desc: 'การวิจัยที่นำโดยผู้ป่วย และเส้นทางที่ออกแบบร่วมกัน 3 คลินิก',
        size: 'sm',
        shape: 'wave'
      }, {
        eyebrow: 'สิ่งแวดล้อม · 2024',
        tag: 'กลยุทธ์',
        title: 'แผนปรับตัวของเกาะเล็ก ๆ',
        desc: 'แผน 10 ปีที่ชุมชนเป็นเจ้าของเอง สำหรับเมืองชายฝั่งที่น้ำกำลังขึ้น',
        size: 'md',
        shape: 'circles'
      }, {
        eyebrow: 'การศึกษา · 2022',
        tag: 'ออกแบบโครงการ',
        title: 'สภาเยาวชนนักออกแบบ ที่เยาวชนเป็นคนทำเอง',
        desc: 'สภาที่จ้างผู้ดำเนินการเอง และตั้งโจทย์ของตัวเอง',
        size: 'md',
        shape: 'grid'
      }, {
        eyebrow: 'NGO · 2023',
        tag: 'Workshop',
        title: 'การประชุมข้ามพรมแดน สามภาษา',
        desc: 'residency สองสัปดาห์ ระหว่างไทย อังกฤษ และสวีเดน',
        size: 'md',
        shape: 'lines'
      }, {
        eyebrow: 'Civic tech · 2025',
        tag: 'ที่ปรึกษา',
        title: 'การทบทวนเงียบ ๆ ของการใช้ AI ในงานรัฐ',
        desc: 'งานที่ปรึกษา 6 เดือนกับการ deploy AI ภาครัฐที่กำลังถูกถกเถียง',
        size: 'md',
        shape: 'spiral'
      }]
    },
    testimonials: {
      num: '05 — เสียงจากพันธมิตร',
      title_a: 'สิ่งที่ ',
      title_em: 'พันธมิตร',
      title_b: ' พูดถึงเรา',
      quotes: [{
        quote: 'OOM เปิดพื้นที่ให้บทสนทนาที่ยากที่สุด — บทสนทนาที่เราเลี่ยงมาสองปี การออกแบบเกิดขึ้นทีหลัง และมันเป็นการออกแบบที่ถูกต้องเพราะเหตุนั้น',
        name: 'A. Lindgren',
        role: 'Service Director, เทศบาลในกลุ่มประเทศนอร์ดิก',
        initial: 'A'
      }, {
        quote: 'ผสมผสานความอบอุ่น ความเข้มงวด และการไม่ยอมปล่อยใครให้ลอยนวล รวมถึงคณะกรรมการเอง',
        name: 'P. แสงทอง',
        role: 'Programme lead, เครือข่ายสาธารณสุข',
        initial: 'P'
      }, {
        quote: 'แปลข้ามสามภาษาและสี่วิชาชีพในห้องเดียวกัน หนึ่งสัปดาห์ที่จ่ายค่าทั้งปีให้คุ้ม',
        name: 'M. Holm',
        role: 'Director, มูลนิธิภาคพลเมือง',
        initial: 'M'
      }],
      clients_label: 'พันธมิตรล่าสุด'
    },
    contact: {
      heading_a: 'เล่าให้ฟังว่า ',
      heading_em: 'คุณกำลังทำอะไรอยู่',
      heading_b: '',
      lead: 'ข้อความสั้น ๆ ก็พอ เราอ่านทุกฉบับและตอบกลับภายในไม่กี่วันทำการ ถ้าเหมาะกัน เราจะนัดคุย ถ้าไม่ เราจะลองชี้ทางให้คุณไปเจอคนที่ใช่',
      direct_label: 'หรือเขียนถึงเราโดยตรง',
      form: {
        name: 'ชื่อ',
        email: 'อีเมล',
        org: 'องค์กร',
        inquiry: 'ประเภทคำถาม',
        inquiry_options: ['โปรเจกต์', 'เวิร์กช็อป', 'ที่ปรึกษา', 'การพูด', 'อื่น ๆ'],
        budget: 'งบประมาณโดยประมาณ',
        budget_options: ['กำลังสำรวจ', '< €25k', '€25–75k', '€75–200k', '€200k+', 'Pro bono / NGO'],
        timeline: 'กรอบเวลา',
        timeline_options: ['ภายในหนึ่งเดือน', '1–3 เดือน', '3–6 เดือน', 'ปลายปีนี้', 'แค่กำลังสำรวจ'],
        heard: 'รู้จักเราจากที่ไหน',
        message: 'คุณกำลังทำอะไรอยู่',
        message_ph: 'สองสามประโยคก็พอ เราอ่านทุกฉบับ',
        submit: 'ส่งข้อความ',
        submit_note: 'ตอบกลับภายในไม่กี่วันทำการ'
      }
    },
    footer: {
      blurb: 'การออกแบบที่ตอบโจทย์ผู้ใช้จริง สร้างคุณค่าทางธุรกิจ และยืนเคียงข้างความยั่งยืนของสังคม',
      practice: 'สตูดิโอ',
      practice_links: ['แนวทาง', 'บริการ', 'ผลงาน', 'ติดต่อ'],
      languages: 'ภาษา',
      lang_list: 'English · ภาษาไทย · Dansk · Svenska',
      elsewhere: 'ที่อื่น',
      else_links: ['LinkedIn', 'Are.na', 'Substack'],
      copyright: '© OOM (Out of Madness) — ออกแบบด้วยความใส่ใจ ไม่ใช่เสียงรบกวน',
      based: 'ทำงานระหว่างโคเปนเฮเกน กรุงเทพฯ และสตอกโฮล์ม'
    }
  },
  da: {
    nav: {
      method: 'Tilgang',
      services: 'Ydelser',
      work: 'Arbejde',
      contact: 'Kontakt'
    },
    hero: {
      eyebrow: 'Et designstudie',
      title_a: 'Design der møder ',
      title_em: 'mennesker, forretning',
      title_b: ' og ',
      title_em2: 'verden',
      title_c: ' de deler.',
      sub: 'AI kan hjælpe enhver med at lave et design. Vores arbejde er at sikre, at de designs faktisk møder brugernes behov, skaber forretningsværdi og forholder sig til social bæredygtighed.',
      meta: [{
        label: 'Hjemsted',
        val: 'København'
      }, {
        label: 'Sprog',
        val: 'EN · TH · DA · SV'
      }, {
        label: 'Studie',
        val: 'Selvstændigt · siden 2019'
      }]
    },
    marquee: ['Service design', 'Systemiske udfordringer', 'Deltagende forskning', 'Offentlig sektor', 'Sundhed', 'Klima', 'Uddannelse', 'Workshop-facilitering', 'Strategi'],
    mission: {
      num: '01 — Mission',
      title_a: 'Alle kan ',
      title_em: 'generere',
      title_b: ' et design. Det svære er ',
      title_em2: 'hvorfor',
      title_c: '.',
      body: ['Jeg tror på, at design har ansvar for mere end overfladen af en ting. Det har ansvar for hvem det tjener, hvad det kræver af dem, og hvad det efterlader sig.', 'OOM er et lille studie for organisationer, der bærer systemiske udfordringer — i offentlige services, klima, sundhed og den lange anden halvdel af digital transformation.', 'Mit arbejde er at hjælpe jer med at sætte tempoet ned nok til at designe godt — og holde tempoet højt nok til at designe overhovedet.'],
      sig_role: 'Stifter · OOM (Out of Madness)'
    },
    method: {
      num: '02 — Tilgang',
      title_a: 'Designtænkning, ',
      title_em: 'i samtale med',
      title_b: ' de mennesker det er for.',
      cells: [{
        num: '01',
        title_a: 'Lyt ',
        title_em: 'først',
        desc: 'Før briefen, før Figma-filen, før AI. Feltinterviews, workshops med levede erfaringer, journey-mapping med dem systemet faktisk berører.',
        tags: ['Research', 'Etnografi']
      }, {
        num: '02',
        title_a: 'Indram ',
        title_em: 'det egentlige problem',
        desc: 'De fleste briefs beskriver et symptom. Vi oversætter symptomet til det systemiske spørgsmål under det, og bliver der længere end behageligt.',
        tags: ['Strategi', 'Systemkortlægning']
      }, {
        num: '03',
        title_a: 'Co-design, ',
        title_em: 'ikke konsulter',
        desc: 'Løsninger bygges sammen med brugere, frontlinjepersonale og interessenter — ikke leveret til dem. Magt flyttes, ikke bare høres.',
        tags: ['Deltagende', 'Workshops']
      }, {
        num: '04',
        title_a: 'Prototyp for ',
        title_em: 'tre publikummer',
        desc: 'Hver prototype testes mod tre spørgsmål: møder den et reelt behov, tjener den til sin plads, efterlader den verden lidt bedre end vi fandt den?',
        tags: ['Prototyper', 'Pilots']
      }],
      diagram_caption: 'Tre vilkår, balanceret — aldrig optimeret for ét alene.'
    },
    services: {
      num: '03 — Ydelser',
      title_a: 'Sådan ',
      title_em: 'arbejder',
      title_b: ' vi sammen.',
      rows: [{
        name: 'Service- og systemdesign',
        desc: 'End-to-end servicedesign for offentlig sektor, sundhed og missionsdrevne organisationer. Journeys, blueprints, governance, det uglamourøse midterstykke.',
        tag: '8–24 uger'
      }, {
        name: 'Strategisk research',
        desc: 'Mixed-methods research med deltagende rygrad. Feltstudier, ekspertinterviews, paneler med levet erfaring. Rapporter der nævner det der faktisk foregår.',
        tag: '4–12 uger'
      }, {
        name: 'Workshop-facilitering',
        desc: 'Skræddersyede workshops for tværfaglige teams, borgerinddragelse og interessentafstemning. Tosproget facilitering på dansk, svensk, engelsk og thai.',
        tag: '½ dag til 3 dage'
      }, {
        name: 'Rådgivning & coaching',
        desc: 'Løbende rådgivning til designledere og programdirektører. Månedlig retainer eller pr. projekt. Kom med den svære beslutning du har udskudt.',
        tag: 'Månedlig'
      }]
    },
    work: {
      num: '04 — Udvalgt arbejde',
      title_a: 'Et udvalg af ',
      title_em: 'nylige',
      title_b: ' opgaver.',
      cards: [{
        eyebrow: 'Offentlig sektor · 2024',
        tag: 'Service design',
        title: 'Hvordan borgere møder kommunen — gentænkt',
        desc: 'Tre års service-redesign med en skandinavisk kommune, sammen med frontlinjepersonale og 80+ borgere.',
        size: 'lg',
        shape: 'arches'
      }, {
        eyebrow: 'Sundhed · 2023',
        tag: 'Deltagende',
        title: 'Forløb for kroniske sygdomme',
        desc: 'Patient-ledet research og co-designede forløb i tre klinikker.',
        size: 'sm',
        shape: 'wave'
      }, {
        eyebrow: 'Klima · 2024',
        tag: 'Strategi',
        title: 'En lille øs tilpasningsplan',
        desc: 'En tiårig fællesskabsejet plan for en kystby med stigende vand.',
        size: 'md',
        shape: 'circles'
      }, {
        eyebrow: 'Uddannelse · 2022',
        tag: 'Programdesign',
        title: 'Et ungeråd for design — drevet af unge',
        desc: 'Et stående råd der ansætter sine egne facilitatorer og sætter sin egen brief.',
        size: 'md',
        shape: 'grid'
      }, {
        eyebrow: 'NGO · 2023',
        tag: 'Workshops',
        title: 'Tværgående facilitering på tre sprog',
        desc: 'En to-ugers residency mellem thai, engelsk og svensk.',
        size: 'md',
        shape: 'lines'
      }, {
        eyebrow: 'Civic tech · 2025',
        tag: 'Rådgivning',
        title: 'Stille gennemgang af en offentlig AI-udrulning',
        desc: 'Seks måneders rådgivning på en omstridt offentlig AI-udrulning.',
        size: 'md',
        shape: 'spiral'
      }]
    },
    testimonials: {
      num: '05 — Med deres ord',
      title_a: 'Hvad ',
      title_em: 'partnere',
      title_b: ' siger.',
      quotes: [{
        quote: 'Oom holdt rummet for den svære samtale, vi havde undgået i to år. Designet kom bagefter — og det var det rigtige design af samme grund.',
        name: 'A. Lindgren',
        role: 'Service Director, nordisk kommune',
        initial: 'A'
      }, {
        quote: 'Sjælden kombination af varme, grundighed og en nægtelse af at lade nogen slippe — heller ikke styregruppen.',
        name: 'P. Saetang',
        role: 'Programleder, folkesundhedsnetværk',
        initial: 'P'
      }, {
        quote: 'Hun oversatte mellem tre sprog og fire fag i samme rum. Ugen betalte for året.',
        name: 'M. Holm',
        role: 'Direktør, civil fond',
        initial: 'M'
      }],
      clients_label: 'Nylige samarbejdspartnere'
    },
    contact: {
      heading_a: 'Fortæl mig hvad du ',
      heading_em: 'arbejder på',
      heading_b: '.',
      lead: 'En kort besked er fint. Jeg læser alt og svarer inden for få arbejdsdage. Hvis vi passer sammen, sætter vi et opkald op. Hvis ikke, prøver jeg at pege på en der gør.',
      direct_label: 'Eller skriv direkte',
      form: {
        name: 'Dit navn',
        email: 'E-mail',
        org: 'Organisation',
        inquiry: 'Type henvendelse',
        inquiry_options: ['Projekt', 'Workshop', 'Rådgivning', 'Foredrag', 'Andet'],
        budget: 'Vejledende budget',
        budget_options: ['Undersøger', '< €25k', '€25–75k', '€75–200k', '€200k+', 'Pro bono / NGO'],
        timeline: 'Tidsramme',
        timeline_options: ['Inden for en måned', '1–3 måneder', '3–6 måneder', 'Senere på året', 'Bare undersøger'],
        heard: 'Hvor fandt du mig?',
        message: 'Hvad arbejder du på?',
        message_ph: 'Et par sætninger er rigeligt. Jeg læser alt.',
        submit: 'Send besked',
        submit_note: 'Jeg svarer inden for få arbejdsdage.'
      }
    },
    footer: {
      blurb: 'Design der møder brugernes behov, skaber forretningsværdi og forholder sig til social bæredygtighed.',
      practice: 'Studie',
      practice_links: ['Tilgang', 'Ydelser', 'Udvalgt arbejde', 'Kontakt'],
      languages: 'Sprog',
      lang_list: 'English · ภาษาไทย · Dansk · Svenska',
      elsewhere: 'Andre steder',
      else_links: ['LinkedIn', 'Are.na', 'Substack'],
      copyright: '© OOM (Out of Madness) — designet med omhu, ikke støj.',
      based: 'Arbejder mellem København, Bangkok og Stockholm.'
    }
  },
  sv: {
    nav: {
      method: 'Metod',
      services: 'Tjänster',
      work: 'Arbete',
      contact: 'Kontakt'
    },
    hero: {
      eyebrow: 'En designstudio',
      title_a: 'Design som möter ',
      title_em: 'människor, affär',
      title_b: ' och ',
      title_em2: 'världen',
      title_c: ' de delar.',
      sub: 'AI kan hjälpa vem som helst att göra en design. Vårt arbete är att se till att designen faktiskt möter användarnas behov, skapar affärsvärde och förhåller sig till social hållbarhet.',
      meta: [{
        label: 'Bas',
        val: 'Köpenhamn'
      }, {
        label: 'Språk',
        val: 'EN · TH · DA · SV'
      }, {
        label: 'Studio',
        val: 'Fristående · sedan 2019'
      }]
    },
    marquee: ['Service design', 'Systemiska utmaningar', 'Deltagande forskning', 'Offentlig sektor', 'Hälsa', 'Klimat', 'Utbildning', 'Workshop-facilitering', 'Strategi'],
    mission: {
      num: '01 — Uppdrag',
      title_a: 'Vem som helst kan ',
      title_em: 'generera',
      title_b: ' en design. Det svåra är ',
      title_em2: 'varför',
      title_c: '.',
      body: ['Jag tror att design ansvarar för mer än ytan på en sak. Den ansvarar för vem den tjänar, vad den ber om av dem, och vad den lämnar efter sig.', 'OOM är en liten studio för organisationer som bär systemiska utmaningar — i offentliga tjänster, klimat, hälsa och den långa andra halvan av digital transformation.', 'Mitt jobb är att hjälpa er sakta ner nog för att designa väl, och röra er snabbt nog för att designa alls.'],
      sig_role: 'Grundare · OOM (Out of Madness)'
    },
    method: {
      num: '02 — Metod',
      title_a: 'Designtänkande, ',
      title_em: 'i samtal med',
      title_b: ' människorna det är till för.',
      cells: [{
        num: '01',
        title_a: 'Lyssna ',
        title_em: 'först',
        desc: 'Före briefen, före Figma, före AI. Fältintervjuer, workshops med levd erfarenhet, journey-mapping med dem systemet faktiskt rör.',
        tags: ['Research', 'Etnografi']
      }, {
        num: '02',
        title_a: 'Rama in ',
        title_em: 'det riktiga problemet',
        desc: 'De flesta briefer beskriver ett symptom. Vi översätter symptomet till den systemiska frågan under, och stannar där längre än bekvämt.',
        tags: ['Strategi', 'Systemkartläggning']
      }, {
        num: '03',
        title_a: 'Co-design, ',
        title_em: 'inte konsultera',
        desc: 'Lösningar byggs tillsammans med användare, frontpersonal och intressenter — inte levereras till dem. Makt flyttas, inte bara hörs.',
        tags: ['Deltagande', 'Workshops']
      }, {
        num: '04',
        title_a: 'Prototypa för ',
        title_em: 'tre publiker',
        desc: 'Varje prototyp testas mot tre frågor samtidigt: möter den ett verkligt behov, förtjänar den sin plats, lämnar den världen lite bättre än vi fann den?',
        tags: ['Prototyper', 'Piloter']
      }],
      diagram_caption: 'Tre villkor, i balans — aldrig optimerad för ett ensamt.'
    },
    services: {
      num: '03 — Tjänster',
      title_a: 'Hur vi ',
      title_em: 'arbetar tillsammans',
      title_b: '.',
      rows: [{
        name: 'Service- och systemdesign',
        desc: 'End-to-end servicedesign för offentlig sektor, hälsa och missionsdrivna organisationer. Journeys, blueprints, governance, den oglamorösa mitten.',
        tag: '8–24 veckor'
      }, {
        name: 'Strategisk research',
        desc: 'Mixed-methods research med deltagande ryggrad. Fältstudier, expertintervjuer, paneler med levd erfarenhet. Rapporter som namnger det som faktiskt händer.',
        tag: '4–12 veckor'
      }, {
        name: 'Workshop-facilitering',
        desc: 'Skräddarsydda workshops för tvärfunktionella team, medborgardialog och intressentavstämning. Tvåspråkig facilitering på svenska, danska, engelska och thai.',
        tag: '½ dag till 3 dagar'
      }, {
        name: 'Rådgivning & coachning',
        desc: 'Löpande rådgivning till designledare och programdirektörer. Månadsretainer eller per projekt. Kom med det svåra beslut du undvikit.',
        tag: 'Månadsvis'
      }]
    },
    work: {
      num: '04 — Utvalt arbete',
      title_a: 'Några ',
      title_em: 'färska',
      title_b: ' uppdrag.',
      cards: [{
        eyebrow: 'Offentlig sektor · 2024',
        tag: 'Service design',
        title: 'Hur medborgare möter kommunen — omtänkt',
        desc: 'Treårig service-omdesign med en skandinavisk kommun, byggd med frontpersonal och 80+ invånare.',
        size: 'lg',
        shape: 'arches'
      }, {
        eyebrow: 'Hälsa · 2023',
        tag: 'Deltagande',
        title: 'Vårdspår för kroniska tillstånd',
        desc: 'Patientledd research och co-designade vårdspår i tre kliniker.',
        size: 'sm',
        shape: 'wave'
      }, {
        eyebrow: 'Klimat · 2024',
        tag: 'Strategi',
        title: 'En liten ös anpassningsplan',
        desc: 'En tioårig samhällsägd plan för en kustby med stigande vatten.',
        size: 'md',
        shape: 'circles'
      }, {
        eyebrow: 'Utbildning · 2022',
        tag: 'Programdesign',
        title: 'Ett ungdomsdesignråd, drivet av unga',
        desc: 'Ett stående råd som anställer sina egna facilitatorer och sätter sin egen brief.',
        size: 'md',
        shape: 'grid'
      }, {
        eyebrow: 'NGO · 2023',
        tag: 'Workshops',
        title: 'Gränsöverskridande facilitering på tre språk',
        desc: 'En tvåveckors residency mellan thai, engelska och svenska.',
        size: 'md',
        shape: 'lines'
      }, {
        eyebrow: 'Civic tech · 2025',
        tag: 'Rådgivning',
        title: 'Tyst genomgång av en offentlig AI-implementation',
        desc: 'Sex månaders rådgivning kring en omtvistad offentlig AI-implementation.',
        size: 'md',
        shape: 'spiral'
      }]
    },
    testimonials: {
      num: '05 — Med deras ord',
      title_a: 'Vad ',
      title_em: 'partners',
      title_b: ' säger.',
      quotes: [{
        quote: 'Oom höll rummet för det svåra samtal vi undvikit i två år. Designen kom efter — och det var rätt design just därför.',
        name: 'A. Lindgren',
        role: 'Service Director, nordisk kommun',
        initial: 'A'
      }, {
        quote: 'Sällsynt kombination av värme, noggrannhet och en vägran att låta någon komma undan — inklusive styrgruppen.',
        name: 'P. Saetang',
        role: 'Programledare, folkhälsonätverk',
        initial: 'P'
      }, {
        quote: 'Hon översatte mellan tre språk och fyra yrken i samma rum. Veckan betalade för året.',
        name: 'M. Holm',
        role: 'Direktör, civil stiftelse',
        initial: 'M'
      }],
      clients_label: 'Senaste samarbetspartners'
    },
    contact: {
      heading_a: 'Berätta vad du ',
      heading_em: 'jobbar på',
      heading_b: '.',
      lead: 'En kort rad räcker. Jag läser allt och svarar inom några arbetsdagar. Passar vi ihop bokar vi ett samtal. Annars försöker jag peka på någon som passar.',
      direct_label: 'Eller skriv direkt',
      form: {
        name: 'Ditt namn',
        email: 'E-post',
        org: 'Organisation',
        inquiry: 'Typ av förfrågan',
        inquiry_options: ['Projekt', 'Workshop', 'Rådgivning', 'Föreläsning', 'Annat'],
        budget: 'Indikativ budget',
        budget_options: ['Utforskar', '< €25k', '€25–75k', '€75–200k', '€200k+', 'Pro bono / NGO'],
        timeline: 'Tidsram',
        timeline_options: ['Inom en månad', '1–3 månader', '3–6 månader', 'Senare i år', 'Bara utforskar'],
        heard: 'Hur hittade du mig?',
        message: 'Vad jobbar du på?',
        message_ph: 'Några meningar räcker. Jag läser allt.',
        submit: 'Skicka meddelande',
        submit_note: 'Jag svarar inom några arbetsdagar.'
      }
    },
    footer: {
      blurb: 'Design som möter användarnas behov, skapar affärsvärde och förhåller sig till social hållbarhet.',
      practice: 'Studio',
      practice_links: ['Metod', 'Tjänster', 'Utvalt arbete', 'Kontakt'],
      languages: 'Språk',
      lang_list: 'English · ภาษาไทย · Dansk · Svenska',
      elsewhere: 'Annorstädes',
      else_links: ['LinkedIn', 'Are.na', 'Substack'],
      copyright: '© OOM (Out of Madness) — designat med omsorg, inte oväsen.',
      based: 'Arbetar mellan Köpenhamn, Bangkok och Stockholm.'
    }
  }
};
})(); } catch (e) { __ds_ns.__errors.push({ path: "site/content.js", error: String((e && e.message) || e) }); }

// site/tweaks-panel.jsx
try { (() => {
// tweaks-panel.jsx
// Reusable Tweaks shell + form-control helpers.
//
// Owns the host protocol (listens for __activate_edit_mode / __deactivate_edit_mode,
// posts __edit_mode_available / __edit_mode_set_keys / __edit_mode_dismissed) so
// individual prototypes don't re-roll it. Ships a consistent set of controls so you
// don't hand-draw <input type="range">, segmented radios, steppers, etc.
//
// Usage (in an HTML file that loads React + Babel):
//
//   const TWEAK_DEFAULTS = /*EDITMODE-BEGIN*/{
//     "primaryColor": "#D97757",
//     "fontSize": 16,
//     "density": "regular",
//     "dark": false
//   }/*EDITMODE-END*/;
//
//   function App() {
//     const [t, setTweak] = useTweaks(TWEAK_DEFAULTS);
//     return (
//       <div style={{ fontSize: t.fontSize, color: t.primaryColor }}>
//         Hello
//         <TweaksPanel>
//           <TweakSection label="Typography" />
//           <TweakSlider label="Font size" value={t.fontSize} min={10} max={32} unit="px"
//                        onChange={(v) => setTweak('fontSize', v)} />
//           <TweakRadio  label="Density" value={t.density}
//                        options={['compact', 'regular', 'comfy']}
//                        onChange={(v) => setTweak('density', v)} />
//           <TweakSection label="Theme" />
//           <TweakColor  label="Primary" value={t.primaryColor}
//                        onChange={(v) => setTweak('primaryColor', v)} />
//           <TweakToggle label="Dark mode" value={t.dark}
//                        onChange={(v) => setTweak('dark', v)} />
//         </TweaksPanel>
//       </div>
//     );
//   }
//
// ─────────────────────────────────────────────────────────────────────────────

const __TWEAKS_STYLE = `
  .twk-panel{position:fixed;right:16px;bottom:16px;z-index:2147483646;width:280px;
    max-height:calc(100vh - 32px);display:flex;flex-direction:column;
    background:rgba(250,249,247,.78);color:#29261b;
    -webkit-backdrop-filter:blur(24px) saturate(160%);backdrop-filter:blur(24px) saturate(160%);
    border:.5px solid rgba(255,255,255,.6);border-radius:14px;
    box-shadow:0 1px 0 rgba(255,255,255,.5) inset,0 12px 40px rgba(0,0,0,.18);
    font:11.5px/1.4 ui-sans-serif,system-ui,-apple-system,sans-serif;overflow:hidden}
  .twk-hd{display:flex;align-items:center;justify-content:space-between;
    padding:10px 8px 10px 14px;cursor:move;user-select:none}
  .twk-hd b{font-size:12px;font-weight:600;letter-spacing:.01em}
  .twk-x{appearance:none;border:0;background:transparent;color:rgba(41,38,27,.55);
    width:22px;height:22px;border-radius:6px;cursor:default;font-size:13px;line-height:1}
  .twk-x:hover{background:rgba(0,0,0,.06);color:#29261b}
  .twk-body{padding:2px 14px 14px;display:flex;flex-direction:column;gap:10px;
    overflow-y:auto;overflow-x:hidden;min-height:0;
    scrollbar-width:thin;scrollbar-color:rgba(0,0,0,.15) transparent}
  .twk-body::-webkit-scrollbar{width:8px}
  .twk-body::-webkit-scrollbar-track{background:transparent;margin:2px}
  .twk-body::-webkit-scrollbar-thumb{background:rgba(0,0,0,.15);border-radius:4px;
    border:2px solid transparent;background-clip:content-box}
  .twk-body::-webkit-scrollbar-thumb:hover{background:rgba(0,0,0,.25);
    border:2px solid transparent;background-clip:content-box}
  .twk-row{display:flex;flex-direction:column;gap:5px}
  .twk-row-h{flex-direction:row;align-items:center;justify-content:space-between;gap:10px}
  .twk-lbl{display:flex;justify-content:space-between;align-items:baseline;
    color:rgba(41,38,27,.72)}
  .twk-lbl>span:first-child{font-weight:500}
  .twk-val{color:rgba(41,38,27,.5);font-variant-numeric:tabular-nums}

  .twk-sect{font-size:10px;font-weight:600;letter-spacing:.06em;text-transform:uppercase;
    color:rgba(41,38,27,.45);padding:10px 0 0}
  .twk-sect:first-child{padding-top:0}

  .twk-field{appearance:none;width:100%;height:26px;padding:0 8px;
    border:.5px solid rgba(0,0,0,.1);border-radius:7px;
    background:rgba(255,255,255,.6);color:inherit;font:inherit;outline:none}
  .twk-field:focus{border-color:rgba(0,0,0,.25);background:rgba(255,255,255,.85)}
  select.twk-field{padding-right:22px;
    background-image:url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='10' height='6' viewBox='0 0 10 6'><path fill='rgba(0,0,0,.5)' d='M0 0h10L5 6z'/></svg>");
    background-repeat:no-repeat;background-position:right 8px center}

  .twk-slider{appearance:none;-webkit-appearance:none;width:100%;height:4px;margin:6px 0;
    border-radius:999px;background:rgba(0,0,0,.12);outline:none}
  .twk-slider::-webkit-slider-thumb{-webkit-appearance:none;appearance:none;
    width:14px;height:14px;border-radius:50%;background:#fff;
    border:.5px solid rgba(0,0,0,.12);box-shadow:0 1px 3px rgba(0,0,0,.2);cursor:default}
  .twk-slider::-moz-range-thumb{width:14px;height:14px;border-radius:50%;
    background:#fff;border:.5px solid rgba(0,0,0,.12);box-shadow:0 1px 3px rgba(0,0,0,.2);cursor:default}

  .twk-seg{position:relative;display:flex;padding:2px;border-radius:8px;
    background:rgba(0,0,0,.06);user-select:none}
  .twk-seg-thumb{position:absolute;top:2px;bottom:2px;border-radius:6px;
    background:rgba(255,255,255,.9);box-shadow:0 1px 2px rgba(0,0,0,.12);
    transition:left .15s cubic-bezier(.3,.7,.4,1),width .15s}
  .twk-seg.dragging .twk-seg-thumb{transition:none}
  .twk-seg button{appearance:none;position:relative;z-index:1;flex:1;border:0;
    background:transparent;color:inherit;font:inherit;font-weight:500;min-height:22px;
    border-radius:6px;cursor:default;padding:4px 6px;line-height:1.2;
    overflow-wrap:anywhere}

  .twk-toggle{position:relative;width:32px;height:18px;border:0;border-radius:999px;
    background:rgba(0,0,0,.15);transition:background .15s;cursor:default;padding:0}
  .twk-toggle[data-on="1"]{background:#34c759}
  .twk-toggle i{position:absolute;top:2px;left:2px;width:14px;height:14px;border-radius:50%;
    background:#fff;box-shadow:0 1px 2px rgba(0,0,0,.25);transition:transform .15s}
  .twk-toggle[data-on="1"] i{transform:translateX(14px)}

  .twk-num{display:flex;align-items:center;height:26px;padding:0 0 0 8px;
    border:.5px solid rgba(0,0,0,.1);border-radius:7px;background:rgba(255,255,255,.6)}
  .twk-num-lbl{font-weight:500;color:rgba(41,38,27,.6);cursor:ew-resize;
    user-select:none;padding-right:8px}
  .twk-num input{flex:1;min-width:0;height:100%;border:0;background:transparent;
    font:inherit;font-variant-numeric:tabular-nums;text-align:right;padding:0 8px 0 0;
    outline:none;color:inherit;-moz-appearance:textfield}
  .twk-num input::-webkit-inner-spin-button,.twk-num input::-webkit-outer-spin-button{
    -webkit-appearance:none;margin:0}
  .twk-num-unit{padding-right:8px;color:rgba(41,38,27,.45)}

  .twk-btn{appearance:none;height:26px;padding:0 12px;border:0;border-radius:7px;
    background:rgba(0,0,0,.78);color:#fff;font:inherit;font-weight:500;cursor:default}
  .twk-btn:hover{background:rgba(0,0,0,.88)}
  .twk-btn.secondary{background:rgba(0,0,0,.06);color:inherit}
  .twk-btn.secondary:hover{background:rgba(0,0,0,.1)}

  .twk-swatch{appearance:none;-webkit-appearance:none;width:56px;height:22px;
    border:.5px solid rgba(0,0,0,.1);border-radius:6px;padding:0;cursor:default;
    background:transparent;flex-shrink:0}
  .twk-swatch::-webkit-color-swatch-wrapper{padding:0}
  .twk-swatch::-webkit-color-swatch{border:0;border-radius:5.5px}
  .twk-swatch::-moz-color-swatch{border:0;border-radius:5.5px}
`;

// ── useTweaks ───────────────────────────────────────────────────────────────
// Single source of truth for tweak values. setTweak persists via the host
// (__edit_mode_set_keys → host rewrites the EDITMODE block on disk).
function useTweaks(defaults) {
  const [values, setValues] = React.useState(defaults);
  // Accepts either setTweak('key', value) or setTweak({ key: value, ... }) so a
  // useState-style call doesn't write a "[object Object]" key into the persisted
  // JSON block.
  const setTweak = React.useCallback((keyOrEdits, val) => {
    const edits = typeof keyOrEdits === 'object' && keyOrEdits !== null ? keyOrEdits : {
      [keyOrEdits]: val
    };
    setValues(prev => ({
      ...prev,
      ...edits
    }));
    window.parent.postMessage({
      type: '__edit_mode_set_keys',
      edits
    }, '*');
  }, []);
  return [values, setTweak];
}

// ── TweaksPanel ─────────────────────────────────────────────────────────────
// Floating shell. Registers the protocol listener BEFORE announcing
// availability — if the announce ran first, the host's activate could land
// before our handler exists and the toolbar toggle would silently no-op.
// The close button posts __edit_mode_dismissed so the host's toolbar toggle
// flips off in lockstep; the host echoes __deactivate_edit_mode back which
// is what actually hides the panel.
function TweaksPanel({
  title = 'Tweaks',
  children
}) {
  const [open, setOpen] = React.useState(false);
  const dragRef = React.useRef(null);
  const offsetRef = React.useRef({
    x: 16,
    y: 16
  });
  const PAD = 16;
  const clampToViewport = React.useCallback(() => {
    const panel = dragRef.current;
    if (!panel) return;
    const w = panel.offsetWidth,
      h = panel.offsetHeight;
    const maxRight = Math.max(PAD, window.innerWidth - w - PAD);
    const maxBottom = Math.max(PAD, window.innerHeight - h - PAD);
    offsetRef.current = {
      x: Math.min(maxRight, Math.max(PAD, offsetRef.current.x)),
      y: Math.min(maxBottom, Math.max(PAD, offsetRef.current.y))
    };
    panel.style.right = offsetRef.current.x + 'px';
    panel.style.bottom = offsetRef.current.y + 'px';
  }, []);
  React.useEffect(() => {
    if (!open) return;
    clampToViewport();
    if (typeof ResizeObserver === 'undefined') {
      window.addEventListener('resize', clampToViewport);
      return () => window.removeEventListener('resize', clampToViewport);
    }
    const ro = new ResizeObserver(clampToViewport);
    ro.observe(document.documentElement);
    return () => ro.disconnect();
  }, [open, clampToViewport]);
  React.useEffect(() => {
    const onMsg = e => {
      const t = e?.data?.type;
      if (t === '__activate_edit_mode') setOpen(true);else if (t === '__deactivate_edit_mode') setOpen(false);
    };
    window.addEventListener('message', onMsg);
    window.parent.postMessage({
      type: '__edit_mode_available'
    }, '*');
    return () => window.removeEventListener('message', onMsg);
  }, []);
  const dismiss = () => {
    setOpen(false);
    window.parent.postMessage({
      type: '__edit_mode_dismissed'
    }, '*');
  };
  const onDragStart = e => {
    const panel = dragRef.current;
    if (!panel) return;
    const r = panel.getBoundingClientRect();
    const sx = e.clientX,
      sy = e.clientY;
    const startRight = window.innerWidth - r.right;
    const startBottom = window.innerHeight - r.bottom;
    const move = ev => {
      offsetRef.current = {
        x: startRight - (ev.clientX - sx),
        y: startBottom - (ev.clientY - sy)
      };
      clampToViewport();
    };
    const up = () => {
      window.removeEventListener('mousemove', move);
      window.removeEventListener('mouseup', up);
    };
    window.addEventListener('mousemove', move);
    window.addEventListener('mouseup', up);
  };
  if (!open) return null;
  return /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("style", null, __TWEAKS_STYLE), /*#__PURE__*/React.createElement("div", {
    ref: dragRef,
    className: "twk-panel",
    style: {
      right: offsetRef.current.x,
      bottom: offsetRef.current.y
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "twk-hd",
    onMouseDown: onDragStart
  }, /*#__PURE__*/React.createElement("b", null, title), /*#__PURE__*/React.createElement("button", {
    className: "twk-x",
    "aria-label": "Close tweaks",
    onMouseDown: e => e.stopPropagation(),
    onClick: dismiss
  }, "\u2715")), /*#__PURE__*/React.createElement("div", {
    className: "twk-body"
  }, children)));
}

// ── Layout helpers ──────────────────────────────────────────────────────────

function TweakSection({
  label,
  children
}) {
  return /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("div", {
    className: "twk-sect"
  }, label), children);
}
function TweakRow({
  label,
  value,
  children,
  inline = false
}) {
  return /*#__PURE__*/React.createElement("div", {
    className: inline ? 'twk-row twk-row-h' : 'twk-row'
  }, /*#__PURE__*/React.createElement("div", {
    className: "twk-lbl"
  }, /*#__PURE__*/React.createElement("span", null, label), value != null && /*#__PURE__*/React.createElement("span", {
    className: "twk-val"
  }, value)), children);
}

// ── Controls ────────────────────────────────────────────────────────────────

function TweakSlider({
  label,
  value,
  min = 0,
  max = 100,
  step = 1,
  unit = '',
  onChange
}) {
  return /*#__PURE__*/React.createElement(TweakRow, {
    label: label,
    value: `${value}${unit}`
  }, /*#__PURE__*/React.createElement("input", {
    type: "range",
    className: "twk-slider",
    min: min,
    max: max,
    step: step,
    value: value,
    onChange: e => onChange(Number(e.target.value))
  }));
}
function TweakToggle({
  label,
  value,
  onChange
}) {
  return /*#__PURE__*/React.createElement("div", {
    className: "twk-row twk-row-h"
  }, /*#__PURE__*/React.createElement("div", {
    className: "twk-lbl"
  }, /*#__PURE__*/React.createElement("span", null, label)), /*#__PURE__*/React.createElement("button", {
    type: "button",
    className: "twk-toggle",
    "data-on": value ? '1' : '0',
    role: "switch",
    "aria-checked": !!value,
    onClick: () => onChange(!value)
  }, /*#__PURE__*/React.createElement("i", null)));
}
function TweakRadio({
  label,
  value,
  options,
  onChange
}) {
  const trackRef = React.useRef(null);
  const [dragging, setDragging] = React.useState(false);
  const opts = options.map(o => typeof o === 'object' ? o : {
    value: o,
    label: o
  });
  const idx = Math.max(0, opts.findIndex(o => o.value === value));
  const n = opts.length;

  // The active value is read by pointer-move handlers attached for the lifetime
  // of a drag — ref it so a stale closure doesn't fire onChange for every move.
  const valueRef = React.useRef(value);
  valueRef.current = value;
  const segAt = clientX => {
    const r = trackRef.current.getBoundingClientRect();
    const inner = r.width - 4;
    const i = Math.floor((clientX - r.left - 2) / inner * n);
    return opts[Math.max(0, Math.min(n - 1, i))].value;
  };
  const onPointerDown = e => {
    setDragging(true);
    const v0 = segAt(e.clientX);
    if (v0 !== valueRef.current) onChange(v0);
    const move = ev => {
      if (!trackRef.current) return;
      const v = segAt(ev.clientX);
      if (v !== valueRef.current) onChange(v);
    };
    const up = () => {
      setDragging(false);
      window.removeEventListener('pointermove', move);
      window.removeEventListener('pointerup', up);
    };
    window.addEventListener('pointermove', move);
    window.addEventListener('pointerup', up);
  };
  return /*#__PURE__*/React.createElement(TweakRow, {
    label: label
  }, /*#__PURE__*/React.createElement("div", {
    ref: trackRef,
    role: "radiogroup",
    onPointerDown: onPointerDown,
    className: dragging ? 'twk-seg dragging' : 'twk-seg'
  }, /*#__PURE__*/React.createElement("div", {
    className: "twk-seg-thumb",
    style: {
      left: `calc(2px + ${idx} * (100% - 4px) / ${n})`,
      width: `calc((100% - 4px) / ${n})`
    }
  }), opts.map(o => /*#__PURE__*/React.createElement("button", {
    key: o.value,
    type: "button",
    role: "radio",
    "aria-checked": o.value === value
  }, o.label))));
}
function TweakSelect({
  label,
  value,
  options,
  onChange
}) {
  return /*#__PURE__*/React.createElement(TweakRow, {
    label: label
  }, /*#__PURE__*/React.createElement("select", {
    className: "twk-field",
    value: value,
    onChange: e => onChange(e.target.value)
  }, options.map(o => {
    const v = typeof o === 'object' ? o.value : o;
    const l = typeof o === 'object' ? o.label : o;
    return /*#__PURE__*/React.createElement("option", {
      key: v,
      value: v
    }, l);
  })));
}
function TweakText({
  label,
  value,
  placeholder,
  onChange
}) {
  return /*#__PURE__*/React.createElement(TweakRow, {
    label: label
  }, /*#__PURE__*/React.createElement("input", {
    className: "twk-field",
    type: "text",
    value: value,
    placeholder: placeholder,
    onChange: e => onChange(e.target.value)
  }));
}
function TweakNumber({
  label,
  value,
  min,
  max,
  step = 1,
  unit = '',
  onChange
}) {
  const clamp = n => {
    if (min != null && n < min) return min;
    if (max != null && n > max) return max;
    return n;
  };
  const startRef = React.useRef({
    x: 0,
    val: 0
  });
  const onScrubStart = e => {
    e.preventDefault();
    startRef.current = {
      x: e.clientX,
      val: value
    };
    const decimals = (String(step).split('.')[1] || '').length;
    const move = ev => {
      const dx = ev.clientX - startRef.current.x;
      const raw = startRef.current.val + dx * step;
      const snapped = Math.round(raw / step) * step;
      onChange(clamp(Number(snapped.toFixed(decimals))));
    };
    const up = () => {
      window.removeEventListener('pointermove', move);
      window.removeEventListener('pointerup', up);
    };
    window.addEventListener('pointermove', move);
    window.addEventListener('pointerup', up);
  };
  return /*#__PURE__*/React.createElement("div", {
    className: "twk-num"
  }, /*#__PURE__*/React.createElement("span", {
    className: "twk-num-lbl",
    onPointerDown: onScrubStart
  }, label), /*#__PURE__*/React.createElement("input", {
    type: "number",
    value: value,
    min: min,
    max: max,
    step: step,
    onChange: e => onChange(clamp(Number(e.target.value)))
  }), unit && /*#__PURE__*/React.createElement("span", {
    className: "twk-num-unit"
  }, unit));
}
function TweakColor({
  label,
  value,
  onChange
}) {
  return /*#__PURE__*/React.createElement("div", {
    className: "twk-row twk-row-h"
  }, /*#__PURE__*/React.createElement("div", {
    className: "twk-lbl"
  }, /*#__PURE__*/React.createElement("span", null, label)), /*#__PURE__*/React.createElement("input", {
    type: "color",
    className: "twk-swatch",
    value: value,
    onChange: e => onChange(e.target.value)
  }));
}
function TweakButton({
  label,
  onClick,
  secondary = false
}) {
  return /*#__PURE__*/React.createElement("button", {
    type: "button",
    className: secondary ? 'twk-btn secondary' : 'twk-btn',
    onClick: onClick
  }, label);
}
Object.assign(window, {
  useTweaks,
  TweaksPanel,
  TweakSection,
  TweakRow,
  TweakSlider,
  TweakToggle,
  TweakRadio,
  TweakSelect,
  TweakText,
  TweakNumber,
  TweakColor,
  TweakButton
});
})(); } catch (e) { __ds_ns.__errors.push({ path: "site/tweaks-panel.jsx", error: String((e && e.message) || e) }); }

// ui_kits/app/Composer.jsx
try { (() => {
const {
  useState: useStateComposer,
  useRef
} = React;
function Prompt({
  text
}) {
  return /*#__PURE__*/React.createElement("div", {
    className: "oom-prompt"
  }, /*#__PURE__*/React.createElement("span", {
    className: "eyebrow"
  }, "Oom asks"), /*#__PURE__*/React.createElement("p", null, text));
}
function ThreadHeader({
  title,
  updated,
  onRename,
  onArchive
}) {
  const [menu, setMenu] = useStateComposer(false);
  return /*#__PURE__*/React.createElement("header", {
    className: "oom-thread-header"
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("h1", null, title), /*#__PURE__*/React.createElement("div", {
    className: "meta"
  }, "Last edited ", updated)), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'relative'
    }
  }, /*#__PURE__*/React.createElement("button", {
    className: "oom-icon-btn",
    onClick: () => setMenu(v => !v),
    "aria-label": "More"
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "more",
    size: 18
  })), menu && /*#__PURE__*/React.createElement("div", {
    className: "oom-menu",
    onMouseLeave: () => setMenu(false)
  }, /*#__PURE__*/React.createElement("button", {
    className: "oom-menu-item",
    onClick: () => {
      setMenu(false);
      onRename();
    }
  }, "Rename"), /*#__PURE__*/React.createElement("button", {
    className: "oom-menu-item"
  }, "Duplicate"), /*#__PURE__*/React.createElement("div", {
    className: "oom-menu-divider"
  }), /*#__PURE__*/React.createElement("button", {
    className: "oom-menu-item",
    onClick: () => {
      setMenu(false);
      onArchive();
    }
  }, "Archive"), /*#__PURE__*/React.createElement("button", {
    className: "oom-menu-item danger"
  }, "Delete thread"))));
}
function Composer({
  value,
  onChange,
  onSend
}) {
  const ref = useRef(null);
  return /*#__PURE__*/React.createElement("div", {
    className: "oom-composer"
  }, /*#__PURE__*/React.createElement("textarea", {
    ref: ref,
    value: value,
    onChange: e => onChange(e.target.value),
    placeholder: "Start writing. No hurry.",
    rows: 6
  }), /*#__PURE__*/React.createElement("div", {
    className: "oom-composer-bar"
  }, /*#__PURE__*/React.createElement("div", {
    className: "small",
    style: {
      color: 'var(--fg-subtle)'
    }
  }, value.trim().split(/\s+/).filter(Boolean).length, " words"), /*#__PURE__*/React.createElement("button", {
    className: "oom-btn oom-btn-primary",
    onClick: onSend,
    disabled: !value.trim()
  }, "Save note")));
}
function Entry({
  when,
  text
}) {
  return /*#__PURE__*/React.createElement("div", {
    className: "oom-entry"
  }, /*#__PURE__*/React.createElement("div", {
    className: "when"
  }, when), /*#__PURE__*/React.createElement("p", null, text));
}
window.Prompt = Prompt;
window.ThreadHeader = ThreadHeader;
window.Composer = Composer;
window.Entry = Entry;
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/app/Composer.jsx", error: String((e && e.message) || e) }); }

// ui_kits/app/Icon.jsx
try { (() => {
function Icon({
  name,
  size = 18
}) {
  const common = {
    width: size,
    height: size,
    viewBox: '0 0 24 24',
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: 1.5,
    strokeLinecap: 'round',
    strokeLinejoin: 'round'
  };
  const paths = {
    search: /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("circle", {
      cx: "11",
      cy: "11",
      r: "7"
    }), /*#__PURE__*/React.createElement("path", {
      d: "m20 20-3.5-3.5"
    })),
    plus: /*#__PURE__*/React.createElement("path", {
      d: "M12 5v14M5 12h14"
    }),
    more: /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("circle", {
      cx: "5",
      cy: "12",
      r: "1"
    }), /*#__PURE__*/React.createElement("circle", {
      cx: "12",
      cy: "12",
      r: "1"
    }), /*#__PURE__*/React.createElement("circle", {
      cx: "19",
      cy: "12",
      r: "1"
    })),
    settings: /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("path", {
      d: "M4 6h10M4 12h10M4 18h10"
    }), /*#__PURE__*/React.createElement("circle", {
      cx: "17",
      cy: "6",
      r: "2"
    }), /*#__PURE__*/React.createElement("circle", {
      cx: "17",
      cy: "18",
      r: "2"
    })),
    arrowUp: /*#__PURE__*/React.createElement("path", {
      d: "M12 19V5M5 12l7-7 7 7"
    }),
    close: /*#__PURE__*/React.createElement("path", {
      d: "M18 6 6 18M6 6l12 12"
    }),
    check: /*#__PURE__*/React.createElement("path", {
      d: "M20 6 9 17l-5-5"
    }),
    archive: /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("rect", {
      x: "3",
      y: "4",
      width: "18",
      height: "4",
      rx: "1"
    }), /*#__PURE__*/React.createElement("path", {
      d: "M5 8v11a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1V8M10 12h4"
    })),
    book: /*#__PURE__*/React.createElement("path", {
      d: "M4 19.5A2.5 2.5 0 0 1 6.5 17H20V3H6.5A2.5 2.5 0 0 0 4 5.5v14zM4 19.5A2.5 2.5 0 0 0 6.5 22H20v-5"
    }),
    home: /*#__PURE__*/React.createElement("path", {
      d: "M3 11 12 3l9 8v10a1 1 0 0 1-1 1h-5v-7h-6v7H4a1 1 0 0 1-1-1V11z"
    })
  };
  return /*#__PURE__*/React.createElement("svg", common, paths[name]);
}
window.Icon = Icon;
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/app/Icon.jsx", error: String((e && e.message) || e) }); }

// ui_kits/app/Login.jsx
try { (() => {
function Login({
  onLogin
}) {
  const [email, setEmail] = React.useState('');
  return /*#__PURE__*/React.createElement("div", {
    className: "oom-login"
  }, /*#__PURE__*/React.createElement("div", {
    className: "oom-login-inner"
  }, /*#__PURE__*/React.createElement("img", {
    src: "../../assets/logo-mark.svg",
    alt: "",
    width: "44",
    height: "44"
  }), /*#__PURE__*/React.createElement("h1", {
    style: {
      fontFamily: 'var(--font-serif)',
      fontWeight: 300,
      fontSize: 44,
      margin: '24px 0 8px',
      letterSpacing: '-0.02em'
    }
  }, "Welcome back."), /*#__PURE__*/React.createElement("p", {
    className: "lead",
    style: {
      margin: 0,
      color: 'var(--fg-muted)'
    }
  }, "Sign in to return to your threads."), /*#__PURE__*/React.createElement("form", {
    style: {
      marginTop: 36,
      display: 'flex',
      flexDirection: 'column',
      gap: 14
    },
    onSubmit: e => {
      e.preventDefault();
      if (email) onLogin();
    }
  }, /*#__PURE__*/React.createElement("label", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 6
    }
  }, /*#__PURE__*/React.createElement("span", {
    className: "small",
    style: {
      fontWeight: 600,
      color: 'var(--fg-muted)'
    }
  }, "Email"), /*#__PURE__*/React.createElement("input", {
    className: "oom-input",
    value: email,
    onChange: e => setEmail(e.target.value),
    placeholder: "you@example.com",
    autoFocus: true
  })), /*#__PURE__*/React.createElement("button", {
    className: "oom-btn oom-btn-primary",
    type: "submit",
    style: {
      marginTop: 8,
      justifyContent: 'center'
    }
  }, "Continue")), /*#__PURE__*/React.createElement("p", {
    className: "small",
    style: {
      marginTop: 28,
      color: 'var(--fg-subtle)'
    }
  }, "New to Oom? ", /*#__PURE__*/React.createElement("a", {
    href: "#",
    style: {
      color: 'var(--ink)'
    }
  }, "Start a free thread \u2192"))));
}
window.Login = Login;
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/app/Login.jsx", error: String((e && e.message) || e) }); }

// ui_kits/app/Sidebar.jsx
try { (() => {
function Sidebar({
  threads,
  activeId,
  onSelect,
  onNew,
  onNav,
  activeNav
}) {
  return /*#__PURE__*/React.createElement("aside", {
    className: "oom-sidebar"
  }, /*#__PURE__*/React.createElement("div", {
    className: "oom-sidebar-brand"
  }, /*#__PURE__*/React.createElement("img", {
    src: "../../assets/logo-mark.svg",
    alt: ""
  }), /*#__PURE__*/React.createElement("span", null, "Oom")), /*#__PURE__*/React.createElement("nav", {
    className: "oom-sidebar-nav"
  }, [['home', 'Home'], ['book', 'Library'], ['archive', 'Archived']].map(([icon, label]) => /*#__PURE__*/React.createElement("button", {
    key: label,
    className: 'oom-side-item ' + (activeNav === label ? 'active' : ''),
    onClick: () => onNav(label)
  }, /*#__PURE__*/React.createElement(Icon, {
    name: icon,
    size: 16
  }), /*#__PURE__*/React.createElement("span", null, label)))), /*#__PURE__*/React.createElement("div", {
    className: "oom-sidebar-section"
  }, /*#__PURE__*/React.createElement("div", {
    className: "oom-sidebar-head"
  }, /*#__PURE__*/React.createElement("span", {
    className: "eyebrow"
  }, "Threads"), /*#__PURE__*/React.createElement("button", {
    className: "oom-side-ghost",
    onClick: onNew,
    title: "New thread"
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "plus",
    size: 14
  }))), /*#__PURE__*/React.createElement("div", {
    className: "oom-thread-list"
  }, threads.map(t => /*#__PURE__*/React.createElement("button", {
    key: t.id,
    className: 'oom-thread-row ' + (t.id === activeId ? 'active' : ''),
    onClick: () => onSelect(t.id)
  }, /*#__PURE__*/React.createElement("div", {
    className: "title"
  }, t.title), /*#__PURE__*/React.createElement("div", {
    className: "meta"
  }, t.when, " \xB7 ", t.words, " words"))))), /*#__PURE__*/React.createElement("div", {
    className: "oom-sidebar-footer"
  }, /*#__PURE__*/React.createElement("div", {
    className: "oom-avatar"
  }, "MO"), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      minWidth: 0
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "name"
  }, "Maya Osei"), /*#__PURE__*/React.createElement("div", {
    className: "sub"
  }, "Studio plan")), /*#__PURE__*/React.createElement("button", {
    className: "oom-side-ghost",
    title: "Settings"
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "settings",
    size: 16
  }))));
}
window.Sidebar = Sidebar;
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/app/Sidebar.jsx", error: String((e && e.message) || e) }); }

// ui_kits/web/Hero.jsx
try { (() => {
function Hero() {
  return /*#__PURE__*/React.createElement("section", {
    className: "oom-hero"
  }, /*#__PURE__*/React.createElement("span", {
    className: "eyebrow"
  }, "Oom \u2014 a field guide"), /*#__PURE__*/React.createElement("h1", {
    className: "display-hero"
  }, "Thoughtful software", /*#__PURE__*/React.createElement("br", null), /*#__PURE__*/React.createElement("em", {
    style: {
      fontStyle: 'italic',
      color: 'var(--stone-70)'
    }
  }, "for quieter work.")), /*#__PURE__*/React.createElement("p", {
    className: "lead",
    style: {
      maxWidth: 520,
      marginTop: 16
    }
  }, "Oom helps you think through hard problems \u2014 one idea at a time, with room to breathe. No streaks, no nudges, no noise."), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 12,
      marginTop: 28
    }
  }, /*#__PURE__*/React.createElement("a", {
    className: "oom-btn oom-btn-primary",
    href: "#",
    onClick: e => e.preventDefault()
  }, "Start a thread"), /*#__PURE__*/React.createElement("a", {
    className: "oom-btn oom-btn-ghost",
    href: "#",
    onClick: e => e.preventDefault()
  }, "Read the method \u2192")), /*#__PURE__*/React.createElement("div", {
    className: "oom-hero-mark",
    "aria-hidden": "true"
  }, /*#__PURE__*/React.createElement("svg", {
    viewBox: "0 0 400 400",
    width: "100%",
    height: "100%"
  }, /*#__PURE__*/React.createElement("circle", {
    cx: "200",
    cy: "200",
    r: "170",
    fill: "none",
    stroke: "#1A1A1A",
    strokeWidth: "1"
  }), /*#__PURE__*/React.createElement("circle", {
    cx: "200",
    cy: "200",
    r: "120",
    fill: "none",
    stroke: "#1A1A1A",
    strokeWidth: "1"
  }), /*#__PURE__*/React.createElement("circle", {
    cx: "200",
    cy: "200",
    r: "70",
    fill: "none",
    stroke: "#1A1A1A",
    strokeWidth: "1"
  }), /*#__PURE__*/React.createElement("rect", {
    x: "20",
    y: "199",
    width: "360",
    height: "2",
    fill: "#12A0BC"
  }))));
}
window.Hero = Hero;
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/web/Hero.jsx", error: String((e && e.message) || e) }); }

// ui_kits/web/Nav.jsx
try { (() => {
const {
  useState
} = React;
function Nav({
  active = 'Method',
  onNavigate
}) {
  const items = ['Method', 'Field notes', 'Library', 'About'];
  return /*#__PURE__*/React.createElement("nav", {
    className: "oom-nav"
  }, /*#__PURE__*/React.createElement("a", {
    className: "oom-brand",
    href: "#",
    onClick: e => {
      e.preventDefault();
      onNavigate && onNavigate('Home');
    }
  }, /*#__PURE__*/React.createElement("img", {
    src: "../../assets/logo-mark.svg",
    alt: ""
  }), /*#__PURE__*/React.createElement("span", null, "Oom")), /*#__PURE__*/React.createElement("div", {
    className: "oom-nav-links"
  }, items.map(it => /*#__PURE__*/React.createElement("a", {
    key: it,
    href: "#",
    className: active === it ? 'active' : '',
    onClick: e => {
      e.preventDefault();
      onNavigate && onNavigate(it);
    }
  }, it))), /*#__PURE__*/React.createElement("a", {
    className: "oom-btn oom-btn-primary",
    href: "#",
    onClick: e => e.preventDefault()
  }, "Sign in"));
}
window.Nav = Nav;
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/web/Nav.jsx", error: String((e && e.message) || e) }); }

// ui_kits/web/Pieces.jsx
try { (() => {
function FieldNoteCard({
  eyebrow,
  title,
  excerpt,
  meta,
  onClick
}) {
  return /*#__PURE__*/React.createElement("article", {
    className: "oom-card",
    onClick: onClick,
    style: {
      cursor: onClick ? 'pointer' : 'default'
    }
  }, /*#__PURE__*/React.createElement("span", {
    className: "eyebrow"
  }, eyebrow), /*#__PURE__*/React.createElement("h3", {
    style: {
      fontFamily: 'var(--font-serif)',
      fontSize: 26,
      fontWeight: 500,
      lineHeight: 1.2,
      margin: '6px 0 10px'
    }
  }, title), /*#__PURE__*/React.createElement("p", {
    style: {
      color: 'var(--fg-muted)',
      margin: 0
    }
  }, excerpt), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 10,
      marginTop: 18,
      fontFamily: 'var(--font-mono)',
      fontSize: 11,
      color: 'var(--fg-subtle)'
    }
  }, meta.map((m, i) => /*#__PURE__*/React.createElement("span", {
    key: i
  }, i > 0 ? '— ' : '', m))));
}
function PullQuote({
  quote,
  attribution
}) {
  return /*#__PURE__*/React.createElement("section", {
    className: "oom-pullquote"
  }, /*#__PURE__*/React.createElement("p", null, "\"", quote, "\""), /*#__PURE__*/React.createElement("div", {
    className: "attr"
  }, "\u2014 ", attribution));
}
function ArticleBody({
  children
}) {
  return /*#__PURE__*/React.createElement("div", {
    className: "oom-prose"
  }, children);
}
function Footer() {
  return /*#__PURE__*/React.createElement("footer", {
    className: "oom-footer"
  }, /*#__PURE__*/React.createElement("div", {
    className: "col"
  }, /*#__PURE__*/React.createElement("img", {
    src: "../../assets/logo-wordmark.svg",
    alt: "Oom",
    height: "28"
  }), /*#__PURE__*/React.createElement("p", {
    className: "small",
    style: {
      color: 'var(--fg-subtle)',
      marginTop: 10,
      maxWidth: 260
    }
  }, "A field guide and a set of quiet tools for thinking clearly.")), /*#__PURE__*/React.createElement("div", {
    className: "col"
  }, /*#__PURE__*/React.createElement("div", {
    className: "eyebrow"
  }, "Read"), /*#__PURE__*/React.createElement("a", {
    href: "#"
  }, "Method"), /*#__PURE__*/React.createElement("a", {
    href: "#"
  }, "Field notes"), /*#__PURE__*/React.createElement("a", {
    href: "#"
  }, "Library")), /*#__PURE__*/React.createElement("div", {
    className: "col"
  }, /*#__PURE__*/React.createElement("div", {
    className: "eyebrow"
  }, "Company"), /*#__PURE__*/React.createElement("a", {
    href: "#"
  }, "About"), /*#__PURE__*/React.createElement("a", {
    href: "#"
  }, "Press"), /*#__PURE__*/React.createElement("a", {
    href: "#"
  }, "Contact")), /*#__PURE__*/React.createElement("div", {
    className: "col"
  }, /*#__PURE__*/React.createElement("div", {
    className: "eyebrow"
  }, "Letters"), /*#__PURE__*/React.createElement("p", {
    className: "small",
    style: {
      color: 'var(--fg-muted)'
    }
  }, "One thoughtful email, each Sunday."), /*#__PURE__*/React.createElement("form", {
    onSubmit: e => e.preventDefault(),
    style: {
      display: 'flex',
      gap: 8,
      marginTop: 8
    }
  }, /*#__PURE__*/React.createElement("input", {
    placeholder: "you@example.com",
    className: "oom-input",
    style: {
      flex: 1
    }
  }), /*#__PURE__*/React.createElement("button", {
    className: "oom-btn oom-btn-secondary",
    type: "submit"
  }, "Subscribe"))));
}
window.FieldNoteCard = FieldNoteCard;
window.PullQuote = PullQuote;
window.ArticleBody = ArticleBody;
window.Footer = Footer;
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/web/Pieces.jsx", error: String((e && e.message) || e) }); }

})();
