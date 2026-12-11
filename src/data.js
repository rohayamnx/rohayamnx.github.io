// All facts below come from Rohaya's résumé. Sequence messages are illustrative
// walk-throughs of how each system works, not captured traffic.

export const PROFILE = {
  name: 'Rohaya Mohd Noor',
  title: 'Senior Software Engineer',
  tagline: 'ERP platforms, government & accounting integrations, and cloud delivery pipelines',
  summary:
    'I design, build and run business systems end to end: multi-client ERP, HR and payroll, POS data, and the integrations that connect them to LHDN e-Invoice, AutoCount and banks, and the .NET 8 staff and login hub behind a company’s internal systems. I have led a unit of two teams with Kanban and ship through GitLab CI/CD, Docker and Kubernetes.',
  email: 'rohayamnx@gmail.com',
  phone: '+60 17 800 8823',
  phoneHref: '+60178008823',
  location: 'Kemaman, Terengganu, Malaysia',
  languages: 'Malay (fluent) · English (proficient)',
  availability: '2 months notice',
  careerStart: new Date(2012, 8, 1),
}

export const KINDS = {
  req: { label: 'Action' },
  auth: { label: 'Sign-in' },
  data: { label: 'Data' },
  api: { label: 'API call' },
  resp: { label: 'Reply' },
  ops: { label: 'Automation' },
}

// Who is who in the stories. Colours come from App.css.
export const ROLES = {
  user: { label: 'People', c: 'var(--r-user)' },
  you: { label: 'My systems', c: 'var(--r-you)' },
  ext: { label: '3rd party', c: 'var(--r-ext)' },
  gov: { label: 'Government', c: 'var(--r-gov)' },
}

// Skill groups. Projects list the groups they use in `layers`.
export const LAYERS = [
  { n: 7, name: 'Leadership', short: 'LEAD', items: ['Unit team lead (2 teams)', 'Agile · Kanban', 'Project management', 'Stakeholder management', 'Requirements gathering', 'Trello', 'ClickUp', 'Mattermost'] },
  { n: 6, name: 'Front end', short: 'UI', items: ['React.js', 'JavaScript', 'HTML / CSS', 'Tailwind CSS', 'Alpine.js', 'WordPress', 'Adobe Photoshop'] },
  { n: 5, name: 'Back end', short: 'APP', items: ['PHP 5 → 7', 'Laravel', 'Yii2', '.NET 8 / C#', 'ASP.NET Core MVC', 'Entity Framework Core', 'Clean architecture', 'ERP solutioning', 'HR & payroll logic'] },
  { n: 4, name: 'Integration', short: 'API', items: ['RESTful APIs', 'LHDN e-Invoice', 'AutoCount', 'Biometric devices', 'Bank bulk files', 'Active Directory (LDAP)', 'Azure AD / OAuth 2.0', 'API keys', 'Swagger', 'Postman'] },
  { n: 3, name: 'Data', short: 'DB', items: ['MySQL', 'SQL Server', 'Query optimisation', 'Multi-tenant schema', 'Daily backups to NAS'] },
  { n: 2, name: 'Delivery', short: 'CI/CD', items: ['GitLab CI/CD', 'Docker', 'Kubernetes', 'Git', 'GitLab', 'GitHub', 'SIT & UAT'] },
  { n: 1, name: 'Infrastructure', short: 'INFRA', items: ['Linux Ubuntu', 'Apache', 'Nginx', 'Alibaba Cloud', 'Shell scripting', 'Cron jobs', 'Windows'] },
]

export const CATS = ['ALL', 'ERP', 'INTEGRATION', 'DEVOPS', 'WEB']

export const PROJECTS = [
  {
    id: 'einvoice', cat: 'INTEGRATION', layers: [6, 5, 4, 2],
    name: 'e-Invoice Gateway', sub: 'POS receipt → 3rd-party provider → LHDN',
    org: 'Allied Protocol', period: '2024', role: 'Front-end build + PHP integration',
    summary: 'Lets a buyer turn a POS receipt into a validated e-Invoice on Malaysia’s LHDN platform. I built the React front end and the PHP back end that integrates with a 3rd-party e-Invoice provider’s RESTful API, which submits to LHDN. Deployed on Docker and Kubernetes.',
    impact: { value: 'LHDN', label: 'compliant e-Invoice from any POS receipt' },
    stack: ['React.js', 'PHP', 'REST', 'Docker', 'Kubernetes'],
    actors: [
      { id: 'b', name: 'Buyer', sub: 'at the POS counter' },
      { id: 'p', name: 'e-Invoice Portal', sub: 'React' },
      { id: 'a', name: 'Your backend', sub: 'PHP API' },
      { id: 'v', name: '3rd-party provider', sub: 'e-Invoice API' },
      { id: 'l', name: 'LHDN', sub: 'MyInvois' },
    ],
    kv: [['Front end', 'React.js'], ['Back end', 'PHP · REST'], ['3rd party', 'e-Invoice provider API'], ['Runtime', 'Docker → Kubernetes']],
    steps: [
      { title: 'Find the receipt', head: 'The buyer looks up their POS receipt', sub: 'Buyer keys in the receipt no.', desc: 'The buyer keys in the receipt number printed at the counter. The portal asks the backend for the POS sale and its line items.',
        msgs: [
          { f: 'b', t: 'p', label: 'Enter receipt no.', kind: 'req', info: 'Receipt number + outlet' },
          { f: 'p', t: 'a', label: 'GET /receipts/:no', kind: 'req', info: 'Look up the POS sale' },
          { f: 'a', t: 'p', label: '200 receipt', kind: 'resp', info: 'Items, tax, totals' },
        ] },
      { title: 'Buyer details', head: 'The buyer fills in their tax details', sub: 'TIN and company info', desc: 'The buyer adds their tax and company details. The portal checks the form and sends a draft to the backend.',
        msgs: [
          { f: 'b', t: 'p', label: 'TIN + company info', kind: 'data', info: 'Buyer identity fields' },
          { f: 'p', t: 'a', label: 'POST /einvoice', kind: 'data', info: 'Draft e-Invoice request' },
        ] },
      { title: 'Send to provider', head: 'Your backend hands the invoice to the 3rd-party provider', sub: 'Backend → 3rd-party provider', desc: 'The PHP backend authenticates with the provider using its API key, maps the receipt into the e-Invoice document format and posts it to the provider’s REST API.',
        msgs: [
          { f: 'a', t: 'v', label: 'POST /documents', kind: 'api', info: 'Mapped e-Invoice document' },
          { f: 'v', t: 'a', label: '202 Accepted', kind: 'resp', info: 'Provider reference returned' },
        ] },
      { title: 'Submit to LHDN', head: 'The provider submits the invoice to LHDN', sub: 'Provider → MyInvois', desc: 'The provider gets an access token from LHDN, then submits the document to MyInvois. LHDN accepts it and returns a submission reference.',
        msgs: [
          { f: 'v', t: 'l', label: 'Token request', kind: 'auth', info: 'Provider signs in to LHDN' },
          { f: 'l', t: 'v', label: 'access_token', kind: 'auth', info: 'Short-lived token' },
          { f: 'v', t: 'l', label: 'Submit document', kind: 'api', info: 'e-Invoice document' },
          { f: 'l', t: 'v', label: 'Submission accepted', kind: 'api', info: 'Submission reference' },
        ] },
      { title: 'Validated & delivered', head: 'LHDN validates it and the buyer downloads it', sub: 'Buyer downloads the e-Invoice', desc: 'Once LHDN validates the document, the status flows back through the provider and the backend, and the buyer downloads the validated e-Invoice.',
        msgs: [
          { f: 'l', t: 'v', label: 'Valid', kind: 'resp', info: 'Validated document' },
          { f: 'v', t: 'a', label: 'Status: validated', kind: 'resp', info: 'Validated e-Invoice + QR' },
          { f: 'a', t: 'p', label: 'e-Invoice ready', kind: 'resp', info: 'Status → portal' },
          { f: 'p', t: 'b', label: 'Download e-Invoice', kind: 'resp', info: 'Buyer receives the invoice' },
        ] },
    ],
  },
  {
    id: 'staffhub', cat: 'INTEGRATION', layers: [6, 5, 4, 3, 1],
    name: 'StaffHub', sub: 'One staff record, one login for every internal system',
    org: 'ISUZU HICOM Malaysia', period: '2025 – present', role: 'Design + build',
    summary: 'Every internal system (MIS, HR, eClinic) kept its own staff list and its own login, so records drifted and staff juggled accounts. StaffHub keeps one central record of every employee and is the shared login hub: connected systems ask it to check staff against Active Directory or Azure AD and to read up-to-date staff, dependent and approval data.',
    impact: { value: '1', label: 'staff record and login for every internal system' },
    stack: ['.NET 8', 'ASP.NET Core', 'EF Core', 'SQL Server', 'Active Directory', 'Azure AD', 'Tailwind CSS', 'Alpine.js'],
    actors: [
      { id: 'a', name: 'IT admin', sub: 'StaffHub portal' },
      { id: 's', name: 'Staff member', sub: 'any department' },
      { id: 'c', name: 'eClinic', sub: 'also MIS, HR' },
      { id: 'h', name: 'StaffHub API', sub: '.NET 8' },
      { id: 'd', name: 'Staff DB', sub: 'SQL Server' },
      { id: 'i', name: 'Company login', sub: 'AD or Azure AD' },
    ],
    kv: [['Stack', '.NET 8 · clean architecture'], ['Two apps', 'Admin portal + REST API'], ['Sign-in', 'Active Directory or Azure AD'], ['Clients', 'MIS, HR, eClinic, …'], ['Security', 'API keys, allowed origins, rate limit']],
    steps: [
      { title: 'Register a system', head: 'IT gives eClinic its own API key', sub: 'API client + allowed origins', desc: 'An administrator registers each internal system as an API client in the portal. It gets an API key and a list of web addresses it may call from.',
        msgs: [
          { f: 'a', t: 'h', label: 'New API client', kind: 'req', info: 'eClinic + allowed origins' },
          { f: 'h', t: 'd', label: 'Save client', kind: 'data', info: 'Key stored for checks' },
          { f: 'h', t: 'a', label: 'API key issued', kind: 'resp', info: 'Shown once to IT' },
        ] },
      { title: 'Which login?', head: 'eClinic asks which sign-in to show', sub: 'Live auth mode', desc: 'Before showing its login page, the connected system asks StaffHub which mode is active, so it shows the right screen without any code of its own.',
        msgs: [
          { f: 's', t: 'c', label: 'Open eClinic', kind: 'req', info: 'Login page' },
          { f: 'c', t: 'h', label: 'Auth info + API key', kind: 'api', info: 'Key and origin checked' },
          { f: 'h', t: 'c', label: 'Mode: Azure AD', kind: 'resp', info: 'Show "Sign in with Azure"' },
        ] },
      { title: 'Sign in once', head: 'StaffHub checks who the staff member is', sub: 'Against the company identity', desc: 'StaffHub checks the staff member against Active Directory (LDAP) or Azure AD (OAuth 2.0 with Microsoft Graph) and sends back their profile. The system never handles the company login itself.',
        msgs: [
          { f: 'c', t: 'h', label: 'Check sign-in', kind: 'auth', info: 'With API key' },
          { f: 'h', t: 'i', label: 'Verify staff', kind: 'auth', info: 'LDAP or OAuth 2.0' },
          { f: 'i', t: 'h', label: 'Verified', kind: 'auth', info: 'Identity confirmed' },
          { f: 'h', t: 'c', label: 'Staff profile', kind: 'resp', info: 'Dept, designation, section' },
          { f: 'c', t: 's', label: 'Signed in', kind: 'resp', info: 'Same account everywhere' },
        ] },
      { title: 'Read staff data', head: 'eClinic reads dependents from the one record', sub: 'No copies, no drift', desc: 'eClinic reads the staff member and their dependents to check medical-benefit eligibility. Every call is logged with who called, when and from where.',
        msgs: [
          { f: 'c', t: 'h', label: 'Staff + dependents', kind: 'api', info: 'Medical eligibility' },
          { f: 'h', t: 'd', label: 'Read record', kind: 'data', info: 'Single source of truth' },
          { f: 'h', t: 'd', label: 'Log the call', kind: 'ops', info: 'Who, when, from where' },
          { f: 'h', t: 'c', label: 'Dependents', kind: 'resp', info: 'Up to date' },
        ] },
      { title: 'Approval chain', head: 'Systems share one approval flow', sub: 'Who approves, in what order', desc: 'Approval chains are defined once per form in StaffHub. Connected systems ask for the chain instead of keeping their own.',
        msgs: [
          { f: 'c', t: 'h', label: 'Approval flow', kind: 'api', info: 'For this form' },
          { f: 'h', t: 'd', label: 'Read chain', kind: 'data', info: 'Per-form order' },
          { f: 'h', t: 'c', label: 'Approvers in order', kind: 'resp', info: 'Same rules everywhere' },
        ] },
      { title: 'Switch login mode', head: 'IT switches AD and Azure AD live', sub: 'No downtime, no code changes', desc: 'An administrator switches between Local AD and Azure AD in the portal. The next time a system asks, it gets the new mode, so nothing has to be redeployed.',
        msgs: [
          { f: 'a', t: 'h', label: 'Switch to Local AD', kind: 'ops', info: 'System configuration' },
          { f: 'h', t: 'd', label: 'Save setting', kind: 'data', info: 'Auth mode' },
          { f: 'c', t: 'h', label: 'Auth info', kind: 'api', info: 'Next sign-in' },
          { f: 'h', t: 'c', label: 'Mode: Local AD', kind: 'resp', info: 'Picked up at once' },
        ] },
    ],
  },
  {
    id: 'erp', cat: 'ERP', layers: [7, 6, 5, 3],
    name: 'Multi-client ERP', sub: 'Rebuilt from a single-client design',
    org: 'Allied Protocol', period: '2017 – present', role: 'Team lead · architecture',
    summary: 'The old ERP could only serve one client (TMG). I led the team that rebuilt it from scratch to serve many clients from a shared database, with user account control (UAC) and a new database architecture.',
    impact: { value: '+80%', label: 'efficiency versus the old system' },
    stack: ['PHP', 'MySQL', 'UAC', 'Kanban'],
    actors: [
      { id: 'u', name: 'User', sub: 'any client' },
      { id: 'e', name: 'ERP App', sub: 'PHP' },
      { id: 'c', name: 'UAC', sub: 'roles & rights' },
      { id: 'd', name: 'Shared DB', sub: 'MySQL' },
    ],
    kv: [['Tenancy', 'Shared database'], ['Access', 'User account control'], ['Team', 'Led from scratch']],
    steps: [
      { title: 'Sign in', sub: 'Resolve who and which client', desc: 'Every request carries the user’s client and role. UAC returns exactly which modules and actions they may use.',
        msgs: [
          { f: 'u', t: 'e', label: 'Login', kind: 'req', info: 'Credentials' },
          { f: 'e', t: 'c', label: 'Resolve role + client', kind: 'auth', info: 'User → client, role' },
          { f: 'c', t: 'e', label: 'Permission set', kind: 'auth', info: 'Allowed modules/actions' },
        ] },
      { title: 'Scoped read', sub: 'Only this client’s rows', desc: 'All queries are scoped to the client, so many companies share one database without seeing each other’s data.',
        msgs: [
          { f: 'e', t: 'd', label: 'SELECT … client_id=?', kind: 'data', info: 'Client-scoped query' },
          { f: 'd', t: 'e', label: 'Rows', kind: 'data', info: 'Filtered result set' },
          { f: 'e', t: 'u', label: 'Module view', kind: 'resp', info: 'Rendered per UAC' },
        ] },
      { title: 'Guarded write', sub: 'Check, then commit', desc: 'Posting a transaction is checked against UAC first, then written together with an audit trail.',
        msgs: [
          { f: 'u', t: 'e', label: 'Post transaction', kind: 'req', info: 'New document' },
          { f: 'e', t: 'c', label: 'can(post)?', kind: 'auth', info: 'Action check' },
          { f: 'e', t: 'd', label: 'INSERT + audit', kind: 'data', info: 'Transaction + log' },
          { f: 'd', t: 'e', label: 'OK', kind: 'resp', info: 'Committed' },
        ] },
    ],
  },
  {
    id: 'autocount', cat: 'INTEGRATION', layers: [5, 4, 1],
    name: 'ERP → AutoCount Sync', sub: 'Accounting without re-keying',
    org: 'Allied Protocol', period: '2017 – present', role: 'Integration design',
    summary: 'Prepared the integration that sends data transactions from the TMG ERP into the AutoCount accounting system through APIs, removing manual entry and speeding up month-end work.',
    impact: { value: '0', label: 'manual re-keying into accounting' },
    stack: ['PHP', 'REST APIs', 'Cron jobs'],
    actors: [
      { id: 'e', name: 'TMG ERP', sub: 'source' },
      { id: 's', name: 'Sync job', sub: 'scheduled' },
      { id: 'k', name: 'AutoCount', sub: 'accounting API' },
    ],
    kv: [['Trigger', 'Scheduled job'], ['Target', 'AutoCount'], ['Win', 'No manual entry']],
    steps: [
      { title: 'Collect', sub: 'Find unposted transactions', desc: 'A scheduled job picks up ERP transactions that have not yet reached accounting.',
        msgs: [
          { f: 's', t: 'e', label: 'Fetch unposted', kind: 'ops', info: 'Scheduled run' },
          { f: 'e', t: 's', label: 'Transaction batch', kind: 'data', info: 'Sales, purchases' },
        ] },
      { title: 'Post', sub: 'Push into AutoCount', desc: 'Each transaction is mapped to AutoCount’s format and posted through its API.',
        msgs: [
          { f: 's', t: 'k', label: 'Post documents', kind: 'api', info: 'Mapped entries' },
          { f: 'k', t: 's', label: 'Doc numbers', kind: 'resp', info: 'Accounting references' },
        ] },
      { title: 'Reconcile', sub: 'Mark as posted', desc: 'The ERP stores the AutoCount reference so nothing is posted twice.',
        msgs: [{ f: 's', t: 'e', label: 'Mark posted', kind: 'data', info: 'Store reference' }] },
    ],
  },
  {
    id: 'pos', cat: 'ERP', layers: [3, 5],
    name: 'POS Data Consolidation', sub: '~80 outlets in one database',
    org: 'Allied Protocol', period: '2017 – present', role: 'Database design',
    summary: 'Designed and implemented a consolidated database for raw data from POS counters, organised by outlet, counter and date. It streamlined storage and reporting for nearly 80 TMG outlets.',
    impact: { value: '~80', label: 'outlets consolidated' },
    stack: ['MySQL', 'PHP'],
    actors: [
      { id: 'c', name: 'POS counters', sub: '~80 outlets' },
      { id: 'i', name: 'Ingest', sub: 'PHP' },
      { id: 'd', name: 'Consolidated DB', sub: 'MySQL' },
      { id: 'r', name: 'Reports', sub: 'HQ' },
    ],
    kv: [['Outlets', '~80'], ['Keyed by', 'Outlet · counter · date'], ['Owner', 'Database design']],
    steps: [
      { title: 'Upload', sub: 'Counters send raw sales', desc: 'Each counter’s raw transaction data arrives for processing.',
        msgs: [{ f: 'c', t: 'i', label: 'Raw sales data', kind: 'data', info: 'Per counter' }] },
      { title: 'Organise', sub: 'Outlet · counter · date', desc: 'Records are stored under outlet, counter and date so they are easy to find and report on.',
        msgs: [
          { f: 'i', t: 'd', label: 'Upsert by key', kind: 'data', info: 'outlet/counter/date' },
          { f: 'd', t: 'i', label: 'Stored', kind: 'resp', info: 'Ack' },
        ] },
      { title: 'Report', sub: 'One place to ask', desc: 'Head office reports read from one consolidated store instead of many sources.',
        msgs: [
          { f: 'r', t: 'd', label: 'Aggregate query', kind: 'req', info: 'Sales by outlet' },
          { f: 'd', t: 'r', label: 'Result', kind: 'resp', info: 'Report rows' },
        ] },
    ],
  },
  {
    id: 'bio', cat: 'INTEGRATION', layers: [4, 5, 3],
    name: 'Biometric → HR & Payroll', sub: '100 devices, no 3rd-party software',
    org: 'Allied Protocol', period: '2017 – present', role: 'Integration + HR system',
    summary: 'Built the integration that brings biometric attendance data into the HR system across 100 devices, cutting cost by removing third-party software. Time attendance and payroll are calculated automatically, in line with government standards.',
    impact: { value: '100', label: 'biometric devices integrated' },
    stack: ['PHP', 'MySQL', 'Device integration'],
    actors: [
      { id: 'v', name: 'Biometric', sub: '×100 devices' },
      { id: 'h', name: 'HR System', sub: 'attendance' },
      { id: 'p', name: 'Payroll', sub: 'statutory' },
    ],
    kv: [['Devices', '100'], ['Saves', 'Third-party licence'], ['Automates', 'Attendance + payroll']],
    steps: [
      { title: 'Pull logs', sub: 'Straight from the devices', desc: 'The HR system collects clock-in and clock-out records directly from the devices.',
        msgs: [
          { f: 'h', t: 'v', label: 'Fetch logs', kind: 'api', info: 'Attendance pull' },
          { f: 'v', t: 'h', label: 'Clock records', kind: 'data', info: 'In / out punches' },
        ] },
      { title: 'Attendance', sub: 'Hours computed automatically', desc: 'Worked time is calculated automatically instead of by hand, then passed to payroll.',
        msgs: [{ f: 'h', t: 'p', label: 'Worked hours', kind: 'data', info: 'Per employee' }] },
      { title: 'Payroll', sub: 'Compliant calculations', desc: 'Payroll applies the statutory contributions so results meet government standards.',
        msgs: [{ f: 'p', t: 'h', label: 'Net pay + statutory', kind: 'resp', info: 'EPF · SOCSO · EIS · PCB' }] },
    ],
  },
  {
    id: 'cicd', cat: 'DEVOPS', layers: [2, 1],
    name: 'Cloud CI/CD Pipeline', sub: '8 projects, 80% faster deploys',
    org: 'Allied Protocol', period: '2017 – present', role: 'DevOps automation',
    summary: 'Automated and streamlined deployment of 8 cloud-based projects using GitLab CI/CD, Docker and Kubernetes, cutting deployment time by 80%.',
    impact: { value: '−80%', label: 'deployment time across 8 projects' },
    stack: ['GitLab CI/CD', 'Docker', 'Kubernetes', 'Alibaba Cloud'],
    actors: [
      { id: 'd', name: 'Developer', sub: 'git' },
      { id: 'g', name: 'GitLab CI', sub: 'pipeline' },
      { id: 'r', name: 'Registry', sub: 'images' },
      { id: 'k', name: 'Kubernetes', sub: 'cluster' },
    ],
    kv: [['Projects', '8'], ['Deploy time', '−80%'], ['Tooling', 'GitLab · Docker · K8s']],
    steps: [
      { title: 'Push', sub: 'Merge triggers the pipeline', desc: 'A merge kicks off the pipeline. No hand-run deploy steps.',
        msgs: [{ f: 'd', t: 'g', label: 'git push / merge', kind: 'req', info: 'Pipeline trigger' }] },
      { title: 'Build', sub: 'Container image', desc: 'The pipeline builds a Docker image and pushes it to the registry.',
        msgs: [
          { f: 'g', t: 'r', label: 'docker push', kind: 'ops', info: 'Tagged image' },
          { f: 'r', t: 'g', label: 'Image digest', kind: 'ops', info: 'Immutable ref' },
        ] },
      { title: 'Deploy', sub: 'Rolling update', desc: 'Kubernetes rolls the new image out and pulls it from the registry.',
        msgs: [
          { f: 'g', t: 'k', label: 'Apply / rollout', kind: 'ops', info: 'Deployment update' },
          { f: 'k', t: 'r', label: 'Pull image', kind: 'ops', info: 'Fetch layers' },
          { f: 'r', t: 'k', label: 'Layers', kind: 'data', info: 'Image data' },
        ] },
      { title: 'Verify', sub: 'Green pipeline', desc: 'The pipeline waits for the rollout to be healthy and reports back.',
        msgs: [
          { f: 'k', t: 'g', label: 'Rollout OK', kind: 'resp', info: 'Pods ready' },
          { f: 'g', t: 'd', label: 'Pipeline passed', kind: 'resp', info: 'Deployed' },
        ] },
    ],
  },
  {
    id: 'servers', cat: 'DEVOPS', layers: [1, 3],
    name: 'On-prem Ubuntu Servers', sub: '10 client environments',
    org: 'Allied Protocol', period: '2017 – present', role: 'Server setup & ops',
    summary: 'Configured and maintained 10 on-premises Ubuntu server environments for clients, setting up Apache, PHP and MySQL. Ran daily database backups to the client’s NAS for reliable recovery.',
    impact: { value: '10', label: 'client servers configured & maintained' },
    stack: ['Ubuntu', 'Apache', 'PHP', 'MySQL', 'Cron'],
    actors: [
      { id: 'a', name: 'Admin', sub: 'shell' },
      { id: 's', name: 'Ubuntu server', sub: 'LAMP' },
      { id: 'n', name: 'NAS', sub: 'client backup' },
    ],
    kv: [['Servers', '10'], ['Stack', 'Apache · PHP · MySQL'], ['Backups', 'Daily → NAS']],
    steps: [
      { title: 'Provision', sub: 'LAMP stack', desc: 'Each environment gets Apache, PHP and MySQL configured for the client’s apps.',
        msgs: [
          { f: 'a', t: 's', label: 'Install Apache/PHP/MySQL', kind: 'ops', info: 'Server setup' },
          { f: 's', t: 'a', label: 'Services up', kind: 'resp', info: 'Health check' },
        ] },
      { title: 'Back up', sub: 'Every day', desc: 'A scheduled job dumps the database and stores it on the client’s NAS.',
        msgs: [
          { f: 's', t: 'n', label: 'Daily DB backup', kind: 'data', info: 'Cron-driven dump' },
          { f: 'n', t: 's', label: 'Stored', kind: 'resp', info: 'Recovery point' },
        ] },
    ],
  },
  {
    id: 'tobizhr', cat: 'ERP', layers: [5, 3],
    name: 'HR & Payroll (Yii2)', sub: 'Automated SOCSO, EPF, EIS, PCB',
    org: 'Tobiz Network (freelance)', period: '2020 – 2022', role: 'Freelance programmer',
    summary: 'Maintained and enhanced an HR system built on Yii2 and added payroll processing, with SOCSO, EPF, EIS and PCB contributions calculated automatically.',
    impact: { value: '4', label: 'statutory contributions calculated automatically' },
    stack: ['PHP', 'Yii2', 'MySQL'],
    actors: [
      { id: 'h', name: 'HR admin', sub: 'runs payroll' },
      { id: 's', name: 'HR system', sub: 'Yii2' },
      { id: 'p', name: 'Payroll module', sub: 'statutory rules' },
    ],
    kv: [['Framework', 'Yii2 · PHP'], ['Adds', 'Payroll processing'], ['Calculates', 'SOCSO · EPF · EIS · PCB']],
    steps: [
      { title: 'Run payroll', sub: 'HR starts the month', desc: 'HR runs payroll for the month from the HR system, which passes each employee’s salary data to the payroll module.',
        msgs: [
          { f: 'h', t: 's', label: 'Run payroll', kind: 'req', info: 'Month selected' },
          { f: 's', t: 'p', label: 'Salary data', kind: 'data', info: 'Per employee' },
        ] },
      { title: 'Calculate', sub: 'Contributions worked out', desc: 'The payroll module calculates SOCSO, EPF, EIS and PCB automatically instead of by hand.',
        msgs: [{ f: 'p', t: 's', label: 'SOCSO · EPF · EIS · PCB', kind: 'resp', info: 'Statutory amounts' }] },
      { title: 'Review', sub: 'Payroll ready', desc: 'HR reviews the payroll summary with every contribution already worked out.',
        msgs: [{ f: 's', t: 'h', label: 'Payroll summary', kind: 'resp', info: 'Net pay + contributions' }] },
    ],
  },
  {
    id: 'bank', cat: 'INTEGRATION', layers: [5, 4],
    name: 'Bank & Statutory Files', sub: 'Bulk payment, SOCSO, PCB',
    org: 'Tunas Manja', period: '2012 – 2017', role: 'Integration with Finance, HR, eBanking',
    summary: 'Worked with the eBanking, Finance and HR teams to integrate online banking and generate bulk files for payment, SOCSO and PCB uploads, reducing errors and cutting processing time by 70% compared with the manual process.',
    impact: { value: '−70%', label: 'processing time versus manual' },
    stack: ['PHP', 'MySQL', 'Bulk file formats'],
    actors: [
      { id: 'h', name: 'Finance / HR', sub: 'users' },
      { id: 'p', name: 'PHP system', sub: 'generator' },
      { id: 'b', name: 'eBanking', sub: 'portal' },
    ],
    kv: [['Files', 'Payment · SOCSO · PCB'], ['Time saved', '−70%'], ['Fewer', 'Keying errors']],
    steps: [
      { title: 'Approve', sub: 'Payroll is final', desc: 'Once payroll is approved, the data is ready to turn into bank and statutory files.',
        msgs: [{ f: 'h', t: 'p', label: 'Approved payroll', kind: 'data', info: 'Final figures' }] },
      { title: 'Generate', sub: 'Files in the right format', desc: 'The system produces bulk payment, SOCSO and PCB files in the formats each portal expects.',
        msgs: [{ f: 'p', t: 'h', label: 'Bulk files', kind: 'resp', info: 'Payment · SOCSO · PCB' }] },
      { title: 'Upload', sub: 'One upload, not many entries', desc: 'Finance uploads one file instead of keying payments one by one.',
        msgs: [
          { f: 'h', t: 'b', label: 'Upload bulk file', kind: 'req', info: 'Single batch' },
          { f: 'b', t: 'h', label: 'Batch accepted', kind: 'resp', info: 'Confirmation' },
        ] },
    ],
  },
  {
    id: 'ams', cat: 'WEB', layers: [6, 5, 3],
    name: 'Audit Management System', sub: 'Audit issue tracking',
    org: 'Co-opbank Pertama (freelance)', period: 'Freelance', role: 'Sole developer',
    summary: 'Built AMS, an audit issue tracking system for internal use at Co-opbank Pertama. It cuts paperwork and manual work, and gives audit and compliance managers one place to track issues and corrective actions.',
    impact: { value: '1', label: 'place to track every audit issue' },
    stack: ['PHP', 'MySQL', 'Web'],
    actors: [
      { id: 'a', name: 'Auditor', sub: 'raises' },
      { id: 's', name: 'AMS', sub: 'tracker' },
      { id: 'e', name: 'Auditee', sub: 'fixes' },
      { id: 'c', name: 'Compliance', sub: 'monitors' },
    ],
    kv: [['Client', 'Co-opbank Pertama'], ['Replaces', 'Paperwork'], ['Users', 'Audit · compliance']],
    steps: [
      { title: 'Raise', sub: 'Log the finding', desc: 'An auditor logs a finding and it is assigned for corrective action.',
        msgs: [
          { f: 'a', t: 's', label: 'Log finding', kind: 'req', info: 'Audit issue' },
          { f: 's', t: 'e', label: 'Assign action', kind: 'req', info: 'Corrective action' },
        ] },
      { title: 'Respond', sub: 'Plan and evidence', desc: 'The auditee replies with an action plan and evidence in the system, not on paper.',
        msgs: [{ f: 'e', t: 's', label: 'Action + evidence', kind: 'data', info: 'Response' }] },
      { title: 'Track', sub: 'Open and overdue', desc: 'Compliance managers see every issue’s status at a glance.',
        msgs: [
          { f: 'c', t: 's', label: 'Status view', kind: 'req', info: 'Dashboard' },
          { f: 's', t: 'c', label: 'Open / overdue', kind: 'resp', info: 'Issue list' },
        ] },
    ],
  },
  {
    id: 'ticket', cat: 'WEB', layers: [6, 5],
    name: 'Internal Ticketing', sub: 'HOD approvals online',
    org: 'Tunas Manja', period: '2012 – 2017', role: 'Developer',
    summary: 'Developed an internal ticketing system that moved approvals by Heads of Department online, reducing manual work by 70%.',
    impact: { value: '−70%', label: 'manual work' },
    stack: ['PHP', 'MySQL'],
    actors: [
      { id: 's', name: 'Staff', sub: 'requester' },
      { id: 't', name: 'Ticketing', sub: 'PHP' },
      { id: 'h', name: 'HOD', sub: 'approver' },
    ],
    kv: [['Manual work', '−70%'], ['Approver', 'Head of Department']],
    steps: [
      { title: 'Request', sub: 'Staff raise a ticket', desc: 'Requests start in the system instead of on forms.',
        msgs: [{ f: 's', t: 't', label: 'Submit ticket', kind: 'req', info: 'New request' }] },
      { title: 'Approve', sub: 'HOD decides', desc: 'The right Head of Department is notified and approves online.',
        msgs: [
          { f: 't', t: 'h', label: 'Approval needed', kind: 'req', info: 'Routed to HOD' },
          { f: 'h', t: 't', label: 'Approve', kind: 'auth', info: 'Decision' },
        ] },
      { title: 'Notify', sub: 'Status back to staff', desc: 'The requester sees the outcome straight away.',
        msgs: [{ f: 't', t: 's', label: 'Approved', kind: 'resp', info: 'Status update' }] },
    ],
  },
  {
    id: 'stock', cat: 'WEB', layers: [6, 5, 3],
    name: 'Handheld Receiving', sub: 'Outlet receiving & stock take',
    org: 'Tunas Manja', period: '2012 – 2017', role: 'Redesign + build',
    summary: 'Redesigned and simplified outlet receiving and stock-take procedures on handheld devices, with a web-based PHP system, making inventory work faster.',
    impact: { value: 'Faster', label: 'receiving and stock take at outlets' },
    stack: ['PHP', 'MySQL', 'Handheld web UI'],
    actors: [
      { id: 'o', name: 'Outlet staff', sub: 'handheld' },
      { id: 'w', name: 'Web app', sub: 'PHP' },
      { id: 'd', name: 'Inventory', sub: 'MySQL' },
    ],
    kv: [['Device', 'Handheld'], ['Covers', 'Receiving · stock take']],
    steps: [
      { title: 'Scan', sub: 'At the outlet', desc: 'Staff scan items as they are received or counted.',
        msgs: [{ f: 'o', t: 'w', label: 'Scan items', kind: 'req', info: 'Received / counted qty' }] },
      { title: 'Update', sub: 'Stock levels', desc: 'The web app records the quantities against the inventory.',
        msgs: [
          { f: 'w', t: 'd', label: 'Update stock', kind: 'data', info: 'Qty by item' },
          { f: 'd', t: 'w', label: 'OK', kind: 'resp', info: 'Saved' },
          { f: 'w', t: 'o', label: 'Variance shown', kind: 'resp', info: 'On handheld' },
        ] },
    ],
  },
]

// Newest first, worded as in the résumé.
export const CAREER = [
  {
    org: 'ISUZU HICOM Malaysia Sdn Bhd', role: 'Software Developer', from: [2025, 7], to: null, period: 'Aug 2025 – present',
    points: [
      'Built StaffHub, the central staff information and login service: one record of every employee (department, designation, section, job grade, contacts and dependents) used by MIS, HR, eClinic and other internal systems.',
      'Made StaffHub the shared login hub: connected systems sign staff in against the company Active Directory (LDAP) or Azure AD (OAuth 2.0 with Microsoft Graph), and administrators can switch between the two live with no downtime or code changes.',
      'Added API client and API key management with allowed origins, per-form approval flows, role-based permissions, request logging and rate limiting.',
      'Built on .NET 8 with clean architecture: an ASP.NET Core MVC admin portal (Tailwind CSS, Alpine.js) and a REST API with Swagger, sharing one SQL Server database through Entity Framework Core.',
    ],
  },
  {
    org: 'Allied Protocol Sdn Bhd', role: 'Freelance Contract', from: [2025, 7], to: null, period: 'Aug 2025 – present',
    points: [
      'Kept on by Allied Protocol under a freelance contract alongside my role at ISUZU HICOM, continuing work on the systems I built and led there.',
    ],
  },
  {
    org: 'Allied Protocol Sdn Bhd', role: 'Unit Team Leader', from: [2017, 8], to: [2025, 7], period: 'Sep 2017 – Aug 2025',
    points: [
      'Unit Team Leader over two teams, one on POS development and one on ERP systems: team coordination, project execution and delivery of both systems.',
      'Built the front end of an e-Invoice system that integrates with Malaysia’s LHDN platform, letting buyers submit POS receipts as invoices. React.js, Docker and Kubernetes.',
      'Integrated PHP back-end systems with third-party RESTful APIs for seamless communication with the LHDN e-Invoice platform.',
      'Led a team building a new ERP from scratch to replace the old single-client (TMG) design. Multiple clients on a shared database, with user account control (UAC) and a new database architecture: 80% more efficient than the old system.',
      'Prepared the integration of TMG ERP transactions into the AutoCount accounting system through APIs, cutting manual work and speeding up the process.',
      'Maintain and enhance the TMG ERP: ongoing improvements, bug fixes and updates to meet client needs and optimise performance.',
      'Maintain and enhance the TMG HR system (HR management, time attendance and payroll) in line with government standards; automated attendance and payroll calculations.',
      'Designed and implemented a consolidated database for raw POS counter data, organised by outlet, counter and date, covering nearly 80 TMG outlets.',
      'Integrated biometric attendance data with the HR system across 100 devices, removing the cost of third-party software.',
      'Run daily database backups, stored on the client’s NAS for reliable data recovery.',
      'Led and monitored a team of 4 with Kanban for continuous delivery as priorities changed.',
      'Automated deployment of 8 cloud projects with GitLab CI/CD, Docker and Kubernetes, cutting deployment time by 80%.',
      'Configured and maintain 10 on-premises Ubuntu servers for clients with Apache, PHP and MySQL.',
    ],
  },
  {
    org: 'Tobiz Network Sdn Bhd', role: 'Freelance Programmer', from: [2020, 0], to: [2022, 11], period: 'Jan 2020 – Dec 2022',
    points: [
      'Maintained and enhanced an HR system on the Yii2 framework, adding payroll processing with automated SOCSO, EPF, EIS and PCB calculations.',
      'Started and developed 40% of a PHP ERP for a Tobiz client. The project is on hold while priorities moved to other critical work.',
    ],
  },
  {
    org: 'Tunas Manja Sdn Bhd', role: 'PHP Programmer', from: [2012, 8], to: [2017, 7], period: 'Sep 2012 – Aug 2017',
    points: [
      'Developed and maintained internal and external websites with HTML and WordPress.',
      'Developed an internal ticketing system that cut manual work by 70% and streamlined approvals by Heads of Department (HODs).',
      'Upgraded four projects to PHP 7: removed deprecated features, optimised performance and ran full pre-deployment testing.',
      'Improved reporting performance by 80% by optimising queries and joining large datasets efficiently.',
      'Redesigned and simplified outlet receiving and stock take on handheld devices with a web-based PHP system.',
      'Worked with the eBanking, Finance and HR teams to integrate online banking and generate bulk files for payment, SOCSO and PCB uploads, cutting errors and processing time by 70%.',
    ],
  },
  {
    org: 'Co-opbank Pertama', role: 'Freelance project', from: null, to: null, period: 'Freelance',
    points: ['Developed AMS (Audit Management System), an audit issue tracking system for internal use: less paperwork and manual work, and one place for audit and compliance managers to track issues and corrective actions.'],
  },
]

export const DELTAS = [
  { v: 80, sign: '−', label: 'Deployment time', note: '8 cloud projects · GitLab CI/CD, Docker, K8s' },
  { v: 80, sign: '+', label: 'ERP efficiency', note: 'Multi-client rebuild vs old system' },
  { v: 80, sign: '+', label: 'Reporting performance', note: 'Query and join optimisation' },
  { v: 70, sign: '−', label: 'Manual work', note: 'Internal ticketing & HOD approvals' },
  { v: 70, sign: '−', label: 'Bank & statutory processing', note: 'Bulk payment, SOCSO, PCB files' },
]

export const SCALE = [
  { v: '100', label: 'biometric devices integrated' },
  { v: '~80', label: 'outlets in one POS database' },
  { v: '10', label: 'on-prem Ubuntu servers' },
  { v: '8', label: 'cloud projects on CI/CD' },
  { v: '4', label: 'projects upgraded to PHP 7' },
  { v: '2', label: 'teams led (POS + ERP)' },
]

export const EDUCATION = [
  { title: 'Bachelor of Computer Science (Hons)', where: 'Universiti Teknologi MARA (UiTM), Dungun', year: '2012' },
  { title: 'Diploma in Computer Science', where: 'Universiti Teknologi MARA (UiTM), Dungun', year: '2009' },
]

export const CERTS = [
  { title: 'ACA Cloud Computing Certification', where: 'Alibaba Cloud', year: 'Dec 2022' },
  { title: 'E-Invoicing Online Training', where: 'Animal Medical Centre Sdn Bhd', year: 'Jun 2024' },
]


export const roleOf = (stage, id) => stage.zones[stage.at[id][1]][1]

// 2D story scenes. Canvas is 720 × 330. Each actor gets a picture (icon),
// a zone it sits in, and a position. Zones are drawn as soft blobs.
export const STAGES = {
  einvoice: {
    screen: {
      who: 'What the buyer sees', title: 'Your e-Invoice request', url: 'einvoice-portal / request',
      // per step: [when done, while running, before it starts]
      items: [
        ['Receipt R-10293 found', 'Finding receipt R-10293…', 'Find your receipt'],
        ['Buyer details checked', 'Checking buyer details…', 'Add your details'],
        ['Sent to e-Invoice provider', 'Sending to e-Invoice provider…', 'Send to e-Invoice provider'],
        ['Submitted to LHDN', 'Submitting to LHDN…', 'Waiting for LHDN validation'],
        ['e-Invoice ready to download', 'LHDN validating…', 'Download your e-Invoice'],
      ],
    },
    track: 'Where the invoice is',
    legend: { user: 'Buyer', you: 'My systems', ext: '3rd party', gov: 'LHDN' },
    zones: { shop: ['AT THE SHOP', 'user'], mine: ['MY SYSTEMS · ALLIED PROTOCOL', 'you'], third: ['3RD PARTY', 'ext'], gov: ['GOVERNMENT', 'gov'] },
    at: { b: ['shop', 'shop', 95, 225], p: ['phone', 'mine', 245, 115], a: ['server', 'mine', 385, 210], v: ['cloud', 'third', 520, 95], l: ['gov', 'gov', 648, 240] },
  },
  staffhub: {
    screen: { who: 'What the IT admin sees', title: 'StaffHub · API clients', url: 'staffhub / api-clients' },
    zones: { people: ['PEOPLE', 'user'], apps: ['CONNECTED SYSTEMS', 'you'], hub: ['MY SYSTEMS · STAFFHUB', 'you'], idp: ['COMPANY LOGIN', 'ext'] },
    at: { s: ['person', 'people', 95, 245], a: ['laptop', 'people', 100, 95], c: ['browser', 'apps', 280, 240], h: ['server', 'hub', 445, 100], d: ['db', 'hub', 505, 245], i: ['lock', 'idp', 640, 165] },
  },
  erp: {
    screen: { who: 'What the user sees', title: 'ERP · Sales module', url: 'erp / sales' },
    zones: { client: ['ANY CLIENT COMPANY', 'user'], mine: ['MY SYSTEMS · ERP', 'you'] },
    at: { u: ['person', 'client', 110, 210], e: ['browser', 'mine', 300, 110], c: ['lock', 'mine', 455, 220], d: ['db', 'mine', 605, 115] },
  },
  autocount: {
    screen: { who: 'What finance sees', title: 'AutoCount sync log', url: 'erp / sync-log' },
    zones: { mine: ['MY SYSTEMS · TMG ERP', 'you'], acc: ['ACCOUNTING', 'ext'] },
    at: { e: ['server', 'mine', 130, 200], s: ['clock', 'mine', 330, 110], k: ['book', 'acc', 575, 205] },
  },
  pos: {
    screen: { who: 'What head office sees', title: 'Outlet sales report', url: 'reports / outlets' },
    zones: { out: ['~80 OUTLETS', 'user'], mine: ['MY SYSTEMS', 'you'], hq: ['HEAD OFFICE', 'user'] },
    at: { c: ['pos', 'out', 100, 205], i: ['server', 'mine', 285, 110], d: ['db', 'mine', 425, 225], r: ['chart', 'hq', 615, 120] },
  },
  bio: {
    screen: { who: 'What HR sees', title: 'Attendance & payroll', url: 'hr / payroll' },
    zones: { dev: ['100 DEVICES ON SITE', 'ext'], mine: ['MY SYSTEMS · HR', 'you'] },
    at: { v: ['finger', 'dev', 115, 205], h: ['browser', 'mine', 355, 110], p: ['payslip', 'mine', 565, 215] },
  },
  cicd: {
    screen: { who: 'What the developer sees', title: 'Pipeline #142', url: 'gitlab / pipelines' },
    zones: { dev: ['DEVELOPER', 'user'], ci: ['PIPELINE', 'you'], cloud: ['CLOUD CLUSTER', 'you'] },
    at: { d: ['laptop', 'dev', 100, 215], g: ['gear', 'ci', 265, 110], r: ['box', 'ci', 405, 225], k: ['wheel', 'cloud', 605, 140] },
  },
  servers: {
    screen: { who: 'What the admin sees', title: 'Client server health', url: 'ops / client-01' },
    zones: { admin: ['ADMIN', 'user'], site: ['CLIENT SITE', 'you'], nas: ['CLIENT BACKUP', 'ext'] },
    at: { a: ['laptop', 'admin', 120, 135], s: ['server', 'site', 350, 215], n: ['nas', 'nas', 590, 125] },
  },
  tobizhr: {
    screen: { who: 'What HR sees', title: 'Payroll · this month', url: 'hr / payroll' },
    zones: { hr: ['HR TEAM', 'user'], mine: ['MY SYSTEMS · TOBIZ HR', 'you'] },
    at: { h: ['person', 'hr', 120, 205], s: ['browser', 'mine', 360, 110], p: ['payslip', 'mine', 575, 215] },
  },
  bank: {
    screen: { who: 'What finance sees', title: 'Payroll bank files', url: 'payroll / bank-files' },
    zones: { office: ['FINANCE & HR', 'user'], mine: ['MY SYSTEMS', 'you'], bank: ['BANK', 'ext'] },
    at: { h: ['person', 'office', 115, 200], p: ['server', 'mine', 355, 105], b: ['bank', 'bank', 600, 205] },
  },
  ams: {
    screen: { who: 'What the auditor sees', title: 'Audit issue #A-108', url: 'ams / issues' },
    zones: { aud: ['AUDIT TEAM', 'user'], sys: ['AMS', 'you'], dept: ['DEPARTMENT', 'user'], comp: ['COMPLIANCE', 'user'] },
    at: { a: ['person', 'aud', 105, 125], s: ['browser', 'sys', 330, 200], e: ['person', 'dept', 560, 100], c: ['person', 'comp', 620, 245] },
  },
  ticket: {
    screen: { who: 'What staff see', title: 'Ticket #T-2041', url: 'tickets / 2041' },
    zones: { staff: ['STAFF', 'user'], sys: ['TICKETING', 'you'], hod: ['HEAD OF DEPARTMENT', 'user'] },
    at: { s: ['person', 'staff', 115, 210], t: ['browser', 'sys', 355, 110], h: ['person', 'hod', 600, 210] },
  },
  stock: {
    screen: { who: 'What outlet staff see', title: 'Receiving · GRN 3381', url: 'handheld / receiving' },
    zones: { out: ['AT THE OUTLET', 'user'], mine: ['MY SYSTEMS', 'you'] },
    at: { o: ['scanner', 'out', 115, 205], w: ['server', 'mine', 355, 110], d: ['db', 'mine', 580, 215] },
  },
}
