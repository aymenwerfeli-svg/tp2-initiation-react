import "./App.css";
import Resultat from "./Resultat";
import Etudiant from "./Etudiant";
import Voyage from "./Voyage";
import Formation from "./Formation";

function App() {
  return (
    <main className="tp-container">
      <h1 className="tp-title">TP 2 - Initiation REACT</h1>

      <section className="exo-section">
        <h2 className="exo-title">Exercice 1 – Résultat d&apos;un étudiant</h2>
        <Resultat />
      </section>

      <section className="exo-section">
        <h2 className="exo-title">Exercice 2 – Afficher des informations dynamiques</h2>
        <Etudiant />
      </section>

      <section className="exo-section">
        <h2 className="exo-title">Exercice 3 – Utiliser les conditions</h2>
        <Voyage />
      </section>

      <section className="exo-section">
        <h2 className="exo-title">Exercice 4 – Affichage conditionnel avec &amp;&amp;</h2>
        <Formation />
      </section>
    </main>
  );
}

export default App;
