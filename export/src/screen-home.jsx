// Home — hero is "Ask Lex" + Today's brief.
// Stats are demoted, secondary; recent activity at the bottom.

function HomeScreen({ goTo, goToLexWith }) {
  const [askValue, setAskValue] = useState('');

  const stats = [
    { label: 'Active cases', value: '14', delta: '+2 this week', tone: 'neutral' },
    { label: 'Urgent deadlines', value: '3', delta: 'Next: Tomorrow', tone: 'red' },
    { label: 'Compliance', value: '87', unit: '%', delta: 'KRA filing 12d', tone: 'green' },
    { label: 'Drafts this month', value: '28', delta: '↑ 5 vs April', tone: 'neutral' },
  ];

  const activity = [
    {
      title: 'Contract analysis complete',
      meta: 'Kariuki Holdings — 3 risks flagged',
      time: '2h ago',
      tag: { label: '3 risks', tone: 'red' },
      Icon: IconDoc, iconBg: 'rgba(95,194,138,0.12)', iconColor: '#5fc28a',
    },
    {
      title: 'Deadline alert sent',
      meta: 'Appeal filing — Case #KE-2024-0724',
      time: '5h ago',
      tag: { label: 'Due in 3d', tone: 'blue' },
      Icon: IconClock, iconBg: 'rgba(106,169,239,0.12)', iconColor: '#6aa9ef',
    },
    {
      title: 'Demand letter drafted',
      meta: 'Mwenda v. Apex Builders — AI-assisted',
      time: 'Yesterday, 3:14 PM',
      tag: { label: 'Draft', tone: 'amber' },
      Icon: IconEdit, iconBg: 'rgba(233,185,73,0.12)', iconColor: '#e9b949',
    },
    {
      title: 'Prediction model updated',
      meta: 'Case #KE-2024-0813 — Win prob. 71%',
      time: 'Yesterday, 11:40 AM',
      tag: { label: '71% win', tone: 'green' },
      Icon: IconChart, iconBg: 'rgba(180,140,255,0.12)', iconColor: '#b48cff',
    },
  ];

  const suggestions = [
    'Summarise risks in Kariuki contract',
    'Draft motion for #0724',
    'KRA filing checklist',
  ];

  return (
    <div className="scroll fade-up" data-screen-label="Home">
      {/* Greeting header */}
      <div style={{ padding: '14px 20px 4px' }}>
        <div style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'flex-start',
          marginBottom: 14,
        }}>
          <div>
            <div style={{ fontSize: 13, color: 'var(--ink-3)', marginBottom: 2 }}>Good morning,</div>
            <div className="display" style={{ fontSize: 30 }}>Lawrence Kariuki</div>
            <div style={{ fontSize: 12, color: 'var(--ink-3)', marginTop: 6 }}>
              Tuesday, 6 May · Nairobi
            </div>
          </div>
          <button className="btn icon" aria-label="Notifications" style={{ position: 'relative' }}>
            <IconBell size={18} />
            <span style={{
              position: 'absolute', top: 8, right: 8,
              width: 7, height: 7, borderRadius: '50%',
              background: 'var(--amber)',
              boxShadow: '0 0 0 2px var(--surface-2)',
            }} />
          </button>
        </div>
      </div>

      {/* HERO — Ask Lex */}
      <div style={{ padding: '6px 20px 0' }}>
        <div
          className="card"
          style={{
            padding: 18,
            background: 'linear-gradient(135deg, rgba(233,185,73,0.10) 0%, rgba(233,185,73,0.02) 60%, transparent 100%)',
            border: '1px solid var(--amber-line)',
            position: 'relative',
            overflow: 'hidden',
          }}
        >
          <div style={{
            position: 'absolute', right: -30, top: -30,
            width: 140, height: 140, borderRadius: '50%',
            background: 'radial-gradient(circle, rgba(233,185,73,0.18), transparent 70%)',
            pointerEvents: 'none',
          }} />
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 10 }}>
            <div style={{
              width: 28, height: 28, borderRadius: 8,
              background: 'var(--amber)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
            }}>
              <IconSparkle size={16} color="#1a1408" stroke={2} />
            </div>
            <div style={{ fontSize: 14, fontWeight: 600 }}>Ask Lex</div>
            <span className="chip ghost" style={{
              padding: '2px 8px', fontSize: 10, marginLeft: 'auto',
              borderColor: 'var(--amber-line)', color: 'var(--amber-2)',
            }}>Kenya Law + Your files</span>
          </div>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              if (askValue.trim()) goToLexWith(askValue);
            }}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 8,
              background: 'rgba(255,255,255,0.04)',
              border: '1px solid var(--line-2)',
              borderRadius: 14,
              padding: '10px 12px',
            }}
          >
            <input
              value={askValue}
              onChange={(e) => setAskValue(e.target.value)}
              placeholder="What can I help you with today?"
              style={{
                flex: 1,
                background: 'transparent',
                border: 'none',
                outline: 'none',
                color: 'var(--ink)',
                fontSize: 14,
                fontFamily: 'inherit',
              }}
            />
            <button type="button" className="btn icon" style={{ width: 32, height: 32, borderRadius: 8 }} aria-label="Voice">
              <IconMic size={15} />
            </button>
          </form>
          <div style={{
            display: 'flex', gap: 6,
            marginTop: 10, flexWrap: 'wrap',
          }}>
            {suggestions.map((s) => (
              <button
                key={s}
                onClick={() => goToLexWith(s)}
                className="chip"
                style={{ background: 'rgba(255,255,255,0.04)', cursor: 'pointer', fontSize: 11.5 }}
              >
                {s} <IconArrowUpRight size={10} />
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Today — hearing */}
      <div className="section-title">
        <span className="eyebrow">Today</span>
        <span style={{ fontSize: 12, color: 'var(--ink-3)' }}>1 hearing · 2 deadlines</span>
      </div>
      <div style={{ padding: '0 20px' }}>
        <button
          onClick={() => goTo('cases')}
          className="card"
          style={{
            width: '100%',
            display: 'block',
            textAlign: 'left',
            padding: 16,
            cursor: 'pointer',
            background: 'linear-gradient(180deg, rgba(233,185,73,0.06), transparent 70%)',
            border: '1px solid var(--amber-line)',
            color: 'inherit',
            fontFamily: 'inherit',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 8 }}>
            <span className="dot amber" />
            <span style={{ fontSize: 11, fontWeight: 600, color: 'var(--amber-2)', letterSpacing: 0.06, textTransform: 'uppercase' }}>
              Hearing tomorrow
            </span>
            <span style={{ marginLeft: 'auto', fontSize: 11, color: 'var(--ink-3)' }}>9:00 AM</span>
          </div>
          <div className="serif" style={{ fontSize: 17, lineHeight: 1.3, marginBottom: 4 }}>
            Wanjiru Enterprises v. Standard Finance Ltd.
          </div>
          <div style={{ fontSize: 12, color: 'var(--ink-3)' }}>
            Milimani Commercial Court · Case #KE-2024-0813
          </div>
          <div style={{
            marginTop: 12, paddingTop: 12,
            borderTop: '1px solid var(--line)',
            display: 'flex', justifyContent: 'space-between', alignItems: 'center',
          }}>
            <span style={{ fontSize: 12, color: 'var(--ink-2)' }}>Brief, exhibits & witnesses ready</span>
            <span style={{ fontSize: 12, color: 'var(--amber-2)', display: 'flex', alignItems: 'center', gap: 4 }}>
              Open <IconArrowRight size={12} />
            </span>
          </div>
        </button>
      </div>

      {/* Pulse — small stats grid */}
      <div className="section-title">
        <span className="eyebrow">Pulse</span>
        <span style={{ fontSize: 12, color: 'var(--ink-3)' }}>This week</span>
      </div>
      <div style={{
        padding: '0 20px',
        display: 'grid',
        gridTemplateColumns: '1fr 1fr',
        gap: 10,
      }}>
        {stats.map((s) => (
          <div key={s.label} className="card" style={{ padding: 14 }}>
            <div style={{ fontSize: 11, color: 'var(--ink-3)', marginBottom: 6, fontWeight: 500 }}>
              {s.label}
            </div>
            <div style={{ display: 'flex', alignItems: 'baseline', gap: 4, marginBottom: 6 }}>
              <span className="display" style={{ fontSize: 28 }}>{s.value}</span>
              {s.unit && <span style={{ fontSize: 14, color: 'var(--ink-2)' }}>{s.unit}</span>}
            </div>
            <div style={{
              fontSize: 11,
              color:
                s.tone === 'red' ? 'var(--red)' :
                s.tone === 'green' ? 'var(--green)' :
                'var(--ink-3)',
            }}>
              {s.delta}
            </div>
          </div>
        ))}
      </div>

      {/* Recent activity */}
      <div className="section-title">
        <span className="eyebrow">Recent activity</span>
        <button style={{
          background: 'transparent', border: 'none',
          fontSize: 12, color: 'var(--ink-2)', cursor: 'pointer',
          fontFamily: 'inherit',
        }}>
          See all
        </button>
      </div>
      <div style={{ padding: '0 20px 24px' }}>
        <div className="card" style={{ padding: 4 }}>
          {activity.map((a, i) => (
            <div key={i} style={{
              display: 'flex',
              alignItems: 'flex-start',
              gap: 12,
              padding: '12px 12px',
              borderBottom: i < activity.length - 1 ? '1px solid var(--line)' : 'none',
            }}>
              <div style={{
                width: 32, height: 32, borderRadius: 9,
                background: a.iconBg,
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                flexShrink: 0, marginTop: 2,
              }}>
                <a.Icon size={15} color={a.iconColor} stroke={1.8} />
              </div>
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  gap: 8,
                  alignItems: 'flex-start',
                }}>
                  <div style={{ fontSize: 14, fontWeight: 500, lineHeight: 1.35 }}>
                    {a.title}
                  </div>
                  <span className={`chip ${a.tag.tone}`} style={{ padding: '2px 8px', fontSize: 10.5 }}>
                    {a.tag.label}
                  </span>
                </div>
                <div style={{ fontSize: 12, color: 'var(--ink-3)', marginTop: 2 }}>{a.meta}</div>
                <div style={{ fontSize: 11, color: 'var(--ink-4)', marginTop: 4 }}>{a.time}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

Object.assign(window, { HomeScreen });
