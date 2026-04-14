# task-cli

A simple CLI tool to manage your tasks, inspired by the [roadmap.sh project](https://roadmap.sh/projects/task-tracker).

## Project Page
[https://roadmap.sh/projects/task-tracker](https://roadmap.sh/projects/task-tracker)

## Prerequisites
- [Bun](https://bun.sh) (v1.0.0 or later)

## Installation

```bash
bun install
```

## Usage

Run the CLI using `bun run index.ts` followed by the command and arguments.

### Commands

- **Add a new task:**
  ```bash
  bun run index.ts add "Buy groceries"
  ```

- **Update a task's title:**
  ```bash
  bun run index.ts update <id> "New title"
  ```

- **Delete a task:**
  ```bash
  bun run index.ts delete <id>
  ```

- **Mark a task as in-progress:**
  ```bash
  bun run index.ts mark-in-progress <id>
  ```

- **Mark a task as done:**
  ```bash
  bun run index.ts mark-done <id>
  ```

- **List all tasks:**
  ```bash
  bun run index.ts list
  ```

- **List tasks by status:**
  ```bash
  bun run index.ts list todo
  bun run index.ts list in-progress
  bun run index.ts list done
  ```

### Statuses
- `todo`
- `in-progress`
- `done`

---

This project was created using `bun init` in bun v1.3.12. [Bun](https://bun.com) is a fast all-in-one JavaScript runtime.
