// App — wires routing, tweaks, frame.

const TWEAK_DEFAULTS = /*EDITMODE-BEGIN*/{
  "cardStyle": "elevated"
}/*EDITMODE-END*/;

function App() {
  const [tab, setTab] = useState('home');
  const [lexQuery, setLexQuery] = useState('');
  const [tweaks, setTweak] = useTweaks(TWEAK_DEFAULTS);

  const goTo = (id) => {
    setLexQuery('');
    setTab(id);
  };
  const goToLexWith = (q) => {
    setLexQuery(q);
    setTab('lex');
  };

  // Apply card style as a body data-attribute so styles.css picks it up
  useEffect(() => {
    document.body.setAttribute('data-cardstyle', tweaks.cardStyle);
  }, [tweaks.cardStyle]);

  const Screen = (() => {
    switch (tab) {
      case 'home':  return <HomeScreen goTo={goTo} goToLexWith={goToLexWith} />;
      case 'cases': return <CasesScreen />;
      case 'lex':   return <LexScreen initialQuery={lexQuery} key={lexQuery || 'empty'} />;
      case 'docs':  return <DocsScreen />;
      case 'intel': return <IntelScreen />;
      default:      return null;
    }
  })();

  return (
    <>
      <PhoneFrame>
        <div className="app">
          <div style={{ flex: 1, display: 'flex', flexDirection: 'column', minHeight: 0 }} key={tab}>
            {Screen}
          </div>
          <BottomNav tab={tab} setTab={goTo} />
        </div>
      </PhoneFrame>

      <TweaksPanel title="Tweaks">
        <TweakSection title="Card style">
          <TweakRadio
            label="Style"
            value={tweaks.cardStyle}
            onChange={(v) => setTweak('cardStyle', v)}
            options={[
              { value: 'flat',     label: 'Flat' },
              { value: 'outlined', label: 'Outlined' },
              { value: 'elevated', label: 'Elevated' },
            ]}
          />
        </TweakSection>
      </TweaksPanel>
    </>
  );
}

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<App />);
