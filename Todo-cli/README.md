# TASK TRACKER (CLI)

This is a simple **Command Line Interface (CLI) Task Tracker**. It allows you to **add**, **update**, **delete**, **start**, **complete** , and **list** tasks directly from your terminal.

## Features

- Add a new task.
- Delete an existing task by id.
- Update task description.
- Start a task (mark as in-progress).
- Complete a task.
- List all tasks.
- view completeted or in-progress tasks.

## Prerequisites

- Node.js installed on your system

## Installation

Clone the repository:

```
git clone https://github.com/honeyposh/Map.sh-project.git

```

Open your terminal and navigate into the project directory.

```
cd Todo-cli
```

## Usage

### Add a Task

```
node index.js add "Learn Redis"

```

### Update a Task

```
node index.js update 1 "Learn Express.js"

```

### List all Tasks

```
node index.js list
```

### List all Task by status

```
  node index.js list done
```

```
  node index.js list in-progress
```

### Delete a Task

```
  node index.js delete 2
```

## Technologies used

- Node.js
- File Sytem (fs) module for reading/writing task
- Path module for managing file paths
