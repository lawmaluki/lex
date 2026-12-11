// Lex AI — adds a context strip ("sources & files in scope") above input
// and inline source citations under the AI answer.

const SUGGESTED = [
  { label: 'Case #0813 win odds', icon: IconChart },
  { label: 'Draft demand letter', icon: IconEdit },
  { label: 'KRA filing checklist', icon: IconShield },
];

function LexScreen({ initialQuery }) {
  const [input, setInput] = useState('');
  const [showSources, setShowSources] = useState(false);
  const [thread, setThread] = useState([
    {
      role: 'assistant',
      time: '9:41 AM',
      text:
        'Good morning, Lawrence. I have access to your 14 active cases, 312 documents, and Kenya\u2019s legal frameworks. How can I assist today?',
    },
    { role: 'user', time: '9:43 AM', text: 'Summarise the risks in the Kariuki Holdings contract.' },
    {
      role: 'assistant',
      time: '9:43 AM',
      kind: 'risk-report',
    },
  ]);

  const scrollRef = useRef(null);

  // If initialQuery passed (from Home), seed the input with it.
  useEffect(() => {
    if (initialQuery) {
      setInput(initialQuery);
    }
    // scroll to bottom on mount
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, []);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [thread]);

  const send = () => {
    const v = input.trim();
    if (!v) return;
    setThread((t) => [...t, { role: 'user', time: '9:45 AM', text: v }]);
    setInput('');
    // Fake AI typing reply
    setTimeout(() => {
      setThread((t) => [
        ...t,
        {
          role: 'assistant',
          time: '9:45 AM',
          text:
            'Looking into that now. I\u2019ll cross-reference Kenya Law Reports and your case files — give me a moment.',
        },
      ]);
    }, 700);
  };

  return (
    <div className="fade-up" style={{ flex: 1, display: 'flex', flexDirection: 'column', minHeight: 0 }} data-screen-label="Lex AI">
      {/* Header */}
      <div style={{
        padding: '14px 20px 12px',
        borderBottom: '1px solid var(--line)',
        display: 'flex',
        gap: 12,
        alignItems: 'center',
        background: 'var(--bg)',
      }}>
        <div style={{
          width: 44, height: 44, borderRadius: 12,
          background: 'linear-gradient(135deg, var(--amber) 0%, #b48238 100%)',
          color: '#1a1408',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          flexShrink: 0,
        }}>
          <IconSparkle size={20} stroke={2} />
        </div>
        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{ fontSize: 16, fontWeight: 600 }}>Lex</div>
          <div style={{ fontSize: 11, color: 'var(--ink-3)', display: 'flex', alignItems: 'center', gap: 5 }}>
            <span className="dot green" style={{ width: 6, height: 6, boxShadow: 'none' }} />
            Online · Kenya Law + your files
          </div>
        </div>
        <button className="btn icon" aria-label="History">
          <IconClock size={16} />
        </button>
      </div>

      {/* Thread */}
      <div ref={scrollRef} className="scroll" style={{ padding: '16px 20px 12px' }}>
        {thread.map((m, i) => (
          <Message key={i} m={m} />
        ))}
      </div>

      {/* Sources panel (collapsible) */}
      <SourcesStrip open={showSources} onToggle={() => setShowSources((s) => !s)} />

      {/* Suggested follow-ups */}
      <div style={{
        display: 'flex',
        gap: 7,
        overflowX: 'auto',
        padding: '8px 20px 8px',
        scrollbarWidth: 'none',
        flexShrink: 0,
        background: 'var(--bg)',
      }}>
        {SUGGESTED.map(({ label, icon: I }) => (
          <button
            key={label}
            onClick={() => setInput(label)}
            className="chip"
            style={{ background: 'var(--surface-2)', cursor: 'pointer', flexShrink: 0, padding: '7px 12px' }}
          >
            <I size={12} color="var(--ink-2)" />
            {label}
          </button>
        ))}
      </div>

      {/* Input */}
      <div style={{
        padding: '8px 20px 14px',
        background: 'var(--bg)',
        borderTop: '1px solid var(--line)',
        flexShrink: 0,
      }}>
        <form
          onSubmit={(e) => { e.preventDefault(); send(); }}
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 8,
            background: 'var(--surface-2)',
            border: '1px solid var(--line-2)',
            borderRadius: 16,
            padding: '8px 8px 8px 14px',
          }}
        >
          <button type="button" className="btn icon" style={{ width: 32, height: 32, borderRadius: 8, background: 'transparent', border: 'none' }} aria-label="Attach">
            <IconAttach size={16} color="var(--ink-3)" />
          </button>
          <input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Ask about cases, contracts, law…"
            style={{
              flex: 1, background: 'transparent', border: 'none', outline: 'none',
              color: 'var(--ink)', fontSize: 14, fontFamily: 'inherit',
              padding: '6px 0',
            }}
          />
          <button
            type="submit"
            className="btn"
            style={{
              width: 36, height: 36, padding: 0,
              background: input.trim() ? 'var(--amber)' : 'var(--surface-3)',
              color: input.trim() ? '#1a1408' : 'var(--ink-3)',
              borderRadius: 10,
              transition: 'background 0.15s',
            }}
            aria-label="Send"
          >
            <IconSend size={15} stroke={2} />
          </button>
        </form>
      </div>
    </div>
  );
}

function Message({ m }) {
  if (m.role === 'user') {
    return (
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', marginBottom: 16 }}>
        <div style={{
          maxWidth: '82%',
          padding: '10px 14px',
          background: 'var(--amber-soft)',
          border: '1px solid var(--amber-line)',
          color: 'var(--amber-2)',
          borderRadius: '14px 14px 4px 14px',
          fontSize: 14,
          lineHeight: 1.45,
        }}>
          {m.text}
        </div>
        <span style={{ fontSize: 10, color: 'var(--ink-4)', marginTop: 4, marginRight: 4 }}>{m.time}</span>
      </div>
    );
  }

  if (m.kind === 'risk-report') {
    return <RiskReport time={m.time} />;
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start', marginBottom: 16 }}>
      <div style={{
        maxWidth: '88%',
        padding: '10px 14px',
        background: 'var(--surface-2)',
        border: '1px solid var(--line)',
        borderRadius: '14px 14px 14px 4px',
        fontSize: 14,
        lineHeight: 1.5,
        color: 'var(--ink)',
      }}>
        {m.text}
      </div>
      <span style={{ fontSize: 10, color: 'var(--ink-4)', marginTop: 4, marginLeft: 4 }}>{m.time}</span>
    </div>
  );
}

function RiskReport({ time }) {
  const risks = [
    {
      level: 'HIGH',
      tone: 'red',
      clause: 'Clause 14.3',
      detail: 'Arbitration jurisdiction specifies London, not Nairobi. Likely unenforceable under NCIA guidelines.',
      cite: 'NCIA Rules s.5',
    },
    {
      level: 'MEDIUM',
      tone: 'amber',
      clause: 'Clause 8.1',
      detail: 'Force majeure definition excludes pandemics, creating liability gap.',
      cite: 'Kenya Law 2021/HCC/142',
    },
    {
      level: 'ADVISORY',
      tone: 'blue',
      clause: 'Clause 5',
      detail: 'Payment terms are net-60; market standard in Kenya is net-30.',
      cite: '847 contracts reviewed',
    },
  ];

  return (
    <div style={{ marginBottom: 16 }}>
      <div className="card" style={{ padding: 14, background: 'var(--surface-2)' }}>
        <div style={{
          display: 'flex',
          alignItems: 'center',
          gap: 8,
          marginBottom: 12,
          paddingBottom: 12,
          borderBottom: '1px solid var(--line)',
        }}>
          <div style={{
            width: 26, height: 26, borderRadius: 7,
            background: 'rgba(233,185,73,0.14)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
          }}>
            <IconShield size={14} color="var(--amber-2)" stroke={2} />
          </div>
          <div style={{ flex: 1 }}>
            <div style={{ fontSize: 13, fontWeight: 600 }}>Kariuki Holdings — Contract Risk Report</div>
            <div style={{ fontSize: 10.5, color: 'var(--ink-3)' }}>3 risks · Service Agreement · 24 pages</div>
          </div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          {risks.map((r) => (
            <div
              key={r.clause}
              style={{
                paddingLeft: 12,
                borderLeft: `3px solid var(--${r.tone})`,
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 4 }}>
                <div style={{
                  fontSize: 10,
                  fontWeight: 700,
                  letterSpacing: 0.08,
                  color: `var(--${r.tone})`,
                  textTransform: 'uppercase',
                  whiteSpace: 'nowrap',
                }}>
                  {r.level} RISK
                </div>
                <span style={{ fontSize: 10, color: 'var(--ink-4)', fontFamily: 'var(--font-mono)' }}>
                  {r.clause}
                </span>
              </div>
              <div style={{ fontSize: 13, color: 'var(--ink)', lineHeight: 1.45, marginBottom: 4 }}>
                {r.detail}
              </div>
              <div style={{
                fontSize: 11, color: 'var(--ink-3)',
                display: 'inline-flex', alignItems: 'center', gap: 4,
              }}>
                <IconBook size={10} /> {r.cite}
              </div>
            </div>
          ))}
        </div>

        {/* Action row */}
        <div style={{
          marginTop: 14, paddingTop: 12,
          borderTop: '1px solid var(--line)',
          display: 'flex', gap: 8,
        }}>
          <button className="btn ghost" style={{ flex: 1, fontSize: 12, padding: '8px 10px' }}>
            <IconDoc size={13} /> Open contract
          </button>
          <button className="btn primary" style={{ flex: 1, fontSize: 12, padding: '8px 10px' }}>
            <IconEdit size={13} /> Draft revisions
          </button>
        </div>
      </div>
      <span style={{ fontSize: 10, color: 'var(--ink-4)', marginTop: 4, marginLeft: 4, display: 'block' }}>{time}</span>
    </div>
  );
}

function SourcesStrip({ open, onToggle }) {
  const sources = [
    { Icon: IconFile, label: 'Kariuki — Service Agr.', meta: 'PDF · 24p' },
    { Icon: IconBook, label: 'Kenya Law Reports', meta: '2018–2024' },
    { Icon: IconScale, label: 'NCIA Rules', meta: 's.5, s.8' },
    { Icon: IconFolder, label: '11 case precedents', meta: 'Auto-selected' },
  ];

  return (
    <div style={{
      borderTop: '1px solid var(--line)',
      background: 'var(--bg-2)',
      flexShrink: 0,
    }}>
      <button
        onClick={onToggle}
        style={{
          width: '100%', display: 'flex', alignItems: 'center',
          gap: 8, padding: '10px 20px',
          background: 'transparent', border: 'none',
          color: 'var(--ink-2)',
          fontSize: 12, fontFamily: 'inherit',
          cursor: 'pointer',
          whiteSpace: 'nowrap',
        }}
      >
        <IconLayers size={14} color="var(--ink-3)" style={{ flexShrink: 0 }} />
        <span style={{ fontWeight: 500 }}>Context</span>
        <span style={{ color: 'var(--ink-4)' }}>· 4 sources</span>
        <span style={{ marginLeft: 'auto', display: 'flex', alignItems: 'center', gap: 4, color: 'var(--ink-3)', flexShrink: 0 }}>
          {open ? 'Hide' : 'Show'}
          <IconChevron size={11} style={{ transform: open ? 'rotate(90deg)' : 'rotate(0)', transition: 'transform 0.18s' }} />
        </span>
      </button>
      {open && (
        <div style={{
          padding: '0 20px 12px',
          display: 'flex', gap: 8, overflowX: 'auto',
          scrollbarWidth: 'none',
        }}>
          {sources.map(({ Icon: I, label, meta }) => (
            <div key={label} style={{
              flexShrink: 0,
              padding: '8px 10px',
              background: 'var(--surface)',
              border: '1px solid var(--line)',
              borderRadius: 10,
              display: 'flex', alignItems: 'center', gap: 8,
              minWidth: 140,
            }}>
              <I size={14} color="var(--ink-3)" />
              <div style={{ minWidth: 0 }}>
                <div style={{ fontSize: 11.5, fontWeight: 500, color: 'var(--ink)', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis', maxWidth: 110 }}>
                  {label}
                </div>
                <div style={{ fontSize: 10, color: 'var(--ink-4)' }}>{meta}</div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

Object.assign(window, { LexScreen });
