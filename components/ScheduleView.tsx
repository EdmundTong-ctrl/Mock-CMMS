import React, { useState } from 'react';
import { WorkOrder, Priority, Status } from '../types';
import { ChevronLeft, ChevronRight, Calendar as CalendarIcon, Clock } from 'lucide-react';

interface ScheduleViewProps {
  workOrders: WorkOrder[];
  onEventClick: (id: string) => void;
}

const DAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
const MONTHS = [
  'January', 'February', 'March', 'April', 'May', 'June', 
  'July', 'August', 'September', 'October', 'November', 'December'
];

const ScheduleView: React.FC<ScheduleViewProps> = ({ workOrders, onEventClick }) => {
  const [currentDate, setCurrentDate] = useState(new Date());

  const getDaysInMonth = (date: Date) => {
    const year = date.getFullYear();
    const month = date.getMonth();
    return new Date(year, month + 1, 0).getDate();
  };

  const getFirstDayOfMonth = (date: Date) => {
    const year = date.getFullYear();
    const month = date.getMonth();
    return new Date(year, month, 1).getDay();
  };

  const prevMonth = () => {
    setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() - 1, 1));
  };

  const nextMonth = () => {
    setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() + 1, 1));
  };

  const goToToday = () => {
    setCurrentDate(new Date());
  };

  const renderCalendarDays = () => {
    const daysInMonth = getDaysInMonth(currentDate);
    const firstDay = getFirstDayOfMonth(currentDate);
    const days = [];

    // Empty cells for days before start of month
    for (let i = 0; i < firstDay; i++) {
      days.push(<div key={`empty-${i}`} className="bg-slate-50/50 min-h-[120px] border-b border-r border-slate-200"></div>);
    }

    // Days of the month
    for (let day = 1; day <= daysInMonth; day++) {
      const dateString = new Date(currentDate.getFullYear(), currentDate.getMonth(), day).toDateString();
      const isToday = new Date().toDateString() === dateString;
      
      // Find events for this day
      // We compare simple ISO date strings YYYY-MM-DD to match common storage format
      const targetDateStr = new Date(currentDate.getFullYear(), currentDate.getMonth(), day).toISOString().split('T')[0];
      
      const daysEvents = workOrders.filter(wo => {
        if (!wo.dueDate) return false;
        return wo.dueDate.startsWith(targetDateStr);
      });

      days.push(
        <div 
          key={day} 
          className={`min-h-[120px] bg-white border-b border-r border-slate-200 p-2 transition-colors hover:bg-slate-50 group relative ${isToday ? 'bg-blue-50/30' : ''}`}
        >
          <div className="flex justify-between items-start mb-2">
            <span 
              className={`
                w-7 h-7 flex items-center justify-center rounded-full text-sm font-medium
                ${isToday ? 'bg-blue-600 text-white shadow-sm' : 'text-slate-700'}
              `}
            >
              {day}
            </span>
            {isToday && <span className="text-[10px] font-bold text-blue-600 uppercase tracking-wide">Today</span>}
          </div>
          
          <div className="space-y-1.5">
            {daysEvents.map(wo => {
               let colorClass = 'bg-slate-100 text-slate-700 border-slate-200';
               if (wo.priority === Priority.CRITICAL) colorClass = 'bg-red-100 text-red-800 border-red-200';
               else if (wo.priority === Priority.HIGH) colorClass = 'bg-orange-100 text-orange-800 border-orange-200';
               else if (wo.priority === Priority.MEDIUM) colorClass = 'bg-blue-100 text-blue-800 border-blue-200';
               else if (wo.status === Status.COMPLETED) colorClass = 'bg-emerald-100 text-emerald-800 border-emerald-200 line-through opacity-70';

               return (
                <button
                  key={wo.id}
                  onClick={(e) => { e.stopPropagation(); onEventClick(wo.id); }}
                  className={`
                    w-full text-left text-[11px] px-2 py-1 rounded border truncate transition-all hover:scale-[1.02] hover:shadow-sm
                    ${colorClass}
                  `}
                  title={`${wo.title} (${wo.status})`}
                >
                  <span className="font-semibold mr-1">{wo.id.split('-')[2]}</span>
                  {wo.title}
                </button>
               );
            })}
          </div>
        </div>
      );
    }

    // Fill remaining cells to complete the grid if needed (optional, but looks nicer)
    const totalCells = days.length;
    const remainingCells = 7 - (totalCells % 7);
    if (remainingCells < 7) {
      for (let i = 0; i < remainingCells; i++) {
        days.push(<div key={`empty-end-${i}`} className="bg-slate-50/50 min-h-[120px] border-b border-r border-slate-200"></div>);
      }
    }

    return days;
  };

  return (
    <div className="h-full flex flex-col bg-slate-50 p-6 overflow-hidden">
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-center justify-between mb-6 gap-4">
        <div className="flex items-center gap-4">
          <div className="p-3 bg-white border border-slate-200 rounded-xl shadow-sm">
            <CalendarIcon className="text-blue-600" size={24} />
          </div>
          <div>
            <h2 className="text-2xl font-bold text-slate-900">
              {MONTHS[currentDate.getMonth()]} {currentDate.getFullYear()}
            </h2>
            <p className="text-slate-500 text-sm">Maintenance Schedule</p>
          </div>
        </div>

        <div className="flex items-center bg-white rounded-lg border border-slate-200 shadow-sm p-1">
          <button onClick={prevMonth} className="p-2 hover:bg-slate-100 rounded-md text-slate-600 transition-colors">
            <ChevronLeft size={20} />
          </button>
          <div className="h-6 w-px bg-slate-200 mx-1"></div>
          <button onClick={goToToday} className="px-4 py-1.5 text-sm font-medium text-slate-700 hover:bg-slate-100 rounded-md transition-colors">
            Today
          </button>
          <div className="h-6 w-px bg-slate-200 mx-1"></div>
          <button onClick={nextMonth} className="p-2 hover:bg-slate-100 rounded-md text-slate-600 transition-colors">
            <ChevronRight size={20} />
          </button>
        </div>
      </div>

      {/* Calendar Grid */}
      <div className="flex-1 bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden flex flex-col min-h-0">
        {/* Days Header */}
        <div className="grid grid-cols-7 border-b border-slate-200 bg-slate-50">
          {DAYS.map(day => (
            <div key={day} className="py-3 text-center text-xs font-semibold text-slate-500 uppercase tracking-wider">
              {day}
            </div>
          ))}
        </div>
        
        {/* Calendar Body */}
        <div className="flex-1 overflow-y-auto">
          <div className="grid grid-cols-7 auto-rows-fr min-h-full">
             {renderCalendarDays()}
          </div>
        </div>
      </div>
      
      {/* Legend */}
      <div className="mt-4 flex flex-wrap items-center gap-4 text-xs text-slate-500">
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded-full bg-red-100 border border-red-200"></div>
          <span>Critical</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded-full bg-orange-100 border border-orange-200"></div>
          <span>High</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded-full bg-blue-100 border border-blue-200"></div>
          <span>Medium/Low</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded-full bg-emerald-100 border border-emerald-200"></div>
          <span>Completed</span>
        </div>
      </div>
    </div>
  );
};

export default ScheduleView;