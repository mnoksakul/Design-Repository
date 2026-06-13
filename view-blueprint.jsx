/* Service blueprint view — swimlanes across stages, with lines of
   interaction / visibility / internal interaction. */
const { Icon: BpIcon } = window;

function ViewBlueprint(props) {
  const { onJumpToSearch } = props;
  const SD = window.SD;
  const R = window.REPO;
  const bp = SD.blueprint;
  const [office, setOffice] = React.useState(R.OFFICES[0].id);
  const n = bp.stages.length;
  const cols = { gridTemplateColumns: '170px repeat(' + n + ', minmax(150px, 1fr))' };

  const officeNote = SD.blueprintOfficeNotes[office]
    || (SD.portOffices.indexOf(office) !== -1 ? SD.blueprintArchetype.port : SD.blueprintArchetype.inland);
  const officeObj = R.office[office];

  function cellContent(c) {
    if (typeof c === 'string') return { t: c, flag: null };
    return { t: c.t, flag: c.flag };
  }

  return (
    <div className="sd-view">
      <div className="sd-head">
        <div>
          <div className="sd-eyebrow"><BpIcon name="blueprint" size={13} /> Service blueprint</div>
          <div className="sd-title">{bp.service}</div>
        </div>
        <div className="sd-headmeta">Frontstage above the line of visibility · backstage and systems below</div>
      </div>

      <div className="sd-loadbar">
        <span className="sd-seg-label">Office</span>
        <div className="sd-select-wrap">
          <select className="sd-select" value={office} onChange={(e) => setOffice(e.target.value)}>
            {R.OFFICES.map((o) => <option key={o.id} value={o.id}>{o.name}, {o.country}</option>)}
          </select>
          <BpIcon name="down" size={15} />
        </div>
        <span className="sd-loadbar-note"><BpIcon name="pin" size={14} /> {officeNote}</span>
      </div>

      <div className="sd-body blueprint-body">
        <div className="blueprint-scroll">
          <div className="bp-grid" style={cols}>
            {/* stage header */}
            <div className="bp-corner">Stage →</div>
            {bp.stages.map((s, i) => <div key={i} className="bp-stage">{s}</div>)}

            {/* lanes */}
            {bp.lanes.map((lane) => (
              <React.Fragment key={lane.id}>
                {lane.line && <div className="bp-line" style={{ gridColumn: '1 / -1' }}><span>{lane.line}</span></div>}
                <div className={'bp-rowlab lane-' + lane.kind}>{lane.label}</div>
                {lane.cells.map((c, i) => {
                  const cc = cellContent(c);
                  return (
                    <div key={i} className={'bp-cell lane-' + lane.kind + (cc.flag ? ' flagged' : '')}>
                      <span className="bp-cell-t">{cc.t}</span>
                      {cc.flag && typeof cc.flag === 'string' && (
                        <span className="bp-flag"><BpIcon name="alert" size={11} /> {cc.flag}</span>
                      )}
                      {cc.flag === true && <span className="bp-flag-dot" title="Known friction here"></span>}
                    </div>
                  );
                })}
              </React.Fragment>
            ))}
          </div>
        </div>
        <div className="journey-foot">
          <span className="bp-legend"><span className="bp-flag-dot"></span> System friction</span>
          <span className="bp-legend"><BpIcon name="alert" size={12} style={{ color: 'var(--clay)' }} /> Backstage breakdown</span>
          <button className="btn-ghost" style={{ marginLeft: 'auto' }} onClick={() => onJumpToSearch(officeObj.id, 'pod')}>
            <BpIcon name="search" size={14} /> {officeObj.name} findings on proof of delivery
          </button>
        </div>
      </div>
    </div>
  );
}

window.ViewBlueprint = ViewBlueprint;
