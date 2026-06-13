/* Persona view — profile synthesis with pains & quotes derived from findings. */
const { Icon: PIcon } = window;

function ViewPersona(props) {
  const { findings, onOpen, onJumpToSearch } = props;
  const R = window.REPO;
  const SD = window.SD;
  const [sel, setSel] = React.useState('custserv');
  const [load, setLoad] = React.useState('full');

  const persona = R.persona[sel];
  const profile = SD.profiles[sel];
  const mine = findings.filter((a) => a.persona === sel);
  const pains = mine.filter((a) => a.type === 'painpoint');
  const quotes = mine.filter((a) => a.type === 'quote');
  const offices = Array.from(new Set(mine.map((a) => a.office))).map((id) => R.office[id]).filter(Boolean);

  return (
    <div className="sd-view">
      <div className="sd-head">
        <div>
          <div className="sd-eyebrow"><PIcon name="users" size={13} /> Personas</div>
          <div className="sd-title">Who we’re designing for</div>
        </div>
        <div className="sd-headmeta">{R.PERSONAS.length} roles · {findings.length} findings synthesised</div>
      </div>

      <div className="sd-body persona-body">
        <div className="persona-list">
          {R.PERSONAS.map((p) => {
            const cnt = findings.filter((a) => a.persona === p.id).length;
            return (
              <button key={p.id} className={'persona-row' + (sel === p.id ? ' on' : '')} onClick={() => setSel(p.id)}>
                <span className="pr-avatar" style={{ background: window.PERSONA_COLOR[p.id] }}>{p.code}</span>
                <span className="pr-main">
                  <span className="pr-name">{p.name}</span>
                  <span className="pr-tag">{SD.profiles[p.id].tagline}</span>
                </span>
                <span className="pr-cnt">{cnt}</span>
              </button>
            );
          })}
        </div>

        <div className="persona-detail">
          <div className="pd-hero">
            <span className="pd-avatar" style={{ background: window.PERSONA_COLOR[sel] }}>{persona.code}</span>
            <div>
              <div className="pd-name">{persona.name}</div>
              <div className="pd-tag">{profile.tagline}</div>
            </div>
            <button className="btn-ghost" style={{ marginLeft: 'auto' }} onClick={() => onJumpToSearch(null, null, sel)}>
              <PIcon name="search" size={15} /> Open {mine.length} findings
            </button>
          </div>

          <p className="pd-context">{profile.context}</p>

          {sel === 'custserv' && (
            <React.Fragment>
              <div className="pd-loadtabs">
                <div className="seg">
                  {SD.loadTypes.map((lt) => (
                    <button key={lt.id} className={load === lt.id ? 'on' : ''} onClick={() => setLoad(lt.id)}>{lt.label}</button>
                  ))}
                </div>
              </div>
              <div className="pd-loadnote">
                <span className="pd-loadnote-h"><PIcon name="truck" size={14} /> In a {SD.loadTypes.find((l) => l.id === load).label.toLowerCase()} context</span>
                <span className="pd-loadnote-tx">{SD.loads.custserv[load]}</span>
              </div>
            </React.Fragment>
          )}

          <div className="pd-grid">
            <div className="pd-block">
              <div className="pd-block-h"><PIcon name="target2" size={14} /> Goals</div>
              <ul className="pd-ul">{profile.goals.map((g, i) => <li key={i}>{g}</li>)}</ul>
            </div>
            <div className="pd-block">
              <div className="pd-block-h"><PIcon name="wrench" size={14} /> Tools they use</div>
              <div className="pd-chips">{profile.tools.map((t, i) => <span key={i} className="tag">{t}</span>)}</div>
              <div className="pd-block-h" style={{ marginTop: 16 }}><PIcon name="pin" size={14} /> Seen across</div>
              <div className="pd-chips">{offices.map((o) => <span key={o.id} className="tag">{o.name}</span>)}</div>
            </div>
          </div>

          <div className="pd-block">
            <div className="pd-block-h"><PIcon name="alert" size={14} /> Frustrations <span className="pd-count">{pains.length}</span></div>
            {pains.length === 0 ? <p className="pd-empty">No pain points captured for this role yet.</p> : (
              <div className="pd-pains">
                {pains.map((a) => (
                  <button key={a.id} className="pd-pain" onClick={() => onOpen(a)}>
                    <span className="pd-pain-tx">{a.text}</span>
                    <span className="pd-pain-m">{R.office[a.office].name} · {R.sopById[a.sop].name}</span>
                  </button>
                ))}
              </div>
            )}
          </div>

          {quotes.length > 0 && (
            <div className="pd-block">
              <div className="pd-block-h"><PIcon name="quote" size={14} /> In their words</div>
              <div className="pd-quotes">
                {quotes.map((a) => (
                  <button key={a.id} className="pd-quote" onClick={() => onOpen(a)}>
                    <span className="pd-quote-tx">{a.text}</span>
                    <span className="pd-quote-m">— {R.office[a.office].name}, {a.source}</span>
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

window.ViewPersona = ViewPersona;
