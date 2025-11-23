import React from 'react';
import { WorkOrder } from '../types';
import StatusBadge from './StatusBadge';
import { Calendar, MapPin, User, Clock } from 'lucide-react';

interface WorkOrderTableProps {
  workOrders: WorkOrder[];
  onRowClick: (id: string) => void;
}

const WorkOrderTable: React.FC<WorkOrderTableProps> = ({ workOrders, onRowClick }) => {
  return (
    <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm text-slate-600">
          <thead className="bg-slate-50 text-xs uppercase font-semibold text-slate-500 border-b border-slate-200">
            <tr>
              <th className="px-6 py-4 whitespace-nowrap">Order ID</th>
              <th className="px-6 py-4 whitespace-nowrap">Issue Summary</th>
              <th className="px-6 py-4 whitespace-nowrap">Priority</th>
              <th className="px-6 py-4 whitespace-nowrap">Status</th>
              <th className="px-6 py-4 whitespace-nowrap">Asset</th>
              <th className="px-6 py-4 whitespace-nowrap">Location</th>
              <th className="px-6 py-4 whitespace-nowrap">Assigned To</th>
              <th className="px-6 py-4 whitespace-nowrap">Due Date</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {workOrders.map((wo) => (
              <tr 
                key={wo.id} 
                onClick={() => onRowClick(wo.id)}
                className="hover:bg-slate-50 transition-colors cursor-pointer group"
              >
                <td className="px-6 py-4 font-mono text-slate-400 text-xs whitespace-nowrap">
                  {wo.id}
                </td>
                <td className="px-6 py-4">
                  <div className="font-medium text-slate-900 group-hover:text-blue-600 transition-colors truncate max-w-[240px]">
                    {wo.title}
                  </div>
                  <div className="text-xs text-slate-400 truncate max-w-[240px] mt-0.5">
                    {wo.category}
                  </div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <StatusBadge priority={wo.priority} />
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <StatusBadge status={wo.status} />
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-slate-700">
                  {wo.assetName}
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="flex items-center gap-2 text-slate-500">
                     <MapPin size={14} />
                     <span className="truncate max-w-[120px]">{wo.location}</span>
                  </div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  {wo.assignedTo ? (
                    <div className="flex items-center gap-2">
                      <img src={wo.assignedTo.avatar} alt="" className="w-6 h-6 rounded-full border border-slate-200" />
                      <span className="truncate max-w-[120px]">{wo.assignedTo.name}</span>
                    </div>
                  ) : (
                    <div className="flex items-center gap-2 text-slate-400">
                      <div className="w-6 h-6 rounded-full bg-slate-100 flex items-center justify-center">
                        <User size={12} />
                      </div>
                      <span>Unassigned</span>
                    </div>
                  )}
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="flex items-center gap-2 text-slate-500">
                     <Calendar size={14} />
                     {new Date(wo.dueDate).toLocaleDateString(undefined, { month: 'short', day: 'numeric' })}
                  </div>
                </td>
              </tr>
            ))}
            
            {workOrders.length === 0 && (
              <tr>
                <td colSpan={8} className="px-6 py-12 text-center text-slate-400">
                  No work orders found matching your criteria.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default WorkOrderTable;