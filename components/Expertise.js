import React from "react";
import { Title } from "./common/Title";
import { expertise } from "../assets/data/dummydata";
import Card from "./common/Card";
const Expertise = () => {
  return (
    <>
      <section className="expertise">
        <div className="container">
          <div className="heading-title">
            <Title title="Nos services pour faire rayonner votre marque" />
            <p>
              De la stratégie à l’exécution, PrimoCom vous accompagne à chaque
              étape de votre communication.
            </p>
          </div>
          <div className="hero-content grid-5">
            {expertise.map((item) => (
              <div className="box" key={item.id}>
                <Card data={item}  simplePath="/services"/>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
};

export default Expertise;
