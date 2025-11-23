import React, { useState, useMemo } from 'react';
import { MOCK_WORK_ORDERS } from './constants';
import { WorkOrder, Status, Priority } from './types';
import NewWorkOrderModal from './components/NewWorkOrderModal';

// Next.js-style Component Imports
import { Layout } from './components/Layout';
import { WorkOrdersPage } from './pages/WorkOrdersPage';
import { SchedulePage } from './pages/SchedulePage';
import { DashboardPage } from './pages/DashboardPage';

type ViewMode = 'split' | 'table';
type PageView = 'work-orders' | 'schedule' | 'dashboard';

function App() {
  // Global Application State (Simulating Server State/URL State)
  const [currentView, setCurrentView] = useState<PageView>('work-orders');
  const [workOrders, setWorkOrders] = useState<WorkOrder[]>(MOCK_WORK_ORDERS);
  const [selectedWorkOrderId, setSelectedWorkOrderId] = useState<string | null>(MOCK_WORK_ORDERS[0].id);
  
  // UI State
  const [filterStatus, setFilterStatus] = useState<Status | 'All'>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
  const [listViewMode, setListViewMode] = useState<ViewMode>('split');

  // Derived State (Data Processing)
  const filteredWorkOrders = useMemo(() => {
    return workOrders.filter(wo => {
      const matchesSearch = 
        wo.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
        wo.assetName.toLowerCase().includes(searchQuery.toLowerCase()) ||
        wo.id.toLowerCase().includes(searchQuery.toLowerCase());
      
      const matchesFilter = filterStatus === 'All' || wo.status === filterStatus;
      
      return matchesSearch && matchesFilter;
    });
  }, [workOrders, searchQuery, filterStatus]);

  // Handlers
  const handleStatusChange = (id: string, newStatus: Status) => {
    setWorkOrders(prev => prev.map(wo => 
      wo.id === id ? { ...wo, status: newStatus } : wo
    ));
  };

  const handleCreateOrder = (orderData: Partial<WorkOrder>) => {
    const newOrder: WorkOrder = {
      id: `WO-${new Date().getFullYear()}-${105 + workOrders.length}`,
      title: orderData.title!,
      assetName: orderData.assetName!,
      assetId: `AST-${Math.floor(Math.random() * 9000) + 1000}`,
      description: orderData.description!,
      priority: orderData.priority || Priority.MEDIUM,
      status: Status.OPEN,
      createdAt: new Date().toISOString(),
      dueDate: orderData.dueDate ? new Date(orderData.dueDate).toISOString() : new Date(Date.now() + 48 * 60 * 60 * 1000).toISOString(),
      location: orderData.location || 'Unknown Location',
      category: orderData.category || 'General',
      estimatedHours: Number(orderData.estimatedHours) || 1,
      assignedTo: undefined,
    };
    
    setWorkOrders(prev => [newOrder, ...prev]);
    setCurrentView('work-orders');
    setSelectedWorkOrderId(newOrder.id);
    setIsCreateModalOpen(false);
    setFilterStatus('All');
  };

  // Router Logic
  return (
    <>
      <Layout
        currentView={currentView}
        onNavigate={setCurrentView}
        workOrders={workOrders}
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
        filterStatus={filterStatus}
        setFilterStatus={setFilterStatus}
        onNewOrder={() => setIsCreateModalOpen(true)}
        listViewMode={listViewMode}
        setListViewMode={setListViewMode}
      >
        {currentView === 'work-orders' && (
          <WorkOrdersPage 
            workOrders={filteredWorkOrders}
            selectedWorkOrderId={selectedWorkOrderId}
            setSelectedWorkOrderId={setSelectedWorkOrderId}
            listViewMode={listViewMode}
            onStatusChange={handleStatusChange}
          />
        )}

        {currentView === 'schedule' && (
          <SchedulePage 
            workOrders={filteredWorkOrders}
            selectedWorkOrderId={selectedWorkOrderId}
            setSelectedWorkOrderId={setSelectedWorkOrderId}
            onStatusChange={handleStatusChange}
          />
        )}

        {currentView === 'dashboard' && (
          <DashboardPage />
        )}
      </Layout>

      <NewWorkOrderModal 
        isOpen={isCreateModalOpen} 
        onClose={() => setIsCreateModalOpen(false)} 
        onSubmit={handleCreateOrder} 
      />
    </>
  );
}

export default App;