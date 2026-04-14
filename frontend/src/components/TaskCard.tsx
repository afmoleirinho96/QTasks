import { motion } from 'framer-motion';
import { Calendar, Tag, Trash2, Edit2, CheckCircle2, Clock } from 'lucide-react';
import { Task, TaskStatus } from '../types/task';
import { getPriorityColor, getPriorityBadgeColor } from '../utils/colors';
import { format } from 'date-fns';

interface TaskCardProps {
  task: Task;
  onEdit: (task: Task) => void;
  onDelete: (id: string) => void;
  onStatusChange: (id: string, status: TaskStatus) => void;
}

export const TaskCard = ({ task, onEdit, onDelete, onStatusChange }: TaskCardProps) => {
  const isCompleted = task.status === TaskStatus.COMPLETED;
  const isInProgress = task.status === TaskStatus.IN_PROGRESS;

  const handleStatusClick = () => {
    const nextStatus = {
      [TaskStatus.TODO]: TaskStatus.IN_PROGRESS,
      [TaskStatus.IN_PROGRESS]: TaskStatus.COMPLETED,
      [TaskStatus.COMPLETED]: TaskStatus.TODO,
    };
    onStatusChange(task.id, nextStatus[task.status]);
  };

  return (
    <motion.div
      layout
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.9 }}
      whileHover={{ scale: 1.02 }}
      className={`glass rounded-2xl p-6 hover:shadow-2xl transition-all duration-300 ${
        isCompleted ? 'opacity-75' : ''
      }`}
    >
      <div className="flex items-start justify-between mb-4">
        <div className="flex-1">
          <div className="flex items-center gap-3 mb-2">
            <button
              onClick={handleStatusClick}
              className={`flex-shrink-0 w-6 h-6 rounded-full border-2 transition-all duration-300 ${
                isCompleted
                  ? 'bg-green-500 border-green-500'
                  : isInProgress
                  ? 'bg-blue-500 border-blue-500'
                  : 'border-white/50 hover:border-white'
              } flex items-center justify-center group`}
            >
              {isCompleted && <CheckCircle2 className="w-4 h-4 text-white" />}
              {isInProgress && <Clock className="w-4 h-4 text-white" />}
            </button>
            <h3
              className={`text-xl font-semibold text-white ${
                isCompleted ? 'line-through opacity-50' : ''
              }`}
            >
              {task.title}
            </h3>
          </div>
          {task.description && (
            <p className="text-white/70 text-sm ml-9">{task.description}</p>
          )}
        </div>

        <div className={`ml-4 px-4 py-1 rounded-full text-xs font-semibold bg-gradient-to-r ${getPriorityColor(task.priority)}`}>
          <span className="text-white">{task.priority.toUpperCase()}</span>
        </div>
      </div>

      <div className="flex items-center gap-4 mb-4 ml-9">
        {task.dueDate && (
          <div className="flex items-center gap-1 text-white/60 text-sm">
            <Calendar className="w-4 h-4" />
            <span>{format(new Date(task.dueDate), 'MMM dd, yyyy')}</span>
          </div>
        )}
        {task.tags.length > 0 && (
          <div className="flex items-center gap-2">
            <Tag className="w-4 h-4 text-white/60" />
            <div className="flex gap-2">
              {task.tags.map((tag) => (
                <span
                  key={tag}
                  className="px-2 py-1 bg-white/10 rounded-lg text-white/70 text-xs"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>
        )}
      </div>

      <div className="flex items-center justify-between ml-9">
        <div className="flex gap-2">
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => onEdit(task)}
            className="p-2 bg-white/10 hover:bg-white/20 rounded-lg transition-colors"
          >
            <Edit2 className="w-4 h-4 text-white" />
          </motion.button>
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => onDelete(task.id)}
            className="p-2 bg-red-500/20 hover:bg-red-500/30 rounded-lg transition-colors"
          >
            <Trash2 className="w-4 h-4 text-red-300" />
          </motion.button>
        </div>

        <span className="text-white/40 text-xs">
          {format(new Date(task.createdAt), 'MMM dd, HH:mm')}
        </span>
      </div>
    </motion.div>
  );
};
