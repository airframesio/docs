import React from 'react';
import Link from '@docusaurus/Link';
import Icon from '../Icon';
import { MODES, FEED_LABELS } from '../../data/modes';
import { PRODUCTS } from '../../data/products';
import styles from './Home.module.css';

const INSTALL = 'curl -sSL https://install.airframes.sh/installer | bash';

export function Hero() {
  return (
    <header className={styles.hero}>
      <div className={styles.heroGrid}>
        <div className={styles.heroCopy}>
          <span className={styles.eyebrow}>Airframes documentation</span>
          <h1 className={styles.heroTitle}>
            Hear the sky.
            <br />
            <span>Feed the network.</span>
          </h1>
          <p className={styles.heroLead}>
            Airframes collects what aircraft, ships, balloons and controllers send over the air,
            from volunteer receivers around the world, and turns it into flights, messages, audio
            and data anyone can explore. These docs cover every way to feed it and everything you
            can do with it.
          </p>
          <div className={styles.heroButtons}>
            <Link className={styles.btnPrimary} to="/docs/getting_started">
              Start feeding
              <Icon name="arrow" size={18} />
            </Link>
            <Link className={styles.btnGhost} to="/docs/intro">
              What is Airframes?
            </Link>
          </div>
        </div>
        <div className={styles.terminal} aria-label="Installer example">
          <div className={styles.terminalBar}>
            <i />
            <i />
            <i />
            <span>your receiver</span>
          </div>
          <pre className={styles.terminalBody}>
            <code>
              <span className={styles.prompt}>$ </span>
              {INSTALL}
              {'\n\n'}
              <span className={styles.dim}>Found 3 SDRs:</span>
              {'\n'}
              {'  rtl-sdr 00000001  →  '}
              <span className={styles.ok}>ACARS</span>
              {'  8 channels\n'}
              {'  rtl-sdr 00000002  →  '}
              <span className={styles.ok}>VDL2</span>
              {'   4 channels\n'}
              {'  airspy  a74068c8  →  '}
              <span className={styles.ok}>ATC</span>
              {'    6 airband channels\n\n'}
              <span className={styles.ok}>✓</span>
              {' Signed in as station '}
              <span className={styles.accent}>KSMF-WEST</span>
              {'\n'}
              <span className={styles.ok}>✓</span>
              {' xng running, feeding Airframes'}
            </code>
          </pre>
        </div>
      </div>
    </header>
  );
}

const PATHS = [
  {
    icon: 'disk',
    title: 'Airwaves OS',
    tag: 'Easiest',
    text: 'Flash an image to an SD card or mini PC. A web page walks you through radios, location and what to feed.',
    to: '/docs/aros/introduction',
  },
  {
    icon: 'terminal',
    title: 'One-line installer',
    tag: 'Any Linux box',
    text: 'Run one command on a Pi or PC you already have. It installs xng, signs you in and gives every SDR a job.',
    to: '/docs/feeding/installer',
  },
  {
    icon: 'chip',
    title: 'xng by hand',
    tag: 'Full control',
    text: 'One decoder for every mode. Write a station file, share radios between modes, feed over QUIC.',
    to: '/docs/xng',
  },
  {
    icon: 'antenna',
    title: 'Your own decoders',
    tag: 'Alternatives',
    text: 'Already run acarsdec, dumpvdl2, dumphfdl, JAERO, AIS-catcher or auto_rx? Point them at Airframes.',
    to: '/docs/feeding/ingest',
  },
];

export function Paths() {
  return (
    <section className={styles.section}>
      <div className={styles.sectionHead}>
        <h2>Four ways to start feeding</h2>
        <p>New to xng? <Link to="/docs/xng/examples">Try a local example</Link>. Already running a decoder?{' '}
          <Link to="/docs/xng/migrate">Convert a command or keep your existing feed</Link>.</p>
      </div>
      <div className={styles.pathGrid}>
        {PATHS.map((p) => (
          <Link key={p.title} to={p.to} className={styles.pathCard}>
            <span className={styles.iconTile}>
              <Icon name={p.icon} />
            </span>
            <span className={styles.pathTag}>{p.tag}</span>
            <strong>{p.title}</strong>
            <span>{p.text}</span>
          </Link>
        ))}
      </div>
    </section>
  );
}

/** The mode cards, also used on the Feeding by mode page. */
export function ModeGrid() {
  return (
    <div className={styles.modeGrid}>
      {MODES.map((m) => (
        <Link key={m.id} to={m.link} className={styles.modeCard} data-feed={m.feed}>
          <div className={styles.modeTop}>
            <span className={styles.iconTile}>
              <Icon name={m.icon} size={20} />
            </span>
            <span className={styles.feedBadge} data-feed={m.feed}>
              {FEED_LABELS[m.feed]}
            </span>
          </div>
          <strong>{m.name}</strong>
          <span className={styles.band}>{m.band}</span>
          <span className={styles.modeBlurb}>{m.blurb}</span>
          <span className={styles.tools}>
            {m.tools.map((t) => (
              <em key={t}>{t}</em>
            ))}
          </span>
        </Link>
      ))}
    </div>
  );
}

export function Modes() {
  return (
    <section className={styles.section}>
      <div className={styles.sectionHead}>
        <h2>Every mode, with or without xng</h2>
        <p>
          Each guide explains why the mode matters, what hardware it needs, and how to feed it with
          xng or with the established decoder for that mode.
        </p>
      </div>
      <ModeGrid />
    </section>
  );
}

export function Products() {
  return (
    <section className={styles.section}>
      <div className={styles.sectionHead}>
        <h2>The platform</h2>
        <p>What the network's data powers, and where to find it.</p>
      </div>
      <div className={styles.productGrid}>
        {PRODUCTS.map((p) => (
          <div key={p.name} className={styles.productCard}>
            <span className={styles.iconTile}>
              <Icon name={p.icon} />
            </span>
            <strong>{p.name}</strong>
            <span>{p.blurb}</span>
            <span className={styles.productLinks}>
              {p.docs && <Link to={p.docs}>Docs</Link>}
              <Link to={p.href}>{p.href.startsWith('/') ? 'Reference' : 'Open'} →</Link>
            </span>
          </div>
        ))}
      </div>
    </section>
  );
}

export function Community() {
  return (
    <section className={styles.section}>
      <div className={styles.cta}>
        <div>
          <h2>Built with the community</h2>
          <p>
            Airframes is run with and for the people who feed it. Ask questions, share your setup
            and tell us what to build next on Discord.
          </p>
        </div>
        <div className={styles.ctaButtons}>
          <Link className={styles.btnPrimary} to="https://discord.gg/airframes">
            Join the Discord
          </Link>
          <Link className={styles.btnGhost} to="/docs/troubleshooting">
            Troubleshooting
          </Link>
        </div>
      </div>
    </section>
  );
}
