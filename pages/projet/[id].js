import { useRouter } from "next/router";
import { projet1, projet2, projet3 } from "../../assets/data/dummydata";
import Card from "../../components/common/Card";
import { Title, TitleSm } from "../../components/common/Title";

const ProjetDetail = () => {
  const router = useRouter();
  const { id } = router.query;

  // Mapper les IDs aux projets correspondants
  const projectMap = {
    1: { data: projet1, title: "Création de logos" },
    2: { data: projet2, title: "Design de flyers" },
    3: { data: projet3, title: "Couverture événementielle" },
    // Ajoutez les autres si nécessaire
  };

  const currentProject = projectMap[id];

  if (!currentProject) {
    return (
      <div className="container">
        <h1>Projet non trouvé</h1>
      </div>
    );
  }

  return (
    <div className="showcase bg-top">
      <div className="container">
        <div className="heading-title">
          <TitleSm title="NOS RÉALISATIONS" />
          <br />
          <Title title={currentProject.title} className="title-bg" />
        </div>
        <br />
        <br />
        <div className="brand content grid-4 ">
          {currentProject.data.map((item) => (
          <div className="images" key={item.id}>

            <img src={item.cover} alt="item.cover" width="220%" height="100%"/>
            </div>
          ))}
        </div>
      </div>
      <br/>
    </div>
  );
};

export default ProjetDetail;
