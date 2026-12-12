import type { ApiMode, DashboardData } from '../types/dashboard';

const SIMULATED_LATENCY_MS = 600;

const dashboardData: DashboardData = {
  facilityName: 'Xempla Corporate Office',
  reportingPeriod: '06 Dec – 12 Dec 2026',
  kpis: {
    totalAssets: 250,
    activeWorkOrders: 32,
    completedWorkOrders: 118,
    pendingWorkOrders: 15,
    criticalAlerts: 4,
  },
  workOrderSummary: {
    active: 32,
    completed: 118,
    pending: 15,
    criticalAlerts: 4,
  },
  workOrderTrend: [
    { date: '06 Dec', createdWorkOrders: 12, completedWorkOrders: 8 },
    { date: '07 Dec', createdWorkOrders: 18, completedWorkOrders: 14 },
    { date: '08 Dec', createdWorkOrders: 15, completedWorkOrders: 11 },
    { date: '09 Dec', createdWorkOrders: 22, completedWorkOrders: 17 },
    { date: '10 Dec', createdWorkOrders: 20, completedWorkOrders: 19 },
    { date: '11 Dec', createdWorkOrders: 25, completedWorkOrders: 21 },
    { date: '12 Dec', createdWorkOrders: 17, completedWorkOrders: 15 },
  ],
  recentActivities: [
    {
      id: 'act-1',
      title: 'AHU-01 Maintenance',
      status: 'Completed',
      timestamp: '2026-12-09',
    },
    {
      id: 'act-2',
      title: 'Chiller-02 Inspection',
      status: 'Pending',
      timestamp: '2026-12-10',
    },
    {
      id: 'act-3',
      title: 'Pump-01 Repair',
      status: 'Open',
      timestamp: '2026-12-10',
    },
  ],
};

const emptyDashboardData: DashboardData = {
  facilityName: 'Xempla Corporate Office',
  reportingPeriod: '06 Dec – 12 Dec 2026',
  kpis: {
    totalAssets: 0,
    activeWorkOrders: 0,
    completedWorkOrders: 0,
    pendingWorkOrders: 0,
    criticalAlerts: 0,
  },
  workOrderSummary: {
    active: 0,
    completed: 0,
    pending: 0,
    criticalAlerts: 0,
  },
  workOrderTrend: [],
  recentActivities: [],
};

export async function fetchDashboardData(
  mode: ApiMode = 'normal',
): Promise<DashboardData> {
  await new Promise<void>((resolve) => {
    setTimeout(resolve, SIMULATED_LATENCY_MS);
  });

  if (mode === 'error') {
    throw new Error(
      'Unable to retrieve facility telemetry and work order records. Please retry.',
    );
  }

  if (mode === 'empty') {
    return emptyDashboardData;
  }

  return dashboardData;
}
