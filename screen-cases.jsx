// My Cases — cleaner cards. One progress line (case progress), with secondary
// metric expressed as a *labelled* number, not a bare percentage.
// Status chips merged into one row with category + state.

const CASES_DATA = [
  {
    id: '0813',
    title: 'Wanjiru Enterprises v. Standard Finance Ltd.',
    category: 'Commercial',
    categoryTone: 'amber',
    state: { label: 'Hearing tomorrow', tone: 'red', urgent: true },
    progress: 68,
    progressColor: 'var(--amber)',
    court: 'Milimani Commercial Court',
    next: 'Hearing · 9:00 AM tomorrow',
    win: 71,
  },
  {
    id: '0724',
    title: 'Mwenda v. Apex Builders & Construction Co.',
    category: 'Employment',
    categoryTone: 'blue',
    state: { label: 'Filing in 3 days', tone: 'red' },
    progress: 42,
    progressColor: 'var(--blue)',
    court: 'Court of Appeal',
    next: 'Memo of appeal due',
    win: 55,
  },
  {
    id: '0891',
    title: 'Kariuki Holdings Ltd. — Contract Dispute',
    category: 'Commercial',
    categoryTone: 'amber',
    state: { label: 'Discovery', tone: 'neutral' },
    progress: 24,
    progressColor: 'var(--amber)',
    court: 'Nairobi High Court',
    next: 'Witness statements pending',
    win: 63,
  },
  {
    id: '0655',
    title: 'Njoroge Family Estate Succession',
    category: 'Family',
    categoryTone: 'green',
    state: { label: 'Settling', tone: 'green' },
    progress: 80,
    progressColor: 'var(--green)',
    court: 'Mediation',
    next: 'Settlement in ~2 weeks',
    win: 89,
    winLabel: 'Settle',
  },
  {
    id: '0512',
    title: 'Otieno Holdings — Trademark Infringement',
    category: 'IP',
    categoryTone: 'blue',
    state: { label: 'Pre-trial', tone: 'neutral' },
    progress: 14,
    progressColor: 'var(--blue)',
    court: 'High Court IP Division',
    next: 'Cease & desist sent',
    win: 67,
  },
];

const FILTER_TABS = ['All', 'Commercial', 'Employment', 'Family', 'IP', 'Criminal'];

function CasesScreen() {
  const [filter, setFilter] = useState('All');
  const [sort, setSort] = useState('Urgent');
  const [search, setSearch] = useState('');

  const cases = CASES_DATA.filter((c) => {
    if (filter !== 'All' && c.category !== filter) return false;
    if (search && !`${c.title} ${c.id}`.toLowerCase().includes(search.toLowerCase())) return false;
    return true;
  });

  return (
    <div className="scroll fade-up" data-screen-label="Cases">
      <div className="page-header">
        <div style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'flex-end',
          marginBottom: 12,
        }}>
          <div>
            <div className="display" style={{ fontSize: 30 }}>My Cases</div>
            <div style={{ fontSize: 12, color: 'var(--ink-3)', marginTop: 4 }}>
              14 active · 3 awaiting judgment
            </div>
          </div>
          <button className="btn icon" aria-label="New case">
            <IconPlus size={18} />
          </button>
        </div>

        {/* Search */}
        <div style={{
          display: 'flex',
          alignItems: 'center',
          gap: 10,
          background: 'var(--surface-2)',
          border: '1px solid var(--line)',
          borderRadius: 14,
          padding: '11px 14px',
          marginBottom: 12,
        }}>
          <IconSearch size={16} color="var(--ink-3)" />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search cases, parties, ref…"
            style={{
              flex: 1, background: 'transparent', border: 'none', outline: 'none',
              color: 'var(--ink)', fontSize: 14, fontFamily: 'inherit',
            }}
          />
        </div>

        {/* Tabs */}
        <div style={{
          display: 'flex',
          gap: 7,
          overflowX: 'auto',
          margin: '0 -20px',
          padding: '0 20px 4px',
          scrollbarWidth: 'none',
        }}>
          {FILTER_TABS.map((t) => (
            <button
              key={t}
              onClick={() => setFilter(t)}
              className={`tab ${filter === t ? 'active' : ''}`}
            >
              {t}
            </button>
          ))}
        </div>
      </div>

      {/* Sort row */}
      <div style={{
        display: 'flex', justifyContent: 'space-between', alignItems: 'center',
        padding: '6px 20px 12px',
      }}>
        <span style={{ fontSize: 12, color: 'var(--ink-3)' }}>{cases.length} cases</span>
        <button
          onClick={() => setSort(sort === 'Urgent' ? 'Recent' : 'Urgent')}
          style={{
            background: 'transparent', border: 'none',
            color: 'var(--ink-2)', fontSize: 12, fontFamily: 'inherit',
            display: 'flex', alignItems: 'center', gap: 4, cursor: 'pointer',
          }}
        >
          <IconSlider size={13} /> Sort: {sort}
        </button>
      </div>

      {/* Cards */}
      <div style={{ padding: '0 20px 24px', display: 'flex', flexDirection: 'column', gap: 12 }}>
        {cases.map((c) => <CaseCard key={c.id} c={c} />)}
        {cases.length === 0 && (
          <div className="card" style={{ padding: 32, textAlign: 'center' }}>
            <div style={{ fontSize: 13, color: 'var(--ink-3)' }}>No cases match your filter.</div>
          </div>
        )}
      </div>
    </div>
  );
}

function CaseCard({ c }) {
  return (
    <div className="card" style={{
      padding: 16,
      borderColor: c.state.urgent ? 'var(--amber-line)' : undefined,
    }}>
      {/* Top row: category + state + ref */}
      <div style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        marginBottom: 10,
        gap: 8,
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 6, minWidth: 0 }}>
          <span className={`chip ${c.categoryTone}`} style={{ padding: '3px 9px', fontSize: 11 }}>
            {c.category}
          </span>
          {c.state.label && (
            <span className={`chip ${c.state.tone === 'neutral' ? '' : c.state.tone}`} style={{ padding: '3px 9px', fontSize: 11 }}>
              {c.state.urgent && <span className="dot red" style={{ width: 5, height: 5, boxShadow: 'none' }} />}
              {c.state.label}
            </span>
          )}
        </div>
        <span style={{ fontSize: 11, color: 'var(--ink-4)', fontFamily: 'var(--font-mono)' }}>
          #{c.id}
        </span>
      </div>

      {/* Title */}
      <div className="serif" style={{
        fontSize: 17,
        lineHeight: 1.32,
        marginBottom: 12,
        textWrap: 'pretty',
      }}>
        {c.title}
      </div>

      {/* Progress block — Case progress + Win folded inline */}
      <div style={{ marginBottom: 12 }}>
        <div style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'baseline',
          marginBottom: 6,
          gap: 8,
        }}>
          <span style={{ fontSize: 11, color: 'var(--ink-3)', whiteSpace: 'nowrap' }}>Case progress</span>
          <span style={{ display: 'flex', alignItems: 'baseline', gap: 10, whiteSpace: 'nowrap' }}>
            <span style={{ fontSize: 12, color: 'var(--ink-2)', fontWeight: 600 }}>{c.progress}%</span>
            <span style={{ fontSize: 11, color: 'var(--ink-4)' }}>·</span>
            <span style={{ fontSize: 11, color: 'var(--ink-3)' }}>
              {c.winLabel || 'Win'} <span style={{ color: 'var(--green)', fontWeight: 600 }}>{c.win}%</span>
            </span>
          </span>
        </div>
        <div className="progress">
          <i style={{ width: `${c.progress}%`, background: c.progressColor }} />
        </div>
      </div>

      {/* Footer — single row */}
      <div style={{
        display: 'flex',
        alignItems: 'center',
        paddingTop: 10,
        borderTop: '1px solid var(--line)',
        gap: 10,
        minWidth: 0,
      }}>
        <div style={{ minWidth: 0, flex: 1 }}>
          <div style={{
            fontSize: 12, color: 'var(--ink-2)',
            whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis',
          }}>
            {c.next}
          </div>
          <div style={{
            fontSize: 11, color: 'var(--ink-4)', marginTop: 2,
            whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis',
          }}>
            {c.court}
          </div>
        </div>
        <IconArrowRight size={14} color="var(--ink-3)" />
      </div>
    </div>
  );
}

Object.assign(window, { CasesScreen, CaseCard });
