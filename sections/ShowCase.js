import React from "react";
import { Title, TitleSm } from "../components/common/Title";
import { showca } from "../assets/data/dummydata";
import Card from "../components/common/Card";

const ShowCase = () => {
  return (
    <div>
      <div className="showcase bg-top">
        <div className="container">
          <div className="heading-title">
            <TitleSm title="NOS RÉALISATION" />
            <br />
            <Title
              title="Quelques une de nos réalisations"
              className="title-bg"
            />
          </div>
          <br />
          <br />
          <div className="grid-4">
            {showca.map((item) => (
              <div className="images" key={item.id}>
              <img src={item.cover} alt="item.cover" width="220%" height="100%"/>
               </div>
            ))}
          </div>
        </div>
        <br/>
        <br/>
      </div>
    </div>
  );
};

export default ShowCase;
