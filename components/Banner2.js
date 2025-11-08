import React from "react";
import WhatsappButton from '../components/common/WhatsappButton'



const Banner2 = () => {
  return (
    <>
      <section className="banner">
      <div className="container">
        <div className="text-content">
          <h1>Souhaitez-vous lancer un projet avec PrimoCom ?</h1>
       <br/>
          <p>
           Parlons de vos objectifs, de vos idées et de ce que nous pouvons construire ensemble. <br/>
Nous sommes prêts à vous accompagner à chaque étape, de la réflexion à la réalisation.
          </p>
        </div>
        <WhatsappButton/>
      </div>
    </section>
    </>
  );
};

export default Banner2;
