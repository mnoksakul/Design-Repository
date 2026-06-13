/* Faceted search view — live keyword + multi-select facet filtering. */
const { Icon: SrIcon, ArtefactCard: SrCard, CheckMark: SrCheck } = window;

function Facet({ title, primary, children }) {
  const [open, setOpen] = React.useState(true);
  return (
    <div className="fac-grp">
      <div className={'fac-head' + (open ? '' : ' collapsed')} onClick={() => setOpen(!open)}>
        <span className={'eyebrow' + (primary ? ' primary' : '')}>{title}</span>
        <SrIcon name="down" size={15} />
      </div>
      {open && children}
    </div>
  );
}

function OptRow({ label, count, on, color, onToggle }) {
  return (
    <button className={'fac-opt' + (on ? ' on' : '')} onClick={onToggle}>
      <span className="ol">
        {color
          ? <span className="pdot" style={{ background: color }}></span>
          : <span className="tick">{on && <SrCheck />}</span>}
        <span>{label}</span>
      </span>
      {count != null && <span className="fac-cnt">{count}</span>}
    </button>
  );
}

function ViewSearch(props) {
  const { findings, filters, setFilters, query, setQuery, onOpen } = props;
  const R = window.REPO;
  const S = window.Store;
  const [showAllOffices, setShowAllOffices] = React.useState(false);
  const [showAllSops, setShowAllSops] = React.useState(false);

  const toggle = (key, val) => {
    setFilters((prev) => {
      const arr = prev[key] || [];
      const next = arr.indexOf(val) === -1 ? arr.concat(val) : arr.filter((x) => x !== val);
      return { ...prev, [key]: next };
    });
  };
  const clearAll = () => { setFilters({ personas: [], offices: [], sops: [], types: [], themes: [] }); setQuery(''); };

  const results = S.filterFindings(findings, { ...filters, query });
  // counts within current results-ignoring-that-facet would be ideal; keep total counts for calm
  const countFor = (pred) => findings.filter(pred).length;

  const activeCount = ['personas', 'offices', 'sops', 'types', 'themes'].reduce((n, k) => n + (filters[k] ? filters[k].length : 0), 0) + (query ? 1 : 0);
  const offices = showAllOffices ? R.OFFICES : R.OFFICES.slice(0, 5);
  const sops = showAllSops ? R.SOPS : R.SOPS.slice(0, 5);

  return (
    <div className="scr" style={{ display: 'flex', flex: 1, minWidth: 0, overflow: 'hidden' }}>
      <div className="facets">
        <div className="fac-srch">
          <div className="search-wrap">
            <span className="si"><SrIcon name="search" size={16} /></span>
            <input className="search-in" value={query} placeholder="Search findings, quotes, keywords…"
              onChange={(e) => setQuery(e.target.value)} />
            {query && <button className="search-clear" onClick={() => setQuery('')}><SrIcon name="x" size={14} /></button>}
          </div>
        </div>
        {activeCount > 0 && (
          <div className="kw-row">
            <button className="kw" onClick={clearAll}>Clear all <SrIcon name="x" size={11} /></button>
          </div>
        )}
        <div className="fac-scroll">
          <Facet title="Persona · primary" primary>
            <div className="fac-list">
              {R.PERSONAS.map((p) => (
                <OptRow key={p.id} label={p.name} color={window.PERSONA_COLOR[p.id]}
                  count={countFor((a) => a.persona === p.id)}
                  on={(filters.personas || []).indexOf(p.id) !== -1} onToggle={() => toggle('personas', p.id)} />
              ))}
            </div>
          </Facet>
          <Facet title="Office">
            <div className="fac-list">
              {offices.map((o) => (
                <OptRow key={o.id} label={o.name} count={countFor((a) => a.office === o.id)}
                  on={(filters.offices || []).indexOf(o.id) !== -1} onToggle={() => toggle('offices', o.id)} />
              ))}
              {!showAllOffices && <button className="fac-more" onClick={() => setShowAllOffices(true)}>+ {R.OFFICE_TOTAL - 5} more offices</button>}
            </div>
          </Facet>
          <Facet title="Process / SOP">
            <div className="fac-list">
              {sops.map((s) => (
                <OptRow key={s.id} label={s.name} count={countFor((a) => a.sop === s.id)}
                  on={(filters.sops || []).indexOf(s.id) !== -1} onToggle={() => toggle('sops', s.id)} />
              ))}
              {!showAllSops && R.SOPS.length > 5 && <button className="fac-more" onClick={() => setShowAllSops(true)}>+ {R.SOPS.length - 5} more</button>}
            </div>
          </Facet>
          <Facet title="Type">
            <div className="typ-list">
              {Object.entries(R.TYPES).map(([k, t]) => (
                <button key={k} className={'typ-chip' + ((filters.types || []).indexOf(k) !== -1 ? ' on' : '')} onClick={() => toggle('types', k)}>
                  <SrIcon name={t.icon} size={13} />{t.label}
                </button>
              ))}
            </div>
          </Facet>
          <Facet title="Theme">
            <div className="theme-list">
              {R.THEMES.map((th) => (
                <button key={th.id} className={'typ-chip' + ((filters.themes || []).indexOf(th.id) !== -1 ? ' on' : '')} onClick={() => toggle('themes', th.id)}>
                  {th.name}
                </button>
              ))}
            </div>
          </Facet>
        </div>
      </div>

      <div className="results">
        <div className="res-head">
          <div>
            <div className="res-title">Findings</div>
            <div className="res-sub">
              <b>{results.length}</b> result{results.length === 1 ? '' : 's'}
              {activeCount > 0 && <React.Fragment><span className="sep">·</span><span>{activeCount} filter{activeCount > 1 ? 's' : ''} active</span></React.Fragment>}
              {query && <React.Fragment><span className="sep">·</span><span>matching “{query}”</span></React.Fragment>}
            </div>
          </div>
          <div className="res-tools">
            <button className="tool-btn"><SrIcon name="sort" size={14} /> Newest</button>
            <button className="tool-btn"><SrIcon name="bookmark" size={14} /> Save view</button>
          </div>
        </div>
        {results.length === 0 ? (
          <div className="res-empty">
            <SrIcon name="search" size={28} style={{ color: 'var(--stone-30)' }} />
            <h4>No findings match</h4>
            <p>Loosen a filter or clear the search to see more.</p>
            <button className="btn-ghost" onClick={clearAll} style={{ marginTop: 6 }}>Clear all filters</button>
          </div>
        ) : (
          <div className="res-grid">
            {results.map((a) => <SrCard key={a.id} a={a} query={query} onOpen={onOpen} />)}
          </div>
        )}
      </div>
    </div>
  );
}

window.ViewSearch = ViewSearch;
