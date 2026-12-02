import { useEffect, useRef, useState } from "react";
import {
  ArrowDown,
  ArrowUpRight,
  ChevronDown,
  Flower2,
  Heart,
  Pause,
  Play,
  Sparkles,
} from "lucide-react";
import {
  birthday,
  giftMessage,
  letter,
  memories,
  reasons,
  secretMessage,
} from "./content.js";

const YOUTUBE_VIDEO_ID = "FIUUyhmco6Y";
const MEMORY_PHOTOS = [
  "/images/memories/memory-01.jpeg",
  "/images/memories/WhatsApp%20Image%202026-12-01%20at%2011.52.28%20PM.jpeg",
];

function FloralMark({ className = "" }) {
  return (
    <span className={`floral-mark ${className}`} aria-hidden="true">
      <Flower2 size={17} strokeWidth={1.2} />
    </span>
  );
}

function YouTubeMusicPlayer() {
  const iframeRef = useRef(null);
  const [playing, setPlaying] = useState(false);
  const [expanded, setExpanded] = useState(false);
  const [ready, setReady] = useState(false);
  const videoUrl = `https://www.youtube.com/embed/${YOUTUBE_VIDEO_ID}?autoplay=0&controls=0&enablejsapi=1&playsinline=1&rel=0&loop=1&playlist=${YOUTUBE_VIDEO_ID}&origin=${encodeURIComponent(window.location.origin)}`;

  function togglePlayback() {
    const nextPlaying = !playing;
    iframeRef.current?.contentWindow?.postMessage(
      JSON.stringify({
        event: "command",
        func: nextPlaying ? "playVideo" : "pauseVideo",
        args: [],
      }),
      "https://www.youtube.com",
    );
    setPlaying(nextPlaying);
  }

  return (
    <aside className={`floating-music-player${expanded ? " is-expanded" : ""}`}>
      <div className="music-player-main">
        <span className="music-player-heart" aria-hidden="true">
          <Heart size={17} strokeWidth={1.4} />
        </span>
        <div className="music-player-title">
          <span>OUR SONG</span>
          <strong>Yeh Fitoor Mera ❤️</strong>
        </div>
        <button
          className="music-play-button"
          type="button"
          onClick={togglePlayback}
          disabled={!ready}
          aria-label={playing ? "Pause Yeh Fitoor Mera" : "Play Yeh Fitoor Mera"}
          title={playing ? "Pause song" : "Play song"}
        >
          {playing ? <Pause size={16} /> : <Play size={16} />}
        </button>
      </div>
      <div className="music-player-footer">
        <span className={`music-player-status${playing ? " is-playing" : ""}`}>
          <span />
          {playing ? "Playing now" : "Ready when you are"}
        </span>
        <button
          className="music-video-toggle"
          type="button"
          onClick={() => setExpanded((value) => !value)}
          aria-expanded={expanded}
        >
          {expanded ? "Close video" : "Watch video"}
          <ChevronDown size={13} className={expanded ? "is-rotated" : ""} />
        </button>
      </div>
      <div
        className="music-video-panel"
        hidden={!expanded}
        aria-hidden={!expanded}
      >
        <div className="music-video-ratio">
          <iframe
            ref={iframeRef}
            src={videoUrl}
            title="Yeh Fitoor Mera on YouTube"
            allow="encrypted-media; picture-in-picture"
            referrerPolicy="strict-origin-when-cross-origin"
            allowFullScreen
            onLoad={() => setReady(true)}
          />
        </div>
      </div>
    </aside>
  );
}

function Intro({ onEnter }) {
  return (
    <main className="intro-screen">
      <div className="intro-grain" aria-hidden="true" />
      <span className="intro-stamp">A birthday keepsake · 2026</span>
      <div className="intro-flower intro-flower-left" aria-hidden="true">
        ✳
      </div>
      <div className="intro-flower intro-flower-right" aria-hidden="true">
        ✿
      </div>
      <div className="intro-card">
        <span className="eyebrow">A little note, just for you</span>
        <div className="intro-heart" aria-hidden="true">
          ♡
        </div>
        <h1>
          A little world
          <br />
          made for you,
          <br />
          <em>{birthday.name}</em> <span className="heading-heart">♡</span>
        </h1>
        <p>Made with all my love, for my favorite person.</p>
        <button className="enter-button" type="button" onClick={onEnter}>
          <span>Enter our little world</span>
          <ArrowUpRight size={17} strokeWidth={1.6} />
        </button>
        <span className="intro-date">December 2 · Your day, your way</span>
      </div>
      <span className="intro-footer">A small world, with so much love</span>
    </main>
  );
}

function FloatingDecor() {
  return (
    <div className="floating-decor" aria-hidden="true">
      <span className="float-heart heart-one">♡</span>
      <span className="float-heart heart-two">♥</span>
      <span className="float-flower flower-one">✿</span>
      <span className="float-flower flower-two">✳</span>
      <span className="float-flower flower-three">✾</span>
      <span className="confetti confetti-one" />
      <span className="confetti confetti-two" />
      <span className="confetti confetti-three" />
      <span className="confetti confetti-four" />
      <span className="confetti confetti-five" />
    </div>
  );
}

function Countdown() {
  const [timeLeft, setTimeLeft] = useState(() => getTimeLeft());

  useEffect(() => {
    const timer = window.setInterval(() => setTimeLeft(getTimeLeft()), 1000);
    return () => window.clearInterval(timer);
  }, []);

  if (timeLeft.isBirthday) {
    return (
      <p className="countdown-message">
        <Sparkles size={14} /> It&apos;s your birthday — let&apos;s celebrate!
      </p>
    );
  }

  if (timeLeft.isPast) {
    return <p className="countdown-message">A day worth celebrating, always ♡</p>;
  }

  return (
    <div className="countdown" aria-label="Countdown to December 2, 2026">
      {[
        ["days", timeLeft.days],
        ["hours", timeLeft.hours],
        ["mins", timeLeft.minutes],
        ["secs", timeLeft.seconds],
      ].map(([label, value]) => (
        <span className="countdown-unit" key={label}>
          <strong>{String(value).padStart(2, "0")}</strong>
          <small>{label}</small>
        </span>
      ))}
    </div>
  );
}

function getTimeLeft() {
  const now = new Date();
  const target = new Date(2026, 11, 2);
  const nextBirthday = new Date(target);
  if (now > new Date(target.getFullYear(), target.getMonth(), target.getDate(), 23, 59, 59)) {
    nextBirthday.setFullYear(nextBirthday.getFullYear() + 1);
  }
  const difference = nextBirthday.getTime() - now.getTime();
  const totalSeconds = Math.max(0, Math.floor(difference / 1000));

  return {
    days: Math.floor(totalSeconds / 86400),
    hours: Math.floor((totalSeconds % 86400) / 3600),
    minutes: Math.floor((totalSeconds % 3600) / 60),
    seconds: totalSeconds % 60,
    isBirthday:
      now.getMonth() === 11 &&
      now.getDate() === 2 &&
      now.getFullYear() === 2026,
    isPast: now > new Date(2026, 11, 2, 23, 59, 59),
  };
}

function BirthdaySection() {
  return (
    <section className="birthday-section section-wrap" id="birthday">
      <div className="birthday-copy">
        <span className="eyebrow">The day the world got luckier</span>
        <h2>
          Happy birthday,
          <br />
          <em>{birthday.name}</em>
          <span className="heading-heart"> ♡</span>
        </h2>
        <p className="birthday-intro">
          Today is a little more golden, a little more lovely, and entirely
          yours. I hope you feel as special as you make every day feel to me.
        </p>
        <div className="date-pill">
          <Sparkles size={14} strokeWidth={1.5} />
          <span>{birthday.date}</span>
        </div>
        <p className="countdown-label">Counting down to your very special day</p>
        <Countdown />
      </div>
      <div className="cake-scene" aria-label="An illustrated birthday cake">
        <div className="cake-sparkle sparkle-a">✦</div>
        <div className="cake-sparkle sparkle-b">✧</div>
        <div className="cake-sparkle sparkle-c">✦</div>
        <div className="cake-plate" />
        <div className="cake-body">
          <div className="cake-icing">
            <span />
            <span />
            <span />
            <span />
            <span />
          </div>
          <div className="cake-detail cake-detail-one" />
          <div className="cake-detail cake-detail-two" />
          <div className="cake-detail cake-detail-three" />
          <div className="cake-flower cake-flower-one">✿</div>
          <div className="cake-flower cake-flower-two">✿</div>
        </div>
        <div className="candle candle-one">
          <span className="flame" />
        </div>
        <div className="candle candle-two">
          <span className="flame" />
        </div>
        <div className="candle candle-three">
          <span className="flame" />
        </div>
        <p className="cake-caption">A little sweetness, for my sweetest</p>
      </div>
    </section>
  );
}

function MemoriesSection() {
  return (
    <section className="memories-section section-wrap" id="memories">
      <div className="section-heading">
        <span className="eyebrow">Little moments, kept forever</span>
        <h2>Our <em>memories</em></h2>
        <p>Two little frames, holding moments that feel like us.</p>
      </div>
      <div className="memory-grid">
        {memories.map((memory, index) => (
          <figure
            className={`memory-card memory-card-${index + 1}`}
            key={memory.caption}
          >
            <div className="polaroid-photo">
              <img
                src={MEMORY_PHOTOS[index]}
                alt={memory.alt}
                loading="lazy"
                onError={(event) => {
                  event.currentTarget.style.display = "none";
                }}
              />
              <div className={`photo-placeholder photo-placeholder-${index + 1}`}>
                <span className="placeholder-sun">✳</span>
                <span className="placeholder-hint">your photo goes here</span>
                <span className="placeholder-number">0{index + 1}</span>
              </div>
            </div>
            <figcaption>
              <strong>{memory.caption}</strong>
              {memory.note && <span>{memory.note}</span>}
            </figcaption>
            <span className="photo-tape" aria-hidden="true" />
          </figure>
        ))}
      </div>
      <p className="memory-footnote">
        <Heart size={13} strokeWidth={1.4} /> Two little moments, kept close
      </p>
    </section>
  );
}

function ReasonsSection() {
  const [flipped, setFlipped] = useState([]);

  function toggleCard(index) {
    setFlipped((current) =>
      current.includes(index)
        ? current.filter((card) => card !== index)
        : [...current, index],
    );
  }

  return (
    <section className="reasons-section section-wrap" id="reasons">
      <div className="section-heading">
        <span className="eyebrow">A few of a million</span>
        <h2>Reasons I <em>love you</em></h2>
        <p>Tap a little note to turn it over ♡</p>
      </div>
      <div className="reasons-grid">
        {reasons.map((reason, index) => {
          const isFlipped = flipped.includes(index);
          return (
            <button
              className={`reason-card reason-card-${index + 1}${isFlipped ? " is-flipped" : ""}`}
              key={reason}
              type="button"
              onClick={() => toggleCard(index)}
              aria-pressed={isFlipped}
            >
              <span className="reason-card-inner">
                <span className="reason-front" aria-hidden={isFlipped}>
                  <span className="reason-number">0{index + 1}</span>
                  <Heart size={23} strokeWidth={1.1} />
                  <span className="reason-tap">tap to unfold</span>
                </span>
                <span className="reason-back" aria-hidden={!isFlipped}>
                  <span className="reason-back-heart">♡</span>
                  <span>{reason}</span>
                </span>
              </span>
            </button>
          );
        })}
      </div>
    </section>
  );
}

function LetterSection() {
  return (
    <section className="letter-section section-wrap" id="letter">
      <div className="letter-side-note" aria-hidden="true">
        written with love
      </div>
      <article className="letter-paper">
        <div className="letter-flower letter-flower-top" aria-hidden="true">
          ✿
        </div>
        <span className="eyebrow">A little something from my heart</span>
        <h2>A letter for <em>you</em></h2>
        <div className="letter-rule">
          <span />
          <Heart size={13} strokeWidth={1.2} />
          <span />
        </div>
        <p className="letter-greeting">{letter.greeting}</p>
        {letter.paragraphs.map((paragraph, index) => (
          <p className="letter-paragraph" key={index}>
            {paragraph}
          </p>
        ))}
        <p className="letter-signoff">{letter.signoff},</p>
        <p className="letter-signature">{letter.signature}</p>
        <div className="letter-flower letter-flower-bottom" aria-hidden="true">
          ✾
        </div>
      </article>
    </section>
  );
}

function GiftSection() {
  const [opened, setOpened] = useState(false);

  return (
    <section className="gift-section section-wrap" id="gift">
      <div className="section-heading">
        <span className="eyebrow">A tiny surprise, wrapped in love</span>
        <h2>Something <em>for you</em></h2>
        <p>There's a little something waiting. Go on, open it.</p>
      </div>
      <div className={`gift-stage${opened ? " gift-opened" : ""}`}>
        <div className="gift-glow" aria-hidden="true" />
        <div className="gift-box" aria-hidden="true">
          <div className="gift-lid">
            <span className="gift-bow gift-bow-left" />
            <span className="gift-bow gift-bow-right" />
            <span className="gift-bow-knot" />
          </div>
          <div className="gift-base">
            <span className="gift-ribbon" />
            <span className="gift-heart">♡</span>
          </div>
        </div>
        <button
          className="gift-open-button"
          type="button"
          onClick={() => setOpened((value) => !value)}
          aria-expanded={opened}
        >
          {opened ? "Tuck it away" : "Open your little gift"}
          <ArrowDown size={15} />
        </button>
        <div
          className={`gift-message${opened ? " is-visible" : ""}`}
          aria-live="polite"
          aria-hidden={!opened}
        >
          <Sparkles size={17} strokeWidth={1.3} />
          <p>{giftMessage}</p>
          <span>with all my love</span>
        </div>
      </div>
    </section>
  );
}

function SecretSection() {
  const [revealed, setRevealed] = useState(false);

  return (
    <section className="secret-section section-wrap" id="secret">
      <span className="eyebrow">Psst... this one's just for you</span>
      <h2>A little <em>secret</em></h2>
      <p>There's something I tucked away for my favorite person.</p>
      <button
        className={`secret-heart${revealed ? " secret-revealed" : ""}`}
        type="button"
        onClick={() => setRevealed((value) => !value)}
        aria-label={revealed ? "Hide the secret message" : "Reveal the secret message"}
        aria-expanded={revealed}
      >
        <Heart size={37} strokeWidth={1.1} fill={revealed ? "currentColor" : "none"} />
        <span>{revealed ? "♡" : "tap me"}</span>
      </button>
      <p
        className={`secret-message${revealed ? " is-visible" : ""}`}
        aria-live="polite"
        aria-hidden={!revealed}
      >
        {secretMessage}
      </p>
    </section>
  );
}

function MainPage() {
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const updateTop = () => setShowTop(window.scrollY > 560);
    window.addEventListener("scroll", updateTop, { passive: true });
    updateTop();
    return () => window.removeEventListener("scroll", updateTop);
  }, []);

  return (
    <div className="site-shell">
      <FloatingDecor />
      <header className="site-header">
        <a className="brand-mark" href="#top" aria-label="Back to the top">
          <span>for</span> {birthday.name} <span className="brand-heart">♡</span>
        </a>
        <nav className="desktop-nav" aria-label="Main navigation">
          <a href="#memories">Memories</a>
          <a href="#reasons">Love notes</a>
          <a href="#letter">The letter</a>
          <a href="#gift">Surprise</a>
        </nav>
      </header>

      <main id="top">
        <section className="hero-section">
          <div className="hero-copy">
            <span className="eyebrow hero-eyebrow">
              <span className="eyebrow-line" /> December 2, 2026
            </span>
            <h1>
              Today, the whole
              <br />
              world feels like <em>you.</em>
            </h1>
            <p>
              A little corner of the universe, made with love for the person
              who makes mine feel like home.
            </p>
            <a className="hero-link" href="#birthday">
              Come celebrate <ArrowDown size={15} strokeWidth={1.5} />
            </a>
          </div>
          <div className="hero-art" aria-hidden="true">
            <div className="hero-art-sun" />
            <div className="hero-flower hero-flower-one">✿</div>
            <div className="hero-flower hero-flower-two">✾</div>
            <div className="hero-flower hero-flower-three">✳</div>
            <div className="hero-arch">
              <div className="hero-arch-inner">
                <span className="arch-script">for you</span>
                <span className="arch-heart">♡</span>
                <span className="arch-caption">my favorite person</span>
              </div>
            </div>
            <div className="hero-orbit orbit-one" />
            <div className="hero-orbit orbit-two" />
            <span className="hero-art-star star-one">✦</span>
            <span className="hero-art-star star-two">✧</span>
            <span className="hero-art-star star-three">·</span>
          </div>
          <a className="hero-scroll" href="#birthday">
            <span>scroll a little</span>
            <ChevronDown size={15} />
          </a>
        </section>

        <BirthdaySection />
        <MemoriesSection />
        <ReasonsSection />
        <LetterSection />
        <GiftSection />
        <SecretSection />
      </main>

      <footer className="site-footer">
        <FloralMark />
        <p>Made for you, Putta</p>
        <span>Today, tomorrow, and all the days after ♡</span>
        <a href="#top" className="footer-top-link">
          Back to the beginning ↑
        </a>
        <div className="footer-ornament" aria-hidden="true">
          <span>✿</span> <span>♡</span> <span>✾</span>
        </div>
      </footer>

      <a
        className={`back-to-top${showTop ? " is-visible" : ""}`}
        href="#top"
        aria-label="Back to top"
        tabIndex={showTop ? 0 : -1}
      >
        ↑
      </a>
    </div>
  );
}

export default function App() {
  const [entered, setEntered] = useState(false);

  function enterWorld() {
    setEntered(true);
    window.setTimeout(() => {
      document.getElementById("top")?.scrollIntoView({ behavior: "smooth" });
    }, 80);
  }

  return (
    <>
      {entered ? <MainPage /> : <Intro onEnter={enterWorld} />}
      <YouTubeMusicPlayer />
    </>
  );
}
