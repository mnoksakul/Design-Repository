/* Capture modal — real drag-and-drop file ingestion + bulk-import connectors.
   Dropped files are read via FileReader; images keep a real thumbnail. */
const { Icon: CapIcon, TypeIc: CapTypeIc } = window;

const CONNECTORS = [
  { id: 'maze',  name: 'Maze ',       sb: 'Usability tests & reports', color: '#3B36E0', mono: 'M' },
  { id: 'figma', name: 'Figma ',      sb: 'Frames, flows & FigJam',    color: '#1A1A1A', mono: 'F' },
  { id: 'mural', name: 'PowerPoint',      sb: 'Workshop boards',           color: '#E8388A', mono: 'M' },
  { id: 'pptx',  name: 'PowerPoint ', sb: 'Readouts & decks',          color: '#C43E1C', mono: 'P' },
  { id: 'rec',   name: 'Recordings ', sb: 'Calls & transcripts',       color: '#12A0BC', mono: 'R' },
];

function fmtSize(bytes) {
  if (!bytes && bytes !== 0) return '';
  if (bytes < 1024) return bytes + ' B';
  if (bytes < 1024 * 1024) return Math.round(bytes / 1024) + ' KB';
  return (bytes / 1024 / 1024).toFixed(1) + ' MB';
}

function CaptureModal({ open, onClose, onCommit }) {
  const R = window.REPO;
  const S = window.Store;
  const [over, setOver] = React.useState(false);
  const [staged, setStaged] = React.useState([]);
  const [imported, setImported] = React.useState({});
  const inputRef = React.useRef(null);

  React.useEffect(() => { if (!open) { setStaged([]); setImported({}); setOver(false); } }, [open]);

  function ingestFiles(fileList) {
    const files = Array.from(fileList || []);
    files.forEach((file) => {
      const type = S.inferType(file);
      const base = {
        _sid: S.uid('s'),
        fileName: file.name,
        size: file.size,
        type,
        persona: 'dispatch',
        office: 'rot',
        sop: 'intake',
        img: null,
      };
      if ((file.type || '').startsWith('image/')) {
        const reader = new FileReader();
        reader.onload = (e) => {
          setStaged((prev) => prev.map((s) => (s._sid === base._sid ? { ...s, img: e.target.result } : s)));
        };
        reader.readAsDataURL(file);
      }
      setStaged((prev) => prev.concat(base));
    });
  }

  function onDrop(e) {
    e.preventDefault(); setOver(false);
    if (e.dataTransfer && e.dataTransfer.files && e.dataTransfer.files.length) ingestFiles(e.dataTransfer.files);
  }

  function simulateImport(c) {
    if (imported[c.id]) return;
    setImported((prev) => ({ ...prev, [c.id]: true }));
    const samples = {
      maze:  [{ type: 'screenshot', text: 'Maze test — booking task: 11 of 18 testers abandoned at the carrier step.', thumb: 'table' },
              { type: 'painpoint', text: 'Maze heatmap shows testers hunting for the rate field; median 34s to first click.' }],
      figma: [{ type: 'journeymap', text: 'FigJam — order-to-cash blueprint, Lyon workshop. 4 roles, 3 systems.', thumb: 'flow' }],
      mural: [{ type: 'idea', text: 'Mural cluster — “one booking field” concept voted top by the dispatch group.' }],
      pptx:  [{ type: 'painpoint', text: 'Q1 readout slide — re-keying flagged as the #1 time sink across all regions.' }],
      rec:   [{ type: 'recording', text: 'Imported call — Hamburg CSR on ETA distrust. Auto-transcribed.', thumb: 'video', dur: '24:10' }],
    };
    const add = (samples[c.id] || []).map((x) => ({
      _sid: S.uid('s'), fileName: c.name + ' import', type: x.type,
      persona: 'ops', office: 'ham', sop: 'intake', img: null,
      text: x.text, thumb: x.thumb, dur: x.dur, source: 'Imported · ' + c.name,
    }));
    setStaged((prev) => prev.concat(add));
  }

  function updateStaged(sid, patch) {
    setStaged((prev) => prev.map((s) => (s._sid === sid ? { ...s, ...patch } : s)));
  }
  function removeStaged(sid) { setStaged((prev) => prev.filter((s) => s._sid !== sid)); }

  function commit() {
    const findings = staged.map((s) => ({
      id: S.uid('a'),
      type: s.type,
      persona: s.persona,
      office: s.office,
      sop: s.sop,
      themes: [],
      text: s.text || S.prettyName(s.fileName),
      kw: S.kwFromName(s.fileName),
      source: s.source || (fmtSize(s.size) ? s.fileName + ' · ' + fmtSize(s.size) : s.fileName),
      date: S.todayLabel(),
      linked: null,
      img: s.img || null,
      thumb: s.thumb || null,
      dur: s.dur || null,
      _new: true,
    }));
    onCommit(findings);
  }

  return (
    <div className={'modal-scrim' + (open ? ' open' : '')} onClick={onClose}>
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        <div className="modal-head">
          <div>
            <h3>Add findings</h3>
            <p>Drop files to capture them, or pull a batch from a connected tool. Tag as you go.</p>
          </div>
          <button className="ghost-btn" onClick={onClose}><CapIcon name="x" size={18} /></button>
        </div>

        <div className="modal-body">
          <div
            className={'dropzone' + (over ? ' over' : '')}
            onDragOver={(e) => { e.preventDefault(); setOver(true); }}
            onDragLeave={() => setOver(false)}
            onDrop={onDrop}
          >
            <span className="dz-ic"><CapIcon name="upload" size={26} /></span>
            <b>Drop images, recordings, transcripts or PDFs</b>
            <span>or <span className="dz-link" onClick={() => inputRef.current && inputRef.current.click()}>browse your files</span></span>
            <input ref={inputRef} type="file" multiple style={{ display: 'none' }}
              onChange={(e) => { ingestFiles(e.target.files); e.target.value = ''; }} />
          </div>

          <div className="import-sec">
            <h4>Bulk import from a connected tool</h4>
            {CONNECTORS.map((c) => (
              <div key={c.id} className="import-row">
                <span className="import-logo" style={{ background: c.color }}>{c.mono}</span>
                <span className="import-info">
                  <span className="nm">{c.name}</span>
                  <span className="sb">{c.sb}</span>
                </span>
                <button className={'import-btn' + (imported[c.id] ? ' done' : '')} onClick={() => simulateImport(c)}>
                  {imported[c.id] ? 'Pulled' : 'Import'}
                </button>
              </div>
            ))}
          </div>

          {staged.length > 0 && (
            <div className="import-sec">
              <h4>{staged.length} ready to add</h4>
              <div className="staged">
                {staged.map((s) => (
                  <div key={s._sid} className="staged-row">
                    {s.img
                      ? <img className="sg-ic" src={s.img} alt="" style={{ objectFit: 'cover' }} />
                      : <CapTypeIc type={s.type} size={13} cls="sg-ic" />}
                    <span className="sg-name">{s.text ? s.text : S.prettyName(s.fileName)}</span>
                    <select value={s.type} onChange={(e) => updateStaged(s._sid, { type: e.target.value })}>
                      {Object.entries(R.TYPES).map(([k, t]) => <option key={k} value={k}>{t.label}</option>)}
                    </select>
                    <select value={s.persona} onChange={(e) => updateStaged(s._sid, { persona: e.target.value })}>
                      {R.PERSONAS.map((p) => <option key={p.id} value={p.id}>{p.name}</option>)}
                    </select>
                    <select value={s.office} onChange={(e) => updateStaged(s._sid, { office: e.target.value })}>
                      {R.OFFICES.map((o) => <option key={o.id} value={o.id}>{o.name}</option>)}
                    </select>
                    <button className="ghost-btn" onClick={() => removeStaged(s._sid)} title="Remove"><CapIcon name="trash" size={15} /></button>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        <div className="modal-foot">
          <span className="count">{staged.length === 0 ? 'Nothing staged yet' : staged.length + ' finding' + (staged.length > 1 ? 's' : '') + ' will land in Unclustered'}</span>
          <div className="acts">
            <button className="btn-ghost" onClick={onClose}>Cancel</button>
            <button className="btn-primary" disabled={staged.length === 0} style={{ opacity: staged.length === 0 ? 0.5 : 1 }} onClick={commit}>
              <CapIcon name="plus" size={15} /> Add to repository
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

window.CaptureModal = CaptureModal;
