import React from 'react'
import { Title, TitleSm } from '../components/common/Title'
import { expert } from '../assets/data/dummydata'
import Card from '../components/common/Card'
import Banner from "../components/Banner";

const Services = () => {
  return (
    <>
   <section className='agency bg-top'>
           <div className='container'>
               <div className='heading-title'>
                   <TitleSm title="NOS SERVICES"/><br />
                   <br/>
                   <Title title="Nous sommes à votre disposition" className="title-bg"/>
               </div>
               <div className="grid-3 desc-p" style={{ width: "100%", height: "90%" }}>
  {expert.map((item) => (
    <div className="expert-card" key={item.id}>
      <img src={item.cover} alt={item.title} className="expert-img" />
      <div className="expert-content">
        <h3 className="expert-title">{item.title}</h3>
        <p className="expert-desc desc-p">{item.desc}</p>
      </div>
    </div>
  ))}

  {/* Styles intégrés directement ici */}
  <style jsx="true">{`
    .grid-3 {
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      gap: 20px;
      width: 100%;
      height: auto;
    }

    @media (max-width: 992px) {
      .grid-3 {
        grid-template-columns: repeat(2, 1fr);
      }
    }

    @media (max-width: 600px) {
      .grid-3 {
        grid-template-columns: 1fr;
      }
    }

    .expert-img {
      width: 100%;
      height: 335px; /* même taille pour toutes les images */
      object-fit: cover;
    }

    .expert-content {
      padding: 16px;
    }

    .expert-title {
      font-size: 1.1rem;
      font-weight: 600;
      margin-bottom: 8px;
      color: #ffffffff;
    }

    .expert-desc {
      font-size: 1rem; /* texte plus petit */
      line-height: 1.3;
    }
  `}</style>
</div>

           </div>
       </section>
       <Banner/>
       <br/>
       <br/>
       <br/>
    </>
  )
}

export default Services