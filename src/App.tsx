import { useState } from 'react';

type SetupMode = 'embedded' | 'oauth';

export default function App() {
  const [mode, setMode] = useState<SetupMode>('embedded');
  const [notice, setNotice] = useState('');

  function beginSetup() {
    setNotice(
      'Setup is not connected yet. Add your Meta app configuration and a trusted token-exchange service; never put the app secret in this desktop app.',
    );
  }

  return (
    <main className="shell">
      <header className="topbar">
        <div className="brand-mark" aria-hidden="true">W</div>
        <div>
          <p className="eyebrow">DESKTOP SETUP</p>
          <h1>WhatsApp Business</h1>
        </div>
        <span className="status"><i /> Not connected</span>
      </header>

      <section className="intro">
        <p className="eyebrow">ACCOUNT ONBOARDING</p>
        <h2>Connect your business account</h2>
        <p>Choose an official Meta authorization flow to get started. This app is a starter scaffold; no credentials are collected or saved yet.</p>
      </section>

      <section className="options" aria-label="Authorization flow">
        <button className={`option ${mode === 'embedded' ? 'selected' : ''}`} onClick={() => setMode('embedded')}>
          <span className="option-icon">↗</span>
          <span className="option-copy"><strong>Embedded Signup</strong><small>Recommended · onboard a WhatsApp Business account</small></span>
          <span className="radio" aria-hidden="true" />
        </button>
        <button className={`option ${mode === 'oauth' ? 'selected' : ''}`} onClick={() => setMode('oauth')}>
          <span className="option-icon">⌘</span>
          <span className="option-copy"><strong>Standard Meta OAuth</strong><small>Authorize an app using your configured Meta Login flow</small></span>
          <span className="radio" aria-hidden="true" />
        </button>
      </section>

      <button className="primary" onClick={beginSetup}>Continue with {mode === 'embedded' ? 'Embedded Signup' : 'Meta OAuth'} <span aria-hidden="true">→</span></button>
      {notice && <p className="notice" role="status">{notice}</p>}

      <section className="security">
        <span className="lock" aria-hidden="true">⌑</span>
        <div><strong>Security first</strong><p>Authorization and token storage must be completed using Meta-approved flows. Keep app secrets on a trusted backend, not in the desktop bundle.</p></div>
      </section>
      <footer>Uses official Meta / WhatsApp Business Platform onboarding · No WhatsApp Web session capture</footer>
    </main>
  );
}
