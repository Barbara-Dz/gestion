

function sessionOn() {
  const userCo = JSON.parse(sessionStorage.getItem("userCo"))

  if(!userCo) {
    window.location.href= "log.html"
  }
  const hello = document.getElementById("hi");
  if (hello) zone.textContent = `Bonjour ${userCo.nom} !`;

}

sessionOn(); 