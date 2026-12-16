const Animal = ({ animal, onShowDetail }) => {
  return (
    <section className="animal-card" onClick={() => onShowDetail(animal.id)}>
      <img src={animal.imageUrl} alt={animal.name} />
      <h2>{animal.name}</h2>
    </section>
  );
};

export default Animal;
