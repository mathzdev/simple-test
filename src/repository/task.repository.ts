import { Task } from "../interfaces/task.interface.ts";
import { delay } from "../util/delay.ts";

let TASKS: Task[] = [];

export default class TaskRepository {
  async findAll() {
    await delay(500);
    return TASKS;
  }

  async find(id: string) {
    await delay(500);
    const taskFound = TASKS.find((task) => (task.id = id));

    if (taskFound) return taskFound;

    throw new Error("Task not found");
  }

  async update(task: Task) {
    const taskFound = this.find(task.id);

    if (!taskFound) return;

    const newTasks = TASKS.filter((taskOnFilter) => taskOnFilter.id != task.id);
    newTasks.push(task);
    TASKS = newTasks;

    return task;
  }

  async patch(task: Task) {
    const taskFound = this.find(task.id);

    if (!taskFound) return;

    const taskToPatch = { ...taskFound, ...task };
    return this.update(taskToPatch);
  }

  async delete(taskId: string) {
    const taskFound = this.find(taskId);

    if (!taskFound) return;

    TASKS = TASKS.filter((taskOnFilter) => taskOnFilter.id != taskId);
  }
}
