function Card({ judul, deskripsi }) {
  return (
    <div className="card">
      <h3>{judul}</h3>
      <p>{deskripsi}</p>
    </div>
  );
}

export default Card;