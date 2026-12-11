function Etudiant() {
  const nom = "Ahmed";
  const prenom = "Ali";
  const age = 20;
  const filiere = "Informatique";

  return (
    <div className="exo-card">
      <h2>Informations de l&apos;étudiant</h2>
      <p>Nom complet : {prenom} {nom}</p>
      <p>Nom : {nom}</p>
      <p>Prénom : {prenom}</p>
      <p>Âge : {age} ans</p>
      <p>Filière : {filiere}</p>
    </div>
  );
}

export default Etudiant;
