const input = document.querySelector(".input");
const addBtn = document.querySelector(".btn");
const output = document.querySelector(".container");
const todo = [];

function check(inputVal, todo) {
  if (inputVal === "") return false;
  for (let i = 0; i < todo.length; i++) {
    if (todo[i] === inputVal) {
      alert("Todo already exists");
      return false;
    }
  }
  return true;
}

function display() {
  output.innerHTML = "";
  for (let i = 0; i < todo.length; i++) {
    output.innerHTML += `
        <div>${todo[i]} <button class="delBtn" onclick="delTodo(${i})">del</button></div>
        `;
  }
}

function delTodo(i) {
  todo.splice(i, 1);
  display();
}

function add() {
  const inputVal = input.value.trim();
  if (check(inputVal, todo)) {
    todo.push(inputVal);
    display();
  }
  input.value = "";
}

addBtn.addEventListener("click", add);

input.addEventListener("keypress",(e)=>{
  if(e.key === "Enter") add();
})


