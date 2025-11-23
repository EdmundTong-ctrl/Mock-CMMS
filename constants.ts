import { Priority, Status, WorkOrder, Technician, Part } from './types';

const today = new Date();
const yesterday = new Date(today); yesterday.setDate(today.getDate() - 1);
const tomorrow = new Date(today); tomorrow.setDate(today.getDate() + 1);
const nextWeek = new Date(today); nextWeek.setDate(today.getDate() + 5);
const nextMonth = new Date(today); nextMonth.setDate(today.getDate() + 25);
const pastDate = new Date(today); pastDate.setDate(today.getDate() - 5);

const formatDate = (d: Date) => d.toISOString();

export const TECHNICIANS: Technician[] = [
  { id: 't1', name: 'Sarah Jenkins', avatar: 'https://picsum.photos/seed/sarah/200', specialty: 'Electrical' },
  { id: 't2', name: 'Mike Ross', avatar: 'https://picsum.photos/seed/mike/200', specialty: 'HVAC' },
  { id: 't3', name: 'David Kim', avatar: 'https://picsum.photos/seed/david/200', specialty: 'Mechanical' },
];

export const PARTS_INVENTORY: Part[] = [
  { id: 'p1', name: 'Hydraulic Filter 500 series', sku: 'HF-500', stock: 12, price: 45.00 },
  { id: 'p2', name: 'Servo Motor NEMA 34', sku: 'SM-N34', stock: 3, price: 450.00 },
  { id: 'p3', name: 'Control Board PCB-v2', sku: 'CB-V2', stock: 5, price: 120.00 },
  { id: 'p4', name: 'Drive Belt A-45', sku: 'DB-A45', stock: 50, price: 15.50 },
];

export const MOCK_WORK_ORDERS: WorkOrder[] = [
  {
    id: 'WO-2024-101',
    title: 'Conveyor Belt Misalignment',
    assetName: 'Main Assembly Line Conveyor',
    assetId: 'ASM-001',
    description: 'The belt is drifting to the left side causing product spill. Needs immediate tension adjustment and alignment check.',
    priority: Priority.HIGH,
    status: Status.IN_PROGRESS,
    assignedTo: TECHNICIANS[2],
    createdAt: formatDate(yesterday),
    dueDate: formatDate(tomorrow),
    location: 'Zone A - Floor 1',
    category: 'Mechanical',
    estimatedHours: 2
  },
  {
    id: 'WO-2024-102',
    title: 'Hydraulic Press Leak',
    assetName: 'Hydraulic Press 50T',
    assetId: 'HP-050',
    description: 'Oil pooling near the base of the unit. Pressure dropping during cycle.',
    priority: Priority.CRITICAL,
    status: Status.OPEN,
    assignedTo: undefined,
    createdAt: formatDate(today),
    dueDate: formatDate(today),
    location: 'Zone B - Floor 1',
    category: 'Hydraulic',
    estimatedHours: 4
  },
  {
    id: 'WO-2024-103',
    title: 'HVAC Unit 3 Warning Light',
    assetName: 'Rooftop HVAC Unit 3',
    assetId: 'HVAC-RT-03',
    description: 'System showing error code E-401. Cooling efficiency reduced.',
    priority: Priority.MEDIUM,
    status: Status.ON_HOLD,
    assignedTo: TECHNICIANS[1],
    createdAt: formatDate(pastDate),
    dueDate: formatDate(nextWeek),
    location: 'Rooftop',
    category: 'HVAC',
    estimatedHours: 3
  },
  {
    id: 'WO-2024-104',
    title: 'Monthly Electrical Inspection',
    assetName: 'Main Breaker Panel A',
    assetId: 'ELEC-PNL-A',
    description: 'Routine thermal imaging and connection torque check.',
    priority: Priority.LOW,
    status: Status.COMPLETED,
    assignedTo: TECHNICIANS[0],
    createdAt: formatDate(pastDate),
    dueDate: formatDate(yesterday),
    location: 'Electrical Room 1',
    category: 'Electrical',
    estimatedHours: 1
  },
  {
    id: 'WO-2024-105',
    title: 'Safety Sensor Calibration',
    assetName: 'Robotic Arm Cell 4',
    assetId: 'ROBO-004',
    description: 'Light curtain sensor requires quarterly calibration and response time testing.',
    priority: Priority.HIGH,
    status: Status.OPEN,
    assignedTo: TECHNICIANS[0],
    createdAt: formatDate(today),
    dueDate: formatDate(tomorrow),
    location: 'Zone C - Floor 2',
    category: 'Electrical',
    estimatedHours: 1.5
  },
  {
    id: 'WO-2024-106',
    title: 'Pump Vibration Analysis',
    assetName: 'Cooling Tower Pump 2',
    assetId: 'PUMP-CT-02',
    description: 'Excessive vibration detected during rounds. Perform vibration analysis to check bearing health.',
    priority: Priority.MEDIUM,
    status: Status.OPEN,
    assignedTo: TECHNICIANS[2],
    createdAt: formatDate(yesterday),
    dueDate: formatDate(nextWeek),
    location: 'Utility Block',
    category: 'Mechanical',
    estimatedHours: 2.5
  }
];