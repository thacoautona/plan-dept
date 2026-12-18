export interface ComparisonMetric2027 {
  name: string;
  y2026: string;
  t1_2027: string;
  q1_2027: string;
  kh2027: string;
  growth: string;
}

export interface Pillar2027 {
  num: string;
  title: string;
  desc: string;
}

export interface AreaDirectionRow {
  topic: string;
  direction: string;
}

export interface BusinessArea2027 {
  code: string;
  title: string;
  category: 'Kinh doanh' | 'Quản trị & Hỗ trợ';
  orientation: string;
  rows: AreaDirectionRow[];
  kpis?: string[];
  note?: string;
}

export interface ShowroomPlan2027 {
  id: string;
  name: string;
  brands: string;
  direction: string;
  y2025: { ds: string; dt: string; ln: string };
  y2026: { ds: string; dt: string; ln: string };
  t1_2027: { ds: string; dt: string; ln: string };
  y2027: { ds: string; dt: string; ln: string; detail: string };
}

export interface Quarter1BrandMetric {
  name: string;
  unit: string;
  t1_2027: string;
  q1_2027: string;
  y2027: string;
  revQ1: string;
  rev2027: string;
  profitQ1: string;
  profit2027: string;
  breakEvenQ1: string;
  breakEven2027: string;
}

export interface HrPlanRow2027 {
  dept: string;
  start2026: number;
  hired2026: number;
  resigned2026: number;
  turnoverRate: string;
  current: number;
  end2026: number;
  hireQ1: number;
  endQ1_2027: number;
  end2027: number;
}

export const OVERALL_KPIS_2027 = [
  { label: 'Tổng doanh thu 2027', value: '3.045,0 tỷ', delta: '↑ 14,4% vs 2026 (2.661 tỷ)' },
  { label: 'Tổng Lợi nhuận 2027', value: '33,8 tỷ', delta: '↑ 20,7% vs 2026 (28,0 tỷ)' },
  { label: 'Tổng Doanh số xe 2027', value: '4.611 xe', delta: 'DL: 3.550 • Tải Bus: 956 • QSD: 100' },
  { label: 'Doanh thu DVPT 2027', value: '189,5 tỷ', delta: 'DL: 160,0 tỷ • Tải Bus: 29,5 tỷ' },
  { label: 'Kế hoạch Quý I/2027', value: '985 xe', delta: 'DT: 640 tỷ • LN: 6,3 tỷ' },
  { label: 'Định biên Nhân sự 2027', value: '306 – 312 NS', delta: 'Q1: 306 NS • Cuối năm: 312 NS' }
];

export const COMPARISON_TABLE_2027: ComparisonMetric2027[] = [
  { name: 'Kia (xe)', y2026: '1.713', t1_2027: '185', q1_2027: '403', kh2027: '1.836', growth: '7,2%' },
  { name: 'Mazda (xe)', y2026: '1.413', t1_2027: '152', q1_2027: '342', kh2027: '1.579', growth: '11,7%' },
  { name: 'Peugeot (xe)', y2026: '53', t1_2027: '5', q1_2027: '11', kh2027: '65', growth: '22,6%' },
  { name: 'BMW (xe)', y2026: '51', t1_2027: '6', q1_2027: '14', kh2027: '70', growth: '37,3%' },
  { name: 'Xe DL đã QSD (xe)', y2026: '34', t1_2027: '6', q1_2027: '16', kh2027: '100', growth: '194,1%' },
  { name: 'Xe Tải (xe)', y2026: '643', t1_2027: '52', q1_2027: '166', kh2027: '856', growth: '33,1%' },
  { name: 'Xe Bus (xe)', y2026: '89', t1_2027: '10', q1_2027: '25', kh2027: '100', growth: '12,4%' },
  { name: 'DT DVPT Du lịch (tỷ)', y2026: '141,1', t1_2027: '13,0', q1_2027: '35,3', kh2027: '160,0', growth: '13,4%' },
  { name: 'DT DVPT Tải, Bus (tỷ)', y2026: '24,5', t1_2027: '2,1', q1_2027: '5,6', kh2027: '29,5', growth: '20,4%' },
  { name: 'Tổng Doanh số (xe)', y2026: '3.983', t1_2027: '418', q1_2027: '985', kh2027: '4.611', growth: '15,8%' },
  { name: 'Tổng Doanh thu (tỷ)', y2026: '2.661', t1_2027: '277', q1_2027: '640', kh2027: '3.045', growth: '14,4%' },
  { name: 'Tổng Lợi nhuận (tỷ)', y2026: '28,0', t1_2027: '3,2', q1_2027: '6,3', kh2027: '33,8', growth: '20,7%' }
];

export const QUARTER1_BRAND_METRICS: Quarter1BrandMetric[] = [
  { name: 'Kia', unit: 'xe', t1_2027: '185', q1_2027: '403', y2027: '1.836', revQ1: '213,2 tỷ', rev2027: '1.005,8 tỷ', profitQ1: '1,6 tỷ', profit2027: '9,6 tỷ', breakEvenQ1: '284 xe', breakEven2027: '1.164 xe' },
  { name: 'Mazda', unit: 'xe', t1_2027: '152', q1_2027: '342', y2027: '1.579', revQ1: '208,8 tỷ', rev2027: '999,8 tỷ', profitQ1: '1,1 tỷ', profit2027: '6,6 tỷ', breakEvenQ1: '271 xe', breakEven2027: '1.146 xe' },
  { name: 'Peugeot', unit: 'xe', t1_2027: '5', q1_2027: '11', y2027: '65', revQ1: '10,3 tỷ', rev2027: '57,6 tỷ', profitQ1: '-0,6 tỷ', profit2027: '-1,9 tỷ', breakEvenQ1: '45 xe', breakEven2027: '180 xe' },
  { name: 'BMW', unit: 'xe', t1_2027: '6', q1_2027: '14', y2027: '70', revQ1: '33,1 tỷ', rev2027: '158,0 tỷ', profitQ1: '0,5 tỷ', profit2027: '2,0 tỷ', breakEvenQ1: '15 xe', breakEven2027: '60 xe' },
  { name: 'Xe DL đã QSD', unit: 'xe', t1_2027: '6', q1_2027: '16', y2027: '100', revQ1: '—', rev2027: '—', profitQ1: '—', profit2027: '—', breakEvenQ1: '—', breakEven2027: '—' },
  { name: 'Xe Tải', unit: 'xe', t1_2027: '52', q1_2027: '166', y2027: '856', revQ1: '53,4 tỷ', rev2027: '296,2 tỷ', profitQ1: '0,3 tỷ', profit2027: '1,4 tỷ', breakEvenQ1: '134 xe', breakEven2027: '699 xe' },
  { name: 'Xe Bus', unit: 'xe', t1_2027: '10', q1_2027: '25', y2027: '100', revQ1: '80,7 tỷ', rev2027: '338,4 tỷ', profitQ1: '0,4 tỷ', profit2027: '1,7 tỷ', breakEvenQ1: '19 xe', breakEven2027: '76 xe' },
  { name: 'DVPT Xe Du lịch', unit: 'tỷ', t1_2027: '13,0 tỷ', q1_2027: '35,3 tỷ', y2027: '160,0 tỷ', revQ1: '35,3 tỷ', rev2027: '160,0 tỷ', profitQ1: '4,2 tỷ', profit2027: '20,6 tỷ', breakEvenQ1: '22,8 tỷ', breakEven2027: '96,4 tỷ' },
  { name: 'DVPT Xe Tải, Bus', unit: 'tỷ', t1_2027: '2,1 tỷ', q1_2027: '5,6 tỷ', y2027: '29,5 tỷ', revQ1: '5,6 tỷ', rev2027: '29,5 tỷ', profitQ1: '0,2 tỷ', profit2027: '1,8 tỷ', breakEvenQ1: '5,0 tỷ', breakEven2027: '22,9 tỷ' }
];

export const HR_PLAN_2027: HrPlanRow2027[] = [
  { dept: '1. Văn phòng Công ty', start2026: 41, hired2026: 3, resigned2026: 4, turnoverRate: '10%', current: 41, end2026: 41, hireQ1: 0, endQ1_2027: 41, end2027: 41 },
  { dept: '2. Showroom (Tổng)', start2026: 234, hired2026: 54, resigned2026: 36, turnoverRate: '15%', current: 254, end2026: 257, hireQ1: 8, endQ1_2027: 265, end2027: 271 },
  { dept: '   - Bán hàng xe', start2026: 83, hired2026: 29, resigned2026: 19, turnoverRate: '22%', current: 91, end2026: 91, hireQ1: 6, endQ1_2027: 97, end2027: 101 },
  { dept: '   - Dịch vụ Phụ tùng', start2026: 114, hired2026: 24, resigned2026: 15, turnoverRate: '12%', current: 128, end2026: 130, hireQ1: 2, endQ1_2027: 132, end2027: 133 },
  { dept: '   - Hỗ trợ bán hàng', start2026: 37, hired2026: 1, resigned2026: 2, turnoverRate: '6%', current: 35, end2026: 36, hireQ1: 0, endQ1_2027: 36, end2027: 37 },
  { dept: 'TỔNG TOÀN CÔNG TY', start2026: 275, hired2026: 57, resigned2026: 40, turnoverRate: '14%', current: 295, end2026: 298, hireQ1: 8, endQ1_2027: 306, end2027: 312 }
];

export const PILLARS_2027: Pillar2027[] = [
  {
    num: '01',
    title: 'Thị trường và thị phần',
    desc: 'Chủ động chiếm lĩnh thị trường theo địa bàn, phân khúc và mẫu xe.'
  },
  {
    num: '02',
    title: 'Hiệu quả kinh doanh',
    desc: 'Quản trị doanh thu, lợi nhuận theo thương hiệu, mảng hoạt động và showroom.'
  },
  {
    num: '03',
    title: 'Khách hàng',
    desc: 'Khai thác tối đa vòng đời khách hàng từ bán xe đến DVPT và mua lại xe.'
  },
  {
    num: '04',
    title: 'Năng suất lao động',
    desc: 'Quản trị kết quả đến từng vị trí công việc, nâng cao năng lực đội ngũ.'
  },
  {
    num: '05',
    title: 'Tài chính và nguồn lực',
    desc: 'Kiểm soát dòng tiền, tồn kho, công nợ, chi phí và hiệu quả đầu tư.'
  },
  {
    num: '06',
    title: 'Kỷ luật quản trị',
    desc: 'Rõ mục tiêu, rõ trách nhiệm, rõ thời hạn, rõ kết quả và kiểm soát thường xuyên.'
  }
];

export const AREAS_2027: BusinessArea2027[] = [
  {
    code: '01',
    title: 'Kinh doanh xe du lịch',
    category: 'Kinh doanh',
    orientation:
      'Giữ doanh số lớn các mẫu Seltos, Sonet, Carens, CX8, CX5, Mazda 2 để tăng thị phần; đẩy mạnh nhóm xe cao cấp Kia Mazda (trên 10%), xử lý tồn hồ sơ Peugeot và Pre-Sale xe CBU BMW.',
    rows: [
      { topic: 'Quản trị thị trường', direction: 'Phân giao địa bàn, quản trị dung lượng và thị phần theo từng khu vực, từng mẫu xe.' },
      { topic: 'Kia, Mazda', direction: 'Giữ vững các phân khúc chủ lực; gia tăng nhóm xe cao cấp Kia, Mazda từ 9% lên trên 10%.' },
      { topic: 'Peugeot', direction: 'Xử lý dứt điểm 10 xe tồn hồ sơ (lỗ 1,7 tỷ) và 1 xe hủy (lỗ 130 triệu); đẩy mạnh 3008, 5008 All new và 408 cá nhân hóa.' },
      { topic: 'BMW, MINI', direction: 'Giữ doanh số lớn X1, X3; triển khai Pre-Sale các mẫu xe CBU để gia tăng hiệu quả kinh doanh.' },
      { topic: 'Xe đã QSD', direction: 'Phát triển hoạt động thu mua, đổi xe, bán xe đã qua sử dụng gắn với bán xe mới (KH 100 xe; Q1: 16 xe).' },
      { topic: 'Quản trị bán hàng', direction: 'Kiểm soát chặt chẽ chi phí, DTHHCL, tình trạng hủy XHĐ và tiến độ thanh toán.' }
    ],
    kpis: [
      'Tổng Xe DL mới: 3.550 xe (Q1: 770 xe)',
      'Kia: 1.836 xe • Mazda: 1.579 xe',
      'Peugeot: 65 xe • BMW: 70 xe • QSD: 100 xe',
      'DT thuần Kia & Mazda: 2.005,6 tỷ • Cao cấp: 215,5 tỷ',
      'LNTT Kia & Mazda: 16,2 tỷ • Cao cấp: 0,1 tỷ'
    ]
  },
  {
    code: '02',
    title: 'Kinh doanh xe tải, bus',
    category: 'Kinh doanh',
    orientation:
      'Gia tăng năng lực cạnh tranh xe TNMD (mục tiêu thị phần 70%); tăng trưởng nhanh xe Tải Trung; đưa xe đầu kéo vào các khách hàng lô lớn (100 xe, 15–20% thị phần); triển khai xe năng lượng mới.',
    rows: [
      { topic: 'Xe tải nhẹ', direction: 'Gia tăng năng lực cạnh tranh xe TNMD; nâng thị phần từ 59% lên 70%.' },
      { topic: 'Xe tải trung, tải nặng', direction: 'Tăng trưởng nhanh xe Tải Trung; khai thác khách hàng theo ngành nghề sản xuất, vận tải.' },
      { topic: 'Xe đầu kéo & SMRM', direction: 'Tập trung khách hàng doanh nghiệp lô lớn (mục tiêu 100 xe, chiếm 15–20% thị phần).' },
      { topic: 'Xe bus', direction: 'Quản trị khách hàng vận tải hành khách, du lịch, trường học và doanh nghiệp (KH 100 xe).' },
      { topic: 'Xe năng lượng mới', direction: 'Chủ động phát triển thị trường, tiếp cận khách hàng và chiếm lĩnh thị phần.' }
    ],
    kpis: [
      'Tổng Tải & Bus: 956 xe (Q1: 191 xe)',
      'Xe Tải: 856 xe (Q1: 166 xe) • LNTT: 1,4 tỷ',
      'Xe Bus: 100 xe (Q1: 25 xe) • LNTT: 1,7 tỷ',
      'Tổng DT thuần: 634,6 tỷ • LNTT: 3,0 tỷ'
    ]
  },
  {
    code: '03',
    title: 'Kinh doanh dịch vụ phụ tùng xe du lịch',
    category: 'Kinh doanh',
    orientation:
      'Triển khai chính sách CSKH thu hút khách hàng vào xưởng, nâng tỷ lệ khai thác NBH từ 52% lên 60%; tăng tỷ lệ DVGT/RO đạt 15%; đào tạo TVDV nâng DT/lượt xe từ 2,98 triệu lên 3,05 triệu.',
    rows: [
      { topic: 'Khai thác khách hàng', direction: 'Quản trị dữ liệu xe NBH; nâng tỷ lệ khai thác từ 52% lên 60%.' },
      { topic: 'Doanh thu / lượt xe', direction: 'Đào tạo TVDV, nâng tỷ lệ DVGT/RO đạt 15%, tăng DT/lượt xe lên 3,05 triệu.' },
      { topic: 'Năng suất xưởng', direction: 'Quản trị công suất khoang sửa chữa, giờ công, thời gian sửa chữa và hiệu suất KTV.' },
      { topic: 'Phụ tùng & Chi phí', direction: 'Kiểm soát tồn kho, vật tư tiêu hao, nhân công và hiệu quả từng xưởng.' }
    ],
    kpis: [
      'Doanh thu 2027: 160,0 tỷ (Q1: 35,3 tỷ)',
      'Kia/Mazda: 133,8 tỷ • Stellantis: 17,8 tỷ • BMW: 8,4 tỷ',
      'LNTT: 20,6 tỷ (Q1: 4,2 tỷ) • Hòa vốn: 96,4 tỷ'
    ]
  },
  {
    code: '04',
    title: 'Kinh doanh dịch vụ phụ tùng xe tải, bus',
    category: 'Kinh doanh',
    orientation:
      'Tổ chức CSKH trực tiếp theo nhóm xe, khai thác ĐS xe bus (7.288 triệu, chiếm 27% DT); ký kết 50 HĐ nguyên tắc SC & cung ứng PT-VT (chiếm 30% DT); tăng nhanh PT-VT bán lẻ (5.205 triệu, 19% DT).',
    rows: [
      { topic: 'Khách hàng đội xe & HĐ', direction: 'Ký kết hợp đồng nguyên tắc SC & cung ứng PT-VT (mục tiêu 50 HĐ, chiếm 30% DT).' },
      { topic: 'Đồng sơn xe Bus', direction: 'Đẩy mạnh khai thác ĐS xe bus đạt 7.288 triệu đồng (27% DT).' },
      { topic: 'Bán lẻ phụ tùng', direction: 'Tăng nhanh DT PT-VT bán lẻ đạt 5.205 triệu đồng (19% DT).' },
      { topic: 'Dịch vụ lưu động', direction: 'Phát triển phương thức phục vụ phù hợp với khách hàng vận tải.' }
    ],
    kpis: [
      'Doanh thu 2027: 29,5 tỷ (Q1: 5,6 tỷ)',
      'Xe Tải: 10,7 tỷ • Xe Bus: 11,5 tỷ • Bán lẻ: 5,2 tỷ',
      'LNTT: 1,8 tỷ (Q1: 0,2 tỷ) • Hòa vốn: 22,9 tỷ'
    ],
    note: 'DVPT đóng góp nguồn lợi nhuận chủ lực & ổn định nhất toàn Công ty (tổng LNTT DVPT KH 2027 đạt 22,4 tỷ đồng).'
  },
  {
    code: '05',
    title: 'Tài chính – Kế toán',
    category: 'Quản trị & Hỗ trợ',
    orientation:
      'Quản trị tài chính chủ động, kiểm soát chi phí theo từng thương hiệu, mảng hoạt động, showroom; điều hành tăng DTHHCL và kiểm soát dòng tiền.',
    rows: [
      { topic: 'Lợi nhuận & Chi phí', direction: 'Kiểm soát chi phí theo từng thương hiệu, mảng hoạt động, showroom và cấp công ty.' },
      { topic: 'Dòng tiền & Thanh toán', direction: 'Kiểm soát tình trạng XHĐ và tiến độ thanh toán để đảm bảo dòng tiền.' },
      { topic: 'Công nợ & Vốn lưu động', direction: 'Kiểm soát hạn mức, tồn kho xe, phụ tùng và công nợ quá hạn.' },
      { topic: 'Báo cáo quản trị', direction: 'Cung cấp số liệu kịp thời phục vụ công tác ra quyết định của TGĐ.' }
    ],
    kpis: ['Tổng DT: 3.045 tỷ', 'Tổng LN: 33,8 tỷ', 'Dòng tiền & Vòng quay vốn']
  },
  {
    code: '06',
    title: 'Tổ chức – Nhân sự',
    category: 'Quản trị & Hỗ trợ',
    orientation:
      'Kiện toàn bộ máy quản lý (TP DVPT tại SR Diễn Châu); tập trung tuyển dụng TVBH và KTV cho SR Diễn Châu; kiểm soát tỷ lệ nghỉ việc (hiện 14%, cao tại Diễn Châu 16%, Hưng Nguyên 17%, xe cao cấp Sân Bay 26%).',
    rows: [
      { topic: 'Kiện toàn quản lý', direction: 'Bổ sung TP DVPT tại SR Diễn Châu; nâng cao năng lực điều hành cấp trung.' },
      { topic: 'Tuyển dụng trọng điểm', direction: 'Ưu tiên tuyển đủ TVBH xe Tải Bus, TVBH và KTV sơn tại SR Diễn Châu.' },
      { topic: 'Quản trị định biên', direction: 'Lộ trình: 295 NS hiện hữu → 298 (cuối 2026) → 306 (Q1/2027) → 312 NS (cuối 2027).' },
      { topic: 'Quỹ lương & Năng suất', direction: 'Quỹ lương 3,63 tỷ/tháng (2026: 3,55 tỷ); gắn thu nhập với hiệu quả và giữ chân nhân sự.' }
    ],
    kpis: ['Định biên Q1/2027: 306 NS', 'Dự kiến cuối 2027: 312 NS', 'Giảm tỷ lệ nghỉ việc < 10% (2026: 14%)']
  },
  {
    code: '07',
    title: 'Kế hoạch và quản trị',
    category: 'Quản trị & Hỗ trợ',
    orientation:
      'Xây dựng hệ thống quản trị thống nhất từ kế hoạch năm đến chương trình hành động tháng, tuần, ngày; nâng cao chất lượng dự báo và kiểm soát thực hiện.',
    rows: [
      { topic: 'Kế hoạch kinh doanh', direction: 'Phân rã kế hoạch năm theo quý, tháng, showroom và mảng hoạt động.' },
      { topic: 'Chương trình hành động', direction: 'Mỗi chỉ tiêu phải có giải pháp, người chịu trách nhiệm và thời hạn.' },
      { topic: 'Quản trị KPI & Dự báo', direction: 'Dự báo kết quả thực hiện, nhận diện nguy cơ không hoàn thành kế hoạch.' },
      { topic: 'Kiểm soát chỉ đạo', direction: 'Theo dõi toàn bộ nhiệm vụ, kết luận và chỉ đạo của TGĐ.' }
    ]
  },
  {
    code: '08',
    title: 'Marketing và phát triển thị trường',
    category: 'Quản trị & Hỗ trợ',
    orientation:
      'Marketing bám sát mục tiêu kinh doanh, phát triển thị trường và khách hàng; quản trị hiệu quả đầu tư marketing đến kết quả bán hàng.',
    rows: [
      { topic: 'Nghiên cứu & Địa bàn', direction: 'Phân tích dung lượng, thị phần, đối thủ; xây dựng chương trình theo từng showroom.' },
      { topic: 'Digital & Sản phẩm', direction: 'Tập trung sản phẩm chủ lực, xe cao cấp, sản phẩm mới và xe năng lượng mới.' },
      { topic: 'Marketing DVPT', direction: 'Tăng tỷ lệ khách hàng quay lại, phát triển khách hàng ngoài hệ thống.' },
      { topic: 'Hiệu quả ngân sách', direction: 'Đánh giá chi phí/khách hàng tiềm năng, chi phí/hợp đồng và chi phí/xe bán.' }
    ]
  },
  {
    code: '09',
    title: 'Hành chính và quản trị nội bộ',
    category: 'Quản trị & Hỗ trợ',
    orientation:
      'Xây dựng môi trường làm việc chuyên nghiệp, kỷ luật, an toàn; tối ưu chi phí hành chính và khai thác hiệu quả cơ sở vật chất (như diện tích chưa sử dụng tại SR Hưng Nguyên).',
    rows: [
      { topic: 'Hành chính & Tài sản', direction: 'Chuẩn hóa quy trình, văn bản, hồ sơ và quản trị tài sản, CCDC.' },
      { topic: 'AS & MTLV & CSVC', direction: 'Duy trì tiêu chuẩn an toàn, bảo trì nâng cấp và rà soát tối ưu diện tích tại các Showroom.' },
      { topic: 'Chi phí & Số hóa', direction: 'Kiểm soát chi phí vận hành hành chính và đẩy mạnh số hóa giao việc.' }
    ]
  },
  {
    code: '10',
    title: 'Kho xe và giao nhận',
    category: 'Quản trị & Hỗ trợ',
    orientation:
      'Đảm bảo cung ứng xe kịp thời cho kinh doanh, tối ưu tồn kho, giảm chi phí vốn và nâng cao chất lượng giao xe.',
    rows: [
      { topic: 'Nguồn xe & Tồn kho', direction: 'Cân đối nhu cầu bán hàng, hợp đồng, kiểm soát xe tồn lâu theo tuổi tồn.' },
      { topic: 'Chất lượng & Giao nhận', direction: 'Kiểm soát chất lượng lưu kho, bảo quản và chuẩn hóa thời gian bàn giao xe.' }
    ],
    kpis: ['Số ngày tồn kho BQ', 'Tỷ lệ xe tồn > 90 ngày', 'Tỷ lệ giao xe đúng hạn']
  },
  {
    code: '11',
    title: 'Kiểm soát nội bộ và quản trị rủi ro',
    category: 'Quản trị & Hỗ trợ',
    orientation:
      'Chủ động phòng ngừa rủi ro, kiểm soát tuân thủ và bảo vệ tài sản doanh nghiệp xuyên suốt toàn công ty.',
    rows: [
      { topic: 'Rủi ro KD & Tài chính', direction: 'Kiểm soát chính sách giá, chiết khấu, hợp đồng, thu chi và công nợ.' },
      { topic: 'Tuân thủ & Khắc phục', direction: 'Kiểm tra việc thực hiện quy trình, quy định và theo dõi khắc phục sai sót.' }
    ]
  }
];

export const SHOWROOM_DIRECTIONS_2027: ShowroomPlan2027[] = [
  {
    id: 'sr-sb',
    name: '1. SR Sân Bay (Du lịch)',
    brands: 'Kia, Mazda, Stellantis, BMW',
    direction: 'Tăng nhanh doanh số xe Cao cấp; chuẩn hóa quy trình dịch vụ theo thương hiệu, tập trung CSKH xe Cao cấp; phát huy vai trò xưởng MGĐ trung tâm và đồng sơn nhẹ.',
    y2025: { ds: '1.473 xe', dt: '1.068 tỷ', ln: '10,6 tỷ' },
    y2026: { ds: '1.309 xe', dt: '897 tỷ', ln: '8,2 tỷ' },
    t1_2027: { ds: '142 xe', dt: '101 tỷ', ln: '1,6 tỷ' },
    y2027: { ds: '1.417 xe', dt: '1.037 tỷ', ln: '11,9 tỷ', detail: 'Xe DL: 977 tỷ • DVPT DL: 60,0 tỷ' }
  },
  {
    id: 'sr-ll',
    name: '2. SR Lê Lợi (Kia, Mazda; Tải nhẹ)',
    brands: 'Kia, Mazda, Tải nhẹ',
    direction: 'Tăng nhanh doanh số xe phổ thông và Tải tại thị trường trung tâm; đẩy mạnh doanh thu DVPT đặc biệt MGĐ và Đồng sơn nặng xe Du lịch.',
    y2025: { ds: '872 xe', dt: '548 tỷ', ln: '13,0 tỷ' },
    y2026: { ds: '1.117 xe', dt: '672 tỷ', ln: '15,9 tỷ' },
    t1_2027: { ds: '118 xe', dt: '68 tỷ', ln: '1,5 tỷ' },
    y2027: { ds: '1.289 xe', dt: '747 tỷ', ln: '17,0 tỷ', detail: 'Kia/Mazda: 619 tỷ • Tải nhẹ: 65 tỷ • DVPT KM: 61,9 tỷ • DVPT Tải nhẹ: 1,4 tỷ' }
  },
  {
    id: 'sr-hn',
    name: '3. SR Hưng Nguyên (Kia, Mazda; Tải, Bus)',
    brands: 'Kia, Mazda, Tải, Bus',
    direction: 'Tập trung bán xe Tải Trung, TN-ĐK và Bus; tăng DS Kia/Mazda phổ thông phía Tây Nam; xây dựng Xưởng Trung tâm xe tải Bus; rà soát phương án cho thuê/KDVT diện tích chưa sử dụng.',
    y2025: { ds: '676 xe', dt: '637 tỷ', ln: '8,6 tỷ' },
    y2026: { ds: '715 xe', dt: '630 tỷ', ln: '4,5 tỷ' },
    t1_2027: { ds: '69 xe', dt: '64 tỷ', ln: '0,4 tỷ' },
    y2027: { ds: '878 xe', dt: '751 tỷ', ln: '5,6 tỷ', detail: 'Kia/Mazda: 205 tỷ • Tải/Bus: 511 tỷ • DVPT KM: 7,9 tỷ • DVPT TB: 26,6 tỷ' }
  },
  {
    id: 'sr-dc',
    name: '4. SR Diễn Châu (Kia, Mazda; Tải)',
    brands: 'Kia, Mazda, Tải',
    direction: 'Tăng DS Kia/Mazda phổ thông và xe Tải phía Tây Bắc; tăng DT DVPT trên 2,5 tỷ/tháng; triển khai bán lẻ PT cho khách ở xa; kiện toàn đội ngũ quản lý, TVBH, KTV.',
    y2025: { ds: '634 xe', dt: '393 tỷ', ln: '4,7 tỷ' },
    y2026: { ds: '821 xe', dt: '462 tỷ', ln: '6,2 tỷ' },
    t1_2027: { ds: '81 xe', dt: '44 tỷ', ln: '0,5 tỷ' },
    y2027: { ds: '922 xe', dt: '510 tỷ', ln: '7,1 tỷ', detail: 'Kia/Mazda: 420 tỷ • Tải: 59 tỷ • DVPT KM: 30,1 tỷ • DVPT Tải: 1,5 tỷ' }
  }
];

export const CEO_CONTROL_MECHANISM = [
  { freq: 'Hàng ngày', content: 'Doanh số, hợp đồng, giao xe, doanh thu DVPT, tồn kho và vấn đề phát sinh.' },
  { freq: 'Hàng tuần', content: 'Tiến độ kế hoạch, dự báo kết quả tháng, giải pháp thúc đẩy và nhiệm vụ trọng tâm.' },
  { freq: 'Hàng tháng', content: 'Kết quả KD & QT, lợi nhuận, dòng tiền, năng suất lao động, đánh giá quản lý.' },
  { freq: 'Hàng quý', content: 'Thị phần, chiến lược kinh doanh, hiệu quả đầu tư, tổ chức nhân sự và điều chỉnh giải pháp.' },
  { freq: 'Hàng năm', content: 'Đánh giá toàn diện, xây dựng chiến lược và kế hoạch năm tiếp theo.' }
];

export const ROADMAP_2027 = [
  {
    quarter: 'Quý I',
    title: 'Kiện toàn và thiết lập nền tảng quản trị',
    desc: 'Hoàn thiện tổ chức nhân sự (đạt 306 NS), đạt mốc 985 xe / DT 640 tỷ / LN 6,3 tỷ, chuẩn hóa hệ thống báo cáo và quản trị thị trường.'
  },
  {
    quarter: 'Quý II',
    title: 'Gia tăng năng lực kinh doanh',
    desc: 'Tập trung phát triển thị phần, khách hàng, sản phẩm cao cấp, đầu kéo, bán lẻ phụ tùng và năng suất xưởng.'
  },
  {
    quarter: 'Quý III',
    title: 'Tối ưu hiệu quả hoạt động',
    desc: 'Đánh giá giữa năm, xử lý các mảng hiệu quả thấp, kiểm soát chi phí, tồn kho, công nợ và năng suất lao động.'
  },
  {
    quarter: 'Quý IV',
    title: 'Hoàn thành mục tiêu và chuẩn bị năm 2028',
    desc: 'Hoàn thành cam kết 4.611 xe, doanh thu 3.045 tỷ, lợi nhuận 33,8 tỷ, thu hồi công nợ và xây dựng kế hoạch năm tiếp theo.'
  }
];
