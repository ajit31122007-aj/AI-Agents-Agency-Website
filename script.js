export const AGENT_SIMULATIONS = {
  lead: {
    name: 'Inbound Lead Qualifier',
    trigger: 'Webhook: New demo request from Stripe Checkout user (team size: 45)',
    hitlNote: 'Approval gate active for deals above $25k ARR',
    steps: [
      { badge: 'ENRICH', text: 'Queried Clearbit + LinkedIn company profile: FinOps SaaS, Series A, 45 employees.', latency: '180ms', type: 'info' },
      { badge: 'SCORE', text: 'Calculated ICP fit score: 94/100 (matches high-velocity ops profile).', latency: '210ms', type: 'info' },
      { badge: 'CRM', text: 'Created HubSpot deal #4812, assigned AE, logged personalized outreach draft.', latency: '240ms', type: 'success' },
      { badge: 'SLACK', text: 'Posted qualification summary to #revenue-alerts with 1-click approve.', latency: '95ms', type: 'success' },
    ],
  },
  support: {
    name: 'Tier-1 & 2 Support Triage',
    trigger: 'Zendesk Ticket #9041: "Webhook signature mismatch on v2 endpoint"',
    hitlNote: 'Auto-replies with confidence >= 0.90; escalates billing disputes',
    steps: [
      { badge: 'SEARCH', text: 'Retrieved 3 matching docs + recent GitHub release note on HMAC header change.', latency: '150ms', type: 'info' },
      { badge: 'VERIFY', text: 'Checked tenant logs via read-only API: 401 caused by stale secret key.', latency: '310ms', type: 'info' },
      { badge: 'DRAFT', text: 'Generated step-by-step curl test + key rotation link in brand voice.', latency: '420ms', type: 'success' },
      { badge: 'RESOLVED', text: 'Confidence 0.96. Sent reply & tagged ticket #webhook-auth.', latency: '80ms', type: 'success' },
    ],
  },
  ops: {
    name: 'Invoice & Vendor Ops',
    trigger: 'Email attachment: PDF Vendor Invoice #INV-2026-884 ($4,200)',
    hitlNote: 'Requires Slack manager sign-off before NetSuite payout',
    steps: [
      { badge: 'OCR', text: 'Extracted line items, tax ID, PO #442, and net-30 due date.', latency: '260ms', type: 'info' },
      { badge: 'MATCH', text: 'Matched PO #442 in NetSuite: amount variance $0.00 (within tolerance).', latency: '190ms', type: 'info' },
      { badge: 'POLICY', text: 'Verified vendor W-9 status and duplicate invoice check passed.', latency: '120ms', type: 'success' },
      { badge: 'QUEUE', text: 'Staged bill payment batch and sent approval card to Finance lead.', latency: '110ms', type: 'success' },
    ],
  },
};

export const AGENT_CATALOG = [
  {
    id: 'sdr-agent',
    category: 'sales',
    tag: 'Sales & Growth',
    title: 'Autonomous SDR & Lead Router',
    description: 'Researches inbound leads in real time, scores ICP fit, enriches contacts, and drafts tailored sequences inside HubSpot or Salesforce.',
    tools: ['HubSpot', 'Clearbit', 'Gmail', 'Slack'],
    roi: '3.4x faster speed-to-lead',
    flowSteps: [
      'Capture inbound form or product signup webhook',
      'Enrich domain, tech stack, and funding stage',
      'Score against custom ICP rubric & route to AE',
      'Send tailored email or wait for Slack approval',
    ],
  },
  {
    id: 'support-concierge',
    category: 'support',
    tag: 'Customer Support',
    title: 'Technical Support Resolution Agent',
    description: 'Reads documentation, inspects account status via safe read-only tools, and resolves up to 74% of tickets without human escalation.',
    tools: ['Zendesk', 'Intercom', 'PostgreSQL', 'Notion'],
    roi: '68% lower response time',
    flowSteps: [
      'Ingest ticket from Intercom, Zendesk, or email',
      'Query vector knowledge base + account telemetry',
      'Check confidence threshold and policy guardrails',
      'Reply directly or hand off full diagnostic context',
    ],
  },
  {
    id: 'finance-reconciler',
    category: 'finance',
    tag: 'Data & Finance',
    title: 'AP Invoice & Reconciliation Agent',
    description: 'Parses PDFs, matches purchase orders, flags billing anomalies, and prepares clean ledger entries for one-click finance approval.',
    tools: ['NetSuite', 'Stripe', 'QuickBooks', 'Slack'],
    roi: '42 hrs saved / month',
    flowSteps: [
      'Extract structured fields from incoming PDFs',
      'Cross-check PO amounts & vendor compliance',
      'Flag mismatches with line-level evidence',
      'Queue approved entries to accounting ledger',
    ],
  },
  {
    id: 'onboarding-copilot',
    category: 'ops',
    tag: 'Back-Office Ops',
    title: 'Client Onboarding Coordinator',
    description: 'Creates workspaces, sends contracts, provisions permissions, and nudges stakeholders until every kickoff milestone is complete.',
    tools: ['Linear', 'Notion', 'DocuSign', 'Slack'],
    roi: '5 days faster onboarding',
    flowSteps: [
      'Trigger on Closed-Won CRM deal stage',
      'Generate tailored onboarding checklist & Slack channel',
      'Track missing assets and send smart reminders',
      'Notify delivery lead when client is live',
    ],
  },
  {
    id: 'voice-dispatcher',
    category: 'support',
    tag: 'Voice & Scheduling',
    title: '24/7 Voice Booking & Dispatch Agent',
    description: 'Answers inbound calls with sub-second latency, verifies calendar availability, books appointments, and sends SMS confirmations.',
    tools: ['Twilio', 'Google Calendar', 'Cal.com', 'CRM'],
    roi: 'Zero missed inbound calls',
    flowSteps: [
      'Answer call with natural conversational speech',
      'Verify caller intent and check live calendar slots',
      'Book appointment and sync CRM record',
      'Send SMS + calendar invite immediately',
    ],
  },
  {
    id: 'revops-analyst',
    category: 'finance',
    tag: 'Data & Finance',
    title: 'Executive RevOps Digest Agent',
    description: 'Joins CRM pipeline, Stripe billing, and product usage daily to surface churn risks and stalled deals right inside Slack.',
    tools: ['Snowflake', 'Stripe', 'HubSpot', 'Slack'],
    roi: '100% pipeline visibility',
    flowSteps: [
      'Run scheduled SQL & CRM queries every morning',
      'Detect anomalies in renewal health and deal velocity',
      'Generate plain-English executive brief',
      'Deliver interactive action cards to leadership',
    ],
  },
];

export const WORKFLOW_STEPS = [
  {
    num: '01',
    title: 'Connect Your Business Stack',
    subtitle: 'Week 1 · Zero Rip-and-Replace',
    description: 'We wire read/write OAuth connectors to your CRM, helpdesk, Slack, and databases with scoped permissions.',
    checks: [
      { label: 'HubSpot & Salesforce OAuth Scope', status: 'Connected' },
      { label: 'Slack Approval Channel (#ai-ops)', status: 'Verified' },
      { label: 'PII Field Masking Policy', status: 'Active' },
    ],
    code: `connector: "hubspot_crm"\nscopes: ["contacts.read", "deals.write"]\nrate_limit: "60 req/min"\npii_redaction: true`,
  },
  {
    num: '02',
    title: 'Configure Guardrails & Escalation',
    subtitle: 'Week 1–2 · Deterministic Rules',
    description: 'Define exact boundaries: what the agent can execute autonomously vs. what requires one-click human approval.',
    checks: [
      { label: 'Refund Limit <= $250 Auto-Approve', status: 'Enforced' },
      { label: 'Confidence Floor >= 0.88', status: 'Enforced' },
      { label: 'Fallback Escalation to On-Call', status: 'Configured' },
    ],
    code: `guardrail "financial_approval":\n  if amount > 250:\n    require_human_approval(channel="#finance-ops")\n  else:\n    execute_with_audit_log()`,
  },
  {
    num: '03',
    title: 'Shadow Test in Live Sandbox',
    subtitle: 'Week 2–3 · Evaluation Suite',
    description: 'Before touching real customers, every agent runs against 200+ historical edge cases and logs accuracy metrics.',
    checks: [
      { label: 'Historical Replay (250 tickets)', status: '96.4% Pass' },
      { label: 'Hallucination & Policy Probe', status: '0 Violations' },
      { label: 'Median Tool Latency', status: '410ms' },
    ],
    code: `eval_suite: "production_readiness_v2"\ntest_cases: 250\naccuracy: 0.964\nblocked_unsafe_actions: 14 / 14`,
  },
  {
    num: '04',
    title: 'Launch, Monitor & Optimize Weekly',
    subtitle: 'Ongoing · Full Observability',
    description: 'Track cost per run, time saved, and escalation rate in your live dashboard while we tune prompts and workflows weekly.',
    checks: [
      { label: 'Live Trace & Cost Telemetry', status: 'Streaming' },
      { label: 'Weekly Accuracy Tuning', status: 'Included' },
      { label: '99.9% Uptime & Fallback Routing', status: 'Healthy' },
    ],
    code: `agent_status: "LIVE"\nmonthly_runs: 14,820\navg_resolution_cost: "$0.04"\nhours_saved_mtd: 312`,
  },
];

export const PRICING_PLANS = [
  {
    id: 'starter',
    name: 'Starter Agent',
    desc: 'Best for teams automating their first high-ROI workflow in 14 days.',
    monthlyPrice: 2500,
    quarterlyPrice: 2125,
    featured: false,
    ctaLabel: 'Start with Starter',
    features: [
      '1 custom production AI agent',
      'Up to 3 SaaS/CRM integrations',
      'Slack or Email human-in-the-loop approvals',
      '200-case sandbox evaluation before launch',
      'Bi-weekly prompt & workflow tuning',
    ],
  },
  {
    id: 'growth',
    name: 'Growth Pod',
    desc: 'Our most popular agency retainer for multi-agent revenue and ops automation.',
    monthlyPrice: 5900,
    quarterlyPrice: 5015,
    featured: true,
    ctaLabel: 'Unlock Growth Pod',
    features: [
      'Up to 4 connected multi-agent workflows',
      'Unlimited CRM, ERP, Slack & DB connectors',
      'Dedicated AI Solutions Engineer + weekly sprints',
      'Live observability dashboard & cost telemetry',
      'Priority Slack support with <2h SLA',
    ],
  },
  {
    id: 'enterprise',
    name: 'Enterprise Studio',
    desc: 'Custom architecture, private VPC deployment, and dedicated engineering pod.',
    monthlyPrice: null,
    quarterlyPrice: null,
    featured: false,
    ctaLabel: 'Request Enterprise Plan',
    features: [
      'Unlimited custom agents across departments',
      'Private VPC / on-prem model deployment',
      'Zero data retention & SOC2-aligned audit logs',
      'Custom voice, multi-lingual & ERP pipelines',
      'Dedicated pod + 99.95% uptime SLA',
    ],
  },
];

export const FAQS = [
  {
    q: 'How fast can Agentico deploy our first production AI agent?',
    a: 'Most Starter and Growth clients go from kickoff call to a shadow-tested agent in 10 to 14 days. Complex multi-system ERP or voice agents typically take 3 to 4 weeks.',
  },
  {
    q: 'Who owns the code, prompts, and workflows?',
    a: 'You do. Everything Agentico builds for your organization—including workflow definitions, prompt templates, evaluation suites, and custom connector code—belongs 100% to your company.',
  },
  {
    q: 'How do you prevent AI agents from making costly mistakes?',
    a: 'Every workflow includes deterministic guardrails: strict JSON schemas, confidence thresholds, read-only lookup tools where writes are not needed, and mandatory Slack/email human approval gates for sensitive actions like refunds or large payouts.',
  },
  {
    q: 'Do you train foundation models on our company data?',
    a: 'Never. We deploy via zero-data-retention enterprise API endpoints or inside your own cloud VPC so your customer records, financial data, and proprietary docs stay strictly yours.',
  },
  {
    q: 'Can we start with one agent and scale later?',
    a: 'Yes. Many teams begin with one high-impact workflow on the Starter plan—such as inbound lead qualification or support triage—and upgrade to Growth Pod once ROI is proven in the first 30 days.',
  },
];