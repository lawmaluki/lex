// Shared chrome — status bar, bottom nav, gesture bar (dark, custom).
// We don't use the starter's AppBar / status bar because our app needs a fully
// custom dark feel.

const { useState, useEffect, useRef, useMemo } = React;

// Status bar (dark)
function StatusBar() {
  return (
    <div style={{
      height: 28,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      padding: '0 18px',
      position: 'relative',
      color: '#f4f1ea',
      fontFamily: 'Inter, system-ui',
      fontSize: 13,
      fontWeight: 600,
      letterSpacing: 0.2,
      flexShrink: 0,
    }}>
      <span>9:41</span>
      <div style={{
        position: 'absolute', left: '50%', top: 6, transform: 'translateX(-50%)',
        width: 18, height: 18, borderRadius: 100, background: '#000',
      }} />
      <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
        {/* signal */}
        <svg width="14" height="10" viewBox="0 0 14 10" fill="#f4f1ea">
          <rect x="0" y="6" width="2" height="4" rx="0.5"/>
          <rect x="4" y="4" width="2" height="6" rx="0.5"/>
          <rect x="8" y="2" width="2" height="8" rx="0.5"/>
          <rect x="12" y="0" width="2" height="10" rx="0.5"/>
        </svg>
        {/* wifi */}
        <svg width="14" height="10" viewBox="0 0 14 10" fill="none" stroke="#f4f1ea" strokeWidth="1.5">
          <path d="M1 4a9 9 0 0 1 12 0" strokeLinecap="round"/>
          <path d="M3.5 6a5.5 5.5 0 0 1 7 0" strokeLinecap="round"/>
          <circle cx="7" cy="8.5" r="1" fill="#f4f1ea" stroke="none"/>
        </svg>
        {/* battery */}
        <svg width="22" height="11" viewBox="0 0 22 11">
          <rect x="0.5" y="0.5" width="18" height="10" rx="2" fill="none" stroke="#f4f1ea" strokeOpacity="0.5"/>
          <rect x="2" y="2" width="14" height="7" rx="1" fill="#f4f1ea"/>
          <rect x="19.5" y="3.5" width="2" height="4" rx="1" fill="#f4f1ea" fillOpacity="0.5"/>
        </svg>
      </div>
    </div>
  );
}

// Gesture nav pill
function GestureBar() {
  return (
    <div style={{
      height: 22,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      flexShrink: 0,
      background: 'var(--bg)',
    }}>
      <div style={{
        width: 124, height: 4, borderRadius: 2,
        background: '#f4f1ea', opacity: 0.7,
      }} />
    </div>
  );
}

const NAV_TABS = [
  { id: 'home',    label: 'Home',     Icon: IconHome },
  { id: 'cases',   label: 'Cases',    Icon: IconBriefcase },
  { id: 'lex',     label: 'Lex',      Icon: IconSparkle },
  { id: 'docs',    label: 'Docs',     Icon: IconDoc },
  { id: 'intel',   label: 'Insights', Icon: IconChart },
];

function BottomNav({ tab, setTab }) {
  return (
    <nav className="bottom-nav" style={{ flexShrink: 0 }}>
      {NAV_TABS.map(({ id, label, Icon: I }) => {
        const active = tab === id;
        const isLex = id === 'lex';
        return (
          <button
            key={id}
            className={`nav-item ${active ? 'active' : ''}`}
            onClick={() => setTab(id)}
            aria-label={label}
            data-comment-anchor={`nav-${id}`}
          >
            {isLex ? (
              <div style={{
                width: 36, height: 22,
                borderRadius: 999,
                background: active ? 'var(--amber)' : 'var(--surface-3)',
                color: active ? '#1a1408' : 'var(--ink-2)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                transition: 'background 0.15s, color 0.15s',
              }}>
                <I size={16} stroke={2} />
              </div>
            ) : (
              <I size={22} color={active ? 'var(--amber)' : 'var(--ink-3)'} />
            )}
            <span>{label}</span>
            <span className="ind" />
          </button>
        );
      })}
    </nav>
  );
}

// Android phone frame, dark, no top app bar
function PhoneFrame({ children, dark = true }) {
  return (
    <div style={{
      width: 412,
      height: 892,
      borderRadius: 44,
      padding: 10,
      background: 'linear-gradient(180deg, #2a2a2e, #1a1a1e)',
      boxShadow: '0 40px 90px rgba(0,0,0,0.55), inset 0 0 0 1px rgba(255,255,255,0.06)',
      position: 'relative',
    }}>
      <div style={{
        width: '100%', height: '100%',
        borderRadius: 36,
        overflow: 'hidden',
        background: 'var(--bg)',
        display: 'flex',
        flexDirection: 'column',
      }}>
        <StatusBar />
        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', minHeight: 0 }}>
          {children}
        </div>
        <GestureBar />
      </div>
    </div>
  );
}

Object.assign(window, { StatusBar, GestureBar, BottomNav, PhoneFrame, NAV_TABS });
