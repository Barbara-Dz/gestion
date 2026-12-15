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

// formulaire categorie //

class user {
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
  ;
}


function inscription(){
  const form = document.getElementById("inscription")
  form.addEventListener("submit", (e)=>{
    e.preventDefault();
  
  const nom = document.getElementById("nom").value.trim();
  const password = document.getElementById("password").value;
  const email = document.getElementById("email").value.trim();

  const newUser = new user(nom, password, email);
  
  const users = JSON.parse(localStorage.getItem("users")) || [];
  if (users.some(u => u.email === email)) {
    alert("email déjà utilisé.");
    return;
  }

  ajoutUser(newUser);
  form.reset();
});

}


inscription();

//form co //

function connexion (){
  const form = document.getElementById("connexion");

  form.addEventListener("submit", (e) =>{
    e.preventDefault();

    const email = document.getElementsById("email").value.trim(); // changer l'id par la class (car 2 id email etc..)
    const password = document.getElementById("password").value;

    const user = JSON.parse(localStorage.getItem("users")) || [];

    const findUser = users.find(
      i => i.email == email && i.password == password
    ); //renvoi true/false

    if (findUser) {
      alert("Bonjour," + findUser.nom )
    }
    else {
      alert ("Email ou mot de passe incorrecte");
    }
  });
}

connexion();