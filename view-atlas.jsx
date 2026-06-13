/* Coverage atlas — Offices×SOP or Roles×SOP. Click a cell to inspect findings. */
const { Icon: AtIcon, TypeIc: AtTypeIc } = window;

function densityStyle(n, max) {
  if (n === 0) return {};
  const a = 0.1 + (n / max) * 0.62;
  return { backgroundColor: 'rgba(18, 160, 188, ' + a.toFixed(2) + ')', color: a > 0.5 ? 'var(--paper)' : 'var(--tide-deep)' };
}

function ViewAtlas(props) {
  const { findings, onOpen, onJumpToSearch } = props;
  const R = window.REPO;
  const sops = R.SOPS;
  const max = 12;
  const [mode, setMode] = React.useState('offices'); // 'offices' | 'roles'
  const [sel, setSel] = React.useState({ row: 'pod', col: 2 });

  // active column set + matrix for the current mode
  const cols = mode === 'offices' ? R.OFFICES : R.PERSONAS;
  const matrix = mode === 'offices' ? R.MATRIX : R.MATRIX_ROLES;

  function switchMode(next) {
    if (next === mode) return;
    setMode(next);
    setSel({ row: 'pod', col: 0 });
  }

  const colCount = cols.length;
  const gridStyle = { gridTemplateColumns: '178px repeat(' + colCount + ', 46px)' };

  const cell = matrix[sel.row] ? matrix[sel.row][sel.col] : null;
  const selCol = cols[sel.col];
  const selSop = R.sopById[sel.row];

  // live findings for the selected column × sop
  const matches = findings.filter((a) =>
    a.sop === sel.row && (mode === 'offices' ? a.office === selCol.id : a.persona === selCol.id)
  );

  return (
    <div className="atlas">
      <div className="atlas-head">
        <div className="atlas-title">Coverage atlas</div>
        <div className="atlas-lead">
          {mode === 'offices'
            ? 'Where do the 35 offices diverge — and where have we not looked yet? Each tile is the weight of evidence for a process at an office.'
            : 'Which roles own which processes — and where is the evidence thin? Each tile is the weight of evidence for a process from a role’s point of view.'}
          {' '}Dots flag an SOP that differs from the norm; dashed tiles are coverage gaps.
        </div>
        <div className="atlas-ctrl">
          <div className="seg">
            <button className={mode === 'offices' ? 'on' : ''} onClick={() => switchMode('offices')}>Offices × SOP</button>
            <button className={mode === 'roles' ? 'on' : ''} onClick={() => switchMode('roles')}>Roles × SOP</button>
          </div>
          <div className="legend">
            <span className="lg">Evidence
              <span className="lg-scale">
                <i style={{ background: 'rgba(18,160,188,0.14)' }}></i>
                <i style={{ background: 'rgba(18,160,188,0.34)' }}></i>
                <i style={{ background: 'rgba(18,160,188,0.54)' }}></i>
                <i style={{ background: 'rgba(18,160,188,0.72)' }}></i>
              </span>
            </span>
            <span className="lg"><span className="lg-dot"></span> Diverges from norm</span>
            <span className="lg"><span className="lg-gap"></span> Gap</span>
          </div>
        </div>
      </div>

      <div className="atlas-body">
        <div className="matrix-wrap">
          <div className="matrix" style={gridStyle}>
            <div className="mx-corner"></div>
            {cols.map((c) => (
              <div key={c.id} className="mx-coltop"><span className="cc">{c.code}</span><span className="cn">{c.name}</span></div>
            ))}
            {sops.map((s) => {
              const row = matrix[s.id];
              return (
                <React.Fragment key={s.id}>
                  <div className="mx-rowlab">{s.name}</div>
                  {row.map((c, ci) => {
                    if (c.g) return <div key={ci} className="mx-cell gap" title={mode === 'offices' ? 'No coverage here yet' : 'Not this role’s process'}>–</div>;
                    const isSel = s.id === sel.row && ci === sel.col;
                    return (
                      <div key={ci} className={'mx-cell' + (isSel ? ' sel' : '')} style={densityStyle(c.n, max)}
                        onClick={() => setSel({ row: s.id, col: ci })}
                        title={cols[ci].name + ' · ' + s.name + ' — ' + c.n + ' findings'}>
                        {c.n}{c.d && <span className="dvg"></span>}
                      </div>
                    );
                  })}
                </React.Fragment>
              );
            })}
          </div>
        </div>

        <div className="detail">
          <div className="detail-eyebrow"><AtIcon name="target" size={13} /> Selected cell</div>
          <div className="detail-title">{selCol.name} · {selSop.name}</div>
          <div className="detail-meta">
            <span>{cell ? cell.n : 0} findings</span>
            <span className="dvg-chip" style={{ background: 'var(--paper-deep)', color: 'var(--fg-muted)' }}>{mode === 'offices' ? 'Office' : 'Role'}</span>
            {cell && cell.d && <span className="dvg-chip"><span className="lg-dot"></span> Diverges from norm</span>}
            {cell && cell.g && <span className="dvg-chip" style={{ background: 'var(--paper-deep)', color: 'var(--fg-muted)' }}>Coverage gap</span>}
          </div>
          <hr className="detail-div" />
          <div className="detail-list">
            {matches.length === 0 ? (
              <div style={{ color: 'var(--fg-muted)', fontSize: 13, lineHeight: 1.5, padding: '8px 2px' }}>
                No findings captured here yet. {cell && cell.n > 0 ? 'The matrix count reflects archived evidence not in this demo set.' : 'This is a coverage gap — worth a field visit.'}
              </div>
            ) : matches.map((a) => (
              <div key={a.id} className="dl-item" onClick={() => onOpen(a)}>
                <AtTypeIc type={a.type} size={12} cls="dl-ic" />
                <span className="dl-tx">{a.text.length > 96 ? a.text.slice(0, 96) + '…' : a.text}
                  <span className="dl-m">{mode === 'offices' ? R.persona[a.persona].code : R.office[a.office].code} · {a.source}</span>
                </span>
              </div>
            ))}
          </div>
          <button className="btn-primary" onClick={() => mode === 'offices' ? onJumpToSearch(selCol.id, sel.row) : onJumpToSearch(null, sel.row, selCol.id)}>
            <AtIcon name="search" size={15} /> Open in search
          </button>
        </div>
      </div>
    </div>
  );
}

window.ViewAtlas = ViewAtlas;
