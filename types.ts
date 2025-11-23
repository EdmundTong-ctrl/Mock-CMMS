export enum Priority {
  LOW = 'Low',
  MEDIUM = 'Medium',
  HIGH = 'High',
  CRITICAL = 'Critical'
}

export enum Status {
  OPEN = 'Open',
  IN_PROGRESS = 'In Progress',
  ON_HOLD = 'On Hold',
  COMPLETED = 'Completed'
}

export interface Technician {
  id: string;
  name: string;
  avatar: string;
  specialty: string;
}

export interface WorkOrder {
  id: string;
  title: string;
  assetName: string;
  assetId: string;
  description: string;
  priority: Priority;
  status: Status;
  assignedTo?: Technician;
  createdAt: string;
  dueDate: string;
  location: string;
  category: string;
  estimatedHours: number;
}

export interface AISuggestion {
  diagnosis: string;
  recommendedSteps: string[];
  safetyPrecautions: string[];
  requiredParts: string[];
}

export interface Part {
  id: string;
  name: string;
  sku: string;
  stock: number;
  price: number;
}
