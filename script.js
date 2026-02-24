const form = document.getElementById("task-form");
const input = document.getElementById("task-input");
const list = document.getElementById("task-list");

form.addEventListener("submit", function(event) {
  event.preventDefault();

  const taskText = input.value;

  if(taskText === "") return;

  const li = document.createElement("li");
  li.textContent = taskText;

  const button = document.createElement("button");
  button.textContent = "X";

  button.addEventListener("click", function() {
    li.remove();
  });

  li.appendChild(button);
  list.appendChild(li);

  input.value = "";
});