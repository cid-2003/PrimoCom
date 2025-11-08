import React from "react";
import { Title, TitleSm } from "../components/common/Title";
import Banner2 from "../components/Banner2";
const Agency = () => {
  return (
    <>
      <section className="agency bg-top">
        <div className="container">
          <div className="heading-title">
            <TitleSm title="NOTRE AGENCE" />
            <br />
            <Title
              title="Votre partenaire en stratégie digitale & création de contenus percutants."
              className="title-bg"
            />
          </div>

          <div className="content flex1 py"  style={{
                  transform: "translateY(-100px)",
                }}>
            <div className="left w-60 py">
              <TitleSm title="Qui sommes-nous ?" />
              <br />
              <p className="desc-p">
                PrimoCom est une agence de communication digitale qui aide les
                marques, les entreprises et les particuliers à mieux se faire
                voir en ligne et à créer un impact durable. Nous vous
                accompagnons dans la gestion stratégique de votre présence sur
                les réseaux sociaux, afin de faire de votre visibilité en ligne
                un véritable levier de croissance.
                <br />
                <br />
                <strong>Notre mission :</strong> vous aider à transformer votre présence digitale
                en moteur de visibilité, de crédibilité et de performance.
                <br />
                <br />
                <strong>Notre vision :</strong> créer un écosystème digital où chaque marque que
                nous accompagnons devient une référence dans son domaine.
              </p>
            </div>
            <div className="left w-40 ml">
              <img
                src="/images/s1.avif"
                alt="img"
                className="round"
                width="100%"
                height="100%"
              />
            </div>
          </div>

          <div className="content flex1 "  style={{
                  transform: "translateY(-100px)",
                }}>
            <div className="left w-40">
              <img
                src="/images/s2.avif"
                alt="img"
                className="round"
                width="100%"
                height="100%"
              />
            </div>
            <div className="right w-60 ml">
              <TitleSm title="Notre méthode et nos valeurs" />
              <br />
              <p className="misson-p desc-p">
                Chez PrimoCom, nous croyons que chaque marque mérite une
                présence en ligne forte, cohérente et authentique. Notre
                approche repose sur l’écoute, la stratégie et la créativité.
                <br />
                Nous commençons par comprendre votre activité et vos objectifs,
                afin de bâtir une stratégie digitale adaptée à votre réalité.
                Ensuite, nous créons du contenu engageant et aligné à votre
                image de marque. Enfin, nous mesurons les résultats et ajustons
                chaque action pour vous aider à atteindre vos objectifs.
                <br />
                <br />
                <strong>Pourquoi nous choisir ?</strong>
                <br />
                Choisir PrimoCom, c’est faire le choix d’une équipe qui
                s’investit vraiment dans la réussite de votre marque. Nous ne
                faisons pas que gérer votre communication : nous travaillons
                chaque jour pour que votre objectif soit atteint.
                <br />
                <br />
                Chez PrimoCom, on avance avec vous, et votre succès devient
                aussi le nôtre.
              </p>
            </div>
          </div>
        </div>
      </section>
      <Banner2 />
      <br />
      <br />
      <br />
    </>
  );
};

export default Agency;
