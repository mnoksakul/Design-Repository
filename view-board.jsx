/* Synthesis board (home) — insight clusters with drag-to-recluster. */
const { Icon: BIcon, Note: BNote } = window;

function ClusterColumn({ insight, notes, total, query, mode, onOpen, dragId, onDragStart, onDragEnd, onDropTo, dropActive, onArmDrop, onDelete }) {
  const R = window.REPO;
  const th = insight.theme ? R.theme[insight.theme] : null;
  const colorCls = insight.color ? ' ic-' + insight.color : '';
  const isEmpty = insight._empty;
  const visible = notes.slice(0, 6);
  const extra = (total != null ? total : notes.length) - visible.length;

  const dropProps = mode === 'insight' ? {
    onDragOver: (e) => { e.preventDefault(); onArmDrop(insight.id); },
    onDrop: (e) => { e.preventDefault(); onDropTo(insight.id); },
  } : {};

  return (
    <div className={'cluster' + (isEmpty ? ' empty' : '')}>
      <div className={'insight-card' + colorCls} style={isEmpty ? { borderLeftColor: 'var(--stone-30)' } : null}>
        {!isEmpty && mode === 'insight' && onDelete && (
          <button className="ins-del" title="Delete insight — findings return to Unclustered"
            onClick={(e) => { e.stopPropagation(); onDelete(insight.id); }}>
            <BIcon name="trash" size={13} />
          </button>
        )}
        <div className="ins-tag">
          <span className="it-ico"><BIcon name={isEmpty ? 'plus' : 'sparkle'} size={13} /></span>
          {mode === 'insight' ? (isEmpty ? 'Unclustered' : (th ? 'Insight · ' + th.name : 'Insight')) : insight.tagline}
        </div>
        <div className="ins-text" style={isEmpty ? { color: 'var(--fg-muted)', fontStyle: 'italic' } : null}>{insight.text}</div>
        <div className="ins-meta">
          {!isEmpty && insight.confidence && <span className={'conf ' + (insight.confidence === 'High' ? 'hi' : 'med')}>{insight.confidence}</span>}
          <span>{total != null ? total : notes.length} finding{(total != null ? total : notes.length) === 1 ? '' : 's'}</span>
          {!isEmpty && insight.offices && <React.Fragment><span>·</span><span>{insight.offices} offices</span></React.Fragment>}
        </div>
      </div>

      <div className={'stack' + (dropActive ? ' drop' : '')} {...dropProps}>
        {visible.map((a) => (
          <BNote key={a.id} a={a} query={query} onOpen={onOpen}
            onDragStart={onDragStart} onDragEnd={onDragEnd} dragging={dragId === a.id} />
        ))}
        {extra > 0 && <button className="more-note" onClick={() => onOpen(visible[0])}><BIcon name="plus" size={12} /> {extra} more</button>}
        {visible.length === 0 && (
          <div className="more-note" style={{ borderStyle: 'dashed' }}>Drag findings here</div>
        )}
      </div>
    </div>
  );
}

function ViewBoard(props) {
  const { findings, insights, query, setQuery, mode, setMode, onOpen, onRecluster, onNewInsight } = props;
  const R = window.REPO;
  const [dragId, setDragId] = React.useState(null);
  const [armed, setArmed] = React.useState(null);

  function onDragStart(e, a) { setDragId(a.id); try { e.dataTransfer.effectAllowed = 'move'; e.dataTransfer.setData('text/plain', a.id); } catch (x) {} }
  function onDragEnd() { setDragId(null); setArmed(null); }
  function onDropTo(insightId) {
    if (dragId) onRecluster(dragId, insightId === '__none__' ? null : insightId);
    setDragId(null); setArmed(null);
  }

  // Build columns by mode
  let columns = [];
  if (mode === 'insight') {
    columns = insights.map((ins) => ({
      insight: ins,
      notes: findings.filter((a) => a.linked === ins.id),
    }));
    const unclustered = findings.filter((a) => !a.linked).sort((a, b) => (b._new ? 1 : 0) - (a._new ? 1 : 0));
    columns.push({
      insight: { id: '__none__', _empty: true, text: unclustered.length + ' fragments not yet rolled up', color: 'stone' },
      notes: unclustered,
    });
  } else {
    // group by attribute
    const groups = mode === 'theme' ? R.THEMES.map((t) => ({ key: t.id, label: t.name, match: (a) => (a.themes || []).indexOf(t.id) !== -1 }))
      : mode === 'persona' ? R.PERSONAS.map((p) => ({ key: p.id, label: p.name, match: (a) => a.persona === p.id }))
      : R.SOPS.map((s) => ({ key: s.id, label: s.name, match: (a) => a.sop === s.id }));
    columns = groups.map((g) => ({
      insight: { id: g.key, tagline: mode === 'theme' ? 'Theme' : mode === 'persona' ? 'Persona' : 'Process', text: g.label, color: 'tide' },
      notes: findings.filter(g.match),
    })).filter((c) => c.notes.length > 0);
  }

  return (
    <div className="board">
      <div className="board-top">
        <div className="board-title">Synthesis board <span className="bc">{insights.length} insights · {findings.length} findings</span></div>
        <div className="search-wrap">
          <span className="si"><BIcon name="search" size={16} /></span>
          <input className="search-in" value={query} placeholder="Filter notes on the board…"
            onChange={(e) => setQuery(e.target.value)} />
          {query && <button className="search-clear" onClick={() => setQuery('')}><BIcon name="x" size={14} /></button>}
        </div>
        <div className="board-tools">
          <span className="clusterby">Cluster by
            <span className="seg" style={{ marginLeft: 2 }}>
              {[['insight', 'Insight'], ['theme', 'Theme'], ['persona', 'Persona'], ['sop', 'SOP']].map(([k, l]) => (
                <button key={k} className={mode === k ? 'on' : ''} onClick={() => setMode(k)}>{l}</button>
              ))}
            </span>
          </span>
        </div>
      </div>

      <div className="board-canvas">
        {columns.map((c) => (
          <ClusterColumn
            key={c.insight.id}
            insight={c.insight}
            notes={query ? c.notes.filter((a) => window.Store.matchQuery(a, query)) : c.notes}
            total={query ? c.notes.filter((a) => window.Store.matchQuery(a, query)).length : c.notes.length}
            query={query} mode={mode} onOpen={onOpen}
            dragId={dragId} onDragStart={onDragStart} onDragEnd={onDragEnd}
            onDropTo={onDropTo} dropActive={armed === c.insight.id && dragId} onArmDrop={setArmed}
            onDelete={props.onDeleteInsight}
          />
        ))}
        {mode === 'insight' && (
          <div className="cluster add-col">
            <button className="btn-primary add-insight-btn" onClick={onNewInsight}>
              <BIcon name="sparkle" size={15} /> New insight
            </button>
            <span className="add-col-hint">Create an empty insight, then drag findings into it.</span>
          </div>
        )}
      </div>
    </div>
  );
}

window.ViewBoard = ViewBoard;
