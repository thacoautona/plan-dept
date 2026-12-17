export type DbFileFormat = 'xlsx' | 'pdf' | 'docx' | 'pptx' | 'image' | 'link';

export interface DatabaseFileItem {
  id: string;
  folderId: string;
  subFolderId?: string;
  name: string;
  description: string;
  format: DbFileFormat;
  size?: string;
  updatedAt: string;
  downloadUrl: string;
  isSystemFile?: boolean;
}

export interface DatabaseSubFolder {
  id: string;
  name: string;
  description: string;
  subFolders?: DatabaseSubFolder[];
}

export interface DatabaseFolder {
  id: string;
  name: string;
  description: string;
  subFolders?: DatabaseSubFolder[];
}

function buildYearMonthFolders(prefix: string, label: string): DatabaseSubFolder[] {
  const years = [2026, 2027];
  return years.map((yr) => ({
    id: `${prefix}-${yr}`,
    name: `Năm ${yr}`,
    description: `Báo cáo ${label} năm ${yr} (12 tháng).`,
    subFolders: Array.from({ length: 12 }, (_, idx) => {
      const m = String(idx + 1).padStart(2, '0');
      const monthId = `${prefix}-${yr}-t${m}`;
      const extraChildren: DatabaseSubFolder[] | undefined =
        prefix === 'vpdh-mien' && yr === 2026 && idx + 1 === 12
          ? [
              {
                id: '261121-quan-tri-q1-2027',
                name: '261121 - Quản trị Quý 1 năm 2027',
                description:
                  'Bộ báo cáo Kế hoạch KD & Quản trị hoạt động Quý I năm 2027 (Toàn Công ty & 4 Showroom).'
              }
            ]
          : undefined;

      return {
        id: monthId,
        name: `Tháng ${m}`,
        description: `Báo cáo ${label} tháng ${m}/${yr}.`,
        subFolders: extraChildren
      };
    })
  }));
}

export const DATABASE_FOLDERS: DatabaseFolder[] = [
  {
    id: 'he-thong-bao-cao',
    name: 'Hệ thống báo cáo',
    description: 'Tổng hợp các mẫu biểu, file báo cáo định kỳ và chuyên đề theo năm & tháng.',
    subFolders: [
      {
        id: 'vpdh-mien',
        name: 'VPĐH & Miền',
        description: 'Báo cáo gửi Văn phòng Điều hành và Khối/Miền.',
        subFolders: buildYearMonthFolders('vpdh-mien', 'VPĐH & Miền')
      },
      {
        id: 'noi-bo',
        name: 'Nội Bộ',
        description: 'Báo cáo quản trị nội bộ tại THACO AUTO Nghệ An.',
        subFolders: buildYearMonthFolders('noi-bo', 'Nội Bộ')
      },
      {
        id: 'chuyen-de',
        name: 'Chuyên Đề',
        description: 'Các báo cáo phân tích, đánh giá chuyên đề.',
        subFolders: buildYearMonthFolders('chuyen-de', 'Chuyên Đề')
      }
    ]
  },
  {
    id: 'tai-lieu-huong-dan',
    name: 'Tài liệu hướng dẫn',
    description: 'Tài liệu đào tạo, hướng dẫn sử dụng phần mềm và nghiệp vụ.'
  },
  {
    id: 'bien-ban-chi-dao',
    name: 'Biên bản, chỉ đạo',
    description: 'Biên bản họp giao ban, thông báo kết luận và văn bản chỉ đạo.'
  },
  {
    id: 'ho-so-phap-ly',
    name: 'Hồ sơ pháp lý',
    description: 'Hồ sơ pháp lý doanh nghiệp, giấy chứng nhận và văn bản ủy quyền của THACO AUTO Nghệ An.',
    subFolders: [
      {
        id: 'dang-ky-kinh-doanh',
        name: 'Đăng ký kinh doanh',
        description: 'Giấy chứng nhận đăng ký doanh nghiệp, đăng ký hoạt động chi nhánh/địa điểm kinh doanh.'
      },
      {
        id: 'giay-uy-quyen',
        name: 'Giấy ủy quyền',
        description: 'Các giấy ủy quyền ký kết hợp đồng, giao dịch và làm việc với cơ quan chức năng.'
      }
    ]
  },
  {
    id: 'layout-csvc',
    name: 'Layout vận hành, cơ sở vật chất',
    description: 'Tài liệu tổ chức vận hành và bản vẽ layout công năng Showroom & Xưởng dịch vụ.',
    subFolders: [
      {
        id: 'to-chuc-van-hanh',
        name: 'Tổ chức vận hành',
        description: 'Tài liệu tổ chức vận hành và bố trí công năng các Showroom (Diễn Châu, Hưng Nguyên, Lê Lợi, Sân Bay).'
      },
      {
        id: 'layout-cong-nang',
        name: 'Layout công năng',
        description: 'Bản vẽ PDF layout công năng, cải tạo Showroom, Xưởng dịch vụ và hạ tầng trạm sạc.'
      }
    ]
  },
  {
    id: 'tai-lieu-khac',
    name: 'Tài liệu khác',
    description: 'Các biểu mẫu, dữ liệu và tài liệu tham khảo bổ sung.'
  }
];

export const SYSTEM_DATABASE_FILES: DatabaseFileItem[] = [
  // Hệ thống báo cáo -> VPĐH & Miền -> Năm 2026 -> Tháng 12 -> 261121 - Quản trị Quý 1 năm 2027
  {
    id: 'sys-bc-q1-2027-na-v1',
    folderId: 'he-thong-bao-cao',
    subFolderId: '261121-quan-tri-q1-2027',
    name: 'Báo cáo KH KD & QTHĐ Quý I/2027 — THACO AUTO Nghệ An (V1)',
    description: 'Báo cáo tổng hợp Kế hoạch Kinh doanh và Quản trị hoạt động Quý I năm 2027 toàn Công ty THACO AUTO Nghệ An (bản PDF xem online).',
    format: 'pdf',
    size: '9.07 MB',
    updatedAt: '17/12/2026',
    downloadUrl: './files/bao-cao/2026-t12-qt-q1-2027/bc-kh-kd-qthd-q1-2027-thaco-auto-na-v1.pdf',
    isSystemFile: true
  },
  {
    id: 'sys-bc-q1-2027-dc',
    folderId: 'he-thong-bao-cao',
    subFolderId: '261121-quan-tri-q1-2027',
    name: 'Báo cáo KH KD & QTHĐ Quý I/2027 — Showroom Diễn Châu',
    description: 'Báo cáo Kế hoạch Kinh doanh và Quản trị hoạt động Quý I năm 2027 tại Showroom Diễn Châu.',
    format: 'pptx',
    size: '3.46 MB',
    updatedAt: '04/12/2026',
    downloadUrl: './files/bao-cao/2026-t12-qt-q1-2027/bc-kh-kd-qthd-q1-2027-sr-dien-chau.pptx',
    isSystemFile: true
  },
  {
    id: 'sys-bc-q1-2027-hn',
    folderId: 'he-thong-bao-cao',
    subFolderId: '261121-quan-tri-q1-2027',
    name: 'Báo cáo KH KD & QTHĐ Quý I/2027 — Showroom Hưng Nguyên',
    description: 'Báo cáo Kế hoạch Kinh doanh và Quản trị hoạt động Quý I năm 2027 tại Showroom Hưng Nguyên.',
    format: 'pptx',
    size: '6.75 MB',
    updatedAt: '03/12/2026',
    downloadUrl: './files/bao-cao/2026-t12-qt-q1-2027/bc-kh-kd-qthd-q1-2027-sr-hung-nguyen.pptx',
    isSystemFile: true
  },
  {
    id: 'sys-bc-q1-2027-ll',
    folderId: 'he-thong-bao-cao',
    subFolderId: '261121-quan-tri-q1-2027',
    name: 'Báo cáo KH KD & QTHĐ Quý I/2027 — Showroom Lê Lợi',
    description: 'Báo cáo Kế hoạch Kinh doanh và Quản trị hoạt động Quý I năm 2027 tại Showroom Lê Lợi.',
    format: 'pptx',
    size: '4.75 MB',
    updatedAt: '05/12/2026',
    downloadUrl: './files/bao-cao/2026-t12-qt-q1-2027/bc-kh-kd-qthd-q1-2027-sr-le-loi.pptx',
    isSystemFile: true
  },
  {
    id: 'sys-bc-q1-2027-sb',
    folderId: 'he-thong-bao-cao',
    subFolderId: '261121-quan-tri-q1-2027',
    name: 'Báo cáo KH KD & QTHĐ Quý I/2027 — Showroom Sân Bay',
    description: 'Báo cáo Kế hoạch Kinh doanh và Quản trị hoạt động Quý I năm 2027 tại Showroom Sân Bay.',
    format: 'pptx',
    size: '3.63 MB',
    updatedAt: '04/12/2026',
    downloadUrl: './files/bao-cao/2026-t12-qt-q1-2027/bc-kh-kd-qthd-q1-2027-sr-san-bay.pptx',
    isSystemFile: true
  },

  // Tổ chức vận hành (4 PPTX)
  {
    id: 'sys-tcvh-dc',
    folderId: 'layout-csvc',
    subFolderId: 'to-chuc-van-hanh',
    name: 'Tổ chức vận hành & Layout công năng — Showroom Diễn Châu',
    description: 'Sơ đồ tổ chức vận hành nhân sự và bố trí layout công năng tại Showroom Diễn Châu.',
    format: 'pptx',
    size: '2.09 MB',
    updatedAt: '02/04/2026',
    downloadUrl: './files/layout-csvc/to-chuc-van-hanh-sr-dien-chau.pptx',
    isSystemFile: true
  },
  {
    id: 'sys-tcvh-hn',
    folderId: 'layout-csvc',
    subFolderId: 'to-chuc-van-hanh',
    name: 'Tổ chức vận hành & Layout công năng — Showroom Hưng Nguyên',
    description: 'Sơ đồ tổ chức vận hành nhân sự và bố trí layout công năng tại Showroom Hưng Nguyên.',
    format: 'pptx',
    size: '9.99 MB',
    updatedAt: '04/04/2026',
    downloadUrl: './files/layout-csvc/to-chuc-van-hanh-sr-hung-nguyen.pptx',
    isSystemFile: true
  },
  {
    id: 'sys-tcvh-ll',
    folderId: 'layout-csvc',
    subFolderId: 'to-chuc-van-hanh',
    name: 'Tổ chức vận hành & Layout công năng — Showroom Lê Lợi',
    description: 'Sơ đồ tổ chức vận hành nhân sự và bố trí layout công năng tại Showroom Lê Lợi.',
    format: 'pptx',
    size: '20.44 MB',
    updatedAt: '07/04/2026',
    downloadUrl: './files/layout-csvc/to-chuc-van-hanh-sr-le-loi.pptx',
    isSystemFile: true
  },
  {
    id: 'sys-tcvh-sb',
    folderId: 'layout-csvc',
    subFolderId: 'to-chuc-van-hanh',
    name: 'Tổ chức vận hành & Layout công năng — Showroom Sân Bay',
    description: 'Sơ đồ tổ chức vận hành nhân sự và bố trí layout công năng tại Showroom Sân Bay.',
    format: 'pptx',
    size: '19.78 MB',
    updatedAt: '15/10/2026',
    downloadUrl: './files/layout-csvc/to-chuc-van-hanh-sr-san-bay.pptx',
    isSystemFile: true
  },

  // Layout công năng (4 PDF)
  {
    id: 'sys-lcn-ll',
    folderId: 'layout-csvc',
    subFolderId: 'layout-cong-nang',
    name: 'Layout cải tạo Showroom & Xưởng dịch vụ — Lê Lợi',
    description: 'Bản vẽ thiết kế cơ bản (TKCB) cải tạo Showroom và Xưởng dịch vụ Lê Lợi.',
    format: 'pdf',
    size: '2.29 MB',
    updatedAt: '15/12/2025',
    downloadUrl: './files/layout-csvc/layout-cai-tao-sr-xdv-le-loi.pdf',
    isSystemFile: true
  },
  {
    id: 'sys-lcn-dc',
    folderId: 'layout-csvc',
    subFolderId: 'layout-cong-nang',
    name: 'Layout cải tạo Xưởng dịch vụ — Showroom Diễn Châu',
    description: 'Bản vẽ thiết kế sơ bộ (TKSB) cải tạo Xưởng dịch vụ Showroom KMP Tải Bus Diễn Châu.',
    format: 'pdf',
    size: '1.89 MB',
    updatedAt: '15/12/2025',
    downloadUrl: './files/layout-csvc/layout-cai-tao-xdv-dien-chau.pdf',
    isSystemFile: true
  },
  {
    id: 'sys-lcn-vinh',
    folderId: 'layout-csvc',
    subFolderId: 'layout-cong-nang',
    name: 'Layout thi công móng trạm sạc — Cụm Showroom Du lịch Vinh',
    description: 'Bản vẽ thi công móng trạm sạc và cấp nguồn điện tại Cụm Showroom Du lịch Vinh.',
    format: 'pdf',
    size: '5.31 MB',
    updatedAt: '15/12/2025',
    downloadUrl: './files/layout-csvc/layout-tram-sac-cum-sr-dl-vinh.pdf',
    isSystemFile: true
  },
  {
    id: 'sys-lcn-hn',
    folderId: 'layout-csvc',
    subFolderId: 'layout-cong-nang',
    name: 'Layout cải tạo Showroom Tải Bus & Xưởng dịch vụ — Hưng Nguyên',
    description: 'Bản vẽ thiết kế sơ bộ (TKSB) cải tạo Showroom Tải Bus và Xưởng dịch vụ Hưng Nguyên.',
    format: 'pdf',
    size: '6.66 MB',
    updatedAt: '15/12/2025',
    downloadUrl: './files/layout-csvc/layout-cai-tao-srtb-xdv-hung-nguyen.pdf',
    isSystemFile: true
  },

  // Hồ sơ pháp lý -> Đăng ký kinh doanh (4 PDF)
  {
    id: 'sys-dkkd-dc-4',
    folderId: 'ho-so-phap-ly',
    subFolderId: 'dang-ky-kinh-doanh',
    name: 'Giấy Đăng ký kinh doanh Showroom Diễn Châu — Lần thứ 4',
    description: 'Giấy chứng nhận đăng ký hoạt động Địa điểm kinh doanh / Chi nhánh Diễn Châu (thay đổi lần thứ 4, ngày 10/12/2026).',
    format: 'pdf',
    size: '1.87 MB',
    updatedAt: '10/12/2026',
    downloadUrl: './files/ho-so-phap-ly/dkkd-dien-chau-lan-4.pdf',
    isSystemFile: true
  },
  {
    id: 'sys-dkkd-hn-4',
    folderId: 'ho-so-phap-ly',
    subFolderId: 'dang-ky-kinh-doanh',
    name: 'Giấy Đăng ký kinh doanh Showroom Hưng Nguyên — Lần thứ 4',
    description: 'Giấy chứng nhận đăng ký hoạt động Địa điểm kinh doanh / Chi nhánh Hưng Nguyên (thay đổi lần thứ 4, ngày 27/10/2026).',
    format: 'pdf',
    size: '1.87 MB',
    updatedAt: '27/10/2026',
    downloadUrl: './files/ho-so-phap-ly/dkkd-hung-nguyen-lan-4.pdf',
    isSystemFile: true
  },
  {
    id: 'sys-dkkd-thna-11',
    folderId: 'ho-so-phap-ly',
    subFolderId: 'dang-ky-kinh-doanh',
    name: 'Giấy Đăng ký kinh doanh THACO AUTO Nghệ An — Lần thứ 11',
    description: 'Giấy chứng nhận đăng ký doanh nghiệp Công ty TNHH THACO AUTO Nghệ An (thay đổi lần thứ 11, ngày 19/10/2026).',
    format: 'pdf',
    size: '2.33 MB',
    updatedAt: '19/10/2026',
    downloadUrl: './files/ho-so-phap-ly/dkkd-thaco-auto-nghe-an-lan-11.pdf',
    isSystemFile: true
  },
  {
    id: 'sys-dkkd-ckot-13',
    folderId: 'ho-so-phap-ly',
    subFolderId: 'dang-ky-kinh-doanh',
    name: 'Giấy Đăng ký kinh doanh Công ty CP Cơ khí Ô tô Nghệ An — Lần thứ 13',
    description: 'Giấy chứng nhận đăng ký doanh nghiệp Công ty CP Cơ khí Ô tô Nghệ An (thay đổi lần thứ 13, ngày 25/09/2025).',
    format: 'pdf',
    size: '977 KB',
    updatedAt: '25/09/2025',
    downloadUrl: './files/ho-so-phap-ly/dkkd-co-khi-o-to-nghe-an-lan-13.pdf',
    isSystemFile: true
  },

  // Hồ sơ pháp lý -> Giấy ủy quyền (6 PDF)
  {
    id: 'sys-guq-09-tuong',
    folderId: 'ho-so-phap-ly',
    subFolderId: 'giay-uy-quyen',
    name: 'Giấy ủy quyền số 09 — Ông Mai Trường Tương (PGĐ SR Diễn Châu)',
    description: 'Giấy ủy quyền của THACO AUTO Nghệ An cho Ông Mai Trường Tương — Phó Giám đốc Showroom Diễn Châu.',
    format: 'pdf',
    size: '2.24 MB',
    updatedAt: '07/04/2026',
    downloadUrl: './files/ho-so-phap-ly/guq09-mai-truong-tuong.pdf',
    isSystemFile: true
  },
  {
    id: 'sys-guq-06-trong-thna',
    folderId: 'ho-so-phap-ly',
    subFolderId: 'giay-uy-quyen',
    name: 'Giấy ủy quyền số 06 — Ông Hoàng Nghĩa Trọng (THACO AUTO Nghệ An)',
    description: 'Giấy ủy quyền của Công ty THACO AUTO Nghệ An cho Ông Hoàng Nghĩa Trọng.',
    format: 'pdf',
    size: '2.77 MB',
    updatedAt: '07/04/2026',
    downloadUrl: './files/ho-so-phap-ly/guq06-hoang-nghia-trong-thna.pdf',
    isSystemFile: true
  },
  {
    id: 'sys-guq-413-trong-ckot',
    folderId: 'ho-so-phap-ly',
    subFolderId: 'giay-uy-quyen',
    name: 'Giấy ủy quyền số 413 — Ông Hoàng Nghĩa Trọng (Cơ khí Ô tô)',
    description: 'Giấy ủy quyền của Công ty CP Cơ khí Ô tô Nghệ An cho Ông Hoàng Nghĩa Trọng.',
    format: 'pdf',
    size: '2.86 MB',
    updatedAt: '26/09/2025',
    downloadUrl: './files/ho-so-phap-ly/guq413-hoang-nghia-trong-ckot.pdf',
    isSystemFile: true
  },
  {
    id: 'sys-guq-07-hiep',
    folderId: 'ho-so-phap-ly',
    subFolderId: 'giay-uy-quyen',
    name: 'Giấy ủy quyền số 07 — Ông Phan Đình Hiệp (P.TGĐ Công ty)',
    description: 'Giấy ủy quyền của THACO AUTO Nghệ An cho Ông Phan Đình Hiệp — Phó Tổng Giám đốc Công ty.',
    format: 'pdf',
    size: '2.21 MB',
    updatedAt: '07/04/2026',
    downloadUrl: './files/ho-so-phap-ly/guq07-phan-dinh-hiep.pdf',
    isSystemFile: true
  },
  {
    id: 'sys-guq-08-anh',
    folderId: 'ho-so-phap-ly',
    subFolderId: 'giay-uy-quyen',
    name: 'Giấy ủy quyền số 08 — Ông Võ Như Anh (GĐ SR Hưng Nguyên)',
    description: 'Giấy ủy quyền của THACO AUTO Nghệ An cho Ông Võ Như Anh — Giám đốc Showroom Hưng Nguyên.',
    format: 'pdf',
    size: '2.21 MB',
    updatedAt: '07/04/2026',
    downloadUrl: './files/ho-so-phap-ly/guq08-vo-nhu-anh.pdf',
    isSystemFile: true
  },
  {
    id: 'sys-guq-linh',
    folderId: 'ho-so-phap-ly',
    subFolderId: 'giay-uy-quyen',
    name: 'Giấy ủy quyền — Ông Lê Quang Linh (GĐ SR Lê Lợi)',
    description: 'Giấy ủy quyền của THACO AUTO Nghệ An cho Ông Lê Quang Linh — Giám đốc Showroom Lê Lợi.',
    format: 'pdf',
    size: '2.34 MB',
    updatedAt: '01/01/2026',
    downloadUrl: './files/ho-so-phap-ly/guq-le-quang-linh.pdf',
    isSystemFile: true
  }
];
