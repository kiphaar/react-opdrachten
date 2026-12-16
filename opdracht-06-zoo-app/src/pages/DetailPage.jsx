// src/Pages/ProductDetail.jsx
import { useState } from "react";
import { useParams, useNavigate } from "react-router";
import data from "../animals.js";

const DetailPage = () => {
  const { animalId } = useParams();
  const navigate = useNavigate();
  const [animals, setAnimals] = useState(data);

  // Zoek het juiste product
  const animal = animals.find((a) => a.id === Number(animalId));

  if (!animal) {
    return <p>Dier niet gevonden!</p>;
  }

  return (
    <main className="app">
      <section className="detail-card">
        <img src={animal.imageUrl} alt={animal.name} />

        <h2>{animal.name}</h2>

        <p>
          <strong>Leefomgeving:</strong> {animal.habitat}
        </p>

        <p>
          <strong>Dieet:</strong> {animal.diet}
        </p>

        <p>Beschrijving: {animal.description}</p>

        <button onClick={() => navigate("/")}>Terug</button>
      </section>
    </main>
  );
};

export default DetailPage;
