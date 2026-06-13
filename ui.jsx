/* Shared presentational components + helpers. Exports to window. */
const { Icon } = window;

const PERSONA_COLOR = {
  custserv: 'var(--tide-deep)', traffic: 'var(--tide)', specialcargo: 'var(--clay)', intermodal: 'oklch(0.62 0.13 230)',
  customs: 'var(--stone-70)', crossdock: 'var(--clay-deep)', driver: 'oklch(0.6 0.12 150)', subcontractor: 'oklch(0.58 0.1 60)',
  selfbill: 'var(--sage-deep)', finance: 'var(--sage)', teamlead: 'oklch(0.55 0.13 300)', office: 'var(--stone-50)',
};

/* highlight query terms inside text */
function highlight(text, q) {
  if (!q) return text;
  const terms = q.split(/\s+/).filter((t) => t.length > 1).map((t) => t.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'));
  if (!terms.length) return text;
  const re = new RegExp('(' + terms.join('|') + ')', 'ig');
  const parts = String(text).split(re);
  return parts.map((p, i) => (re.test(p) ? <mark key={i}>{p}</mark> : p));
}

function CheckMark({ size = 10 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor"
      strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M20 6 9 17l-5-5" />
    </svg>
  );
}

/* mini wireframe / image thumbnails */
function Thumb({ a, className }) {
  const cls = 'cthumb' + (className ? ' ' + className : '');
  if (a.img) {
    return <div className={cls}><img src={a.img} alt="" style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }} /></div>;
  }
  if (a.thumb === 'form') {
    return <div className={cls}><div className="tb">
      <div className="tb-bar"></div><div className="tb-row fill"></div><div className="tb-row fill"></div>
      <div className="tb-row"></div><div className="tb-row dash"></div><div className="tb-row dash"></div>
    </div></div>;
  }
  if (a.thumb === 'table') {
    return <div className={cls}><div className="tb-grid">
      {Array.from({ length: 16 }).map((_, i) => <span key={i} className={i === 6 || i === 7 ? 'h' : ''}></span>)}
    </div></div>;
  }
  if (a.thumb === 'flow') {
    return <div className={cls}><div className="tb-flow">
      <div className="tb-node"></div><div className="tb-line"></div>
      <div className="tb-node alt"></div><div className="tb-line"></div>
      <div className="tb-node"></div><div className="tb-line"></div>
      <div className="tb-node alt"></div>
    </div></div>;
  }
  if (a.thumb === 'video') {
    return <div className={cls}><div className="tb-video"><div className="tb-play"></div></div>
      <span className="tb-time">{a.dur || '38:04'}</span></div>;
  }
  return null;
}

function TypeIc({ type, size = 14, cls = 'ctype-ic' }) {
  const t = window.REPO.TYPES[type];
  return <span className={cls + ' t-' + t.tint}><Icon name={t.icon} size={size} /></span>;
}

function TagRow({ a }) {
  const R = window.REPO;
  const p = R.persona[a.persona], o = R.office[a.office], s = R.sopById[a.sop];
  return (
    <div className="ctags">
      {p && <span className="tag"><span className="pdot" style={{ background: PERSONA_COLOR[a.persona] }}></span>{p.name}</span>}
      {o && <span className="tag"><Icon name="pin" size={11} />{o.name}</span>}
      {s && <span className="tag">{s.name}</span>}
    </div>
  );
}

/* full card (search grid) */
function ArtefactCard({ a, query, onOpen }) {
  const t = window.REPO.TYPES[a.type];
  return (
    <article className="card" onClick={() => onOpen(a)}>
      <div className="card-top">
        <span className="ctype">
          <TypeIc type={a.type} />
          <span className="ctype-label">{t.label}</span>
        </span>
        {a.linked && <span className="clink" title="Rolls up to an insight"><Icon name="link" size={14} /></span>}
      </div>
      <div className={'ctext' + (a.type === 'quote' ? ' q' : '')}>{highlight(a.text, query)}</div>
      <Thumb a={a} />
      <TagRow a={a} />
      <div className="cmeta"><span>{a.source}</span><span className="sep">·</span><span>{a.date}</span></div>
    </article>
  );
}

/* compact note (board) — draggable */
function Note({ a, query, onOpen, onDragStart, onDragEnd, dragging, dim }) {
  const R = window.REPO;
  const t = R.TYPES[a.type];
  const p = R.persona[a.persona], o = R.office[a.office];
  return (
    <div
      className={'note tint-' + t.tint + (dragging ? ' dragging' : '') + (dim ? ' dim' : '')}
      draggable
      onDragStart={(e) => onDragStart(e, a)}
      onDragEnd={onDragEnd}
      onClick={() => onOpen(a)}
      title="Drag to another insight, or click to open"
    >
      <div className="note-top">
        <span className="note-ic"><Icon name={t.icon} size={13} /></span>
        <span className="note-who">{p ? p.code : '—'}<span style={{ opacity: 0.5 }}>·</span>{o ? o.code : '—'}</span>
        {a._new && <span className="note-new">New</span>}
      </div>
      <div className="note-text">{highlight(a.text, query)}</div>
    </div>
  );
}

/* detail drawer */
function Drawer({ a, findings, insights, onClose, onOpen }) {
  const R = window.REPO;
  if (!a) return <React.Fragment><div className="drawer-scrim" onClick={onClose}></div><aside className="drawer"></aside></React.Fragment>;
  const t = R.TYPES[a.type];
  const p = R.persona[a.persona], o = R.office[a.office], s = R.sopById[a.sop];
  const insight = a.linked ? insights.find((i) => i.id === a.linked) : null;
  const siblings = insight ? findings.filter((x) => x.linked === insight.id && x.id !== a.id) : [];
  return (
    <React.Fragment>
      <div className="drawer-scrim open" onClick={onClose}></div>
      <aside className="drawer open">
        <div className="drawer-head">
          <span className="drawer-type"><TypeIc type={a.type} size={15} /><span className="lbl">{t.label}</span></span>
          <button className="ghost-btn" onClick={onClose} title="Close"><Icon name="x" size={18} /></button>
        </div>
        <div className="drawer-body">
          <div className={'drawer-text' + (a.type === 'quote' ? ' q' : '')}>{a.text}</div>
          {(a.img || a.thumb) && <Thumb a={a} className="drawer-thumb" />}

          <div>
            <div className="drawer-sec">Tags</div>
            <div className="drawer-tags">
              {p && <span className="tag"><span className="pdot" style={{ background: PERSONA_COLOR[a.persona] }}></span>{p.name}</span>}
              {o && <span className="tag"><Icon name="pin" size={11} />{o.name}</span>}
              {s && <span className="tag">{s.name}</span>}
              {(a.themes || []).map((th) => R.theme[th] && <span key={th} className="tag">{R.theme[th].name}</span>)}
            </div>
          </div>

          {a.kw && a.kw.length > 0 && (
            <div>
              <div className="drawer-sec">Keywords</div>
              <div className="drawer-kw">{a.kw.map((k) => <span key={k} className="kw">{k}</span>)}</div>
            </div>
          )}

          {insight && (
            <div>
              <div className="drawer-sec">Rolls up to</div>
              <div className="drawer-link">
                <span className="note-ic" style={{ color: 'var(--tide-deep)' }}><Icon name="sparkle" size={15} /></span>
                <span className="dl-tx">{insight.text}</span>
              </div>
            </div>
          )}

          {siblings.length > 0 && (
            <div>
              <div className="drawer-sec">{siblings.length} related finding{siblings.length > 1 ? 's' : ''} in this insight</div>
              <div className="detail-list">
                {siblings.slice(0, 5).map((x) => (
                  <div key={x.id} className="dl-item" onClick={() => onOpen(x)}>
                    <TypeIc type={x.type} size={12} cls="dl-ic" />
                    <span className="dl-tx">{x.text.length > 90 ? x.text.slice(0, 90) + '…' : x.text}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          <div>
            <div className="drawer-sec">Source</div>
            <div className="drawer-meta"><span>{a.source}</span><span>Captured {a.date}</span></div>
            {a.doc && <SourceDoc doc={a.doc} />}
          </div>
        </div>
      </aside>
    </React.Fragment>
  );
}

/* link to the raw finding document (PowerPoint, Mural, recording, …) */
function openSourceDoc(doc) {
  const R = window.REPO;
  const d = R.DOCS[doc.kind] || R.DOCS.doc;
  const title = doc.name + (d.ext || '');
  const html = '<!doctype html><html><head><meta charset="utf-8"><title>' + title +
    '</title><style>body{margin:0;font-family:-apple-system,Segoe UI,Roboto,sans-serif;background:#1a1a1a;color:#f4efe6;display:grid;place-items:center;height:100vh}' +
    '.c{max-width:520px;padding:40px;text-align:center}.b{display:inline-flex;align-items:center;gap:10px;background:' + d.color +
    ';color:#fff;border-radius:10px;padding:10px 16px;font-weight:600;font-size:14px;margin-bottom:22px}' +
    'h1{font-size:24px;margin:0 0 8px;font-weight:600}p{color:#a8a29a;line-height:1.6;font-size:14px}' +
    '.m{font-family:ui-monospace,monospace;font-size:12px;color:#78716c;margin-top:18px}</style></head><body><div class="c">' +
    '<div class="b">' + d.label + '</div><h1>' + doc.name + '</h1><p>' + (doc.meta || '') +
    '</p><p class="m">This is a stand-in for the raw research artefact. In the live repository this link opens the original file in ' +
    d.label + '.</p></div></body></html>';
  const blob = new Blob([html], { type: 'text/html' });
  window.open(URL.createObjectURL(blob), '_blank', 'noopener');
}

function SourceDoc({ doc }) {
  const R = window.REPO;
  const d = R.DOCS[doc.kind] || R.DOCS.doc;
  return (
    <button className="src-doc" onClick={() => openSourceDoc(doc)}>
      <span className="src-doc-ic" style={{ background: d.color }}><Icon name={d.icon} size={15} /></span>
      <span className="src-doc-main">
        <span className="src-doc-name">{doc.name}{d.ext}</span>
        <span className="src-doc-meta">{d.label}{doc.meta ? ' · ' + doc.meta : ''}</span>
      </span>
      <span className="src-doc-open"><Icon name="open" size={15} /></span>
    </button>
  );
}

function Toast({ msg, action, onAction, show }) {
  return (
    <div className={'toast' + (show ? ' show' : '')}>
      <Icon name="check" size={16} style={{ color: 'var(--sage)' }} />
      <span>{msg}</span>
      {action && <span className="t-link" onClick={onAction}>{action}</span>}
    </div>
  );
}

Object.assign(window, { PERSONA_COLOR, highlight, CheckMark, Thumb, TypeIc, TagRow, ArtefactCard, Note, Drawer, Toast });
