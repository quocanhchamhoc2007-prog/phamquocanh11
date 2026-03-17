let tasks = ["Quét nhà", "Giặt quần áo"];
const input = document.getElementById("taskInput");
const button = document.querySelector("button");
const list = document.getElementById("taskList");
const renderTasks = () => {
  list.innerHTML = "";

  tasks.forEach(task => {
    const li = document.createElement("li");
    li.textContent = task;
    list.appendChild(li);
  });
};
button.addEventListener("click", () => {

  const value = input.value.trim();
  if (value === "") {
    alert("Vui lòng nhập tên công việc!");
    return;
  }
  tasks.push(value);
  renderTasks();
  input.value = "";
});
renderTasks();