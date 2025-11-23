import React from 'react';
import { WorkOrder, Status } from '../types';
import WorkOrderCard from '../components/WorkOrderCard';
import WorkOrderDetail from '../components/WorkOrderDetail';
import WorkOrderTable from '../components/WorkOrderTable';
import { Filter, ClipboardList } from 'lucide-react';

interface WorkOrdersPageProps {
  workOrders: WorkOrder[];
  selectedWorkOrderId: string | null;
  setSelectedWorkOrderId: (id: string | null) => void;
  listViewMode: 'split' | 'table';
  onStatusChange: (id: string, status: Status) => void;
}

export const WorkOrdersPage: React.FC<WorkOrdersPageProps> = ({
  workOrders,
  selectedWorkOrderId,
  setSelectedWorkOrderId,
  listViewMode,
  onStatusChange
}) => {
  const selectedWorkOrder = workOrders.find(w => w.id === selectedWorkOrderId);

  if (listViewMode === 'table') {
    return (
      <>
        <div className="h-full overflow-y-auto p-6 bg-slate-50">
           <WorkOrderTable 
             workOrders={workOrders} 
             onRowClick={setSelectedWorkOrderId} 
           />
        </div>
        {selectedWorkOrderId && selectedWorkOrder && (
           <div className="absolute inset-0 z-40 flex justify-end bg-slate-900/20 backdrop-blur-[1px]">
              <div 
                className="w-full md:w-[800px] h-full bg-white shadow-2xl animate-in slide-in-from-right duration-300 flex flex-col"
                role="dialog"
              >
                 <WorkOrderDetail 
                   workOrder={selectedWorkOrder} 
                   onClose={() => setSelectedWorkOrderId(null)}
                   onStatusChange={onStatusChange}
                 />
              </div>
           </div>
        )}
      </>
    );
  }

  // Split View
  return (
    <div className="flex h-full">
      {/* List Column */}
      <div className={`
        w-full md:w-96 border-r border-slate-200 bg-white flex flex-col z-10 overflow-hidden
        ${selectedWorkOrderId ? 'hidden md:flex' : 'flex'}
      `}>
        <div className="flex-1 overflow-y-auto p-3 bg-slate-50">
          {workOrders.map(wo => (
            <WorkOrderCard 
              key={wo.id} 
              workOrder={wo} 
              isActive={selectedWorkOrderId === wo.id}
              onClick={setSelectedWorkOrderId}
            />
          ))}
          {workOrders.length === 0 && (
             <div className="text-center py-10 px-4">
                <div className="w-12 h-12 bg-slate-100 rounded-full flex items-center justify-center mx-auto mb-3 text-slate-400">
                   <Filter size={20} />
                </div>
                <h3 className="text-slate-900 font-medium mb-1">No Work Orders Found</h3>
                <p className="text-sm text-slate-500">Try adjusting your search or filters.</p>
             </div>
          )}
        </div>
      </div>

      {/* Detail Column */}
      <div className={`
        flex-1 bg-slate-50 relative h-full
        ${!selectedWorkOrderId ? 'hidden md:flex items-center justify-center' : 'flex'}
      `}>
        {selectedWorkOrderId && selectedWorkOrder ? (
          <WorkOrderDetail 
            workOrder={selectedWorkOrder} 
            onClose={() => setSelectedWorkOrderId(null)}
            onStatusChange={onStatusChange}
          />
        ) : (
          <div className="text-center p-8 opacity-50">
            <div className="w-32 h-32 bg-slate-200 rounded-full mx-auto mb-6 flex items-center justify-center">
               <ClipboardList className="text-slate-400 w-16 h-16" />
            </div>
            <h2 className="text-2xl font-bold text-slate-800 mb-2">Select a Work Order</h2>
            <p className="text-slate-500">Choose an item from the list to view details.</p>
          </div>
        )}
      </div>
    </div>
  );
};