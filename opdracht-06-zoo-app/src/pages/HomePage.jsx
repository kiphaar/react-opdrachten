import data from "../animals.js";
import { useState } from "react";
import Animal from "../components/Animal.jsx";
import { useNavigate } from "react-router";
const HomePage = () => {
  const [animals, setAnimals] = useState(data);
  const navigate = useNavigate();

  const goToDetail = (animalId) => {
    navigate(`/animals/${animalId}`);
  };

  return (
    <main className="app home-page">
      <h1>Zoo App</h1>

      <div className="animal-grid">
        {animals.map((animal) => (
          <Animal key={animal.id} animal={animal} onShowDetail={goToDetail} />
        ))}
      </div>
    </main>
  );
};

export default HomePage;
