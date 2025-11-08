import React from "react";
import WhatsappButton from "../components/common/WhatsappButton";

const Banner1 = () => {
  return (
    <>
      <section className="banner">
        <div className="container">
          <div className="text-content">
            <h1>Prêt à faire décoller votre projet ?</h1>
            <br />
            <p>
              Que vous lanciez une marque, souhaitiez booster votre
              communication ou créer un site web, <br /> notre équipe est prête
              à vous accompagner de A à Z. 
            </p>
          </div>
          <WhatsappButton />
        </div>
      </section>
    </>
  );
};

export default Banner1;
