export interface ComparisonMetric2027 {
  name: string;
  y2026: string;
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

export interface ShowroomDirection2027 {
  id: string;
  name: string;
  brands: string;
  direction: string;
}

export const OVERALL_KPIS_2027 = [
  { label: 'Tổng doanh thu', value: '3.071 tỷ', delta: '↑ 14,2% vs 2026', color: 'blue' },
  { label: 'Lợi nhuận sau thuế', value: '30,3 tỷ', delta: '↑ 6,7% vs 2026', color: 'emerald' },
  { label: 'Doanh số Xe Du lịch mới', value: '3.442 xe', delta: '↑ 5,6% vs 2026', color: 'indigo' },
  { label: 'Doanh số Xe Tải, Bus', value: '900 xe', delta: '↑ 21,8% vs 2026', color: 'amber' },
  { label: 'Doanh thu DVPT', value: '189,5 tỷ', delta: '↑ 14,6% vs 2026', color: 'purple' },
  { label: 'Định biên nhân sự', value: '305 NS', delta: 'Hiện hữu: 295 NS (+3,4%)', color: 'slate' }
];

export const COMPARISON_TABLE_2027: ComparisonMetric2027[] = [
  { name: 'Kia', y2026: '1.723', kh2027: '1.800', growth: '4,5%' },
  { name: 'Mazda', y2026: '1.425', kh2027: '1.500', growth: '5,3%' },
  { name: 'Peugeot', y2026: '57', kh2027: '60', growth: '5,3%' },
  { name: 'BMW', y2026: '53', kh2027: '70', growth: '32,1%' },
  { name: 'Xe DL đã QSD', y2026: '37', kh2027: '52', growth: '40,5%' },
  { name: 'Xe tải', y2026: '650', kh2027: '790', growth: '21,5%' },
  { name: 'Xe bus', y2026: '89', kh2027: '110', growth: '23,6%' },
  { name: 'DT DVPT du lịch (tỷ)', y2026: '140,9', kh2027: '160', growth: '13,6%' },
  { name: 'DT DVPT tải, bus (tỷ)', y2026: '24,5', kh2027: '29,5', growth: '20,4%' },
  { name: 'Tổng DT (tỷ)', y2026: '2.689', kh2027: '3.071', growth: '14,2%' },
  { name: 'LNST (tỷ)', y2026: '28,4', kh2027: '30,3', growth: '6,7%' }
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
      'Dẫn đầu thị phần xe du lịch tại Nghệ An; nâng cao năng lực cạnh tranh theo từng mẫu xe, phân khúc và thương hiệu; gia tăng tỷ trọng xe cao cấp và hiệu quả kinh doanh.',
    rows: [
      { topic: 'Quản trị thị trường', direction: 'Phân giao địa bàn, quản trị dung lượng và thị phần theo từng khu vực, từng mẫu xe.' },
      { topic: 'Kia, Mazda', direction: 'Giữ vững các phân khúc chủ lực; gia tăng tỷ trọng nhóm xe cao cấp từ 9% lên 15%.' },
      { topic: 'Stellantis', direction: 'Tái tổ chức hoạt động bán hàng Peugeot; tập trung phát triển thị trường 3008, 5008; phát triển khách hàng Jeep, RAM.' },
      { topic: 'BMW, MINI', direction: 'Nâng cao năng lực bán hàng xe cao cấp; xây dựng tệp khách hàng mục tiêu; cải thiện năng lực cạnh tranh.' },
      { topic: 'Xe đã QSD', direction: 'Phát triển hoạt động thu mua, đổi xe, bán xe đã qua sử dụng gắn với bán xe mới.' },
      { topic: 'Quản trị bán hàng', direction: 'Quản trị toàn bộ quá trình từ khách hàng tiềm năng, lái thử, báo giá, hợp đồng đến giao xe.' },
      { topic: 'Hiệu quả kinh doanh', direction: 'Kiểm soát giá bán, chính sách bán hàng, chi phí bán hàng và lợi nhuận trên từng xe.' },
      { topic: 'Đội ngũ bán hàng', direction: 'Nâng cao năng lực tư vấn sản phẩm, tư vấn tài chính, khai thác khách hàng và năng suất TVBH.' }
    ],
    kpis: [
      'Doanh số xe mới: 3.442 xe',
      'Doanh số xe đã QSD: 52 xe',
      'Doanh thu: 2.273 tỷ đồng',
      'Lợi nhuận: 14 tỷ đồng',
      'Tỷ trọng nhóm xe cao cấp Kia, Mazda: 15%'
    ]
  },
  {
    code: '02',
    title: 'Kinh doanh xe tải, bus',
    category: 'Kinh doanh',
    orientation:
      'Gia tăng thị phần xe tải, bus; chuyển mạnh từ bán sản phẩm sang cung cấp giải pháp vận tải phù hợp với nhu cầu khách hàng.',
    rows: [
      { topic: 'Xe tải nhẹ', direction: 'Gia tăng năng lực cạnh tranh xe TNMD; nâng thị phần từ 59% lên 70%.' },
      { topic: 'Xe tải trung, tải nặng', direction: 'Khai thác khách hàng theo ngành nghề, lĩnh vực sản xuất, kinh doanh và vận tải.' },
      { topic: 'Xe đầu kéo', direction: 'Tập trung khách hàng doanh nghiệp, khách hàng lô lớn; xây dựng phương án bán hàng tổng thể.' },
      { topic: 'Sơ mi rơ moóc', direction: 'Khai thác đồng bộ với khách hàng đầu kéo và doanh nghiệp logistics.' },
      { topic: 'Xe bus', direction: 'Quản trị khách hàng vận tải hành khách, du lịch, trường học và doanh nghiệp.' },
      { topic: 'Xe năng lượng mới', direction: 'Chủ động phát triển thị trường, tiếp cận khách hàng và triển khai bán hàng.' },
      { topic: 'Giải pháp bán hàng', direction: 'Kết hợp sản phẩm, tài chính, DVPT và chi phí vận hành phương tiện.' },
      { topic: 'Quản trị khách hàng', direction: 'Xây dựng cơ sở dữ liệu khách hàng doanh nghiệp, đội xe và chu kỳ thay thế phương tiện.' }
    ],
    kpis: [
      'Xe tải: 790 xe',
      'Xe bus: 110 xe',
      'Doanh thu: 608 tỷ đồng',
      'Lợi nhuận: 3 tỷ đồng',
      'Thị phần TNMD: 70%',
      'Thị phần xe đầu kéo: 15%'
    ]
  },
  {
    code: '03',
    title: 'Kinh doanh dịch vụ phụ tùng xe du lịch',
    category: 'Kinh doanh',
    orientation:
      'Phát triển DVPT trở thành nền tảng lợi nhuận ổn định và bền vững; tăng tỷ lệ khai thác khách hàng, công suất xưởng và năng suất lao động.',
    rows: [
      { topic: 'Khai thác khách hàng', direction: 'Quản trị dữ liệu xe NBH; nâng tỷ lệ khai thác từ 52% lên 60%.' },
      { topic: 'Chăm sóc khách hàng', direction: 'Chủ động nhắc bảo dưỡng, đặt hẹn, chăm sóc khách hàng sau sửa chữa.' },
      { topic: 'Khai thác doanh thu', direction: 'Gia tăng doanh thu bảo dưỡng, sửa chữa, đồng sơn, phụ tùng và vật tư.' },
      { topic: 'Năng suất xưởng', direction: 'Quản trị công suất khoang sửa chữa, giờ công, thời gian sửa chữa và hiệu suất KTV.' },
      { topic: 'Quản trị TVDV', direction: 'Giao KPI doanh thu, lượt xe, doanh thu/lượt xe và chất lượng phục vụ.' },
      { topic: 'Quản trị KTV', direction: 'Giao KPI năng suất, chất lượng sửa chữa, giờ công và tỷ lệ sửa chữa lại.' },
      { topic: 'Phụ tùng', direction: 'Kiểm soát tồn kho, khả năng đáp ứng phụ tùng và phụ tùng chậm luân chuyển.' },
      { topic: 'Chi phí', direction: 'Kiểm soát vật tư tiêu hao, nhân công, chi phí vận hành và hiệu quả từng xưởng.' }
    ],
    kpis: [
      'Doanh thu DVPT: 160 tỷ đồng',
      'Lợi nhuận: 19,6 tỷ đồng',
      'Tỷ lệ khai thác xe NBH: 60%'
    ]
  },
  {
    code: '04',
    title: 'Kinh doanh dịch vụ phụ tùng xe tải, bus',
    category: 'Kinh doanh',
    orientation:
      'Phát triển DVPT gắn với hoạt động vận tải của khách hàng; gia tăng nhanh doanh thu bán lẻ phụ tùng, năng suất xưởng và hiệu quả hoạt động.',
    rows: [
      { topic: 'Khách hàng đội xe', direction: 'Quản trị danh sách đội xe, nhu cầu bảo dưỡng, sửa chữa và thay thế phụ tùng.' },
      { topic: 'Dịch vụ lưu động', direction: 'Phát triển phương thức phục vụ phù hợp với khách hàng vận tải.' },
      { topic: 'Bán lẻ phụ tùng', direction: 'Phát triển khách hàng gara, doanh nghiệp vận tải và khách hàng cá nhân.' },
      { topic: 'Hợp đồng dịch vụ', direction: 'Nghiên cứu triển khai hợp đồng bảo dưỡng, cung ứng phụ tùng định kỳ.' },
      { topic: 'Năng suất xưởng', direction: 'Nâng cao năng suất KTV, hiệu suất khoang sửa chữa và khả năng đáp ứng.' },
      { topic: 'Hiệu quả kinh doanh', direction: 'Kiểm soát giá vốn, chi phí hoạt động và lợi nhuận theo nhóm dịch vụ.' }
    ],
    kpis: [
      'Doanh thu DVPT: 29,5 tỷ đồng',
      'Lợi nhuận: 1,6 tỷ đồng',
      'Doanh thu bán lẻ phụ tùng: 500 triệu đồng/tháng'
    ],
    note: 'Cơ cấu lợi nhuận KH 2027: DVPT đóng góp 21,2 tỷ (55,5%), Kinh doanh xe đóng góp 17 tỷ (44,5%) trên tổng lợi nhuận 4 mảng (38,2 tỷ). DVPT chỉ chiếm ~6,2% tổng doanh thu nhưng mang lại hơn 50% lợi nhuận.'
  },
  {
    code: '05',
    title: 'Tài chính – Kế toán',
    category: 'Quản trị & Hỗ trợ',
    orientation:
      'Quản trị tài chính chủ động, đảm bảo an toàn dòng tiền, nâng cao hiệu quả sử dụng vốn và kiểm soát lợi nhuận thực chất.',
    rows: [
      { topic: 'Lợi nhuận', direction: 'Quản trị lợi nhuận theo thương hiệu, mảng hoạt động, showroom và cấp công ty.' },
      { topic: 'Dòng tiền', direction: 'Lập kế hoạch dòng tiền tuần, tháng; chủ động cân đối nguồn vốn.' },
      { topic: 'Công nợ', direction: 'Kiểm soát hạn mức, thời hạn thanh toán, công nợ quá hạn và rủi ro thu hồi.' },
      { topic: 'Vốn lưu động', direction: 'Kiểm soát vốn tồn kho xe, phụ tùng và các khoản phải thu.' },
      { topic: 'Chi phí', direction: 'Xây dựng định mức và ngân sách chi phí theo từng đơn vị.' },
      { topic: 'Đầu tư', direction: 'Đánh giá hiệu quả đầu tư, thời gian thu hồi vốn và khả năng khai thác tài sản.' },
      { topic: 'Báo cáo quản trị', direction: 'Cung cấp số liệu kịp thời phục vụ công tác ra quyết định của TGĐ.' }
    ],
    kpis: ['LNST', 'Tỷ suất lợi nhuận', 'Vòng quay vốn', 'Chi phí/doanh thu', 'Công nợ quá hạn', 'Chi phí lãi vay', 'Dòng tiền HĐKD']
  },
  {
    code: '06',
    title: 'Tổ chức – Nhân sự',
    category: 'Quản trị & Hỗ trợ',
    orientation:
      'Kiện toàn bộ máy quản lý, xây dựng đội ngũ có năng lực thực thi, nâng cao năng suất lao động và thu nhập gắn với hiệu quả công việc.',
    rows: [
      { topic: 'Cơ cấu tổ chức', direction: 'Rà soát chức năng, nhiệm vụ, phân cấp và trách nhiệm từng vị trí.' },
      { topic: 'Nhân sự quản lý', direction: 'Kiện toàn các vị trí quản lý còn thiếu; nâng cao năng lực điều hành cấp trung.' },
      { topic: 'Tuyển dụng', direction: 'Ưu tiên TVBH, KTV tại Diễn Châu và các vị trí kinh doanh còn thiếu.' },
      { topic: 'Định biên', direction: 'Quản trị định biên 305 NS gắn với khối lượng công việc và hiệu quả hoạt động.' },
      { topic: 'Năng suất', direction: 'Xây dựng KPI đến từng vị trí, quản trị năng suất theo tháng.' },
      { topic: 'Đào tạo', direction: 'Đào tạo theo chức danh, năng lực chuyên môn và năng lực quản lý.' },
      { topic: 'Thu nhập', direction: 'Gắn tiền lương, thưởng với năng suất, chất lượng và hiệu quả.' },
      { topic: 'Giữ chân nhân sự', direction: 'Tập trung xử lý tỷ lệ nghỉ việc cao tại Hưng Nguyên, Diễn Châu và nhóm xe cao cấp Sân Bay.' }
    ],
    kpis: ['Doanh thu bình quân/NS: 10,07 tỷ', 'LNST bình quân/NS: 99,3 triệu', 'Kiểm soát tỷ lệ nghỉ việc < 10% (2026: 14%)']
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
      { topic: 'Quản trị KPI', direction: 'Xây dựng hệ thống KPI từ cấp công ty đến từng vị trí công việc.' },
      { topic: 'Dự báo', direction: 'Dự báo kết quả thực hiện, nhận diện nguy cơ không hoàn thành kế hoạch.' },
      { topic: 'Báo cáo', direction: 'Chuẩn hóa hệ thống báo cáo ngày, tuần, tháng.' },
      { topic: 'Kiểm soát chỉ đạo', direction: 'Theo dõi toàn bộ nhiệm vụ, kết luận và chỉ đạo của TGĐ.' },
      { topic: 'Phối hợp', direction: 'Kiểm soát các điểm nghẽn trong phối hợp giữa showroom và phòng nghiệp vụ.' }
    ],
    note: 'Chuyển từ phương thức báo cáo kết quả đã xảy ra sang dự báo kết quả và chủ động điều hành trước khi phát sinh vấn đề.'
  },
  {
    code: '08',
    title: 'Marketing và phát triển thị trường',
    category: 'Quản trị & Hỗ trợ',
    orientation:
      'Marketing bám sát mục tiêu kinh doanh, phát triển thị trường và khách hàng; quản trị hiệu quả đầu tư marketing đến kết quả bán hàng.',
    rows: [
      { topic: 'Nghiên cứu thị trường', direction: 'Phân tích dung lượng, thị phần, đối thủ, xu hướng và nhu cầu khách hàng.' },
      { topic: 'Marketing địa bàn', direction: 'Xây dựng chương trình theo từng khu vực, showroom và nhóm khách hàng.' },
      { topic: 'Digital Marketing', direction: 'Tăng khả năng tiếp cận và tạo khách hàng tiềm năng trên nền tảng số.' },
      { topic: 'Marketing sản phẩm', direction: 'Tập trung sản phẩm chủ lực, xe cao cấp, sản phẩm mới và xe năng lượng mới.' },
      { topic: 'Marketing DVPT', direction: 'Tăng tỷ lệ khách hàng quay lại, phát triển khách hàng ngoài hệ thống.' },
      { topic: 'Quản trị dữ liệu', direction: 'Chuẩn hóa dữ liệu khách hàng và kiểm soát quá trình chuyển đổi.' },
      { topic: 'Hiệu quả ngân sách', direction: 'Đánh giá chi phí/khách hàng tiềm năng, chi phí/hợp đồng và chi phí/xe bán.' }
    ],
    note: 'Marketing phải được quản trị như một hoạt động đầu tư tạo ra khách hàng và doanh thu, không đơn thuần là tổ chức sự kiện hoặc truyền thông.'
  },
  {
    code: '09',
    title: 'Hành chính và quản trị nội bộ',
    category: 'Quản trị & Hỗ trợ',
    orientation:
      'Xây dựng môi trường làm việc chuyên nghiệp, kỷ luật, an toàn; tối ưu chi phí hành chính và nâng cao chất lượng phục vụ nội bộ.',
    rows: [
      { topic: 'Hành chính', direction: 'Chuẩn hóa quy trình, văn bản, hồ sơ và công tác phục vụ điều hành.' },
      { topic: 'Tài sản', direction: 'Quản trị tài sản, công cụ dụng cụ và hiệu quả sử dụng.' },
      { topic: 'AS & MTLV', direction: 'Duy trì tiêu chuẩn an toàn và môi trường làm việc tại các showroom, xưởng.' },
      { topic: 'Chi phí', direction: 'Kiểm soát điện, nước, văn phòng phẩm, bảo vệ và chi phí hành chính.' },
      { topic: 'Cơ sở vật chất', direction: 'Quản trị bảo trì, sửa chữa, nâng cấp và khai thác cơ sở vật chất.' },
      { topic: 'Văn hóa doanh nghiệp', direction: 'Nâng cao ý thức trách nhiệm, kỷ luật, tác phong và tinh thần phối hợp.' },
      { topic: 'Số hóa', direction: 'Giảm thủ tục hành chính, tăng hiệu quả quản lý hồ sơ và giao việc.' }
    ]
  },
  {
    code: '10',
    title: 'Kho xe và giao nhận',
    category: 'Quản trị & Hỗ trợ',
    orientation:
      'Đảm bảo cung ứng xe kịp thời cho kinh doanh, tối ưu tồn kho, giảm chi phí vốn và nâng cao chất lượng giao xe.',
    rows: [
      { topic: 'Kế hoạch nguồn xe', direction: 'Cân đối nhu cầu bán hàng, hợp đồng và nguồn cung.' },
      { topic: 'Tồn kho', direction: 'Quản trị tồn kho theo thương hiệu, mẫu xe, phiên bản, màu sắc và tuổi tồn.' },
      { topic: 'Xe tồn lâu', direction: 'Xây dựng phương án xử lý theo từng xe, gắn trách nhiệm đơn vị kinh doanh.' },
      { topic: 'Điều chuyển', direction: 'Tối ưu điều chuyển xe giữa các showroom.' },
      { topic: 'Chất lượng xe', direction: 'Kiểm soát chất lượng trong lưu kho, bảo quản và trước giao xe.' },
      { topic: 'Giao nhận', direction: 'Chuẩn hóa quy trình, thời gian và chất lượng bàn giao.' },
      { topic: 'Chi phí', direction: 'Kiểm soát chi phí vận chuyển, lưu kho và tổn thất phát sinh.' }
    ],
    kpis: ['Số ngày tồn kho bình quân', 'Tỷ lệ xe tồn > 90 ngày', 'Vòng quay tồn kho', 'Tỷ lệ giao xe đúng hạn', 'Chi phí giao nhận/xe']
  },
  {
    code: '11',
    title: 'Kiểm soát nội bộ và quản trị rủi ro',
    category: 'Quản trị & Hỗ trợ',
    orientation:
      'Chủ động phòng ngừa rủi ro, kiểm soát tuân thủ và bảo vệ tài sản doanh nghiệp xuyên suốt toàn công ty.',
    rows: [
      { topic: 'Rủi ro kinh doanh', direction: 'Kiểm soát chính sách giá, chiết khấu, hợp đồng và cam kết với khách hàng.' },
      { topic: 'Rủi ro tài chính', direction: 'Kiểm soát thu chi, công nợ, tiền mặt và thanh toán.' },
      { topic: 'Rủi ro tài sản', direction: 'Kiểm soát xe, phụ tùng, vật tư và tài sản công ty.' },
      { topic: 'Rủi ro nhân sự', direction: 'Kiểm soát phân quyền, bàn giao và trách nhiệm công việc.' },
      { topic: 'Tuân thủ', direction: 'Kiểm tra việc thực hiện quy trình, quy định và phân cấp quản trị.' },
      { topic: 'Khắc phục', direction: 'Theo dõi kết quả xử lý sai sót, không để tái diễn.' }
    ]
  }
];

export const SHOWROOM_DIRECTIONS_2027: ShowroomDirection2027[] = [
  {
    id: 'sr-sb',
    name: '1. Showroom Sân Bay',
    brands: 'Kia, Mazda, Stellantis, BMW',
    direction: 'Phát triển kinh doanh xe cao cấp; nâng cao chất lượng trải nghiệm khách hàng; phát huy vai trò xưởng MGĐ trung tâm và đồng sơn nhẹ.'
  },
  {
    id: 'sr-ll',
    name: '2. Showroom Lê Lợi',
    brands: 'Kia, Mazda, Tải nhẹ',
    direction: 'Tối đa hiệu quả kinh doanh tại địa bàn; phát huy năng lực xưởng đồng sơn nặng xe du lịch và bảo dưỡng xe tải nhẹ.'
  },
  {
    id: 'sr-hn',
    name: '3. Showroom Hưng Nguyên',
    brands: 'Kia, Mazda, Tải, Bus',
    direction: 'Phát triển kinh doanh xe tải, bus, đầu kéo, sơ mi rơ moóc; phát huy vai trò xưởng dịch vụ trung tâm xe tải, bus.'
  },
  {
    id: 'sr-dc',
    name: '4. Showroom Diễn Châu',
    brands: 'Kia, Mazda, Tải',
    direction: 'Gia tăng khả năng khai thác thị trường khu vực; kiện toàn đội ngũ quản lý, TVBH, KTV; nâng cao hiệu quả kinh doanh và DVPT.'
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
    desc: 'Hoàn thiện tổ chức nhân sự, phân giao KPI, xây dựng kế hoạch hành động, chuẩn hóa hệ thống báo cáo và quản trị thị trường.'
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
    desc: 'Tập trung hoàn thành cam kết kinh doanh, lợi nhuận, thu hồi công nợ, đánh giá nhân sự và xây dựng kế hoạch năm tiếp theo.'
  }
];
