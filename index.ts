import { TaskManager } from "./taskManager"

const manager = new TaskManager();
const [command, ...args] = process.argv.slice(2);

function printHelp() {
    console.log(`
task-cli — manage your tasks from the terminal
 
Usage:
  task-cli add <title>               Add a new task
  task-cli update <id> <title>       Update a task's title
  task-cli delete <id>               Delete a task
  task-cli mark-in-progress <id>     Mark a task as in-progress
  task-cli mark-done <id>            Mark a task as done
  task-cli list [status]             List tasks (optionally filter by status)
 
Statuses: todo | in-progress | done
`);

}


switch (command) {
    case "add": {
        if (!args[0]) {
            console.error("Error: Please provide a task title.");
            process.exit(1);
        }
        const task = manager.add(args.join(" "));
        console.log(`Task added successfully (ID: ${task.id})`);
        break;
    }

    case "update": {
        const id = Number(args[0]);
        const title = args.slice(1).join(" ");
        if (!id || !title) {
            console.error("Error: Please provide an ID and a new title.");
            process.exit(1);
        }
        manager.update(id, title);
        console.log(`Task ${id} updated successfully.`);
        break;
    }

    case "delete": {
        const id = Number(args[0]);
        if (!id) {
            console.error("Error: Please provide a task ID.");
            process.exit(1);
        }
        manager.delete(id);
        console.log(`Task ${id} deleted successfully.`);
        break;
    }

    case "mark-in-progress": {
        const id = Number(args[0]);
        if (!id) {
            console.error("Error: Please provide a task ID.");
            process.exit(1);
        }
        manager.setStatus(id, "in-progress");
        console.log(`Task ${id} marked as in-progress.`);
        break;
    }

    case "mark-done": {
        const id = Number(args[0]);
        if (!id) {
            console.error("Error: Please provide a task ID.");
            process.exit(1);
        }
        manager.setStatus(id, "done");
        console.log(`Task ${id} marked as done.`);
        break;
    }

    case "list": {
        const status = args[0] as "todo" | "in-progress" | "done" | undefined;
        const validStatuses = ["todo", "in-progress", "done"];
        if (status && !validStatuses.includes(status)) {
            console.error(`Error: Invalid status "${status}". Use: todo, in-progress, done`);
            process.exit(1);
        }
        const tasks = manager.list(status);
        if (tasks.length === 0) {
            console.log(status ? `No tasks with status "${status}".` : "No tasks found.");
        } else {
            const label = status ? `[${status}]` : "[all]";
            console.log(`\nTasks ${label}\n${"─".repeat(50)}`);
            for (const task of tasks) {
                const icon = { todo: "○", "in-progress": "◑", done: "●" }[task.status];
                const created = new Date(task.createdAt).toLocaleDateString();
                const updated = new Date(task.updatedAt).toLocaleDateString();
                console.log(`${icon}  [${task.id}] ${task.description}`);
                console.log(`      Status: ${task.status}  |  Created: ${created}  |  Updated: ${updated}`);
            }
            console.log();
        }
        break;
    }

    default: {
        if (command) {
            console.error(`Unknown command: "${command}"`);
        }
        printHelp();
        process.exit(command ? 1 : 0);
    }
}
