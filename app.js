document.addEventListener('DOMContentLoaded', function() {

  const livres = [
    { id: 1, titre: "Le Petit Prince", auteur: "Antoine de Saint-Exupéry" },
    { id: 2, titre: "1984", auteur: "George Orwell" },
    { id: 3, titre: "L'Étranger", auteur: "Albert Camus" }
  ];

  afficherLivres(livres);
});

function afficherLivres(livres) {
  const content = document.getElementById('content');

  const html = livres.map(livre =>
    `<div class="livre">
       <h3>${livre.titre}</h3>
       <p>Auteur: ${livre.auteur}</p>
     </div>`
  ).join('');

  content.innerHTML = "<h2>Liste des livres</h2>" + html;
}