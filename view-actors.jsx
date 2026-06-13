/* Actor network map — hub-spoke graph of roles, systems, shadow tools
   and external actors around the TMS. Click a node to inspect links +
   related findings. */
const { Icon: NIcon, TypeIc: NTypeIc } = window;

const NODE_ICON = { core: 'monitor', role: 'user', system: 'monitor', shadow: 'wrench', external: 'building' };

function ViewActors(props) {
  const { findings, onOpen, onJumpToSearch } = props;
  const R = window.REPO;
  const [office, setOffice] = React.useState(R.OFFICES[0].id);
  const A = React.useMemo(() => window.SD.getOfficeNetwork(office), [office]);
  const [sel, setSel] = React.useState(null);
  const byId = React.useMemo(() => Object.fromEntries(A.nodes.map((nd) => [nd.id, nd])), [A]);

  // if the selected actor isn't present in the newly chosen office, clear it
  React.useEffect(() => { if (sel && !byId[sel]) setSel(null); }, [byId, sel]);

  const connected = React.useMemo(() => {
    if (!sel) return null;
    const set = new Set([sel]);
    A.edges.forEach((e) => { if (e.a === sel) set.add(e.b); if (e.b === sel) set.add(e.a); });
    return set;
  }, [sel, A]);

  function findingsFor(node) {
    if (!node || !node.findBy) return [];
    const f = node.findBy;
    return findings.filter((a) => {
      if (f.persona) return a.persona === f.persona;
      if (f.theme) return (a.themes || []).indexOf(f.theme) !== -1;
      if (f.sop) return a.sop === f.sop;
      if (f.kw) return (a.kw || []).some((k) => k.indexOf(f.kw) !== -1) || a.text.toLowerCase().indexOf(f.kw) !== -1;
      return false;
    });
  }

  const selNode = sel ? byId[sel] : null;
  const related = findingsFor(selNode);
  const officeObj = R.office[office];

  // fit the fixed-size canvas to the available width
  const wrapRef = React.useRef(null);
  const [fit, setFit] = React.useState({ scale: 1, w: A.w });
  React.useEffect(() => {
    function measure() {
      if (!wrapRef.current) return;
      const avail = wrapRef.current.clientWidth - 32;
      const scale = Math.min(1, avail / A.w);
      setFit({ scale: scale > 0 ? scale : 1, w: wrapRef.current.clientWidth });
    }
    measure();
    const ro = new ResizeObserver(measure);
    if (wrapRef.current) ro.observe(wrapRef.current);
    return () => ro.disconnect();
  }, [A]);
  const offsetX = Math.max(0, (fit.w - A.w * fit.scale) / 2);

  const edgeColor = { data: 'var(--stone-30)', workaround: 'var(--clay)', broken: 'var(--clay)', human: 'var(--tide)' };

  return (
    <div className="sd-view">
      <div className="sd-head">
        <div>
          <div className="sd-eyebrow"><NIcon name="network" size={13} /> Actor network map</div>
          <div className="sd-title">How the work actually connects</div>
        </div>
        <div className="net-legend">
          <span className="lg"><span className="net-line" style={{ background: 'var(--stone-30)' }}></span> System data</span>
          <span className="lg"><span className="net-line dash" style={{ background: 'var(--clay)' }}></span> Workaround</span>
          <span className="lg"><span className="net-line" style={{ background: 'var(--tide)' }}></span> Human</span>
        </div>
      </div>

      <div className="sd-loadbar">
        <span className="sd-seg-label">Office</span>
        <div className="sd-select-wrap">
          <select className="sd-select" value={office} onChange={(e) => setOffice(e.target.value)}>
            {R.OFFICES.map((o) => <option key={o.id} value={o.id}>{o.name}, {o.country}</option>)}
          </select>
          <NIcon name="down" size={15} />
        </div>
        <span className="sd-loadbar-note"><NIcon name="pin" size={14} /> {A.note}</span>
      </div>

      <div className="sd-body net-body">
        <div className="net-canvas-wrap" ref={wrapRef}>
          <div className="net-scaler" style={{ height: A.h * fit.scale }}>
            <div className="net-canvas" style={{ width: A.w, height: A.h, transform: 'translateX(' + offsetX + 'px) scale(' + fit.scale + ')' }}>
            <svg className="net-svg" viewBox={'0 0 ' + A.w + ' ' + A.h} width={A.w} height={A.h}>
              {A.edges.map((e, i) => {
                const a = byId[e.a], b = byId[e.b];
                const active = connected && (connected.has(e.a) && connected.has(e.b) && (e.a === sel || e.b === sel));
                const dim = connected && !active;
                return (
                  <line key={i} x1={a.x} y1={a.y} x2={b.x} y2={b.y}
                    stroke={edgeColor[e.kind]} strokeWidth={e.kind === 'data' ? 2 : 2}
                    strokeDasharray={e.kind === 'workaround' || e.kind === 'broken' ? '5 5' : null}
                    opacity={dim ? 0.12 : (active ? 1 : 0.5)} />
                );
              })}
            </svg>
            {A.nodes.map((nd) => {
              const dim = connected && !connected.has(nd.id);
              const isSel = sel === nd.id;
              return (
                <button key={nd.id}
                  className={'net-node nn-' + nd.type + (isSel ? ' sel' : '') + (dim ? ' dim' : '')}
                  style={{ left: nd.x, top: nd.y }}
                  onClick={() => setSel(isSel ? null : nd.id)}>
                  <span className="nn-ic"><NIcon name={NODE_ICON[nd.type]} size={nd.type === 'core' ? 18 : 15} /></span>
                  <span className="nn-label">{nd.label}{nd.sub && <span className="nn-sub">{nd.sub}</span>}</span>
                </button>
              );
            })}
            </div>
          </div>
        </div>

        <div className="net-detail">
          {!selNode ? (
            <div className="net-empty">
              <NIcon name="network" size={26} style={{ color: 'var(--stone-30)' }} />
              <h4>Select an actor</h4>
              <p>Every role bridges a gap in the TMS with a shadow tool. Tap a node to trace its connections and the findings behind them.</p>
            </div>
          ) : (
            <React.Fragment>
              <div className="net-d-eyebrow">{selNode.type === 'role' ? 'Role' : selNode.type === 'shadow' ? 'Shadow tool' : selNode.type === 'external' ? 'External actor' : selNode.type === 'core' ? 'System of record' : 'System'}</div>
              <div className="net-d-title"><span className={'nn-ic nn-' + selNode.type}><NIcon name={NODE_ICON[selNode.type]} size={16} /></span>{selNode.label}</div>
              <div className="net-d-links">
                {A.edges.filter((e) => e.a === sel || e.b === sel).map((e, i) => {
                  const other = byId[e.a === sel ? e.b : e.a];
                  return (
                    <button key={i} className="net-d-link" onClick={() => setSel(other.id)}>
                      <span className={'net-dot k-' + e.kind}></span>
                      <span className="ndl-name">{other.label}</span>
                      <span className="ndl-kind">{other.actorType || (e.kind === 'workaround' ? 'workaround' : e.kind === 'broken' ? 'broken sync' : e.kind === 'human' ? 'human' : 'data')}</span>
                    </button>
                  );
                })}
              </div>
              {related.length > 0 && (
                <div className="net-d-findings">
                  <div className="drawer-sec">{related.length} related finding{related.length > 1 ? 's' : ''}</div>
                  <div className="detail-list">
                    {related.slice(0, 6).map((a) => (
                      <div key={a.id} className="dl-item" onClick={() => onOpen(a)}>
                        <NTypeIc type={a.type} size={12} cls="dl-ic" />
                        <span className="dl-tx">{a.text.length > 88 ? a.text.slice(0, 88) + '…' : a.text}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
              {selNode.findBy && selNode.findBy.persona && (
                <button className="btn-primary" style={{ marginTop: 'auto' }} onClick={() => onJumpToSearch(null, null, selNode.findBy.persona)}>
                  <NIcon name="search" size={15} /> Open in search
                </button>
              )}
            </React.Fragment>
          )}
        </div>
      </div>
    </div>
  );
}

window.ViewActors = ViewActors;
