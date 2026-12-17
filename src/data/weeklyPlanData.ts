export interface DecVehicleItem {
  id: string;
  name: string;
  segment: 'DL' | 'TB'; // DL: Xe Du lịch, TB: Xe Tải Bus
  thT10: number;
  thT11: number;
  khT12: number;
  thT12: number; // Thực hiện lũy kế tuần T12 (Admin nhập)
  revenuePlan: number; // Doanh thu thuần KH T12 (tỷ đ)
  commissionNetPlan: number; // DTHH còn lại KH T12 (tỷ đ)
  operatingCostPlan: number; // Chi phí hoạt động KH T12 (tỷ đ)
  profitPlan: number; // LNTT KH T12 (tỷ đ)
  breakEven: number; // Doanh số hòa vốn T12 (xe)
}

export interface DecServiceItem {
  id: string;
  name: string;
  thT10: number; // tỷ đ
  thT11: number; // tỷ đ
  khT12: number; // tỷ đ
  thT12: number; // Thực hiện T12 (Admin nhập, tỷ đ)
  commissionPlan: number; // Doanh thu HH (tỷ đ)
  operatingCostPlan: number; // Chi phí hoạt động (tỷ đ)
  profitPlan: number; // LNTT (tỷ đ)
  breakEven: number; // Doanh thu hòa vốn (tỷ đ)
  breakdown: { label: string; khT12: number }[];
}

export interface DecHrRow {
  group: string;
  current: number;
  recruitT12: number;
  projectedEndDec: number;
}

export interface DecPlanData {
  reportTitle: string;
  updatedAt: string;
  vehicles: DecVehicleItem[];
  services: DecServiceItem[];
  companySummary: {
    totalSalesPlan: number; // 385 xe (bao gồm QSD)
    totalSalesT10: number;
    totalSalesT11: number;
    totalRevenuePlan: number; // 247 tỷ
    totalRevenueT10: number;
    totalRevenueT11: number;
    totalProfitPlan: number; // 12.8 tỷ
    totalProfitT10: number;
    totalProfitT11: number;
  };
  hrPlan: DecHrRow[];
}

export const INITIAL_DEC_PLAN: DecPlanData = {
  reportTitle: 'Kế hoạch Kinh doanh & Quản trị Tháng 12/2026',
  updatedAt: '09/12/2026',
  vehicles: [
    {
      id: 'kia',
      name: 'KIA',
      segment: 'DL',
      thT10: 166,
      thT11: 170,
      khT12: 175,
      thT12: 0,
      revenuePlan: 107.2,
      commissionNetPlan: 3.2,
      operatingCostPlan: 2.0,
      profitPlan: 1.3,
      breakEven: 92
    },
    {
      id: 'mazda',
      name: 'MAZDA',
      segment: 'DL',
      thT10: 128,
      thT11: 128,
      khT12: 140,
      thT12: 0,
      revenuePlan: 91.5,
      commissionNetPlan: 2.5,
      operatingCostPlan: 2.0,
      profitPlan: 0.5,
      breakEven: 104
    },
    {
      id: 'peugeot',
      name: 'PEUGEOT',
      segment: 'DL',
      thT10: 1,
      thT11: 2,
      khT12: 2,
      thT12: 0,
      revenuePlan: 1.8,
      commissionNetPlan: 0.0,
      operatingCostPlan: 0.4,
      profitPlan: -0.3,
      breakEven: 18
    },
    {
      id: 'bmw',
      name: 'BMW',
      segment: 'DL',
      thT10: 5,
      thT11: 5,
      khT12: 5,
      thT12: 0,
      revenuePlan: 10.2,
      commissionNetPlan: 0.5,
      operatingCostPlan: 0.4,
      profitPlan: 0.1,
      breakEven: 5
    },
    {
      id: 'tai',
      name: 'Xe Tải',
      segment: 'TB',
      thT10: 54,
      thT11: 47,
      khT12: 51,
      thT12: 0,
      revenuePlan: 18.0,
      commissionNetPlan: 0.9,
      operatingCostPlan: 0.8,
      profitPlan: 0.0,
      breakEven: 44
    },
    {
      id: 'bus',
      name: 'Xe Bus',
      segment: 'TB',
      thT10: 0,
      thT11: 5,
      khT12: 1,
      thT12: 0,
      revenuePlan: 3.4,
      commissionNetPlan: 0.1,
      operatingCostPlan: 0.1,
      profitPlan: 0.0,
      breakEven: 14
    }
  ],
  services: [
    {
      id: 'dvpt_dl',
      name: 'DVPT Xe Du lịch',
      thT10: 12.2,
      thT11: 11.4,
      khT12: 12.8,
      thT12: 0,
      commissionPlan: 4.8,
      operatingCostPlan: 3.3,
      profitPlan: 1.5,
      breakEven: 8.4,
      breakdown: [
        { label: 'Nhóm Kia, Mazda', khT12: 10.9 },
        { label: 'Nhóm Stellantis', khT12: 1.2 },
        { label: 'Nhóm TH BMW', khT12: 0.7 }
      ]
    },
    {
      id: 'dvpt_tb',
      name: 'DVPT Xe Tải Bus',
      thT10: 2.2,
      thT11: 1.9,
      khT12: 2.2,
      thT12: 0,
      commissionPlan: 0.9,
      operatingCostPlan: 0.7,
      profitPlan: 0.2,
      breakEven: 1.8,
      breakdown: [
        { label: 'Xe Tải', khT12: 0.9 },
        { label: 'Xe Bus', khT12: 0.9 },
        { label: 'Bán lẻ PT-VT', khT12: 0.4 }
      ]
    }
  ],
  companySummary: {
    totalSalesPlan: 385,
    totalSalesT10: 354,
    totalSalesT11: 366,
    totalRevenuePlan: 247,
    totalRevenueT10: 205,
    totalRevenueT11: 239,
    totalProfitPlan: 12.8,
    totalProfitT10: 12.1,
    totalProfitT11: 11.9
  },
  hrPlan: [
    { group: '1. Văn phòng Công ty', current: 41, recruitT12: 0, projectedEndDec: 41 },
    { group: '2.1. Bán hàng xe (Showroom)', current: 91, recruitT12: 0, projectedEndDec: 91 },
    { group: '2.2. Dịch vụ Phụ tùng (Showroom)', current: 128, recruitT12: 2, projectedEndDec: 130 },
    { group: '2.3. Hỗ trợ bán hàng (Showroom)', current: 35, recruitT12: 1, projectedEndDec: 36 }
  ]
};

export function sumDecVehicles(vehicles: DecVehicleItem[], segment?: 'DL' | 'TB') {
  const list = segment ? vehicles.filter((v) => v.segment === segment) : vehicles;
  return list.reduce(
    (acc, v) => ({
      thT10: acc.thT10 + v.thT10,
      thT11: acc.thT11 + v.thT11,
      khT12: acc.khT12 + v.khT12,
      thT12: acc.thT12 + v.thT12,
      revenuePlan: Number((acc.revenuePlan + v.revenuePlan).toFixed(1)),
      commissionNetPlan: Number((acc.commissionNetPlan + v.commissionNetPlan).toFixed(1)),
      operatingCostPlan: Number((acc.operatingCostPlan + v.operatingCostPlan).toFixed(1)),
      profitPlan: Number((acc.profitPlan + v.profitPlan).toFixed(1)),
      breakEven: acc.breakEven + v.breakEven
    }),
    {
      thT10: 0,
      thT11: 0,
      khT12: 0,
      thT12: 0,
      revenuePlan: 0,
      commissionNetPlan: 0,
      operatingCostPlan: 0,
      profitPlan: 0,
      breakEven: 0
    }
  );
}

export function calcPct(actual: number, target: number): number {
  if (!target || target <= 0) return 0;
  return Math.round((actual / target) * 100);
}
