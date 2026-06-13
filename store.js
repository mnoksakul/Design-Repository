/* =====================================================================
   Store — state persistence + pure filtering logic. Plain JS (window.Store).
   Findings, manual cluster assignments, and user-created insights all
   persist to localStorage so the repository survives reload.
   ===================================================================== */
(function () {
  const LS_KEY = 'velocity_repo_v2';

  function loadState() {
    try {
      const raw = localStorage.getItem(LS_KEY);
      if (!raw) return { userFindings: [], linkMap: {}, userInsights: [], deletedInsights: [] };
      const s = JSON.parse(raw);
      return {
        userFindings: Array.isArray(s.userFindings) ? s.userFindings : [],
        linkMap: s.linkMap && typeof s.linkMap === 'object' ? s.linkMap : {},
        userInsights: Array.isArray(s.userInsights) ? s.userInsights : [],
        deletedInsights: Array.isArray(s.deletedInsights) ? s.deletedInsights : [],
      };
    } catch (e) {
      return { userFindings: [], linkMap: {}, userInsights: [], deletedInsights: [] };
    }
  }

  function saveState(state) {
    try { localStorage.setItem(LS_KEY, JSON.stringify(state)); } catch (e) { /* quota */ }
  }

  // Merge built-in + user findings, apply manual link overrides.
  function buildFindings(state) {
    const R = window.REPO;
    const base = R.ARTEFACTS.map((a) => ({ ...a }));
    const all = base.concat(state.userFindings || []);
    return all.map((a) => {
      if (Object.prototype.hasOwnProperty.call(state.linkMap, a.id)) {
        return { ...a, linked: state.linkMap[a.id] };
      }
      return a;
    });
  }

  function buildInsights(state) {
    const deleted = state.deletedInsights || [];
    return window.REPO.INSIGHTS.concat(state.userInsights || []).filter((i) => deleted.indexOf(i.id) === -1);
  }

  // ---- search + filter ----
  function haystack(a) {
    const R = window.REPO;
    const p = R.persona[a.persona], o = R.office[a.office], s = R.sopById[a.sop];
    return [
      a.text, a.source, (a.kw || []).join(' '),
      p ? p.name : '', o ? o.name : '', s ? s.name : '',
      R.TYPES[a.type] ? R.TYPES[a.type].label : '',
      (a.themes || []).map((t) => (R.theme[t] ? R.theme[t].name : '')).join(' '),
    ].join(' ').toLowerCase();
  }

  function matchQuery(a, q) {
    if (!q) return true;
    const terms = q.toLowerCase().split(/\s+/).filter(Boolean);
    const hay = haystack(a);
    return terms.every((t) => hay.includes(t));
  }

  function filterFindings(findings, f) {
    const has = (arr, v) => !arr || arr.length === 0 || arr.indexOf(v) !== -1;
    const hasTheme = (arr, themes) => !arr || arr.length === 0 || (themes || []).some((t) => arr.indexOf(t) !== -1);
    return findings.filter((a) =>
      matchQuery(a, f.query) &&
      has(f.personas, a.persona) &&
      has(f.offices, a.office) &&
      has(f.sops, a.sop) &&
      has(f.types, a.type) &&
      hasTheme(f.themes, a.themes)
    );
  }

  // ---- file ingestion helpers ----
  function inferType(file) {
    const m = (file.type || '').toLowerCase();
    const n = (file.name || '').toLowerCase();
    if (m.startsWith('image/')) return 'screenshot';
    if (m.startsWith('video/')) return 'recording';
    if (m.startsWith('audio/')) return 'voicememo';
    if (n.endsWith('.vtt') || n.endsWith('.srt') || n.includes('transcript')) return 'quote';
    if (n.endsWith('.pdf') || n.endsWith('.doc') || n.endsWith('.docx')) return 'journeymap';
    return 'quote';
  }

  function prettyName(name) {
    return name.replace(/\.[a-z0-9]+$/i, '').replace(/[_-]+/g, ' ').trim();
  }

  function kwFromName(name) {
    return prettyName(name).toLowerCase().split(/\s+/).filter((w) => w.length > 2).slice(0, 4);
  }

  let _seq = Date.now();
  function uid(prefix) { _seq += 1; return (prefix || 'u') + _seq.toString(36); }

  function todayLabel() {
    return new Date().toLocaleDateString('en-GB', { day: 'numeric', month: 'short' });
  }

  window.Store = {
    loadState, saveState, buildFindings, buildInsights,
    matchQuery, filterFindings, inferType, prettyName, kwFromName, uid, todayLabel,
  };
})();
