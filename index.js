function addTask() {
    const taskInput = document.getElementById("enterId").value.trim();
    if (taskInput === "") {
       alert("Please Enter The Task.");
       return;
    }
    let tasks = JSON.parse(localStorage.getItem("tasks"))|| [];
    tasks.push(taskInput);
    localStorage.setItem("tasks", JSON.stringify(tasks));
    document.getElementById("enterId").value = "";
    displayTasks();
 }
 function displayTasks() {
    const tasks = JSON.parse(localStorage.getItem("tasks"));
    document.getElementById("tasksId").innerHTML = tasks.map((task, index) => `<li>${task} <button onclick="deleteTask(${index})">❌</button></li>`)
       .join("");
 }
 window.onload = displayTasks;
 function deleteTask(index) {
     let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
     tasks.splice(index, 1);
     localStorage.setItem("tasks", JSON.stringify(tasks));
     displayTasks();
 }
