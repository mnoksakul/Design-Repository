/* =====================================================================
   Sample research corpus — Velocity TMS field study.
   Findings across 35 offices and 12 personas, keyed by persona / office /
   process (SOP) / type / theme. All illustrative, not real.
   ===================================================================== */
(function () {
  // ---- Artefact types (the "card kinds") ----
  const TYPES = {
    quote:      { label: 'Interview quote', icon: 'quote',  tint: 'tide' },
    painpoint:  { label: 'Pain point',      icon: 'alert',  tint: 'clay' },
    screenshot: { label: 'Screenshot',      icon: 'image',  tint: 'stone' },
    journeymap: { label: 'Journey map',     icon: 'branch', tint: 'sage' },
    recording:  { label: 'Recording',       icon: 'video',  tint: 'stone' },
    voicememo:  { label: 'Voice memo',       icon: 'mic',   tint: 'stone' },
    idea:       { label: 'Design idea',     icon: 'idea',   tint: 'tide' },
  };

  // ---- Source-document kinds (links to the raw artefact) ----
  const DOCS = {
    pptx:      { label: 'PowerPoint', icon: 'file',    color: '#C43E1C', ext: '.pptx' },
    mural:     { label: 'Mural',      icon: 'board',   color: '#E8388A', ext: '' },
    figma:     { label: 'Figma',      icon: 'monitor', color: '#1A1A1A', ext: '' },
    maze:      { label: 'Maze',       icon: 'target',  color: '#3B36E0', ext: '' },
    recording: { label: 'Recording',  icon: 'video',   color: '#12A0BC', ext: '.mp4' },
    doc:       { label: 'Document',   icon: 'file',    color: '#2A6FDB', ext: '.docx' },
    sheet:     { label: 'Spreadsheet',icon: 'grid',    color: '#1E8E5A', ext: '.xlsx' },
  };

  // ---- Personas (the primary spine) ----
  const PERSONAS = [
    { id: 'custserv',     name: 'Customer Service',      code: 'CST', n: 248 },
    { id: 'traffic',      name: 'Traffic Planner',       code: 'TRP', n: 274 },
    { id: 'specialcargo', name: 'Special Cargo Planner', code: 'SCP', n: 132 },
    { id: 'intermodal',   name: 'Intermodal Planner',    code: 'IMP', n: 118 },
    { id: 'customs',      name: 'Customs Clerk',         code: 'CUS', n: 156 },
    { id: 'crossdock',    name: 'Cross-dock Operator',   code: 'XDK', n: 187 },
    { id: 'driver',       name: 'Driver',                code: 'DRV', n: 203 },
    { id: 'subcontractor',name: 'Subcontractor',         code: 'SUB', n:  94 },
    { id: 'selfbill',     name: 'Self-Bill Admin',       code: 'SBL', n: 112 },
    { id: 'finance',      name: 'Finance Admin',         code: 'FIN', n: 128 },
    { id: 'teamlead',     name: 'Team Lead',             code: 'TLD', n: 141 },
    { id: 'office',       name: 'Office Manager',        code: 'OFM', n:  97 },
  ];

  // ---- Offices (35, in the order provided) ----
  const OFFICE_DEFS = [
    ['cph', 'Copenhagen',  'Denmark',         'CPH'],
    ['got', 'Gothenburg',  'Sweden',          'GOT'],
    ['hor', 'Horsens',     'Denmark',         'HOR'],
    ['imm', 'Immingham',   'United Kingdom',  'IMM'],
    ['gri', 'Grimsby',     'United Kingdom',  'GRI'],
    ['ghe', 'Ghent',       'Belgium',         'GHE'],
    ['vla', 'Vlaardingen', 'The Netherlands', 'VLA'],
    ['rot', 'Rotterdam',   'The Netherlands', 'ROT'],
    ['lar', 'Larkhall',    'United Kingdom',  'LAR'],
    ['kar', 'Karlshamn',   'Sweden',          'KAR'],
    ['pet', 'Peterborough','United Kingdom',  'PET'],
    ['tri', 'Trieste',     'Italy',           'TRI'],
    ['hob', 'Hobro',       'Denmark',         'HOB'],
    ['esb', 'Esbjerg',     'Denmark',         'ESB'],
    ['bel', 'Belfast',     'United Kingdom',  'BEL'],
    ['dov', 'Dover',       'United Kingdom',  'DOV'],
    ['bor', 'Borås',       'Sweden',          'BOR'],
    ['hel', 'Helsingborg', 'Sweden',          'HEL'],
    ['zee', 'Zeebrugge',   'Belgium',         'ZEE'],
    ['inv', 'Inverness',   'United Kingdom',  'INV'],
    ['liv', 'Liverpool',   'United Kingdom',  'LIV'],
    ['tal', 'Tallinn',     'Estonia',         'TAL'],
    ['tur', 'Turku',       'Finland',         'TUR'],
    ['dub', 'Dublin',      'Ireland',         'DUB'],
    ['lie', 'Liepaja',     'Latvia',          'LIE'],
    ['osl', 'Oslo',        'Norway',          'OSL'],
    ['bou', 'Boulogne',    'France',          'BOU'],
    ['lyo', 'Lyon',        'France',          'LYO'],
    ['ham', 'Hamburg',     'Germany',         'HAM'],
    ['col', 'Cologne',     'Germany',         'COL'],
    ['pra', 'Prague',      'Czech Republic',  'PRA'],
    ['tib', 'Tibod',       'Romania',         'TIB'],
    ['kyi', 'Kyiv',        'Romania',         'KYI'],
    ['bcn', 'Barcelona',   'Spain',           'BCN'],
    ['mad', 'Madrid',      'Spain',           'MAD'],
  ];
  function makeRnd(seed) { let s = seed; return () => { s = (s * 1103515245 + 12345) & 0x7fffffff; return s / 0x7fffffff; }; }
  const rndO = makeRnd(7);
  const OFFICES = OFFICE_DEFS.map(([id, name, country, code]) => ({
    id, name, country, code, n: 38 + Math.floor(rndO() * 190),
  }));
  const OFFICE_TOTAL = OFFICES.length;

  // ---- Processes / SOP areas ----
  const SOPS = [
    { id: 'intake',   name: 'Order intake & booking' },
    { id: 'carrier',  name: 'Carrier assignment' },
    { id: 'route',    name: 'Route planning' },
    { id: 'consol',   name: 'Load consolidation' },
    { id: 'pod',      name: 'Proof of delivery' },
    { id: 'except',   name: 'Exception & claims' },
    { id: 'invoice',  name: 'Invoicing & billing' },
    { id: 'customs',  name: 'Customs documentation' },
    { id: 'trace',    name: 'Track & trace' },
    { id: 'returns',  name: 'Returns & reverse' },
  ];

  // ---- Themes (free-cluster tags) ----
  const THEMES = [
    { id: 'workaround', name: 'Shadow workarounds', n: 142 },
    { id: 'rekey',      name: 'Manual re-keying',   n:  96 },
    { id: 'visibility', name: 'Visibility gaps',    n:  88 },
    { id: 'dataqual',   name: 'Data quality',       n:  77 },
    { id: 'handoff',    name: 'Hand-offs',          n:  64 },
    { id: 'training',   name: 'Onboarding & training', n: 41 },
  ];

  // ---- Artefacts (the findings themselves) ----
  // doc = the raw source artefact this finding came from.
  const A = [
    { id: 'a1', type: 'painpoint', persona: 'traffic', office: 'rot', sop: 'carrier', themes: ['workaround', 'dataqual'],
      text: 'Traffic planners keep a parallel rate spreadsheet because the master rate table refreshes weekly, not live — so the screen is never trusted.',
      kw: ['stale rates', 'spreadsheet', 'pricing'], source: 'Interview · R. Mol', date: 'Apr 14', linked: 'i1',
      doc: { kind: 'recording', name: 'Rotterdam — Traffic planner interview', meta: '48:12 · transcript attached' } },
    { id: 'a2', type: 'quote', persona: 'custserv', office: 'ham', sop: 'trace', themes: ['visibility'],
      text: '“I don’t trust the ETA the system shows me, so I phone the driver and write it on a sticky note.”',
      kw: ['ETA', 'trust', 'phone'], source: 'Call recording · 24:10', date: 'Apr 11', linked: 'i2',
      doc: { kind: 'recording', name: 'Hamburg — CS ride-along call', meta: '24:10' } },
    { id: 'a3', type: 'screenshot', persona: 'traffic', office: 'bcn', sop: 'intake', themes: ['dataqual'],
      text: 'Booking form exposes 14 fields; Barcelona only ever completes 6. The rest are tabbed straight past.',
      kw: ['booking form', 'fields', 'unused'], source: 'Screen capture', date: 'Apr 9', linked: null, thumb: 'form',
      doc: { kind: 'figma', name: 'TMS booking form — annotated', meta: 'Figma · 3 frames' } },
    { id: 'a4', type: 'journeymap', persona: 'teamlead', office: 'lyo', sop: 'pod', themes: ['handoff'],
      text: 'Order-to-invoice crosses 4 roles and 3 systems before a proof of delivery is confirmed.',
      kw: ['order to cash', 'handoff', 'systems'], source: 'Workshop · Lyon', date: 'Apr 7', linked: 'i2', thumb: 'flow',
      doc: { kind: 'mural', name: 'Lyon workshop — service map', meta: 'Mural board' } },
    { id: 'a5', type: 'voicememo', persona: 'crossdock', office: 'ghe', sop: 'pod', themes: ['workaround'],
      text: 'Floor memo: dock-3 scanners drop wi-fi, so PODs are batch-keyed at end of shift — delivery times are guessed.',
      kw: ['scanner', 'wifi', 'batch'], source: 'Field memo · 1:42', date: 'Apr 5', linked: 'i1',
      doc: { kind: 'recording', name: 'Ghent — cross-dock floor memo', meta: '1:42 audio' } },
    { id: 'a6', type: 'idea', persona: 'traffic', office: 'rot', sop: 'intake', themes: [],
      text: 'Concept: a single smart booking field that infers lane, carrier and rate from the customer and postcode.',
      kw: ['smart field', 'autofill', 'concept'], source: 'Design note', date: 'Apr 4', linked: null,
      doc: { kind: 'figma', name: 'Smart booking field — concept', meta: 'Figma · prototype' } },
    { id: 'a7', type: 'painpoint', persona: 'customs', office: 'imm', sop: 'customs', themes: ['rekey'],
      text: 'Re-keying each export load into the national customs portal takes ~12 minutes — none of it flows from the TMS.',
      kw: ['customs portal', 're-key', 'export'], source: 'Time study', date: 'Apr 2', linked: 'i3',
      doc: { kind: 'sheet', name: 'Immingham — customs time study', meta: 'Spreadsheet · 40 obs' } },
    { id: 'a8', type: 'quote', persona: 'office', office: 'dub', sop: 'except', themes: ['workaround'],
      text: '“Every office manager has built their own morning exceptions report in Excel. Mine has nine tabs.”',
      kw: ['exceptions', 'excel', 'report'], source: 'Interview · A. Ene', date: 'Mar 29', linked: 'i4',
      doc: { kind: 'recording', name: 'Dublin — office manager interview', meta: '37:55' } },
    { id: 'a9', type: 'screenshot', persona: 'finance', office: 'mad', sop: 'invoice', themes: ['workaround', 'dataqual'],
      text: 'Invoice-hold screen — Madrid applies a manual approval stamp that does not exist in the official SOP.',
      kw: ['invoice hold', 'approval', 'manual'], source: 'Screen capture', date: 'Mar 27', linked: 'i1', thumb: 'table',
      doc: { kind: 'pptx', name: 'Finance readout — Q1 holds', meta: 'PowerPoint · slide 12' } },
    { id: 'a10', type: 'recording', persona: 'driver', office: 'ham', sop: 'route', themes: ['visibility'],
      text: 'Ride-along: driver re-plans the afternoon route on paper because the app can’t resequence after a failed drop.',
      kw: ['route', 'resequence', 'paper'], source: 'Recording · 38:04', date: 'Mar 24', linked: 'i2', thumb: 'video', dur: '38:04',
      doc: { kind: 'recording', name: 'Hamburg — driver ride-along', meta: '38:04' } },
    { id: 'a11', type: 'painpoint', persona: 'crossdock', office: 'rot', sop: 'consol', themes: ['dataqual'],
      text: 'Pallet dimensions are estimated at consolidation because weight/volume rarely arrive with the booking.',
      kw: ['pallet', 'dimensions', 'consolidation'], source: 'Observation', date: 'Mar 21', linked: 'i1',
      doc: { kind: 'doc', name: 'Rotterdam — dock observation notes', meta: 'Document · 6 pp' } },
    { id: 'a12', type: 'quote', persona: 'teamlead', office: 'ghe', sop: 'except', themes: ['handoff'],
      text: '“When a claim opens, nobody owns it. It bounces between ops, the office and finance for days.”',
      kw: ['claim', 'ownership', 'bounce'], source: 'Interview · K. Peeters', date: 'Mar 19', linked: 'i4',
      doc: { kind: 'recording', name: 'Ghent — team lead interview', meta: '41:30' } },
    { id: 'a13', type: 'painpoint', persona: 'custserv', office: 'got', sop: 'trace', themes: ['visibility', 'workaround'],
      text: 'The real truck position lives in a WhatsApp group, not the TMS — customer service keeps both open all day.',
      kw: ['whatsapp', 'position', 'visibility'], source: 'Contextual inquiry', date: 'Mar 17', linked: 'i2',
      doc: { kind: 'mural', name: 'Gothenburg — CS shadowing board', meta: 'Mural board' } },
    { id: 'a14', type: 'idea', persona: 'intermodal', office: 'tri', sop: 'route', themes: [],
      text: 'Concept: show the rail leg and the road leg on one timeline so the intermodal hand-off is visible.',
      kw: ['intermodal', 'rail', 'timeline'], source: 'Design note', date: 'Mar 14', linked: null,
      doc: { kind: 'figma', name: 'Intermodal timeline — concept', meta: 'Figma · 2 frames' } },
    { id: 'a15', type: 'painpoint', persona: 'custserv', office: 'dov', sop: 'except', themes: ['visibility'],
      text: 'Exceptions queue has no priority — everything reads “urgent”, so the genuinely urgent gets buried.',
      kw: ['exceptions', 'priority', 'queue'], source: 'Usability test', date: 'Mar 12', linked: 'i4', thumb: 'table',
      doc: { kind: 'maze', name: 'Exceptions queue — Maze test', meta: 'Maze · 14 testers' } },
    { id: 'a16', type: 'quote', persona: 'subcontractor', office: 'liv', sop: 'pod', themes: ['handoff'],
      text: '“I get the job by email, do the run, then chase someone for two weeks to get paid for it.”',
      kw: ['subcontractor', 'payment', 'email'], source: 'Interview · D. Walsh', date: 'Mar 10', linked: 'i3',
      doc: { kind: 'recording', name: 'Liverpool — subcontractor interview', meta: '29:18' } },
    { id: 'a17', type: 'painpoint', persona: 'selfbill', office: 'cph', sop: 'invoice', themes: ['rekey', 'dataqual'],
      text: 'Self-billing reconciles POD timestamps against rates by hand because the two systems never agree.',
      kw: ['self-bill', 'reconcile', 'pod'], source: 'Time study', date: 'Mar 7', linked: 'i3',
      doc: { kind: 'sheet', name: 'Copenhagen — self-bill reconciliation', meta: 'Spreadsheet' } },
    { id: 'a18', type: 'screenshot', persona: 'specialcargo', office: 'esb', sop: 'intake', themes: ['dataqual'],
      text: 'Hazardous-goods flags are free-text, so special cargo planners can’t filter the loads that actually need them.',
      kw: ['adr', 'hazardous', 'free text'], source: 'Screen capture', date: 'Mar 5', linked: null, thumb: 'form',
      doc: { kind: 'pptx', name: 'Special cargo — findings deck', meta: 'PowerPoint · 18 slides' } },
    { id: 'a19', type: 'painpoint', persona: 'traffic', office: 'col', sop: 'carrier', themes: ['visibility'],
      text: 'Carrier “accepted” status is not trusted — planners phone to confirm because the screen has been wrong before.',
      kw: ['carrier', 'accepted', 'confirm'], source: 'Interview', date: 'Mar 3', linked: 'i2',
      doc: { kind: 'recording', name: 'Cologne — traffic planner interview', meta: '33:40' } },
    { id: 'a20', type: 'voicememo', persona: 'driver', office: 'osl', sop: 'pod', themes: ['workaround'],
      text: 'Driver memo: when the POD won’t upload over mobile data, they photograph the paper note and text it in.',
      kw: ['pod', 'upload', 'mobile'], source: 'Voice memo · 0:54', date: 'Mar 1', linked: 'i1',
      doc: { kind: 'recording', name: 'Oslo — driver voice memo', meta: '0:54 audio' } },
  ];

  // ---- Insights (roll-ups of many findings) ----
  const INSIGHTS = [
    { id: 'i1', text: 'Every office has built a shadow system to compensate for stale master data.',
      n: 23, offices: 11, confidence: 'High', theme: 'workaround', color: 'clay' },
    { id: 'i2', text: 'Proof of delivery and ETA are captured five different ways — there is no canonical flow.',
      n: 18, offices: 9, confidence: 'High', theme: 'visibility', color: 'tide' },
    { id: 'i3', text: 'Manual re-keying between the TMS and external systems is the single biggest time sink in ops.',
      n: 14, offices: 7, confidence: 'Medium', theme: 'rekey', color: 'sage' },
    { id: 'i4', text: 'Exception handling has been privately re-invented in spreadsheets at office level.',
      n: 12, offices: 8, confidence: 'Medium', theme: 'workaround', color: 'stone' },
  ];

  // ---- Coverage matrix: rows = SOP, cols = office (all 35, in order).
  //      Generated deterministically; some cells diverge (d) or are gaps (g). ----
  const MATRIX = {};
  (function buildMatrix() {
    const rnd = makeRnd(99);
    SOPS.forEach((s) => {
      MATRIX[s.id] = OFFICES.map((o) => {
        const r = rnd();
        if (r < 0.07) return { n: 0, g: 1 };          // coverage gap
        const n = Math.floor(rnd() * 12);
        const cell = { n };
        if (rnd() < 0.13) cell.d = 1;                  // diverges from norm
        return cell;
      });
    });
  })();

  // ---- Roles × SOP coverage matrix (rows = SOP, cols = persona, in order). ----
  const MATRIX_ROLES = {};
  (function buildRolesMatrix() {
    const rnd = makeRnd(2024);
    SOPS.forEach((s) => {
      MATRIX_ROLES[s.id] = PERSONAS.map(() => {
        const r = rnd();
        if (r < 0.05) return { n: 0, g: 1 };           // not this role's process
        const n = Math.floor(rnd() * 12);
        const cell = { n };
        if (rnd() < 0.13) cell.d = 1;                   // diverges from norm
        return cell;
      });
    });
  })();

  const byId = (arr) => Object.fromEntries(arr.map((x) => [x.id, x]));

  window.REPO = {
    TYPES, DOCS, PERSONAS, OFFICES, OFFICE_TOTAL, SOPS, THEMES,
    ARTEFACTS: A, INSIGHTS, MATRIX, MATRIX_ROLES,
    TOTAL: 1990,
    persona: byId(PERSONAS), office: byId(OFFICES), sopById: byId(SOPS),
    theme: byId(THEMES), insight: byId(INSIGHTS),
  };
})();
