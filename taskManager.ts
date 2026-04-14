import { existsSync, readFileSync, writeFileSync } from "fs";
import { resolve } from "path";

export type Status = "todo" | "in-progress" | "done";

export interface Task {
    id: number;
    description: String;
    status: Status;
    createdAt: string;
    updatedAt: string;
}

interface Store {
    nextId: number;
    tasks: Task[];
}

export class TaskManager {
    private filePath: string;
    private store: Store;

    constructor(filePath = resolve(process.cwd(), "tasks.json")) {
        this.filePath = filePath;
        this.store = this.load();
    }


    private load(): Store {
        if (!existsSync(this.filePath)) {
            return {
                nextId: 1,
                tasks: []
            }
        }
        try {
            const raw = readFileSync(this.filePath, "utf8");
            return JSON.parse(raw) as Store;
        } catch {
            console.log("Warning: Could not parse tasks.json, starting fresh.")
            return {
                nextId: 1,
                tasks: []
            }
        }
    }

    private save(): void {
        writeFileSync(this.filePath, JSON.stringify(this.store, null, 2), "utf-8")
    }

    private find(id: number): Task {
        const task = this.store.tasks.find((t) => t.id === id);
        if (!task) {
            console.error(`Error: Task with ID ${id} not found.`)
            process.exit(1);
        }
        return task;
    }

    add(description: string): Task {
        const now = new Date().toISOString();
        const task: Task = {
            id: this.store.nextId++,
            description,
            status: "todo",
            createdAt: now,
            updatedAt: now
        };
        this.store.tasks.push(task);
        this.save();
        return task;
    }

    update(id: number, description: string): Task {
        const task = this.find(id);
        task.description = description;
        task.updatedAt = new Date().toISOString();
        this.save();
        return task;
    }

    delete(id: number): void {
        this.find(id);
        this.store.tasks = this.store.tasks.filter((t) => t.id === id);
        this.save();
    }

    setStatus(id: number, status: Status): Task {
        const task = this.find(id);
        task.status = status;
        task.updatedAt = new Date().toISOString();
        this.save();
        return task;
    }

    list(status?: Status): Task[] {
        if (!status) return this.store.tasks;

        return this.store.tasks.filter((t) => t.status === status);
    }

}