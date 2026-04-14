import { TaskPriority, TaskStatus } from '../types/task';

export const getPriorityColor = (priority: TaskPriority): string => {
  const colors = {
    [TaskPriority.URGENT]: 'from-red-500 to-pink-500',
    [TaskPriority.HIGH]: 'from-orange-500 to-yellow-500',
    [TaskPriority.MEDIUM]: 'from-blue-500 to-cyan-500',
    [TaskPriority.LOW]: 'from-green-500 to-emerald-500',
  };
  return colors[priority];
};

export const getStatusColor = (status: TaskStatus): string => {
  const colors = {
    [TaskStatus.TODO]: 'bg-gray-500',
    [TaskStatus.IN_PROGRESS]: 'bg-blue-500',
    [TaskStatus.COMPLETED]: 'bg-green-500',
  };
  return colors[status];
};

export const getPriorityBadgeColor = (priority: TaskPriority): string => {
  const colors = {
    [TaskPriority.URGENT]: 'bg-red-100 text-red-700 border-red-200',
    [TaskPriority.HIGH]: 'bg-orange-100 text-orange-700 border-orange-200',
    [TaskPriority.MEDIUM]: 'bg-blue-100 text-blue-700 border-blue-200',
    [TaskPriority.LOW]: 'bg-green-100 text-green-700 border-green-200',
  };
  return colors[priority];
};
