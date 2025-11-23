import React, { useState } from 'react';
import { WorkOrder, Status } from '../types';
import StatusBadge from './StatusBadge';
import SmartAssistant from './SmartAssistant';
import { 
  Clock, MapPin, Calendar, User, MoreHorizontal, 
  ChevronLeft, Paperclip, MessageSquare, Activity,
  Sparkles
} from 'lucide-react';

interface WorkOrderDetailProps {
  workOrder: WorkOrder;
  onClose: () => void;
  onStatusChange: (id: string, status: Status) => void;
}

type Tab = 'overview' | 'smart-assist' | 'history' | 'parts';

const WorkOrderDetail: React.FC<WorkOrderDetailProps> = ({ workOrder, onClose, onStatusChange }) => {
  const [activeTab, setActiveTab] = useState<Tab>('overview');

  return (
    <div className="h-full flex flex-col bg-white shadow-2xl">
      {/* Header */}
      <div className="px-6 py-4 border-b border-slate-200 bg-white sticky top-0 z-10">
        <div className="flex items-center justify-between mb-4">
          <button 
            onClick={onClose}
            className="lg:hidden p-2 -ml-2 text-slate-500 hover:text-slate-700 hover:bg-slate-100 rounded-lg transition-colors"
          >
            <ChevronLeft size={20} />
          </button>
          <div className="flex items-center gap-3">
             <span className="font-mono text-sm text-slate-400">{workOrder.id}</span>
             <StatusBadge priority={workOrder.priority} />
          </div>
          <div className="flex items-center gap-2">
             <button className="p-2 text-slate-400 hover:text-slate-600 hover:bg-slate-50 rounded-full transition-colors">
                <MoreHorizontal size={20} />
             </button>
             <button className="hidden sm:block bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors shadow-sm">
                Complete Order
             </button>
          </div>
        </div>

        <h1 className="text-2xl font-bold text-slate-900 mb-2 leading-tight">{workOrder.title}</h1>
        
        <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-slate-500">
          <div className="flex items-center gap-2">
            <div className="p-1.5 bg-slate-100 rounded-full">
               <User size={14} className="text-slate-600"/>
            </div>
            <span>{workOrder.assignedTo?.name || 'Unassigned'}</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="p-1.5 bg-slate-100 rounded-full">
               <MapPin size={14} className="text-slate-600"/>
            </div>
            <span>{workOrder.location}</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="p-1.5 bg-slate-100 rounded-full">
               <Clock size={14} className="text-slate-600"/>
            </div>
            <span>{workOrder.estimatedHours}h Est.</span>
          </div>
        </div>

        {/* Tabs */}
        <div className="flex items-center gap-6 mt-8 -mb-4 overflow-x-auto scrollbar-none">
          <button 
            onClick={() => setActiveTab('overview')}
            className={`pb-4 text-sm font-medium border-b-2 transition-colors whitespace-nowrap ${activeTab === 'overview' ? 'text-blue-600 border-blue-600' : 'text-slate-500 border-transparent hover:text-slate-700'}`}
          >
            Overview
          </button>
          <button 
             onClick={() => setActiveTab('smart-assist')}
             className={`pb-4 text-sm font-medium border-b-2 transition-colors whitespace-nowrap flex items-center gap-2 ${activeTab === 'smart-assist' ? 'text-indigo-600 border-indigo-600' : 'text-slate-500 border-transparent hover:text-slate-700'}`}
          >
            <Sparkles size={14} className={activeTab === 'smart-assist' ? 'text-indigo-600' : 'text-slate-400'} />
            Smart Assist
          </button>
          <button 
             onClick={() => setActiveTab('parts')}
             className={`pb-4 text-sm font-medium border-b-2 transition-colors whitespace-nowrap ${activeTab === 'parts' ? 'text-blue-600 border-blue-600' : 'text-slate-500 border-transparent hover:text-slate-700'}`}
          >
            Parts
          </button>
          <button 
             onClick={() => setActiveTab('history')}
             className={`pb-4 text-sm font-medium border-b-2 transition-colors whitespace-nowrap ${activeTab === 'history' ? 'text-blue-600 border-blue-600' : 'text-slate-500 border-transparent hover:text-slate-700'}`}
          >
            History & Logs
          </button>
        </div>
      </div>

      {/* Content Area */}
      <div className="flex-1 overflow-y-auto p-6 bg-slate-50">
        {activeTab === 'overview' && (
          <div className="max-w-3xl space-y-8">
             <section>
                <h3 className="text-sm font-semibold text-slate-900 uppercase tracking-wider mb-3">Description</h3>
                <div className="bg-white p-4 rounded-xl border border-slate-200 text-slate-700 leading-relaxed">
                  {workOrder.description}
                </div>
             </section>

             <section>
                <h3 className="text-sm font-semibold text-slate-900 uppercase tracking-wider mb-3">Asset Information</h3>
                <div className="bg-white p-4 rounded-xl border border-slate-200 flex items-start gap-4">
                   <div className="w-16 h-16 bg-slate-100 rounded-lg flex items-center justify-center text-slate-400">
                     <Activity size={24} />
                   </div>
                   <div>
                      <h4 className="font-bold text-slate-900">{workOrder.assetName}</h4>
                      <p className="text-sm text-slate-500 mb-2">ID: {workOrder.assetId}</p>
                      <div className="flex gap-2">
                         <span className="px-2 py-1 bg-green-50 text-green-700 text-xs rounded font-medium border border-green-100">Online</span>
                         <span className="px-2 py-1 bg-slate-50 text-slate-600 text-xs rounded font-medium border border-slate-200">Last Service: 30 days ago</span>
                      </div>
                   </div>
                </div>
             </section>
          </div>
        )}

        {activeTab === 'smart-assist' && (
          <div className="max-w-4xl">
            <SmartAssistant workOrder={workOrder} />
          </div>
        )}

        {activeTab === 'history' && (
          <div className="max-w-3xl flex flex-col items-center justify-center h-64 text-slate-400">
             <MessageSquare size={48} className="mb-4 opacity-20" />
             <p>No logs or history recorded yet.</p>
          </div>
        )}

        {activeTab === 'parts' && (
          <div className="max-w-3xl flex flex-col items-center justify-center h-64 text-slate-400">
             <Paperclip size={48} className="mb-4 opacity-20" />
             <p>No parts requested for this order.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default WorkOrderDetail;