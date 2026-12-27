import type { Profile } from "../../lib/portfolio-content";
import Portrait from "./Portrait";

export default function Hero({ profile }: { profile: Profile }) {
  return (
    <section className="hero" id="home" aria-labelledby="hero-title">
      <div className="container hero-inner">
        <div className="hero-text">
          <h1 id="hero-title">
            {profile.name}{" "}
            <span className="hero-role">{profile.tagline}</span>
          </h1>
          <p className="lead">{profile.bio}</p>
          <a className="btn" href="#projects">
            Explore featured work
          </a>
        </div>
        <Portrait profile={profile} />
      </div>
    </section>
  );
}
