import React from 'react';
import ScheduleView from '../components/ScheduleView';
import WorkOrderDetail from '../components/WorkOrderDetail';
import { WorkOrder, Status } from '../types';

interface SchedulePageProps {
  workOrders: WorkOrder[];
  selectedWorkOrderId: string | null;
  setSelectedWorkOrderId: (id: string | null) => void;
  onStatusChange: (id: string, status: Status) => void;
}

export const SchedulePage: React.FC<SchedulePageProps> = ({
  workOrders,
  selectedWorkOrderId,
  setSelectedWorkOrderId,
  onStatusChange
}) => {
  const selectedWorkOrder = workOrders.find(w => w.id === selectedWorkOrderId);

  return (
    <>
      <ScheduleView 
        workOrders={workOrders} 
        onEventClick={setSelectedWorkOrderId}
      />
      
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
};