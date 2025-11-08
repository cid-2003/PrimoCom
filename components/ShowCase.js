import React from "react";
import { Title } from "../components/common/Title";
import { showcase } from "../assets/data/dummydata";
import Card from "./common/Card";
import Banner1 from "../components/Banner1";


const ShowCase = () => {
  return (
    <>
      <section className="showcase">
        <div className="container">
          <div className="heading-title">
            <Title title="Nos réalisations"/>
             <p>
              Des succès qui parlent d&apos;eux-mêmes
            </p>
          </div>

          <div className="hero-content grid-5">
            {showcase.map((item) => (
                 <Card data={item} key={item.id} path="/projet"/>
            ))}
          </div>
        </div>
      </section>
      <Banner1 />
    </>
  );
};

export default ShowCase;
