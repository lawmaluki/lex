// Intelligence — adds sticky sub-tabs (Compliance / Predictions / Filings) so
// the long scroll has an anchor; users can jump section instead of scrolling.

const INTEL_TABS = [
  { id: 'compliance', label: 'Compliance' },
  { id: 'predictions', label: 'Predictions' },
  { id: 'filings', label: 'Filings' },
];

const COMPLIANCE_ITEMS = [
  { dot: 'red',    days: 12, daysColor: '#ef6a6a', title: 'KRA Annual Returns', org: 'Income Tax Act',           client: 'Kariuki Holdings' },
  { dot: 'amber',  days: 28, daysColor: '#e9b949', title: 'Business Permit',     org: 'Nairobi County',           client: 'Mwenda Group' },
  { dot: 'amber',  days: 35, daysColor: '#e9b949', title: 'Data Protection DPA', org: 'ODPC',                     client: 'Kariuki Holdings' },
  { dot: 'green',  days: 58, daysColor: '#5fc28a', title: 'Capital Markets Q-Filing', org: 'CMA Kenya',           client: 'Wanjiru Enterprises' },
];

const PREDICTIONS = [
  {
    case: 'Wanjiru Enterprises v. Standard Finance Ltd.',
    metrics: [
      { label: 'Win probability', value: 71, color: '#5fc28a', suffix: '%' },
      { label: 'Settlement odds', value: 45, color: '#6aa9ef', suffix: '%' },
      { label: 'Est. duration',   value: 67, color: '#e9b949', display: '8 mo' },
    ],
    basis: 'Based on 847 similar Nairobi Commercial Court cases · 2h ago',
  },
  {
    case: 'Njoroge Family Estate Succession',
    metrics: [
      { label: 'Settlement',     value: 89, color: '#5fc28a', suffix: '%' },
      { label: 'Est. duration',  value: 28, color: '#e9b949', display: '2 mo' },
    ],
    basis: 'Based on 234 family mediation cases · 2019–2024',
  },
];

const FILINGS = [
  { title: 'Mwenda v. Apex — Memo of Appeal',     channel: 'eFiling · Nairobi High Court', status: 'Pending', tone: 'amber' },
  { title: 'Kariuki Holdings — Notice of Motion', channel: 'eFiling · Nairobi High Court', status: 'Filed',   tone: 'green' },
  { title: 'Otieno — Trademark Application',      channel: 'KIPI portal',                   status: 'Filed',   tone: 'green' },
];

function IntelScreen() {
  const [activeTab, setActiveTab] = useState('compliance');
  const scrollRef = useRef(null);
  const sectionRefs = useRef({});

  // Update active tab as user scrolls
  useEffect(() => {
    const el = scrollRef.current;
    if (!el) return;
    const onScroll = () => {
      const top = el.scrollTop + 120; // offset for sticky tabs
      let cur = 'compliance';
      for (const id of ['compliance', 'predictions', 'filings']) {
        const ref = sectionRefs.current[id];
        if (ref && ref.offsetTop <= top) cur = id;
      }
      setActiveTab(cur);
    };
    el.addEventListener('scroll', onScroll, { passive: true });
    return () => el.removeEventListener('scroll', onScroll);
  }, []);

  const jumpTo = (id) => {
    setActiveTab(id);
    const ref = sectionRefs.current[id];
    if (ref && scrollRef.current) {
      scrollRef.current.scrollTo({ top: ref.offsetTop - 100, behavior: 'smooth' });
    }
  };

  return (
    <div className="fade-up" style={{ flex: 1, display: 'flex', flexDirection: 'column', minHeight: 0 }} data-screen-label="Intelligence">
      <div ref={scrollRef} className="scroll" style={{ position: 'relative' }}>
        {/* Header */}
        <div style={{ padding: '14px 20px 0' }}>
          <div className="display" style={{ fontSize: 30 }}>Insights</div>
          <div style={{ fontSize: 12, color: 'var(--ink-3)', marginTop: 4 }}>
            Compliance · Predictions · Filings
          </div>
        </div>

        {/* Sticky tab nav */}
        <div style={{
          position: 'sticky',
          top: 0,
          zIndex: 10,
          background: 'var(--bg)',
          padding: '14px 20px 10px',
          borderBottom: '1px solid var(--line)',
          marginTop: 14,
        }}>
          <div style={{ display: 'flex', gap: 7 }}>
            {INTEL_TABS.map((t) => (
              <button
                key={t.id}
                onClick={() => jumpTo(t.id)}
                className={`tab ${activeTab === t.id ? 'active' : ''}`}
                style={{ flex: 1, textAlign: 'center', justifyContent: 'center' }}
              >
                {t.label}
              </button>
            ))}
          </div>
        </div>

        {/* COMPLIANCE */}
        <section ref={(r) => (sectionRefs.current.compliance = r)} style={{ padding: '20px 20px 0' }}>
          {/* Compliance score card */}
          <div className="card" style={{ padding: 18, marginBottom: 20 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
              <ScoreRing score={87} />
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ fontSize: 11, color: 'var(--ink-3)', textTransform: 'uppercase', letterSpacing: 0.08, fontWeight: 600, marginBottom: 4 }}>
                  Compliance score
                </div>
                <div className="display" style={{ fontSize: 28, marginBottom: 2 }}>87 <span style={{ fontSize: 14, color: 'var(--ink-3)', fontFamily: 'var(--font-text)' }}>/ 100</span></div>
                <div style={{ fontSize: 12, color: 'var(--ink-2)', lineHeight: 1.45 }}>
                  Strong standing. <span style={{ color: 'var(--amber-2)' }}>3 items</span> need attention this month.
                </div>
              </div>
            </div>
          </div>

          <div className="eyebrow" style={{ marginBottom: 10 }}>Tracker · 4 items</div>
          <div className="card" style={{ padding: '4px 0', marginBottom: 24 }}>
            {COMPLIANCE_ITEMS.map((c, i) => (
              <div key={c.title} style={{
                display: 'flex',
                alignItems: 'center',
                gap: 12,
                padding: '14px 16px',
                borderBottom: i < COMPLIANCE_ITEMS.length - 1 ? '1px solid var(--line)' : 'none',
              }}>
                <span className={`dot ${c.dot}`} style={{ flexShrink: 0 }} />
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ fontSize: 14, fontWeight: 500, marginBottom: 2 }}>{c.title}</div>
                  <div style={{ fontSize: 11.5, color: 'var(--ink-3)' }}>
                    {c.org} · {c.client}
                  </div>
                </div>
                <div style={{ textAlign: 'right', flexShrink: 0 }}>
                  <div style={{ fontSize: 14, fontWeight: 600, color: c.daysColor, fontFamily: 'var(--font-mono)' }}>
                    {c.days}d
                  </div>
                  <div style={{ fontSize: 10, color: 'var(--ink-4)' }}>to file</div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* PREDICTIONS */}
        <section ref={(r) => (sectionRefs.current.predictions = r)} style={{ padding: '0 20px' }}>
          <div className="eyebrow" style={{ marginBottom: 10 }}>Case outcome predictions</div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12, marginBottom: 24 }}>
            {PREDICTIONS.map((p) => (
              <div key={p.case} className="card" style={{ padding: 16 }}>
                <div className="serif" style={{ fontSize: 15, lineHeight: 1.3, marginBottom: 12 }}>
                  {p.case}
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 10, marginBottom: 12 }}>
                  {p.metrics.map((m) => (
                    <div key={m.label} style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                      <div style={{ flex: '0 0 96px', fontSize: 12, color: 'var(--ink-2)' }}>{m.label}</div>
                      <div className="progress" style={{ flex: 1 }}>
                        <i style={{ width: `${m.value}%`, background: m.color }} />
                      </div>
                      <div style={{
                        flex: '0 0 44px', textAlign: 'right',
                        fontSize: 13, fontWeight: 600, color: m.color,
                      }}>
                        {m.display || `${m.value}${m.suffix || ''}`}
                      </div>
                    </div>
                  ))}
                </div>
                <div style={{
                  fontSize: 11, color: 'var(--ink-4)',
                  paddingTop: 10, borderTop: '1px solid var(--line)',
                }}>
                  {p.basis}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* FILINGS */}
        <section ref={(r) => (sectionRefs.current.filings = r)} style={{ padding: '0 20px 32px' }}>
          <div className="eyebrow" style={{ marginBottom: 10 }}>Court filing status</div>
          <div className="card" style={{ padding: '4px 0' }}>
            {FILINGS.map((f, i) => (
              <div key={f.title} style={{
                display: 'flex',
                alignItems: 'center',
                gap: 12,
                padding: '14px 16px',
                borderBottom: i < FILINGS.length - 1 ? '1px solid var(--line)' : 'none',
              }}>
                <div style={{
                  width: 32, height: 32, borderRadius: 8,
                  background: 'var(--surface-3)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  flexShrink: 0,
                }}>
                  <IconBuilding size={15} color="var(--ink-2)" stroke={1.8} />
                </div>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ fontSize: 13.5, fontWeight: 500, marginBottom: 2 }}>{f.title}</div>
                  <div style={{ fontSize: 11.5, color: 'var(--ink-3)' }}>{f.channel}</div>
                </div>
                <span className={`chip ${f.tone}`} style={{ padding: '3px 9px', fontSize: 10.5, flexShrink: 0 }}>
                  {f.status}
                </span>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}

function ScoreRing({ score }) {
  const r = 32;
  const c = 2 * Math.PI * r;
  const off = c - (score / 100) * c;
  return (
    <div style={{ position: 'relative', width: 76, height: 76, flexShrink: 0 }}>
      <svg width={76} height={76} style={{ transform: 'rotate(-90deg)' }}>
        <circle cx={38} cy={38} r={r} fill="none"
          stroke="rgba(255,255,255,0.06)" strokeWidth={6} />
        <circle cx={38} cy={38} r={r} fill="none"
          stroke="var(--amber)" strokeWidth={6}
          strokeLinecap="round"
          strokeDasharray={c}
          strokeDashoffset={off}
          style={{ transition: 'stroke-dashoffset 0.6s ease' }}
        />
      </svg>
      <div style={{
        position: 'absolute', inset: 0,
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        flexDirection: 'column',
      }}>
        <div className="display" style={{ fontSize: 22, lineHeight: 1 }}>{score}</div>
      </div>
    </div>
  );
}

Object.assign(window, { IntelScreen });
