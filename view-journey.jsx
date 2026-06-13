/* User journey view — per-persona journey with an emotion curve. */
const { Icon: JIcon } = window;

const EMO_ICON = { 1: 'frown', 2: 'frown', 3: 'meh', 4: 'smile', 5: 'smile' };
const EMO_COLOR = { 1: 'var(--clay)', 2: 'var(--clay)', 3: 'var(--stone-50)', 4: 'var(--sage)', 5: 'var(--sage)' };

function EmotionCurve({ stages }) {
  // viewBox 0..n width, 0..100 height; lower emotion = lower on screen
  const n = stages.length;
  const W = 1000, H = 120, pad = 14;
  const xs = stages.map((_, i) => (i + 0.5) / n * W);
  const ys = stages.map((s) => pad + (5 - s.emotion) / 4 * (H - pad * 2));
  const pts = xs.map((x, i) => x + ',' + ys[i]).join(' ');
  return (
    <svg className="emo-svg" viewBox={'0 0 ' + W + ' ' + H} preserveAspectRatio="none">
      <polyline points={pts} fill="none" stroke="var(--stone-30)" strokeWidth="2" vectorEffect="non-scaling-stroke" />
      {xs.map((x, i) => (
        <circle key={i} cx={x} cy={ys[i]} r="5" fill={EMO_COLOR[stages[i].emotion]} stroke="var(--paper)" strokeWidth="2" vectorEffect="non-scaling-stroke" />
      ))}
    </svg>
  );
}

function ViewJourney(props) {
  const { findings, onOpen } = props;
  const R = window.REPO;
  const SD = window.SD;
  const [sel, setSel] = React.useState('custserv');
  const [load, setLoad] = React.useState('full');
  const journey = SD.journeys[sel];
  const persona = R.persona[sel];
  const n = journey ? journey.stages.length : 0;
  const gridCols = { gridTemplateColumns: '132px repeat(' + n + ', minmax(150px, 1fr))' };

  const findingById = (id) => findings.find((f) => f.id === id);

  return (
    <div className="sd-view">
      <div className="sd-head">
        <div>
          <div className="sd-eyebrow"><JIcon name="route" size={13} /> User journey</div>
          <div className="sd-title">{journey ? journey.scope : 'Journey'}</div>
        </div>
        <div className="sd-persona-seg">
          <span className="sd-seg-label">Persona</span>
          <div className="sd-select-wrap">
            <select className="sd-select" value={sel} onChange={(e) => setSel(e.target.value)}>
              {R.PERSONAS.map((p) => SD.journeys[p.id] && <option key={p.id} value={p.id}>{p.name}</option>)}
            </select>
            <JIcon name="down" size={15} />
          </div>
        </div>
      </div>

      {sel === 'custserv' && (
        <div className="sd-loadbar">
          <span className="sd-seg-label">Load type</span>
          <div className="seg">
            {SD.loadTypes.map((lt) => (
              <button key={lt.id} className={load === lt.id ? 'on' : ''} onClick={() => setLoad(lt.id)}>{lt.label}</button>
            ))}
          </div>
          <span className="sd-loadbar-note"><JIcon name="truck" size={14} /> {SD.loads.custserv[load]}</span>
        </div>
      )}

      <div className="sd-body journey-body">
        <div className="journey-scroll">
          <div className="journey-grid" style={gridCols}>
            {/* phase band */}
            <div className="jg-rowlab jg-phase-lab">Phase</div>
            {journey.stages.map((s, i) => <div key={i} className="jg-phase">{s.phase}</div>)}

            {/* stage names */}
            <div className="jg-rowlab"></div>
            {journey.stages.map((s, i) => (
              <div key={i} className="jg-stage"><span className="jg-step">{String(i + 1).padStart(2, '0')}</span>{s.name}</div>
            ))}

            {/* emotion curve spanning stage columns */}
            <div className="jg-rowlab jg-emo-lab"><JIcon name="smile" size={14} /> Experience</div>
            <div className="jg-emo-track" style={{ gridColumn: '2 / -1' }}>
              <EmotionCurve stages={journey.stages} />
              <div className="jg-emo-cells" style={{ gridTemplateColumns: 'repeat(' + n + ', 1fr)' }}>
                {journey.stages.map((s, i) => (
                  <div key={i} className="jg-emo-cell"><JIcon name={EMO_ICON[s.emotion]} size={18} style={{ color: EMO_COLOR[s.emotion] }} /></div>
                ))}
              </div>
            </div>

            {/* actions */}
            <div className="jg-rowlab">Doing</div>
            {journey.stages.map((s, i) => <div key={i} className="jg-cell">{s.action}</div>)}

            {/* mindset */}
            <div className="jg-rowlab">Thinking</div>
            {journey.stages.map((s, i) => <div key={i} className="jg-cell jg-think">“{s.mind}”</div>)}

            {/* touchpoints */}
            <div className="jg-rowlab">Touchpoints</div>
            {journey.stages.map((s, i) => (
              <div key={i} className="jg-cell">
                <div className="jg-touch">{s.touch.map((t, k) => <span key={k} className="tag">{t}</span>)}</div>
              </div>
            ))}

            {/* pain points */}
            <div className="jg-rowlab">Pain points</div>
            {journey.stages.map((s, i) => (
              <div key={i} className="jg-cell">
                {s.pain ? (
                  <button className="jg-pain" onClick={() => { const f = findingById(s.ref); if (f) onOpen(f); }}>
                    <JIcon name="alert" size={13} />
                    <span>{s.pain}</span>
                  </button>
                ) : <span className="jg-none">—</span>}
              </div>
            ))}
          </div>
        </div>

        <div className="journey-foot">
          <JIcon name="link" size={13} /> Pain points link to the source finding. All {R.PERSONAS.length} personas are mapped.
        </div>
      </div>
    </div>
  );
}

window.ViewJourney = ViewJourney;
