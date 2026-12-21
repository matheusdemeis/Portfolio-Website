import SocialLinks from './SocialLinks';

export default function Hero() {
  return (
    <section className="hero" aria-labelledby="intro-heading">
      <h1 id="intro-heading">Hey, I’m Matheus<span>.</span></h1>
      <p className="hero-intro">I’m a full-stack developer based in São Paulo, interested in building digital products at the intersection of technology and business.</p>
      <SocialLinks label="Introduction links" />
    </section>
  );
}
