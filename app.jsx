/* App shell — left rail, view routing, shared state, persistence. */
const { Icon: AppIcon, Drawer: AppDrawer, Toast: AppToast,
  ViewBoard, ViewSearch, ViewAtlas, ViewPersona, ViewJourney, ViewBlueprint, ViewActors, CaptureModal } = window;
const S = window.Store;

function Rail({ view, setView, counts, onCapture }) {
  const nav = [
    { key: 'board',  icon: 'board',  label: 'Synthesis board', nc: counts.insights },
    { key: 'persona',   icon: 'users',     label: 'Personas', nc: '8' },
    { key: 'journey',   icon: 'route',     label: 'User journey', nc: '4' },
    { key: 'blueprint', icon: 'blueprint', label: 'Service blueprint', nc: '1' },
    { key: 'actors',    icon: 'network',   label: 'Actor network', nc: '17' },
    { key: 'search', icon: 'search', label: 'Search', nc: '30' },
    { key: 'atlas',  icon: 'grid',   label: 'Coverage atlas', nc: '30' },
  ];
  return (
    <aside className="rail">
      <div className="rail-brand">
        <span className="bn">VLC Design Repository</span>
      </div>
      <nav className="rail-nav">
        {nav.map((n) => (
          <button key={n.key} className={'nav-item' + (view === n.key ? ' active' : '')} onClick={() => setView(n.key)}>
            <AppIcon name={n.icon} size={17} />
            <span className="lbl">{n.label}</span>
            <span className="nc">{n.nc}</span>
          </button>
        ))}
      </nav>
      <button className="rail-cap" onClick={onCapture}><AppIcon name="plus" size={16} /> Add findings</button>
    </aside>
  );
}

function App() {
  const [persist, setPersist] = React.useState(() => S.loadState());
  const [view, setView] = React.useState('board');
  const [boardMode, setBoardMode] = React.useState('insight');
  const [boardQuery, setBoardQuery] = React.useState('');
  const [searchQuery, setSearchQuery] = React.useState('');
  const [filters, setFilters] = React.useState({ personas: [], offices: [], sops: [], types: [], themes: [] });
  const [selected, setSelected] = React.useState(null);
  const [captureOpen, setCaptureOpen] = React.useState(false);
  const [toast, setToast] = React.useState({ show: false, msg: '', action: null, fn: null });
  const toastTimer = React.useRef(null);

  // persist whenever the saved slice changes
  React.useEffect(() => { S.saveState(persist); }, [persist]);

  const findings = React.useMemo(() => S.buildFindings(persist), [persist]);
  const insights = React.useMemo(() => S.buildInsights(persist), [persist]);

  function showToast(msg, action, fn) {
    if (toastTimer.current) clearTimeout(toastTimer.current);
    setToast({ show: true, msg, action: action || null, fn: fn || null });
    toastTimer.current = setTimeout(() => setToast((t) => ({ ...t, show: false })), 3600);
  }

  function recluster(findingId, insightId) {
    setPersist((p) => ({ ...p, linkMap: { ...p.linkMap, [findingId]: insightId } }));
  }

  function deleteInsight(id) {
    const snapshot = persist;
    const affected = findings.filter((f) => f.linked === id);
    setPersist((p) => {
      const newLink = { ...p.linkMap };
      affected.forEach((f) => { newLink[f.id] = null; });
      const isUser = (p.userInsights || []).some((i) => i.id === id);
      return {
        ...p,
        linkMap: newLink,
        userInsights: isUser ? (p.userInsights || []).filter((i) => i.id !== id) : (p.userInsights || []),
        deletedInsights: isUser ? (p.deletedInsights || []) : (p.deletedInsights || []).concat(id),
      };
    });
    const n = affected.length;
    showToast('Insight deleted' + (n ? ' — ' + n + ' finding' + (n > 1 ? 's' : '') + ' returned to Unclustered' : ''), 'Undo', () => setPersist(snapshot));
  }

  function newInsight() {
    const id = S.uid('i');
    const ins = { id, text: 'New insight — name it, then drag findings in.', n: 0, offices: 0, confidence: 'Medium', theme: null, color: 'tide', _fresh: true };
    setPersist((p) => ({ ...p, userInsights: (p.userInsights || []).concat(ins) }));
    setBoardMode('insight');
    showToast('Empty insight created. Drag findings into it.');
  }

  function commitCapture(newFindings) {
    setPersist((p) => ({ ...p, userFindings: (p.userFindings || []).concat(newFindings) }));
    setCaptureOpen(false);
    setView('board');
    setBoardMode('insight');
    showToast(newFindings.length + ' finding' + (newFindings.length > 1 ? 's' : '') + ' added to Unclustered.', 'View board', () => setView('board'));
  }

  function jumpToSearch(officeId, sopId, personaId) {
    setFilters({
      personas: personaId ? [personaId] : [],
      offices: officeId ? [officeId] : [],
      sops: sopId ? [sopId] : [],
      types: [], themes: [],
    });
    setSearchQuery('');
    setView('search');
  }

  // close drawer on escape
  React.useEffect(() => {
    const h = (e) => { if (e.key === 'Escape') { setSelected(null); setCaptureOpen(false); } };
    window.addEventListener('keydown', h);
    return () => window.removeEventListener('keydown', h);
  }, []);

  return (
    <div className="app">
      <Rail view={view} setView={setView} counts={{ insights: insights.length, findings: findings.length }} onCapture={() => setCaptureOpen(true)} />
      <div className="main">
        {view === 'board' && (
          <ViewBoard
            findings={findings} insights={insights}
            query={boardQuery} setQuery={setBoardQuery}
            mode={boardMode} setMode={setBoardMode}
            onOpen={setSelected} onRecluster={recluster} onNewInsight={newInsight} onDeleteInsight={deleteInsight}
          />
        )}
        {view === 'persona' && (
          <ViewPersona findings={findings} onOpen={setSelected} onJumpToSearch={jumpToSearch} />
        )}
        {view === 'journey' && (
          <ViewJourney findings={findings} onOpen={setSelected} />
        )}
        {view === 'blueprint' && (
          <ViewBlueprint onJumpToSearch={jumpToSearch} />
        )}
        {view === 'actors' && (
          <ViewActors findings={findings} onOpen={setSelected} onJumpToSearch={jumpToSearch} />
        )}
        {view === 'search' && (
          <ViewSearch
            findings={findings} filters={filters} setFilters={setFilters}
            query={searchQuery} setQuery={setSearchQuery} onOpen={setSelected}
          />
        )}
        {view === 'atlas' && (
          <ViewAtlas findings={findings} onOpen={setSelected} onJumpToSearch={jumpToSearch} />
        )}

        {selected && <AppDrawer a={selected} findings={findings} insights={insights} onClose={() => setSelected(null)} onOpen={setSelected} />}
      </div>

      <CaptureModal open={captureOpen} onClose={() => setCaptureOpen(false)} onCommit={commitCapture} />
      <AppToast msg={toast.msg} action={toast.action} show={toast.show} onAction={() => { if (toast.fn) toast.fn(); setToast((t) => ({ ...t, show: false })); }} />
    </div>
  );
}

ReactDOM.createRoot(document.getElementById('app')).render(<App />);
