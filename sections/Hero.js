import { home } from "../assets/data/dummydata";
import Brand from "../components/Brand";
import Expertise from "../components/Expertise";
import ShowCase from "../components/ShowCase";
import Testimonials from "../components/Testimonial";
import BlogCard from "../components/BlogCard";
import { Title, TitleSm } from "../components/common/Title";

const Hero = () => {
  return (
    <>
      <section className="hero">
        <div className="container">
          <img
                src="/images/logo.png"
                alt="img"
                className="logobg"
                width="300px"
                height=""
                style={{
                  // supprime l’espace inline
                  transform: "translateY(-30px)",
                }}
              />
          <h2 className="hero-title"  style={{
                  // supprime l’espace inline
                  transform: "translateY(-100px)",
                }}>Nous Donnons vie à Votre Marque</h2>
          <div className="sub-heading"  style={{
                  // supprime l’espace inline
                  transform: "translateY(-110px)",
                }}>
            <TitleSm title="Gestion des médias sociaux" />
            <span>.</span>
            <TitleSm title="Branding & Création d'identité​​" />
            <span>.</span>
            <TitleSm title="Production Audiovisuelle" />
            <span>.</span>
            <TitleSm title="Développement Web​" />
            <span>.</span>
            <TitleSm title="Personal Branding" />
          </div>
        </div>
      </section>

      <div className="hero-sec">
        <div className="container">
          <div className="heading-title">
            <Title title="Votre partenaire en stratégie digitale & création de contenus." />
            <p>
              PrimoCom transforme votre vision en communication impactante à
              travers le branding, les médias sociaux et la production
              audiovisuelle.
            </p>
          </div>
          <div className="hero-content grid-4">
            {home.map((item, i) => (
              <div className="box" key={i}>
                <span className="green">{item.icon}</span> <br />
                <br />
                <h3>{item.title}</h3>
              </div>
            ))}
          </div>
        </div>
      </div>

      <Expertise />
      <Testimonials />
      <ShowCase />
      <Brand />

      <BlogCard />
      <br/>
    </>
  );
};

export default Hero;
