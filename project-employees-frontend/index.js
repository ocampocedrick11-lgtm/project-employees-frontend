const content = document.querySelector("#content");

window.addEventListener("load", () => {
  getUsers();
});

function getUsers() {
  let html = "";
  fetch("https://api.sampleapis.com/wines/reds", { mode: "cors" })
    .then((response) => {
      console.log(response);
      return response.json();
    })
    .then((data) => {
      console.log(data);
      data.forEach((element) => {
        html += `<li> ${element.winery} ${element.wine} </li>`;
      });
      content.innerHTML = html;
    })
    .catch(error=>{
      console.log(error)
    })
  }