import { Injectable, NotFoundException } from '@nestjs/common';
import { Task, TaskStatus, TaskPriority } from './entities/task.entity';
import { CreateTaskDto } from './dto/create-task.dto';
import { UpdateTaskDto } from './dto/update-task.dto';
import { v4 as uuidv4 } from 'uuid';

@Injectable()
export class TasksService {
  private tasks: Task[] = [
    {
      id: uuidv4(),
      title: 'Welcome to QTasks!',
      description: 'This is your first task. Try editing or completing it!',
      status: TaskStatus.TODO,
      priority: TaskPriority.MEDIUM,
      tags: ['welcome', 'getting-started'],
      createdAt: new Date(),
      updatedAt: new Date(),
    },
    {
      id: uuidv4(),
      title: 'Set up development environment',
      description: 'Install necessary tools and dependencies for the project',
      status: TaskStatus.IN_PROGRESS,
      priority: TaskPriority.HIGH,
      dueDate: new Date('2026-01-20'),
      tags: ['setup', 'development'],
      createdAt: new Date(),
      updatedAt: new Date(),
    },
    {
      id: uuidv4(),
      title: 'Review project architecture',
      description: 'Understand the overall structure and design patterns',
      status: TaskStatus.COMPLETED,
      priority: TaskPriority.MEDIUM,
      tags: ['architecture', 'learning'],
      createdAt: new Date(),
      updatedAt: new Date(),
      completedAt: new Date(),
    },
  ];

  findAll(): Task[] {
    return this.tasks.sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime());
  }

  findOne(id: string): Task {
    const task = this.tasks.find(task => task.id === id);
    if (!task) {
      throw new NotFoundException(`Task with ID ${id} not found`);
    }
    return task;
  }

  create(createTaskDto: CreateTaskDto): Task {
    const task: Task = {
      id: uuidv4(),
      title: createTaskDto.title,
      description: createTaskDto.description || '',
      status: createTaskDto.status || TaskStatus.TODO,
      priority: createTaskDto.priority || TaskPriority.MEDIUM,
      dueDate: createTaskDto.dueDate ? new Date(createTaskDto.dueDate) : undefined,
      tags: createTaskDto.tags || [],
      createdAt: new Date(),
      updatedAt: new Date(),
    };

    this.tasks.push(task);
    return task;
  }

  update(id: string, updateTaskDto: UpdateTaskDto): Task {
    const taskIndex = this.tasks.findIndex(task => task.id === id);
    if (taskIndex === -1) {
      throw new NotFoundException(`Task with ID ${id} not found`);
    }

    const currentTask = this.tasks[taskIndex];
    const updatedTask: Task = {
      ...currentTask,
      ...updateTaskDto,
      updatedAt: new Date(),
    };

    // Set completedAt if status changed to completed
    if (updateTaskDto.status === TaskStatus.COMPLETED && currentTask.status !== TaskStatus.COMPLETED) {
      updatedTask.completedAt = new Date();
    }

    // Clear completedAt if status changed from completed
    if (updateTaskDto.status && updateTaskDto.status !== TaskStatus.COMPLETED && currentTask.status === TaskStatus.COMPLETED) {
      delete updatedTask.completedAt;
    }

    // Handle dueDate conversion
    if (updateTaskDto.dueDate) {
      updatedTask.dueDate = new Date(updateTaskDto.dueDate);
    }

    this.tasks[taskIndex] = updatedTask;
    return updatedTask;
  }

  remove(id: string): void {
    const taskIndex = this.tasks.findIndex(task => task.id === id);
    if (taskIndex === -1) {
      throw new NotFoundException(`Task with ID ${id} not found`);
    }
    this.tasks.splice(taskIndex, 1);
  }

  getStatistics() {
    const total = this.tasks.length;
    const completed = this.tasks.filter(t => t.status === TaskStatus.COMPLETED).length;
    const inProgress = this.tasks.filter(t => t.status === TaskStatus.IN_PROGRESS).length;
    const todo = this.tasks.filter(t => t.status === TaskStatus.TODO).length;

    const byPriority = {
      urgent: this.tasks.filter(t => t.priority === TaskPriority.URGENT).length,
      high: this.tasks.filter(t => t.priority === TaskPriority.HIGH).length,
      medium: this.tasks.filter(t => t.priority === TaskPriority.MEDIUM).length,
      low: this.tasks.filter(t => t.priority === TaskPriority.LOW).length,
    };

    return {
      total,
      byStatus: { todo, inProgress, completed },
      byPriority,
      completionRate: total > 0 ? Math.round((completed / total) * 100) : 0,
    };
  }
}
