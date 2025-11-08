import React from 'react'
import { Title, TitleSm } from '../components/common/Title'
import { teamdata } from '../assets/data/dummydata'
import Card from '../components/common/Card'

const Team = () => {
  return (
    <>
      <section className="agency bg-top">
        <div className="container">
          <div className="heading-title">
            <TitleSm title="NOTRE ÉQUIPE" />
            <br />
            <Title title="L'équipe derrière PrimoCom" className="title-bg" />
          </div>
          <div className="grid-2 ">
            {teamdata.map((item) => (
              <Card data={item} key={item.id} caption={item.post} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

export default Team