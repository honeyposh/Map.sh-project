const path = require("path");
const fs = require("fs");
const taskDir = path.join(__dirname, "task.json");
function loadTasks() {
  if (!fs.existsSync(taskDir)) {
    return [];
  }
  const data = fs.readFileSync(taskDir, "utf-8");
  return JSON.parse(data);
}
function saveTasks(tasks) {
  fs.writeFileSync(taskDir, JSON.stringify(tasks, null, 2), "utf-8");
}
function getNewId(tasks) {
  if (tasks.length === 0) {
    return 1;
  }
  return tasks[tasks.length - 1].id + 1;
}
function addTask(description) {
  const task = loadTasks();
  const newTask = {
    id: getNewId(task),
    description: description,
    status: "todo",
    inProgress: false,
    completed: false,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  };
  task.push(newTask);
  saveTasks(task);
  console.log(`Task added successfully (ID: ${newTask.id})`);
}
function deleteTask(id) {
  const tasks = loadTasks();
  const index = tasks.findIndex((t) => t.id === id);
  if (index === -1) {
    console.log(`Task with ID ${id} not found.`);
    return;
  }
  tasks.splice(index, 1);
  saveTasks(tasks);
}
function updateTask(id, description) {
  const tasks = loadTasks();
  const index = tasks.findIndex((t) => t.id === id);
  //console.log(index);
  if (index === -1) {
    console.log(`Task with ID ${id} not found.`);
    return;
  }
  tasks[index].description = description;
  tasks[index].updatedAt = new Date().toISOString();
  saveTasks(tasks);
}
function completedTask(id) {
  const tasks = loadTasks();
  const task = tasks.find((t) => t.id === id);
  if (!task) {
    console.log(`Task with ID ${id} not found.`);
    return;
  }
  task.status = "done";
  task.completed = true;
  task.inProgress = false;
  saveTasks(tasks);
}
function startTask(id) {
  let tasks = loadTasks();
  const task = tasks.find((t) => t.id === id);
  if (!task) {
    console.log(`Task with ID ${id} not found.`);
    return;
  } else if (task.completed) {
    console.log(`Task with ID ${id} is already completed.`);
    return;
  }
  task.status = "in-progress";
  task.completed = false;
  task.inProgress = true;

  saveTasks(tasks);
}
function listTasks() {
  const tasks = loadTasks();
  if (tasks.length === 0) {
    console.log("No tasks found.");
    return;
  }
  tasks.forEach((task) => {
    console.log(
      `ID: ${task.id},\nDescription: ${task.description},\nStatus: ${task.status},\nCompleted: ${task.completed},\nIn Progress: ${task.inProgress}\nCreated At: ${task.createdAt},\nUpdated At: ${task.updatedAt}\n`
    );
  });
}
function listCompletedTask() {
  const tasks = loadTasks().filter((t) => t.completed === true);
  if (tasks.length === 0) {
    console.log("No completed tasks found.");
    return;
  }
  tasks.forEach((task) => {
    console.log(
      `ID: ${task.id},\nDescription: ${task.description},\nStatus: ${task.status},\nCompleted: ${task.completed},\nIn Progress: ${task.inProgress}\nCreated At: ${task.createdAt},\nUpdated At: ${task.updatedAt}\n`
    );
  });
}
function listInProgressTask() {
  const tasks = loadTasks().filter((t) => t.inProgress === true);
  if (tasks.length === 0) {
    console.log("No in-progress tasks found.");
    return;
  }
  tasks.forEach((task) => {
    console.log(
      `ID: ${task.id},\nDescription: ${task.description},\nStatus: ${task.status},\nCompleted: ${task.completed},\nIn Progress: ${task.inProgress}\nCreated At: ${task.createdAt},\nUpdated At: ${task.updatedAt}\n`
    );
  });
}
const args = process.argv.slice(2);
const command = args[0];
if (command === "add") {
  const description = args.slice(1).join(" ");
  addTask(description);
} else if (command === "delete") {
  const id = parseInt(args[1]);
  deleteTask(id);
} else if (command === "update") {
  const id = parseInt(args[1]);
  const newDescription = args.slice(2).join(" ");
  updateTask(id, newDescription);
} else if (command === "start") {
  const id = parseInt(args[1]);
  startTask(id);
} else if (command === "complete") {
  const completeId = parseInt(args[1]);
  completedTask(completeId);
} else if (command === "list") {
  if (args[1] === "done") {
    listCompletedTask();
  } else if (args[1] === "in-progress") {
    listInProgressTask();
  } else {
    listTasks();
  }
} else {
  console.log("Invalid command. Try: add, delete, update, complete");
}
