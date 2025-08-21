//declaring variables
const inputBox = document.getElementById("input-box");
const listContainer = document.getElementById("list-container");

function addTask() {
  if (inputBox.value === "") {
    alert("You must add a task!"); // if condition to display message after no entry into inputbox
  } else {
    let li = document.createElement("li"); //create new li element
    li.innerHTML = inputBox.value; // sets input field value to list item
    listContainer.appendChild(li); //displays li or new item in the list
    let span = document.createElement("span");
    span.innerHTML = "&#x2715";
    li.appendChild(span);
  }
  inputBox.value = ""; //makes the field empty
  saveData();
}

// to display your task after clicking
listContainer.addEventListener(
  "click",
  function (e) {
    if (e.target.tagName === "LI") {
      e.target.classList.toggle("checked");
      saveData();
    } else if (e.target.tagName === "SPAN") {
      e.target.parentElement.remove();
      saveData();
    }
  },
  false
);

// store the data 
function saveData() {
  localStorage.setItem("data", listContainer.innerHTML);
}
function displayTask() {
  listContainer.innerHTML = localStorage.getItem("data");
}
displayTask();
