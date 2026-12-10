import { useEffect, useRef } from "react";
import Link from "next/link";
import { topics } from "../data/topics";

function Home() {
  const scene = useRef(null);
  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0;
    const update = () => {
      frame = 0;
      if (scene.current) scene.current.style.setProperty("--scroll", `${reduced.matches ? 0 : Math.min(window.scrollY, window.innerHeight)}px`);
    };
    const schedule = () => { if (!frame) frame = requestAnimationFrame(update); };
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    reduced.addEventListener("change", schedule);
    update();
    return () => {
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      reduced.removeEventListener("change", schedule);
      cancelAnimationFrame(frame);
    };
  }, []);
  return (
    <main className="landing home-parallax" ref={scene}>
      <div className="scenery" aria-hidden="true">
        <div className="landscape" />
        <div className="sun" />
        <svg className="ridge" viewBox="0 0 1440 400" preserveAspectRatio="none"><path fill="#25262c" d="M0 230 180 130 340 245 540 90 760 250 980 145 1200 260 1440 110V400H0Z" /></svg>
        <svg className="foreground" viewBox="0 0 1440 300" preserveAspectRatio="none"><path fill="#101116" d="M0 160Q180 80 360 200T720 210T1080 150T1440 130V300H0Z"/><path fill="#101116" d="M1120 300V90H1135V300M1300 300V90H1315V300M1090 85H1345V100H1090ZM1100 125H1335V137H1100Z"/></svg>
      </div>
      <div className="hero"><p>日本文化</p><a href="#explorar">Explore o Japão ↓</a></div>
      <section className="panel" id="explorar">
        <span className="status">Em breve</span>

        <h1>
          GanryuTab{" "}
          <a href="https://github.com/bnohandz" target="_blank" id="autor" rel="noopener noreferrer">
            <span>by BruNo</span>
          </a>
        </h1>

        <h2>
          Estamos preparando um espaço dedicado às histórias, curiosidades e
          tradições que marcaram séculos da cultura japonesa.
        </h2>

        <section className="topics">
          {topics.map((topic) => (
            <Link
              key={topic.slug}
              className="topic-link"
              href={`/topicos/${topic.slug}`}
            >
              {topic.title}
            </Link>
          ))}
        </section>
      </section>
      <style jsx>{`
        .home-parallax { position: relative; isolation: isolate; display: flex; flex-direction: column; align-items: center; height: auto; min-height: 100svh; padding: 0 14px 12vh; overflow: clip; --scroll: 0px; }
        .scenery { position: fixed; inset: 0; z-index: -1; pointer-events: none; overflow: hidden; background: #17171d; }
        .landscape { position: absolute; inset: -20% 0; background: linear-gradient(#10111666,#101116bb), url("/background.png") center/cover; transform: translateY(calc(var(--scroll) * -0.12)); }
        .sun { position: absolute; top: 12%; right: 18%; width: clamp(80px,15vw,200px); aspect-ratio: 1; border-radius: 50%; background: #ca4d2f; opacity: .65; transform: translateY(calc(var(--scroll) * -0.2)); }
        .ridge,.foreground { position: absolute; bottom: -12%; width: 100%; height: 45%; opacity: .75; }
        .ridge { transform: translateY(calc(var(--scroll) * -0.32)); }
        .foreground { height: 32%; transform: translateY(calc(var(--scroll) * -0.55)); }
        .hero { min-height: 75svh; display: grid; align-content: center; justify-items: center; gap: 20px; text-align: center; }
        .hero p { margin: 0; font-size: clamp(2.5rem,9vw,7rem); letter-spacing: .12em; text-shadow: 0 3px 24px #000; }
        .hero a { color: #ffe8c9; text-decoration: none; background: #101116bb; padding: 12px 20px; border: 1px solid #ffffff55; border-radius: 24px; }
        .panel { scroll-margin-top: 24px; }
        @media (max-width: 600px) { .hero { min-height: 65svh; } .ridge,.foreground { width: 150%; } }
        @media (prefers-reduced-motion: reduce) { .landscape,.sun,.ridge,.foreground { transform: none; } .home-parallax :global(.panel), .home-parallax :global(.topic-link), .home-parallax :global(#autor) { animation: none; opacity: 1; transform: none; } }
      `}</style>
    </main>
  );
}

export default Home;
