// Documents — fixes the Quick Draft overflow by giving it a proper horizontal
// rail with explicit card heights, instead of cramped 2-col grid that was
// getting clipped.

const DOCS_TABS = ['All', 'Contracts', 'Court filings', 'Demand letters'];

const PENDING_REVIEW = [
  {
    title: 'Kariuki Holdings — Service Agreement',
    type: 'Contract', pages: 24, modified: '2h ago',
    format: 'PDF',
    tag: { label: '3 risks', tone: 'red' },
    Icon: IconFile, accent: 'amber',
  },
  {
    title: 'Mwenda v. Apex — Memorandum of Appeal',
    type: 'Court filing', pages: 8, modified: 'AI-drafted',
    format: 'DOCX',
    tag: { label: 'Draft', tone: 'amber' },
    Icon: IconGavel, accent: 'blue',
  },
];

const RECENT_DOCS = [
  {
    title: 'Njoroge Estate — Settlement Agreement',
    type: 'Agreement', pages: 12, modified: 'Yesterday',
    format: 'PDF',
    tag: { label: 'Signed', tone: 'green' },
    Icon: IconShield, accent: 'green',
  },
  {
    title: 'Demand Letter — Wanjiru Enterprises',
    type: 'Letter', pages: 3, modified: '3 days ago',
    format: 'PDF',
    tag: { label: 'Sent', tone: 'blue' },
    Icon: IconEdit, accent: 'blue',
  },
];

const QUICK_DRAFT = [
  { label: 'Contract',      Icon: IconDoc,      desc: 'AI-assisted', color: '#5fc28a' },
  { label: 'Demand letter', Icon: IconEdit,     desc: 'AI-assisted', color: '#e9b949' },
  { label: 'Affidavit',     Icon: IconScale,    desc: 'Template',    color: '#6aa9ef' },
  { label: 'Court filing',  Icon: IconBuilding, desc: 'AI-assisted', color: '#b48cff' },
  { label: 'Memorandum',    Icon: IconQuote,    desc: 'Template',    color: '#ef6a6a' },
];

function DocsScreen() {
  const [filter, setFilter] = useState('All');

  return (
    <div className="scroll fade-up" data-screen-label="Documents">
      <div className="page-header">
        <div style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'flex-end',
          marginBottom: 12,
        }}>
          <div>
            <div className="display" style={{ fontSize: 30 }}>Documents</div>
            <div style={{ fontSize: 12, color: 'var(--ink-3)', marginTop: 4 }}>
              312 files · <span style={{ color: 'var(--amber-2)' }}>14 pending review</span>
            </div>
          </div>
          <button className="btn icon" aria-label="New document">
            <IconUpload size={18} />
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
            placeholder="Search documents…"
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
          {DOCS_TABS.map((t) => (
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

      {/* QUICK DRAFT — moved up + horizontal rail with explicit heights */}
      <div className="section-title">
        <span className="eyebrow">Quick draft</span>
        <span style={{ fontSize: 12, color: 'var(--ink-3)' }}>Tap to start</span>
      </div>
      <div style={{
        display: 'flex',
        gap: 10,
        overflowX: 'auto',
        padding: '0 20px 4px',
        scrollbarWidth: 'none',
      }}>
        {QUICK_DRAFT.map((q) => (
          <button
            key={q.label}
            className="card"
            style={{
              flexShrink: 0,
              width: 124,
              minHeight: 116,
              padding: 14,
              display: 'flex',
              flexDirection: 'column',
              gap: 10,
              cursor: 'pointer',
              fontFamily: 'inherit',
              color: 'inherit',
              textAlign: 'left',
              alignItems: 'flex-start',
            }}
          >
            <div style={{
              width: 32, height: 32, borderRadius: 9,
              background: `${q.color}1f`,
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              flexShrink: 0,
            }}>
              <q.Icon size={16} color={q.color} stroke={1.8} />
            </div>
            <div style={{ minWidth: 0 }}>
              <div style={{ fontSize: 13, fontWeight: 600, lineHeight: 1.2, whiteSpace: 'nowrap' }}>{q.label}</div>
              <div style={{ fontSize: 11, color: 'var(--ink-3)', marginTop: 2, whiteSpace: 'nowrap' }}>{q.desc}</div>
            </div>
          </button>
        ))}
      </div>

      {/* PENDING REVIEW */}
      <div className="section-title">
        <span className="eyebrow">Pending review</span>
        <span className="chip amber" style={{ padding: '2px 8px', fontSize: 10.5 }}>
          {PENDING_REVIEW.length} items
        </span>
      </div>
      <div style={{ padding: '0 20px', display: 'flex', flexDirection: 'column', gap: 10 }}>
        {PENDING_REVIEW.map((d, i) => <DocRow key={i} d={d} pending />)}
      </div>

      {/* RECENT */}
      <div className="section-title">
        <span className="eyebrow">Recent</span>
        <button style={{
          background: 'transparent', border: 'none',
          fontSize: 12, color: 'var(--ink-2)', cursor: 'pointer',
          fontFamily: 'inherit',
        }}>
          See all
        </button>
      </div>
      <div style={{ padding: '0 20px 32px', display: 'flex', flexDirection: 'column', gap: 10 }}>
        {RECENT_DOCS.map((d, i) => <DocRow key={i} d={d} />)}
      </div>
    </div>
  );
}

function DocRow({ d, pending = false }) {
  const accentMap = {
    amber: { bg: 'rgba(233,185,73,0.12)', fg: '#e9b949' },
    blue:  { bg: 'rgba(106,169,239,0.12)', fg: '#6aa9ef' },
    green: { bg: 'rgba(95,194,138,0.12)', fg: '#5fc28a' },
    violet:{ bg: 'rgba(180,140,255,0.12)', fg: '#b48cff' },
  };
  const a = accentMap[d.accent] || accentMap.amber;

  return (
    <div className="card" style={{
      padding: 14,
      display: 'flex',
      alignItems: 'center',
      gap: 14,
    }}>
      <div style={{
        width: 42, height: 50, borderRadius: 8,
        background: a.bg,
        display: 'flex', flexDirection: 'column',
        alignItems: 'center', justifyContent: 'center',
        flexShrink: 0,
        gap: 2,
      }}>
        <d.Icon size={18} color={a.fg} stroke={1.8} />
        <span style={{
          fontSize: 8, fontWeight: 700,
          color: a.fg, letterSpacing: 0.06,
        }}>
          {d.format}
        </span>
      </div>
      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{
          fontSize: 14, fontWeight: 500,
          lineHeight: 1.3,
          whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis',
          marginBottom: 3,
        }}>
          {d.title}
        </div>
        <div style={{ fontSize: 11.5, color: 'var(--ink-3)' }}>
          {d.type} · {d.pages} pages · {d.modified}
        </div>
      </div>
      <div style={{ flexShrink: 0, display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: 6 }}>
        <span className={`chip ${d.tag.tone}`} style={{ padding: '2px 8px', fontSize: 10.5 }}>
          {d.tag.label}
        </span>
      </div>
    </div>
  );
}

Object.assign(window, { DocsScreen });
