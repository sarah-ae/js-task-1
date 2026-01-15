# Task 1

## Author
Shahrul Mazlan

## Description
This is a simple JS program to manage tasks stored in a JSON file (`tasks.json`).  
It provides functions to count tasks, list completed task titles, sort tasks by deadline, and filter tasks by keyword.

## Features
1. **Count tasks**  
   - Count all tasks or tasks by a specific status (`pending` or `completed`).

2. **Get completed task titles**  
   - Returns an array of titles of all completed tasks.

3. **Sort tasks by deadline**  
   - Sorts tasks in ascending(by default) or descending order based on their deadline.

4. **Filter tasks by keyword**  
   - Returns tasks whose titles contain a given keyword (case-insensitive).

## Installation
1. Make sure you have [Node.js](https://nodejs.org/) installed.
2. Place your `tasks.json` file in the same folder.

## Usage
1. Open a terminal in the project folder.
2. Run the program:

```bash
node test.js
