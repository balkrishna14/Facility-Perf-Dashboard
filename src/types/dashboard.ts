export type ApiMode = 'normal' | 'error' | 'empty';

export type ActivityStatus = 'Open' | 'Pending' | 'Completed';

export type ActivityFilter = 'All' | ActivityStatus;

export interface DashboardKpis {
  readonly totalAssets: number;
  readonly activeWorkOrders: number;
  readonly completedWorkOrders: number;
  readonly pendingWorkOrders: number;
  readonly criticalAlerts: number;
}

export interface WorkOrderSummary {
  readonly active: number;
  readonly completed: number;
  readonly pending: number;
  readonly criticalAlerts: number;
}

export interface DailyTrendPoint {
  readonly date: string;
  readonly createdWorkOrders: number;
  readonly completedWorkOrders: number;
}

export interface RecentActivity {
  readonly id: string;
  readonly workOrderCode?: string;
  readonly title: string;
  readonly asset?: string;
  readonly location?: string;
  readonly status: ActivityStatus;
  readonly priority?: 'Low' | 'Medium' | 'High' | 'Critical';
  readonly timestamp: string;
}

export interface DashboardData {
  readonly facilityName: string;
  readonly reportingPeriod: string;
  readonly kpis: DashboardKpis;
  readonly workOrderSummary: WorkOrderSummary;
  readonly workOrderTrend: readonly DailyTrendPoint[];
  readonly recentActivities: readonly RecentActivity[];
}
