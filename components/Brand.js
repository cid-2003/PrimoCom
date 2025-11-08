import React from "react";
import { Title, TitleSm } from '../components/common/Title'
import { brand } from '../assets/data/dummydata'


const Brand = () => {
  return (
    <>
      <div className="brand">
        <div className="container">
          <div className="heading-title">
            <Title title='Nos Partenaires'/>
            <p>
              La satisfaction client au cœur de notre démarche
            </p>
          </div>
          <div className="brand-content grid-6">
              {brand.map((item) =>(
                <div className="images" key={item.id}>
                  <img src={item.cover} alt="item.cover" width="100%" height="100%"/>
                </div>
              ))}
          </div>
        </div>
      </div>
      <br/>
    </>
  );
};

export default Brand;
