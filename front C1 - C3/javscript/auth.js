

function sessionOn() {
  const userCo = JSON.parse(sessionStorage.getItem("userCo"))

  if(!userCo) {
    window.location.href= "log.html"
  }

}

sessionOn(); 