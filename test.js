/**
 * Task 1
 * By Shahrul Mazlan
 */

const fs = require("fs");

// Read JSON file
const data = fs.readFileSync("tasks.json", "utf-8");
const tasks = JSON.parse(data);

// 1. Count the tasks
function countTasks(taskList, status) {
  if (status) {
    // If status is provided, count only tasks with that status
    return taskList.filter(task => task.status === status.toLowerCase()).length;
  } else {
    // Otherwise, count all tasks
    return taskList.length;
  }
}

// 2. Get completed task titles
function getCompletedTaskTitles(taskList) {
  return taskList
    .filter(task => task.status === "completed")
    .map(task => task.title); // returns an array of titles
}

// 3.	Sort the dateline (ascendingly by default)
function sortByDeadline(taskList, ascending = true) {
  return [...taskList].sort((a, b) => {
    const dateA = new Date(a.deadline);
    const dateB = new Date(b.deadline);

    return ascending ? dateA - dateB : dateB - dateA; // if sec param is false, sort descendingly
  });
}

// 4. Filter the task using keyword
function filterTasksByKeyword(taskList, keyword) {
  console.log(`\nFiltered tasks (keyword: '${keyword}'):`);

  return taskList.filter(task =>
    task.title.toLowerCase().includes(keyword.toLowerCase()) // case sensitive
  );
}



// ======= Demo =======

//1
console.log("All task count:", countTasks(tasks));
console.log("Pending task count:", countTasks(tasks, "Pending"));
console.log("Completed task count:", countTasks(tasks, "completed"));

//2
console.log("Completed task titles:", getCompletedTaskTitles(tasks));

//3
console.table(sortByDeadline(tasks));
// console.table(sortByDeadline(tasks, false));

//4
console.table(filterTasksByKeyword(tasks, "Profile"));
