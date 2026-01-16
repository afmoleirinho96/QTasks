import { motion } from 'framer-motion';
import { CheckCircle2, Clock, ListTodo, TrendingUp } from 'lucide-react';
import { TaskStatistics } from '../types/task';

interface HeaderProps {
  statistics?: TaskStatistics;
}

export const Header = ({ statistics }: HeaderProps) => {
  const stats = [
    {
      label: 'Total Tasks',
      value: statistics?.total || 0,
      icon: ListTodo,
      color: 'from-purple-500 to-pink-500',
    },
    {
      label: 'In Progress',
      value: statistics?.byStatus.inProgress || 0,
      icon: Clock,
      color: 'from-blue-500 to-cyan-500',
    },
    {
      label: 'Completed',
      value: statistics?.byStatus.completed || 0,
      icon: CheckCircle2,
      color: 'from-green-500 to-emerald-500',
    },
    {
      label: 'Completion Rate',
      value: `${statistics?.completionRate || 0}%`,
      icon: TrendingUp,
      color: 'from-orange-500 to-yellow-500',
    },
  ];

  return (
    <div className="mb-8">
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center mb-8"
      >
        <h1 className="text-5xl font-bold text-white mb-2">
          <span className="bg-clip-text text-transparent bg-gradient-to-r from-white to-gray-200">
            QTasks
          </span>
        </h1>
        <p className="text-white/80 text-lg">Automate your workflow with style</p>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat, index) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            className="glass rounded-2xl p-6 hover:scale-105 transition-transform duration-300"
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="text-white/70 text-sm font-medium">{stat.label}</p>
                <p className="text-3xl font-bold text-white mt-1">{stat.value}</p>
              </div>
              <div className={`bg-gradient-to-br ${stat.color} p-3 rounded-xl`}>
                <stat.icon className="w-6 h-6 text-white" />
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
};
