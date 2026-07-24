const form = document.querySelector("form");
const createTask = document.querySelector(".create-button");
const formClose = document.querySelector("#close");
const taskName = document.querySelector(".task");
const category = document.querySelector("#category");
const container = document.querySelector(".container");
const main = document.querySelector(".main");
const theme = document.querySelector(".theme");
const nav = document.querySelector(".nav");
const mainH = document.querySelector(".main-heading");

let dataArr = JSON.parse(localStorage.getItem("products")) || [];
let obj = {};
let updateCheck = null;
let flag = true;

let ui = function () {
  container.innerHTML = "";
  dataArr.forEach((element, index) => {
    container.innerHTML += ` <div class="card">
          <h2>Task - ${element.naam}</h2>
          <h2>Category - ${element.cate}</h2>
          <button onClick="updateProduct(${element.id})" class="edit">Edit</button>
          <button onClick="compStatus(${element.id})" class="complete">${element.status}</button>
          <button onClick="delTask(${index})" class="delete">Delete</button>
        </div>`;
  });
};

ui();

const savedTheme = localStorage.getItem("theme");
if (savedTheme === "light") {
  main.classList.replace("main", "newmain");
  nav.classList.replace("nav", "newnav");
  mainH.classList.replace("main-heading", "newmain-heading");
  createTask.classList.replace("create-button", "newcreate-button");
  theme.textContent = "Dark Mode";
  flag = false;
}

createTask.addEventListener("click", () => {
  form.style.display = "flex";
  formClose.addEventListener("click", () => {
    form.style.display = "none";
    form.reset();
  });
});

form.addEventListener("submit", (event) => {
  event.preventDefault();
  let naam = taskName.value;
  let cate = category.value;
  if (naam.trim() === "" || cate === "") {
    return;
  }

  obj = {
    naam,
    cate,
    id: Date.now(),
    status: "Complete",
  };

  if (updateCheck !== null) {
    dataArr[updateCheck] = obj;
    updateCheck = null;
    localStorage.setItem("products", JSON.stringify(dataArr));
  } else {
    dataArr.push(obj);
    localStorage.setItem("products", JSON.stringify(dataArr));
  }

  form.style.display = "none";
  ui();
  form.reset();
});

let updateProduct = function (idd) {
  form.style.display = "flex";
  let product = dataArr.find((elem) => {
    return elem.id === idd;
  });
  updateCheck = dataArr.findIndex((elem) => {
    return elem.id === idd;
  });

  taskName.value = product.naam;
  category.value = product.cate;

  formClose.addEventListener("click", () => {
    form.style.display = "none";
    form.reset();
  });
};

let compStatus = function (id) {
  let task = dataArr.find((elem) => elem.id === id);
  if (task.status === "Complete") {
    task.status = "Completed";
  } else {
    task.status = "Complete";
  }
  localStorage.setItem("products", JSON.stringify(dataArr));
  ui();
};

let delTask = function (index) {
  dataArr.splice(index, 1);
  localStorage.setItem("products", JSON.stringify(dataArr));
  ui();
};

theme.addEventListener("click", () => {
  if (flag) {
    main.classList.replace("main", "newmain");
    nav.classList.replace("nav", "newnav");
    mainH.classList.replace("main-heading", "newmain-heading");
    createTask.classList.replace("create-button", "newcreate-button");
    theme.textContent = "Dark Mode";
    localStorage.setItem("theme", "light");
    flag = false;
  } else {
    main.classList.replace("newmain", "main");
    nav.classList.replace("newnav", "nav");
    mainH.classList.replace("newmain-heading", "main-heading");
    createTask.classList.replace("newcreate-button", "create-button");
    theme.textContent = "Light Mode";
    localStorage.setItem("theme", "dark");
    flag = true;
  }
});
