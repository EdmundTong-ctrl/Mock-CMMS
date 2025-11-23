import React from 'react';
import { WorkOrder } from '../types';
import StatusBadge from './StatusBadge';
import { Calendar, MapPin, Clock, User } from 'lucide-react';

interface WorkOrderCardProps {
  workOrder: WorkOrder;
  onClick: (id: string) => void;
  isActive: boolean;
}

const WorkOrderCard: React.FC<WorkOrderCardProps> = ({ workOrder, onClick, isActive }) => {
  return (
    <div 
      onClick={() => onClick(workOrder.id)}
      className={`
        group relative p-4 rounded-xl border transition-all duration-200 cursor-pointer
        hover:shadow-md mb-3
        ${isActive 
          ? 'bg-white border-blue-500 shadow-md ring-1 ring-blue-500' 
          : 'bg-white border-slate-200 hover:border-blue-300'}
      `}
    >
      <div className="flex justify-between items-start mb-2">
        <span className="text-xs font-mono text-slate-500">{workOrder.id}</span>
        <StatusBadge priority={workOrder.priority} />
      </div>
      
      <h3 className="font-semibold text-slate-900 mb-1 line-clamp-1 group-hover:text-blue-600 transition-colors">
        {workOrder.title}
      </h3>
      <p className="text-sm text-slate-500 mb-3 line-clamp-2 h-10">
        {workOrder.description}
      </p>

      <div className="flex items-center justify-between text-xs text-slate-500 border-t pt-3 border-slate-100">
        <div className="flex flex-col gap-1">
          <div className="flex items-center gap-1.5">
             <MapPin size={12} />
             <span className="truncate max-w-[120px]">{workOrder.location}</span>
          </div>
          <div className="flex items-center gap-1.5">
             <Calendar size={12} />
             <span>{new Date(workOrder.dueDate).toLocaleDateString(undefined, { month: 'short', day: 'numeric' })}</span>
          </div>
        </div>

        <div className="flex items-center gap-2">
           <StatusBadge status={workOrder.status} />
           {workOrder.assignedTo ? (
             <img 
               src={workOrder.assignedTo.avatar} 
               alt={workOrder.assignedTo.name}
               className="w-6 h-6 rounded-full border-2 border-white shadow-sm"
               title={`Assigned to ${workOrder.assignedTo.name}`}
             />
           ) : (
             <div className="w-6 h-6 rounded-full bg-slate-100 flex items-center justify-center border border-slate-200">
               <User size={12} className="text-slate-400" />
             </div>
           )}
        </div>
      </div>
    </div>
  );
};

export default WorkOrderCard;
