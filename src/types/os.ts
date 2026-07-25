export type OSBootState = 'BOOTING' | 'BOOT_MENU' | 'SETUP' | 'INSTALLING' | 'LOGIN' | 'LOCKED' | 'DESKTOP' | 'SHUTDOWN' | 'RESTART' | 'SLEEP';

export type OSTheme = 'dark' | 'light' | 'midnight' | 'cyberpunk' | 'emerald';

export interface OSInstance {
  id: string;
  packId: string;
  name: string;
  licenseKey: string;
  installedAt: number;
  password?: string;
}

export interface UserProfile {
  id: string;
  name: string;
  email: string;
  avatar: string;
  role: 'SuperAdmin' | 'Admin' | 'Manager' | 'Doctor' | 'Teacher' | 'Staff' | 'Guest';
  organization: string;
  department: string;
}

export type AppCategory = 'Core' | 'Industry' | 'Development' | 'Utilities' | 'Analytics';

export interface AppDefinition {
  id: string;
  name: string;
  icon: string; // Lucide icon identifier
  category: AppCategory;
  description: string;
  componentKey: string;
  defaultWidth?: number;
  defaultHeight?: number;
  packId?: string; // If provided by an Industry Pack
}

export interface OSWindow {
  id: string;
  appId: string;
  title: string;
  icon: string;
  componentKey: string;
  isMinimized: boolean;
  isMaximized: boolean;
  zIndex: number;
  position: { x: number; y: number };
  size: { width: number; height: number };
  params?: Record<string, any>;
}

export interface DBColumn {
  name: string;
  type: 'string' | 'number' | 'boolean' | 'date' | 'json' | 'badge';
  primaryKey?: boolean;
}

export interface DBTableSchema {
  tableName: string;
  description: string;
  packId: string;
  columns: DBColumn[];
  rows: Record<string, any>[];
}

export interface WorkflowNode {
  id: string;
  type: 'trigger' | 'filter' | 'action' | 'ai' | 'notification';
  title: string;
  description: string;
  icon: string;
  config: Record<string, any>;
  position: { x: number; y: number };
}

export interface WorkflowEdge {
  id: string;
  source: string;
  target: string;
  label?: string;
}

export interface Workflow {
  id: string;
  name: string;
  packId?: string;
  active: boolean;
  nodes: WorkflowNode[];
  edges: WorkflowEdge[];
  lastRunAt?: string;
  executionCount: number;
}

export interface IndustryPack {
  id: string;
  name: string;
  tagline: string;
  icon: string;
  category: 'Healthcare' | 'Education' | 'Commerce' | 'Services' | 'Public Sector' | 'Operations';
  description: string;
  version: string;
  author: string;
  installed: boolean;
  installedAt?: string;
  apps: AppDefinition[];
  tables: DBTableSchema[];
  workflows: Workflow[];
  features: string[];
  metrics: { label: string; value: string; change: string }[];
  sampleDataSummary: string;
}

export interface FileItem {
  id: string;
  name: string;
  type: 'file' | 'folder';
  parentId: string | null;
  size?: string;
  mimeType?: string;
  content?: string;
  updatedAt: string;
  isRecycleBin?: boolean;
}

export interface OSNotification {
  id: string;
  title: string;
  message: string;
  timestamp: string;
  type: 'info' | 'success' | 'warning' | 'error';
  appId?: string;
  read: boolean;
}

export interface SystemProcess {
  pid: number;
  name: string;
  type: 'System' | 'Pack' | 'App' | 'Worker';
  cpu: number;
  memory: number; // MB
  status: 'Running' | 'Idle' | 'Sleeping';
}
