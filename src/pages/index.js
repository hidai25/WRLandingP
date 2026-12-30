import React, { useEffect, useRef } from 'react';
import { resetCookieConsentValue } from 'react-cookie-consent';
import { CHOICE, forgetAnalytics } from '../analytics';
import './home.css';
import badge from '../images/appstore2.svg';
import icon from '../images/game/icon.png';
import coast from '../images/game/coast.png';
import downtown from '../images/game/downtown.png';
import canyon from '../images/game/canyon.png';
import alps from '../images/game/alps.png';
import neon from '../images/game/neon.png';
import poster from '../images/game/poster.jpg';
import garage from '../images/game/garage.png';
import clip from '../videos/wristroad.mp4';

const APP_STORE = 'https://apps.apple.com/app/id6468395372';
const EMAIL = 'wristroad@gmail.com';

const places = [
  { img: coast, time: 'Noon', name: 'Sunset Coast', text: 'Palm trees, blue water and the first trucks to squeeze between.' },
  { img: downtown, time: 'Afternoon', name: 'Downtown', text: 'Low sun between the towers, and a rival who wants to race you.' },
  { img: canyon, time: 'Sunset', name: 'Red Canyon', text: 'Red rock, a burning sky and the police right behind you.' },
  { img: alps, time: 'Dusk', name: 'Alpine Pass', text: 'Snow on both sides as the light goes.' },
  { img: neon, time: 'Night', name: 'Neon City', text: 'The city lights up. Keep going and the road starts over, faster.' },
];

const features = [
  { name: 'Steer with the Crown', text: 'Turn the Digital Crown, tap a side of the screen or swipe to change lanes.' },
  { name: 'Get close, score big', text: 'Leave a lane at the last moment. Chain close calls to push your multiplier up to ×9.' },
  { name: 'Boost', text: 'Fill the bar, hit BOOST and smash straight through traffic.' },
  { name: 'Daily Run', text: 'One try a day, on the same road for everyone. Three new missions every day too.' },
];

const StoreLink = () => (
  <a className="store" href={APP_STORE}>
    <img src={badge} alt="Download on the App Store" width="180" height="60" />
  </a>
);

// Ask again. The fresh page starts without Google Analytics.
const askAgain = () => { resetCookieConsentValue(CHOICE); forgetAnalytics(); window.location.reload(); };

const Home = () => {
  const video = useRef(null);

  // Autoplay needs a muted video, and nobody who asked for less motion gets one that starts by itself.
  useEffect(() => {
    const v = video.current;
    if (!v) return;
    v.muted = true;
    const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (calm) v.controls = true;
    else {
      const started = v.play();
      if (started) started.catch(() => { v.controls = true; });
    }
  }, []);

  return (
    <div className="home">
      <header className="bar">
        <a className="brand" href="#top"><img src={icon} alt="" width="36" height="36" />WristRoad</a>
        <nav aria-label="Main">
          <a href="#road">The road</a>
          <a href="#play">How it plays</a>
          <a href="#cars">Cars</a>
          <a href="#contact">Contact</a>
        </nav>
      </header>

      <main id="top">
        <section className="hero">
          <div className="hero-text">
            <h1>A real 3D race, on your wrist.</h1>
            <p>WristRoad is an arcade racer made for Apple Watch. Slip through traffic from a sunny coast to a neon city, in races that take a minute or two.</p>
            <StoreLink />
            <p className="small">Free. No ads, nothing to buy. For Apple Watch with watchOS 9.4 or later.</p>
          </div>
          <div className="screen">
            <video ref={video} src={clip} poster={poster} loop muted playsInline preload="auto" aria-label="Gameplay of WristRoad: dodging trucks, boosting through traffic, a police chase and a night race" />
          </div>
        </section>

        <section id="road">
          <h2>One road, a whole day</h2>
          <p className="lead">Every race starts at noon and drives into the night.</p>
          <ol className="places">
            {places.map((p) => (
              <li key={p.name}>
                <img src={p.img} alt={`${p.name} in WristRoad`} width="422" height="514" loading="lazy" />
                <span className="time">{p.time}</span>
                <h3>{p.name}</h3>
                <p>{p.text}</p>
              </li>
            ))}
          </ol>
        </section>

        <section id="play">
          <h2>Easy to start, hard to put down</h2>
          <dl className="features">
            {features.map((f) => (
              <div key={f.name}><dt>{f.name}</dt><dd>{f.text}</dd></div>
            ))}
          </dl>
        </section>

        <section id="cars" className="cars">
          <img src={garage} alt="The garage in WristRoad" width="422" height="514" loading="lazy" />
          <div>
            <h2>12 cars, all earned by driving</h2>
            <p>Start in a blue surf car. Work your way to a fire truck, a formula racer and the glowing Cyber GT. Each one handles differently, and you unlock them all with coins from the road.</p>
            <StoreLink />
          </div>
        </section>

        <section id="contact" className="contact">
          <h2>Tell us how it drives</h2>
          <p>Found a bug, or have an idea? Write to <a href={`mailto:${EMAIL}`}>{EMAIL}</a> and tell us which Apple Watch you have.</p>
          <p>For help with the game, see <a href="/support/">Support</a>.</p>
        </section>
      </main>

      <footer>
        <span>© {new Date().getFullYear()} WristRoad</span>
        <a href="/support/">Support</a>
        <a href="/privacy/">Privacy</a>
        <button type="button" onClick={askAgain}>Cookie settings</button>
      </footer>
    </div>
  );
};

export default Home;
