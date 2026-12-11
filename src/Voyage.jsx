function Voyage() {
  const budget = 1500;

  let message = "";
  if (budget >= 2000) {
    message = "Voyage premium";
  } else if (budget >= 1000) {
    message = "Voyage économique";
  } else {
    message = "Budget insuffisant";
  }

  return (
    <div className="exo-card">
      <h2>Agence de voyages</h2>
      <p>Budget disponible : {budget} DT</p>
      <p>{message}</p>
    </div>
  );
}

export default Voyage;
