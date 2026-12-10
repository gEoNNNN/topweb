import Image from "next/image";
import TiltedGridHero from "../components/ui/tilted-grid-hero";

const SITES = [1, 2, 3, 4, 5, 6, 7].map((n) => ({
  src: `/img/site${n}.png`,
  alt: "",
}));

export default function Home() {
  return (
    <>
      <a className="skip" href="#main">
        Skip to content
      </a>

      <main id="main">
        <section className="hero">
          <Image
            src="/img/nori.png"
            alt=""
            fill
            priority
            sizes="100vw"
            className="hero-bg"
          />
          <div className="hero-scrim" aria-hidden="true" />

          <header className="nav">
            <nav className="nav-left" aria-label="Main">
              <a href="#product">Product</a>
              <a href="#pricing">Pricing</a>
              <a href="#docs">Docs</a>
            </nav>

            <a className="brand" href="/" aria-label="Margin home">
              margin
            </a>

            <div className="nav-right">
              <a className="btn btn-sm btn-dark" href="#login">
                Log in
              </a>
              <a className="btn btn-sm btn-lime" href="#signup">
                Sign up
              </a>
            </div>
          </header>

          <div className="hero-inner rise" style={{ "--d": "60ms" }}>
            <p className="badge">
              <span className="badge-dot" aria-hidden="true" />
              Now in public beta
            </p>

            <h1>
              The outline-first writing app
              <br className="br-wide" /> for people who think in branches.
            </h1>

            <p className="lede">
              Margin turns messy bullet points into{" "}
              <span className="accent">structured documents</span> you can
              share. No formatting, no plugins, no tab juggling.
            </p>

            <div className="actions">
              <a className="btn btn-lime" href="#start">
                Start writing free
              </a>
              <a className="btn btn-dark" href="#product">
                See how it works
              </a>
            </div>

            <p className="note">Free while in beta. No credit card required.</p>
          </div>

          <div className="hero-band">
            <TiltedGridHero
              images={SITES}
              speed={5}
              tileHeight={42}
              aspectRatio={1.7}
              gap={12}
              axis={53}
              curve={70}
              fade={10}
              className="hero-band-row"
            />
          </div>
        </section>
      </main>
    </>
  );
}
