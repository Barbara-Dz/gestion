

// formulaire inscription //

class User {
  constructor (nom, password, email) {
    this.nom = nom;
    this.password = password;
    this.email = email;
  }
}

function ajoutUser(newUser){
  const users = JSON.parse(localStorage.getItem("users")) || []
  users.push(newUser)
  localStorage.setItem("users",JSON.stringify(users));
  
}


function inscription(){
  const form = document.getElementById("inscription")
  form.addEventListener("submit", (e)=>{
    e.preventDefault();
  
  const nom = document.getElementById("nom").value.trim();
  const password = document.getElementById("password").value;
  const email = document.getElementById("email").value.trim();

  const newUser = new User(nom, password, email);
  
  const users = JSON.parse(localStorage.getItem("users")) || [];
  if (users.some(u => u.email === email)) {
    alert("email déjà utilisé.");
    return;
  }

  ajoutUser(newUser);
  form.reset();
});

}


//form co //

function connexion (){
  const form = document.getElementById("connexion");

  form.addEventListener("submit", (e) =>{
    e.preventDefault();

    const email = document.getElementById("email").value.trim(); // changer l'id  (car 2 id email etc..)
    const password = document.getElementById("password").value;

    const user = JSON.parse(localStorage.getItem("users")) || [];

    const findUser = user.find(
      i => i.email == email && i.password == password

    ); //renvoi l'objet dans son ensemble si non trouvé renvoie null

    if (findUser) {
      alert("Bonjour," + findUser.nom )
      sessionStorage.setItem("userCo", JSON.stringify(findUser)); //le session storage se vide après fermeture du navigateur//
      window.location.href="Acceuil.html"
    }
    else {
      alert ("Email ou mot de passe incorrecte");
    }
  });
}


inscription();
connexion();


//portefeuille //

function ajoutUser(newUser){
  const users = JSON.parse(localStorage.getItem("users")) || []
  users.push(newUser)
  localStorage.setItem("users",JSON.stringify(users));
  
}



//ajout de somme
function portefeuille() {
  const form = document.getElementById("portefeuille")

  form.addEventListener("submit", (e)=>{
    e.preventDefault();
    const somme = Number(document.getElementById("somme").value);
    localStorage.setItem("portefeuille", somme); //creation/ajout de ma somme sous le clé portefeuille dans mon local storage. ecrase les données à chaque nouvelle ajout
  })
}
// ajouter l'affichage de la somme dans la partie adequat //

//fenetre pop up

function popup() {

  const modal = document.getElementById('modal');

  document.getElementById('open-modal').addEventListener('click', () => {
    modal.showModal();   // et pas .show(), qui n'affiche pas de fond ni de blocage
  });

  document.getElementById('close-modal').addEventListener('click', () => {
    modal.close();
  });

  // Fermer en cliquant en dehors de la modale

  modal.addEventListener('click', (e) => {
    if (e.target === modal) modal.close();
});
}


// les categories //

class Categorie {
  constructor (nom, somme, detail) {
    this.nom = nom;
    this.somme = somme;
    this.detail = detail;

  }
};

function saveCategorie(newCategorie){
  const categories = JSON.parse(localStorage.getItem("categories")) || [];
  categories.push(newCategorie)
  localStorage.setItem("categories", JSON.stringify(categories))
}


function ajoutCategorie(){

  const form = document.getElementById("form-categorie")

  form.addEventListener("submit", (e)=>{
    e.preventDefault();
  
  const nom = document.getElementById("nom").value.trim();
  const somme = Number(document.getElementById("somme").value);
  const detail = document.getElementById("detail").value.trim();

  const newCategorie = new Categorie(nom, somme, detail);
  saveCategorie(newCategorie);
  form.reset();
})
}

//ajout affichage des categories enregistrer + systeme d'image + systeme d'alert si dépasse la somme total du portefeuille 

function affichageCategorie() {

  // on lie nos différent éléments l'un au local storage, l'autre sur notre doc html
  const categories = JSON.parse(localStorage.getItem("categories")) || [];
  const listeCategorie = document.getElementById("liste-categories");
  
  //on vide notre contenaire pour éviter les erreurs
  listeCategorie.querySelectorAll(".vignette").forEach(v => v.remove());
  
  //on parcourt notre tableau
  categories.forEach( categorie => {
    
    // on crée notre container
    const vignette = document.createElement("div");
    vignette.classList.add("vignette");
    
    //pour chaque element de notre tableau on affiche l'info dans le container
    const image = document.createElement("img")
    image.src=categorie.image;
    image.alt = "description";
    vignette.appendChild(image)

    const titre = document.createElement("p");
    titre.textContent = categorie.nom;
    vignette.appendChild(titre);

    const somme = document.createElement("p");
    somme.textContent = `${categorie.somme} $`;
    vignette.appendChild(somme);

    //on l'ajoute à notre listecategorie pour l'inséré dans le html
    listeCategorie.appendChild(vignette); 
    
  });
    

}
// a modifier pour rajouter le lien vers le detail + image

//ajout de transaction //
