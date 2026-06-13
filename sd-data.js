/* =====================================================================
   Service-design artefact data — derived from / cross-linked to the
   findings in data.js (window.REPO). Personas, journeys, the order-to-
   delivery blueprint (read per office), and the actor network.
   ===================================================================== */
(function () {
  const SD = {};

  /* ---- Persona profiles (all 12 roles get a synthesis layer) ---- */
  SD.profiles = {
    custserv: {
      tagline: 'The voice customers reach when something slips.',
      context: 'Answers “where is my freight” all day with information they do not fully trust, bridging the gap with the phone and WhatsApp.',
      goals: ['Answer status questions confidently', 'Set ETAs that hold', 'Log issues so they get owned'],
      tools: ['TMS track & trace', 'Phone', 'WhatsApp & sticky notes'],
    },
    traffic: {
      tagline: 'Keeps freight moving, minute to minute.',
      context: 'Lives in the booking and carrier screens all day. Judged on cost per load and on-time assignment.',
      goals: ['Assign the right carrier at the right rate, fast', 'Avoid empty miles and missed pickups', 'Trust what the screen tells them'],
      tools: ['TMS planning desk', 'Rate spreadsheet (shadow)', 'Phone & WhatsApp to carriers'],
    },
    specialcargo: {
      tagline: 'Plans the loads that carry risk.',
      context: 'Handles hazardous, temperature-controlled and out-of-gauge freight where one wrong flag means a rejected or unsafe load.',
      goals: ['Catch every ADR / special requirement early', 'Match cargo to compliant equipment', 'Keep the paperwork defensible'],
      tools: ['TMS booking', 'ADR reference sheets', 'Email with shippers'],
    },
    intermodal: {
      tagline: 'Stitches rail, sea and road into one move.',
      context: 'Plans multi-leg journeys where the hand-off between modes is invisible in the TMS, so timing is done by memory and phone.',
      goals: ['Hit rail and ferry cut-offs', 'Keep legs connected end to end', 'See the whole chain in one place'],
      tools: ['TMS', 'Rail/ferry portals', 'Timetable spreadsheets'],
    },
    customs: {
      tagline: 'Gets freight legally across borders.',
      context: 'Bridges the TMS and national portals by hand, where a wrong field means a held load and a penalty.',
      goals: ['File correct documentation', 'Clear shipments fast', 'Avoid penalties and holds'],
      tools: ['National customs portal', 'TMS export docs', 'Broker contacts'],
    },
    crossdock: {
      tagline: 'Turns trucks and pallets at the dock.',
      context: 'On the floor, on a handheld, against the clock. Accuracy competes with speed every shift.',
      goals: ['Load and unload on time', 'Capture accurate proof of delivery', 'Move freight without damage or loss'],
      tools: ['Handheld scanner', 'Dock whiteboard', 'TMS warehouse module'],
    },
    driver: {
      tagline: 'The one who actually delivers.',
      context: 'Out on the road with a driver app that works until it doesn’t — then falls back on paper and texts.',
      goals: ['Complete the run on time and legally', 'Capture proof of delivery cleanly', 'Re-sequence when a drop fails'],
      tools: ['Driver app', 'Paper manifest', 'Phone'],
    },
    subcontractor: {
      tagline: 'Outside capacity, treated like an afterthought.',
      context: 'Takes jobs by email, runs them, then chases payment because they sit outside the core systems.',
      goals: ['Win profitable jobs', 'Get clean delivery confirmation', 'Get paid without chasing'],
      tools: ['Email', 'Own paperwork', 'Phone'],
    },
    selfbill: {
      tagline: 'Turns delivered runs into self-billed pay.',
      context: 'Reconciles POD timestamps against agreed rates by hand because the operational and finance systems never quite agree.',
      goals: ['Self-bill accurately, first time', 'Match PODs to rates without disputes', 'Close the period on time'],
      tools: ['TMS', 'Self-billing module', 'Reconciliation spreadsheets'],
    },
    finance: {
      tagline: 'Turns delivered freight into paid invoices.',
      context: 'Sits between the TMS and the finance system, clearing holds and reconciling numbers that should match but rarely do.',
      goals: ['Invoice accurately, first time', 'Clear holds quickly', 'Keep TMS and finance aligned'],
      tools: ['TMS invoicing', 'Finance system', 'Reconciliation spreadsheets'],
    },
    teamlead: {
      tagline: 'Owns the day’s plan and every exception in it.',
      context: 'Starts the day in an exceptions report, ends it chasing the ones that did not resolve.',
      goals: ['Keep the team flowing against SLAs', 'Resolve exceptions before they escalate', 'See the whole desk at a glance'],
      tools: ['TMS dashboard', 'Exceptions report (Excel)', 'Email & calls'],
    },
    office: {
      tagline: 'Runs one office against local reality.',
      context: 'Translates head-office process into what actually works in their market, often in Excel.',
      goals: ['Hit office targets', 'Cover staffing gaps', 'Keep local customers loyal'],
      tools: ['Office reports (Excel)', 'TMS', 'Email'],
    },
  };

  /* ---- Load-type sub-tabs: ONLY Customer Service ---- */
  SD.loadTypes = [
    { id: 'full', label: 'Full load' },
    { id: 'part', label: 'Part load' },
    { id: 'mixed', label: 'Mixed' },
  ];
  SD.loads = {
    custserv: {
      full: 'One shipment, one customer — status questions are simple, but a single delay is highly visible to that account.',
      part: 'Each truck carries many customers, so one late groupage trailer generates a wave of calls at once.',
      mixed: 'Fields questions for both full and part loads with no single view that spans them — context-switching all shift.',
    },
  };

  /* ---- Journeys — every persona is mapped and selectable. ---- */
  // emotion: 1 (low) .. 5 (high). ref = finding id to open (or null).
  SD.journeys = {
    custserv: {
      scope: 'Answer a “where is my freight” call',
      stages: [
        { name: 'Call comes in', phase: 'Intake', action: 'Customer asks for a status or an ETA.', mind: 'Let me find the load fast.', touch: ['Phone', 'TMS'], emotion: 3, pain: null, ref: null },
        { name: 'Look up shipment', phase: 'Search', action: 'Find the load in track & trace.', mind: 'I don’t fully trust what this shows.', touch: ['Track & trace'], emotion: 2, pain: 'ETA shown is not trusted.', ref: 'a2' },
        { name: 'Verify reality', phase: 'Verify', action: 'Phone or message the driver to confirm.', mind: 'Two screens open — TMS and WhatsApp.', touch: ['Phone', 'WhatsApp'], emotion: 2, pain: 'Real position lives in WhatsApp, not the TMS.', ref: 'a13' },
        { name: 'Give the answer', phase: 'Respond', action: 'Set an expectation, sometimes apologise.', mind: 'Hope this ETA actually holds.', touch: ['TMS', 'Phone'], emotion: 2, pain: null, ref: null },
        { name: 'Log the issue', phase: 'Record', action: 'Note the exception for follow-up.', mind: 'Everything in the queue says “urgent”.', touch: ['Exceptions queue'], emotion: 3, pain: 'No priority in the exceptions queue.', ref: 'a15' },
      ],
    },
    traffic: {
      scope: 'Plan and dispatch a load',
      stages: [
        { name: 'Request arrives', phase: 'Intake', action: 'Read the order — often pasted from an email or taken by phone.', mind: 'Is this a lane and customer I know?', touch: ['Email', 'TMS booking'], emotion: 3, pain: 'Booking form shows 14 fields; only 6 get used.', ref: 'a3' },
        { name: 'Price & choose carrier', phase: 'Planning', action: 'Check the rate and pick a carrier.', mind: 'The screen rate looks stale — let me check my own sheet.', touch: ['Rate table', 'Shadow spreadsheet'], emotion: 2, pain: 'Master rates refresh weekly, so a parallel sheet is kept.', ref: 'a1' },
        { name: 'Confirm carrier', phase: 'Planning', action: 'Send the booking and wait for acceptance.', mind: 'Did they actually accept, or do I need to call?', touch: ['TMS', 'Phone'], emotion: 2, pain: '“Accepted” status is not trusted; planners phone to confirm.', ref: 'a19' },
        { name: 'Hand off to dock', phase: 'Execution', action: 'Pass load details to the cross-dock.', mind: 'Hope the weight and dimensions are right.', touch: ['TMS', 'Verbal'], emotion: 3, pain: 'Dimensions are estimated because they rarely arrive with the booking.', ref: 'a11' },
        { name: 'Track to delivery', phase: 'Delivery', action: 'Watch for problems until it lands.', mind: 'There is no live ETA I can rely on.', touch: ['Track & trace'], emotion: 3, pain: 'ETA is distrusted across roles.', ref: 'a2' },
      ],
    },
    specialcargo: {
      scope: 'Plan a special full load',
      stages: [
        { name: 'Special request', phase: 'Intake', action: 'Spot that a booking carries ADR or special needs.', mind: 'Will the flag even be set correctly?', touch: ['TMS booking', 'Email'], emotion: 2, pain: 'Hazardous flags are free-text and can’t be filtered.', ref: 'a18' },
        { name: 'Check compliance', phase: 'Planning', action: 'Confirm class, packing and documentation.', mind: 'I have to cross-check against my own sheets.', touch: ['ADR sheets'], emotion: 2, pain: null, ref: null },
        { name: 'Match equipment', phase: 'Planning', action: 'Assign a compliant vehicle and driver.', mind: 'Not every carrier can take this.', touch: ['TMS', 'Phone'], emotion: 3, pain: null, ref: null },
        { name: 'Brief & dispatch', phase: 'Execution', action: 'Brief the driver on the special handling.', mind: 'Hope nothing got lost in the hand-off.', touch: ['Verbal', 'Paper'], emotion: 3, pain: null, ref: null },
      ],
    },
    intermodal: {
      scope: 'Plan a rail + road intermodal move',
      stages: [
        { name: 'Booking arrives', phase: 'Intake', action: 'Receive a move that needs more than one mode.', mind: 'Which legs does this really need?', touch: ['TMS', 'Email'], emotion: 3, pain: null, ref: null },
        { name: 'Plan the legs', phase: 'Planning', action: 'Book rail/ferry and the road legs separately.', mind: 'The TMS shows none of this as one chain.', touch: ['Rail portal', 'TMS'], emotion: 2, pain: 'Hand-off between modes is invisible in the TMS.', ref: 'a14' },
        { name: 'Hit the cut-off', phase: 'Execution', action: 'Make sure the road leg meets the rail slot.', mind: 'Miss the cut-off and the whole chain slips.', touch: ['Timetable sheet', 'Phone'], emotion: 2, pain: null, ref: null },
        { name: 'Connect & deliver', phase: 'Delivery', action: 'Track the connection and final leg.', mind: 'I’m connecting this by memory.', touch: ['Phone'], emotion: 3, pain: null, ref: null },
      ],
    },
    customs: {
      scope: 'Clear an export load',
      stages: [
        { name: 'Receive docs', phase: 'Intake', action: 'Pull the load’s export documentation.', mind: 'Is everything I need actually here?', touch: ['TMS export docs'], emotion: 3, pain: null, ref: null },
        { name: 'Re-key to portal', phase: 'Entry', action: 'Type the load into the national customs portal.', mind: 'None of this flows from the TMS.', touch: ['Customs portal'], emotion: 1, pain: 'Re-keying takes ~12 minutes per export load.', ref: 'a7' },
        { name: 'Submit & wait', phase: 'Submit', action: 'File the declaration and wait.', mind: 'Hope there are no queries.', touch: ['Customs portal'], emotion: 2, pain: null, ref: null },
        { name: 'Resolve queries', phase: 'Resolve', action: 'Answer authority questions, fix fields.', mind: 'A wrong field holds the whole load.', touch: ['Portal', 'Email'], emotion: 2, pain: null, ref: null },
        { name: 'Release', phase: 'Release', action: 'Load cleared to move.', mind: 'Finally.', touch: ['Customs portal'], emotion: 4, pain: null, ref: null },
      ],
    },
    crossdock: {
      scope: 'Receive, consolidate, prove delivery',
      stages: [
        { name: 'Truck arrives', phase: 'Intake', action: 'Check the inbound load against the manifest.', mind: 'Does this match what I was told?', touch: ['Dock board', 'Handheld'], emotion: 3, pain: null, ref: null },
        { name: 'Consolidate', phase: 'Build', action: 'Build pallets and estimate dimensions.', mind: 'Weight and volume aren’t here, so I’ll guess.', touch: ['Handheld', 'TMS'], emotion: 2, pain: 'Pallet dimensions estimated at consolidation.', ref: 'a11' },
        { name: 'Load & dispatch', phase: 'Execution', action: 'Scan items out to the truck.', mind: 'The scanner keeps dropping wi-fi.', touch: ['Scanner'], emotion: 2, pain: 'Dock-3 scanners drop wi-fi.', ref: 'a5' },
        { name: 'Capture POD', phase: 'Prove', action: 'Record proof of delivery.', mind: 'I’ll batch these at end of shift.', touch: ['Scanner', 'Paper'], emotion: 2, pain: 'PODs batch-keyed; delivery times guessed.', ref: 'a5' },
        { name: 'Close out', phase: 'Close', action: 'Reconcile the shift.', mind: 'Done — mostly.', touch: ['TMS'], emotion: 3, pain: null, ref: null },
      ],
    },
    driver: {
      scope: 'Collect and deliver a run',
      stages: [
        { name: 'Get the run', phase: 'Intake', action: 'Receive the manifest on the driver app.', mind: 'Is the sequence sensible today?', touch: ['Driver app'], emotion: 3, pain: null, ref: null },
        { name: 'Collect', phase: 'Pickup', action: 'Load at the dock and check freight.', mind: 'Hope the paperwork matches.', touch: ['Driver app', 'Paper'], emotion: 3, pain: null, ref: null },
        { name: 'Drive & re-plan', phase: 'Transit', action: 'Run the route, adjust for a failed drop.', mind: 'The app can’t resequence — back to paper.', touch: ['Driver app', 'Paper'], emotion: 2, pain: 'App can’t resequence after a failed drop.', ref: 'a10' },
        { name: 'Capture POD', phase: 'Deliver', action: 'Record proof at each drop.', mind: 'If it won’t upload, I’ll text a photo.', touch: ['Driver app', 'Phone'], emotion: 2, pain: 'POD won’t upload; driver photographs the paper note.', ref: 'a20' },
        { name: 'Return', phase: 'Close', action: 'Finish the run and hand back.', mind: 'On to the next.', touch: ['Driver app'], emotion: 4, pain: null, ref: null },
      ],
    },
    subcontractor: {
      scope: 'Take a job and get paid',
      stages: [
        { name: 'Job offered', phase: 'Intake', action: 'Receive a job by email or phone.', mind: 'Is this worth the empty miles?', touch: ['Email', 'Phone'], emotion: 3, pain: null, ref: null },
        { name: 'Run the job', phase: 'Execution', action: 'Do the collection and delivery.', mind: 'I’m outside their system, doing my own paperwork.', touch: ['Own paperwork'], emotion: 3, pain: null, ref: null },
        { name: 'Confirm delivery', phase: 'Prove', action: 'Send proof back to the office.', mind: 'Hope this is enough to get paid.', touch: ['Email', 'Photo'], emotion: 2, pain: null, ref: null },
        { name: 'Chase payment', phase: 'Settle', action: 'Follow up, repeatedly, on the invoice.', mind: 'Two weeks of chasing for one run.', touch: ['Email', 'Phone'], emotion: 1, pain: 'Subcontractors chase payment for weeks.', ref: 'a16' },
      ],
    },
    selfbill: {
      scope: 'Reconcile and self-bill a period',
      stages: [
        { name: 'Pull the runs', phase: 'Intake', action: 'Gather completed runs for the period.', mind: 'How many will actually reconcile cleanly?', touch: ['TMS'], emotion: 3, pain: null, ref: null },
        { name: 'Match PODs to rates', phase: 'Reconcile', action: 'Line POD timestamps up against agreed rates.', mind: 'The two systems never agree.', touch: ['TMS', 'Spreadsheet'], emotion: 1, pain: 'POD vs rate reconciled by hand.', ref: 'a17' },
        { name: 'Resolve mismatches', phase: 'Resolve', action: 'Chase the ones that don’t line up.', mind: 'Each mismatch is a phone call.', touch: ['Email', 'Phone'], emotion: 2, pain: null, ref: null },
        { name: 'Generate self-bill', phase: 'Settle', action: 'Produce the self-billed invoices.', mind: 'Finally closing the period.', touch: ['Self-billing module'], emotion: 3, pain: null, ref: null },
      ],
    },
    finance: {
      scope: 'Clear an invoice hold',
      stages: [
        { name: 'Hold appears', phase: 'Intake', action: 'An invoice lands on hold.', mind: 'Why is this one stuck?', touch: ['TMS invoicing'], emotion: 3, pain: null, ref: null },
        { name: 'Investigate', phase: 'Diagnose', action: 'Trace the discrepancy across systems.', mind: 'TMS and finance show different numbers.', touch: ['TMS', 'Finance system'], emotion: 2, pain: 'Numbers don’t match across TMS and finance.', ref: 'a9' },
        { name: 'Apply approval', phase: 'Resolve', action: 'Stamp a manual approval to release it.', mind: 'This stamp isn’t even in the SOP.', touch: ['TMS'], emotion: 2, pain: 'Manual approval stamp not in the official SOP.', ref: 'a9' },
        { name: 'Release & post', phase: 'Settle', action: 'Release the invoice and post it.', mind: 'One down, queue to go.', touch: ['Finance system'], emotion: 3, pain: null, ref: null },
      ],
    },
    teamlead: {
      scope: 'Run the morning exceptions',
      stages: [
        { name: 'Open the report', phase: 'Intake', action: 'Pull the morning exceptions list.', mind: 'Built it myself in Excel — nine tabs.', touch: ['Exceptions Excel'], emotion: 2, pain: 'Exceptions report privately rebuilt in Excel.', ref: 'a8' },
        { name: 'Triage', phase: 'Triage', action: 'Decide what matters most right now.', mind: 'Nothing is flagged by real priority.', touch: ['Excel', 'TMS'], emotion: 2, pain: 'No priority in the exceptions queue.', ref: 'a15' },
        { name: 'Assign owners', phase: 'Assign', action: 'Hand each exception to someone.', mind: 'Claims just bounce between desks.', touch: ['Email', 'Verbal'], emotion: 2, pain: 'Claims have no clear owner; they bounce.', ref: 'a12' },
        { name: 'Chase to close', phase: 'Resolve', action: 'Follow up through the day.', mind: 'Some of these will roll to tomorrow.', touch: ['Phone', 'Email'], emotion: 3, pain: null, ref: null },
      ],
    },
    office: {
      scope: 'Run the office day',
      stages: [
        { name: 'Morning stand-up', phase: 'Plan', action: 'Set the day against targets and staffing.', mind: 'Who’s in, what’s at risk?', touch: ['Excel', 'Verbal'], emotion: 3, pain: null, ref: null },
        { name: 'Local workarounds', phase: 'Execution', action: 'Run the office’s own version of process.', mind: 'Head office process doesn’t fit our market.', touch: ['Office reports (Excel)'], emotion: 2, pain: 'Every office manager rebuilds reports in Excel.', ref: 'a8' },
        { name: 'Handle escalations', phase: 'Resolve', action: 'Step in on the exceptions that escalate.', mind: 'This claim has been open for days.', touch: ['Phone', 'Email'], emotion: 2, pain: 'Claims bounce between office, ops and finance.', ref: 'a12' },
        { name: 'Report up', phase: 'Close', action: 'Roll local numbers up to the region.', mind: 'Re-keying our numbers again.', touch: ['Excel', 'Email'], emotion: 3, pain: null, ref: null },
      ],
    },
  };
  SD.journeyOrder = Object.keys(SD.journeys);

  /* ---- Service blueprint: Order to delivery (read per office) ---- */
  SD.blueprint = {
    service: 'Order to delivery',
    stages: ['Book', 'Plan', 'Pick up', 'In transit', 'Deliver', 'Invoice'],
    lanes: [
      { id: 'evidence', label: 'Channels & evidence', kind: 'evidence',
        cells: ['Order email / portal', 'Rate quote', 'Collection note', 'Driver app', 'POD slip', 'Invoice PDF'] },
      { id: 'customer', label: 'Customer actions', kind: 'customer',
        cells: ['Places the order', 'Approves the rate', 'Hands over freight', 'Tracks online', 'Receives & signs', 'Pays invoice'] },
      { id: 'front', label: 'Frontstage', kind: 'front', line: 'Line of interaction',
        cells: ['CS confirms booking', 'Planner quotes rate', 'Driver collects', 'CS gives ETA', 'Driver delivers', 'Finance sends invoice'] },
      { id: 'back', label: 'Backstage', kind: 'back', line: 'Line of visibility',
        cells: [
          { t: 'Booking keyed' },
          { t: 'Carrier assigned', flag: 'Rates from shadow sheet' },
          { t: 'Load consolidated', flag: 'Dimensions estimated' },
          { t: 'Route planned' },
          { t: 'POD captured', flag: 'Batch-keyed end of shift' },
          { t: 'Charges reconciled', flag: 'Double entry to finance' },
        ] },
      { id: 'support', label: 'Support processes', kind: 'support', line: 'Line of internal interaction',
        cells: ['Rate management', 'Carrier network', 'Cross-dock ops', 'Customs (cross-border)', 'Claims handling', 'Finance sync'] },
      { id: 'systems', label: 'Systems', kind: 'systems',
        cells: [
          { t: 'TMS booking' },
          { t: 'TMS + shadow sheet', flag: true },
          { t: 'Scanner', flag: true },
          { t: 'Track & trace', flag: true },
          { t: 'POD module', flag: true },
          { t: 'TMS + finance', flag: true },
        ] },
    ],
  };

  /* ---- Per-office reading of the blueprint (the office selector note) ---- */
  // Bespoke notes for key hubs; templated note for the rest by archetype.
  SD.blueprintOfficeNotes = {
    cph:  'Regional HQ feel — strong on booking discipline, but self-billing reconciliation is all done by hand here.',
    imm:  'High-volume ro-ro ferry port. Customs re-keying dominates the back office; POD capture is the weak link.',
    gri:  'Sister port to Immingham — shares its customs load, with even less coverage on returns.',
    dov:  'Short-straits ferry hub. Speed is everything; the exceptions queue has no priority and overflows daily.',
    zee:  'Continental ro-ro gateway. Cross-border paperwork is heavy and the rail hand-off is invisible.',
    rot:  'Largest office and the source of most shadow workarounds — rate spreadsheets and estimated dimensions start here.',
    ham:  'Big road hub. ETA distrust is acute; CS runs on phone and WhatsApp alongside the TMS.',
    lyo:  'Inland office where the order-to-invoice flow crosses four roles — mapped in the Lyon workshop.',
    dub:  'Island office — every office manager has rebuilt the morning exceptions report in Excel.',
    mad:  'Applies a manual invoice-approval stamp that isn’t in the official SOP; finance holds pile up.',
    tri:  'Intermodal gateway to rail — the road/rail hand-off has no representation in the TMS.',
  };
  SD.blueprintArchetype = {
    port: 'Ferry / ro-ro port office. Customs documentation and proof of delivery carry the most friction; volumes spike around sailings.',
    inland: 'Inland road office. The booking and carrier-assignment steps dominate; planners lean on shadow rate sheets.',
  };
  // which offices read as "port" vs "inland"
  SD.portOffices = ['got','imm','gri','ghe','vla','rot','kar','hel','esb','bel','dov','zee','liv','tal','tur','dub','lie','osl','bou','tri'];

  /* ---- Actor network (hub-spoke around the TMS), read PER OFFICE.
     A constant base of actors + every possible edge; each office presents
     a different subset depending on its archetype and shadow-tool density. ---- */
  SD.actorBase = {
    w: 1040, h: 560,
    nodes: [
      { id: 'tms', label: 'Velocity', type: 'core', x: 520, y: 280, findBy: null },
      { id: 'traffic', label: 'Traffic Planner', type: 'role', actorType: 'User', x: 520, y: 130, findBy: { persona: 'traffic' } },
      { id: 'custserv', label: 'Customer Service', type: 'role', actorType: 'User', x: 660, y: 200, findBy: { persona: 'custserv' } },
      { id: 'finance', label: 'Finance Admin', type: 'role', actorType: 'User', x: 660, y: 360, findBy: { persona: 'finance' } },
      { id: 'teamlead', label: 'Team Lead', type: 'role', actorType: 'Indirect User', x: 520, y: 430, findBy: { persona: 'teamlead' } },
      { id: 'customs', label: 'Customs Clerk', type: 'role', actorType: 'User', x: 380, y: 360, findBy: { persona: 'customs' } },
      { id: 'crossdock', label: 'Cross-dock', type: 'role', actorType: 'Warehouse', x: 380, y: 200, findBy: { persona: 'crossdock' } },
      { id: 'sheet', label: 'Rate spreadsheet', sub: 'shadow', type: 'shadow', x: 520, y: 36, findBy: { theme: 'workaround' } },
      { id: 'carrier', label: 'Carrier', type: 'external', x: 280, y: 80, findBy: null },
      { id: 'whatsapp', label: 'WhatsApp', sub: 'shadow', type: 'shadow', x: 850, y: 130, findBy: { kw: 'whatsapp' } },
      { id: 'trace', label: 'Tracking', type: 'system', actorType: 'System', x: 880, y: 250, findBy: { theme: 'visibility' } },
      { id: 'customer', label: 'Customer', type: 'external', x: 960, y: 380, findBy: null },
      { id: 'finsys', label: 'Finance system', type: 'system', x: 850, y: 430, findBy: { theme: 'rekey' } },
      { id: 'excel', label: 'Exceptions Excel', sub: 'shadow', type: 'shadow', x: 520, y: 528, findBy: { sop: 'except' } },
      { id: 'portal', label: 'Customs portal', type: 'system', x: 220, y: 430, findBy: { theme: 'rekey' } },
      { id: 'authority', label: 'Customs authority', type: 'external', x: 130, y: 320, findBy: null },
      { id: 'scanner', label: 'Scanner', type: 'system', x: 175, y: 190, findBy: { kw: 'scanner' } },
    ],
    edges: [
      { a: 'traffic', b: 'tms', kind: 'data' },
      { a: 'custserv', b: 'tms', kind: 'data' },
      { a: 'finance', b: 'tms', kind: 'data' },
      { a: 'teamlead', b: 'tms', kind: 'data' },
      { a: 'customs', b: 'tms', kind: 'data' },
      { a: 'crossdock', b: 'tms', kind: 'data' },
      { a: 'traffic', b: 'sheet', kind: 'workaround' },
      { a: 'traffic', b: 'carrier', kind: 'human' },
      { a: 'custserv', b: 'whatsapp', kind: 'workaround' },
      { a: 'custserv', b: 'trace', kind: 'data' },
      { a: 'custserv', b: 'customer', kind: 'human' },
      { a: 'trace', b: 'tms', kind: 'data' },
      { a: 'finance', b: 'finsys', kind: 'workaround' },
      { a: 'teamlead', b: 'excel', kind: 'workaround' },
      { a: 'customs', b: 'portal', kind: 'workaround' },
      { a: 'customs', b: 'authority', kind: 'human' },
      { a: 'crossdock', b: 'scanner', kind: 'data' },
      { a: 'scanner', b: 'tms', kind: 'broken' },
    ],
  };

  // Always-present actors (every office runs these against Velocity).
  SD.actorCore = ['tms', 'traffic', 'custserv', 'finance', 'teamlead', 'customs', 'crossdock', 'customer', 'carrier', 'trace', 'scanner'];

  // Bespoke per-office tweaks layered on top of the deterministic build.
  SD.officeNet = {
    rot: { add: ['sheet', 'whatsapp', 'finsys', 'excel'], scannerBroken: true,
           note: 'The shadow capital — rate spreadsheet, WhatsApp, finance re-keying and an Excel exceptions log all orbit Velocity here.' },
    ham: { add: ['whatsapp', 'sheet'], remove: ['portal', 'authority'], scannerBroken: false,
           note: 'Road hub. Customer service leans hard on WhatsApp for live position; little cross-border paperwork.' },
    cph: { add: ['finsys'], remove: ['whatsapp'], scannerBroken: false,
           note: 'Cleaner setup — most work stays inside Velocity; finance still reconciles in a separate system.' },
    imm: { add: ['portal', 'authority', 'sheet'], scannerBroken: true,
           note: 'Ferry port — the customs portal and authority dominate the map, and the dock scanner sync is unreliable.' },
    dov: { add: ['portal', 'authority', 'excel'], scannerBroken: true,
           note: 'Short-straits port — heavy customs ties and an overflowing exceptions log feeding Excel.' },
    dub: { add: ['excel', 'sheet'], scannerBroken: false,
           note: 'Island office — the office manager’s Excel exceptions report is central to the network.' },
    mad: { add: ['finsys', 'sheet'], remove: ['portal', 'authority'], scannerBroken: false,
           note: 'Inland office — finance holds and a manual approval workaround pull weight toward the finance system.' },
    tri: { add: ['portal', 'authority'], scannerBroken: false,
           note: 'Intermodal gateway — strong customs and external-authority links for cross-border rail freight.' },
  };

  function _hash(str) { let h = 2166136261; for (let i = 0; i < str.length; i++) { h ^= str.charCodeAt(i); h = Math.imul(h, 16777619); } return h >>> 0; }
  function _rng(seed) { let s = seed; return () => { s = (s * 1103515245 + 12345) & 0x7fffffff; return s / 0x7fffffff; }; }

  // Build the network a given office actually runs.
  SD.getOfficeNetwork = function (officeId) {
    const base = SD.actorBase;
    const bespoke = SD.officeNet[officeId] || {};
    const isPort = SD.portOffices.indexOf(officeId) !== -1;
    const rnd = _rng(_hash(officeId || 'x'));
    const present = new Set(SD.actorCore);
    const maybe = (id, p) => { if (rnd() < p) present.add(id); };
    maybe('sheet', 0.78);
    maybe('whatsapp', 0.5);
    maybe('finsys', 0.58);
    maybe('excel', 0.66);
    if (isPort) { present.add('portal'); present.add('authority'); } else { maybe('portal', 0.2); }
    (bespoke.add || []).forEach((id) => present.add(id));
    (bespoke.remove || []).forEach((id) => present.delete(id));
    const scannerBroken = bespoke.scannerBroken !== undefined ? bespoke.scannerBroken : rnd() < 0.5;
    const nodes = base.nodes.filter((n) => present.has(n.id));
    const edges = base.edges
      .filter((e) => present.has(e.a) && present.has(e.b))
      .map((e) => (e.a === 'scanner' && e.b === 'tms') ? { ...e, kind: scannerBroken ? 'broken' : 'data' } : e);
    // note: bespoke wins; else describe by archetype + shadow density
    const shadowCount = ['sheet', 'whatsapp', 'finsys', 'excel'].filter((id) => present.has(id)).length;
    const note = bespoke.note || (
      (isPort ? 'Port office — customs portal and authority feature on the map. ' : 'Inland office — fewer external systems. ') +
      (shadowCount >= 3 ? 'Several shadow tools orbit Velocity here.' : shadowCount === 0 ? 'Work stays largely inside Velocity.' : shadowCount + ' shadow tool' + (shadowCount > 1 ? 's' : '') + ' in regular use.')
    );
    return { w: base.w, h: base.h, nodes, edges, note };
  };

  window.SD = SD;
})();
