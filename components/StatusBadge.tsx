import React from 'react';
import { Priority, Status } from '../types';

interface StatusBadgeProps {
  status?: Status;
  priority?: Priority;
  className?: string;
}

const StatusBadge: React.FC<StatusBadgeProps> = ({ status, priority, className = '' }) => {
  if (priority) {
    let colors = '';
    switch (priority) {
      case Priority.LOW: colors = 'bg-blue-100 text-blue-700 border-blue-200'; break;
      case Priority.MEDIUM: colors = 'bg-yellow-100 text-yellow-700 border-yellow-200'; break;
      case Priority.HIGH: colors = 'bg-orange-100 text-orange-700 border-orange-200'; break;
      case Priority.CRITICAL: colors = 'bg-red-100 text-red-700 border-red-200 animate-pulse'; break;
    }
    return (
      <span className={`px-2.5 py-0.5 rounded-full text-xs font-medium border ${colors} ${className}`}>
        {priority}
      </span>
    );
  }

  if (status) {
    let colors = '';
    switch (status) {
      case Status.OPEN: colors = 'bg-slate-100 text-slate-700 border-slate-200'; break;
      case Status.IN_PROGRESS: colors = 'bg-indigo-100 text-indigo-700 border-indigo-200'; break;
      case Status.ON_HOLD: colors = 'bg-amber-100 text-amber-700 border-amber-200'; break;
      case Status.COMPLETED: colors = 'bg-emerald-100 text-emerald-700 border-emerald-200'; break;
    }
    return (
      <span className={`px-2.5 py-0.5 rounded-full text-xs font-medium border ${colors} ${className}`}>
        {status}
      </span>
    );
  }

  return null;
};

export default StatusBadge;
