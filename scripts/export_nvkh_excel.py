import openpyxl
from openpyxl.styles import Font, PatternFill, Alignment, Border, Side
from openpyxl.utils import get_column_letter

rows_data = [
    (1, "Quản trị Hệ thống & Đào tạo", "Khung chương trình đào tạo tại THACO AUTO Nghệ An", "TB 448/2024 – 01/10/2024", "Quy định khung chương trình đào tạo nội bộ cho các vị trí chức danh tại Công ty.", "Phù hợp", "", "", ""),
    (2, "Quản trị Hệ thống & QĐ-QT", "Hoàn thiện \"Bộ tài liệu quản trị hoạt động\"; Thiết lập, vận hành hệ thống quản trị", "TB 458/2024 – 01/10/2024", "Hướng dẫn hoàn thiện bộ tài liệu quản trị và cơ chế vận hành hệ thống quản trị tại đơn vị.", "Phù hợp", "", "", ""),
    (3, "Quản trị Kế hoạch & KPI", "Triển khai công tác quản trị KPI QIV", "TB 462/2024 – 01/10/2024", "Triển khai giao và đánh giá KPI Quý IV/2024 tại các bộ phận, Showroom.", "Hết kỳ áp dụng", "Cập nhật khung KPI 2027", "", ""),
    (4, "Quản trị Hệ thống & QĐ-QT", "Ban hành Văn bản quản trị nội bộ tại Công ty THACO AUTO Nghệ An", "TB 487/2024 – 12/10/2024", "Quy định nguyên tắc ban hành và áp dụng hệ thống VBQT nội bộ tại Công ty.", "Cần đối chiếu TB 632/2024", "Đã có TB 632/2024 thay thế/bổ sung", "", ""),
    (5, "Quản trị Kế hoạch & KPI", "Quy định giao và kiểm soát thực hiện chỉ tiêu kế hoạch kinh doanh", "TB 514/2024 – 18/10/2024", "Quy định phương thức giao chỉ tiêu, theo dõi tiến độ và kiểm soát thực hiện KHKD.", "Phù hợp", "", "", ""),
    (6, "Phần mềm & Dữ liệu", "Tuân thủ nhập liệu và quản trị thông tin khách hàng trên BRAVO8/Sale Force", "TB 509/2024 – 20/10/2024", "Quy định kỷ luật nhập liệu, cập nhật và quản trị dữ liệu khách hàng trên phần mềm.", "Phù hợp", "", "", ""),
    (7, "Quản trị Hệ thống & QĐ-QT", "Triển khai \"Bộ tài liệu quản trị\" Công ty THACO AUTO Nghệ An", "TB 522/2024 – 28/10/2024", "Phổ biến và triển khai áp dụng đồng bộ Bộ tài liệu quản trị toàn Công ty.", "Phù hợp", "", "", ""),
    (8, "Điều hành Nội bộ", "Quy định tổ chức họp nội bộ tại THACO AUTO Nghệ An", "TB 558/2024 – 19/11/2024", "Quy định thành phần, trình tự, chuẩn bị nội dung và kết luận các cuộc họp nội bộ.", "Phù hợp", "", "", ""),
    (9, "Tiêu chuẩn & Hình ảnh", "Quy định về xây dựng hình ảnh nhân viên chuyên nghiệp tại THACO AUTO Nghệ An", "TB 569/2024 – 22/11/2024", "Quy chuẩn tác phong, đồng phục, giao tiếp và hình ảnh CBNV tại nơi làm việc.", "Phù hợp", "", "", ""),
    (10, "Hành chính & Trình ký", "Quy định trình ký, đề xuất phê duyệt hồ sơ tại VP Công ty", "TB 621/2024 – 12/12/2024", "Quy định luồng trình ký, thẩm quyền và thời hạn phê duyệt hồ sơ tại VP Công ty.", "Phù hợp", "", "", ""),
    (11, "Quản trị Hệ thống & QĐ-QT", "Quy định Ban hành Văn bản quản trị nội bộ tại THACO AUTO Nghệ An", "TB 632/2024 – 20/12/2024", "Chuẩn hóa quy trình soạn thảo, thẩm định, ban hành và lưu trữ VBQT nội bộ.", "Phù hợp", "", "", ""),
    (12, "Phần mềm & Dữ liệu", "Tuân thủ sử dụng phần mềm quản trị hoạt động KD xe, DVPT", "TB 13/2025 – 02/01/2025", "Quy định bắt buộc vận hành và tuân thủ các phần mềm quản trị KD xe và DVPT.", "Phù hợp", "", "", ""),
    (13, "Quản trị Thị trường", "Quy định phân giao và quản lý thị trường xe Du lịch", "TB 85/2025 – 17/02/2025", "Phân giao địa bàn, quản lý thị trường và chống chồng chéo bán hàng xe Du lịch.", "Cần đối chiếu TB 406/2025", "Đã tích hợp/cập nhật theo TB 406/2025", "", ""),
    (14, "Quản trị Kế hoạch & KPI", "Quản trị kế hoạch hoạt động tại THACO AUTO Nghệ An", "TB 86/2025 – 22/02/2025", "Quy định lập kế hoạch, báo cáo tiến độ định kỳ và kiểm soát thực hiện mục tiêu.", "Phù hợp", "", "", ""),
    (15, "Điều hành & Báo cáo", "Triển khai thực hiện Tài liệu quản trị hoạt động KD và Nghiệp vụ định kỳ hàng tuần", "TB 137/2025 – 30/03/2025", "Quy định mẫu biểu, thời hạn tổng hợp và báo cáo tài liệu quản trị hàng tuần.", "Phù hợp", "", "", ""),
    (16, "Quản lý Đại lý", "Phân giao trách nhiệm trong công tác quản lý hoạt động Đại lý Hoàng Hà - Hà Tĩnh", "TB 145/2025 – 08/04/2025", "Phân công đầu mối theo dõi, hỗ trợ và kiểm soát hoạt động Đại lý Hoàng Hà.", "Cần đối chiếu TB 495/2025", "Đã cập nhật theo TB 495/2025", "", ""),
    (17, "Cấu trúc & Chức danh", "Triển khai \"Bộ cấu trúc & vị trí chức danh Công ty (cập nhật T04/2025)\"", "TB 173/2025 – 14/04/2025", "Triển khai áp dụng sơ đồ cấu trúc và vị trí chức danh phiên bản tháng 04/2025.", "Cần cập nhật", "Cập nhật Bộ cấu trúc & CNNV 2026-2027", "", ""),
    (18, "Quản trị Kế hoạch & KPI", "Đăng ký \"Cam kết Chỉ tiêu Kinh doanh và Tài chính\" Tháng 5/2025 (KPI)", "TB 214/2025 – 25/05/2025", "Triển khai đăng ký cam kết chỉ tiêu KD & Tài chính tháng 5/2025.", "Hết kỳ áp dụng", "", "", ""),
    (19, "Kho xe & Giao nhận", "Quy trình xuất kho xe giao khách hàng", "TB 216/2025 – 27/05/2025", "Quy chuẩn kiểm tra, hoàn thiện hồ sơ và xuất kho bàn giao xe cho khách hàng.", "Phù hợp", "", "", ""),
    (20, "Quản trị Bán hàng", "Tổ chức hoạt động KD ô tô bán hàng trực tiếp cho DN/Dự án", "TB 260/2025 – 01/06/2025", "Quy định quy trình tiếp cận, báo giá, ký hợp đồng bán hàng trực tiếp DN/Dự án.", "Phù hợp", "", "", ""),
    (21, "Cấu trúc & Chức danh", "Triển khai bộ cấu trúc, vị trí chức danh, chức năng nhiệm vụ THACO AUTO Nghệ An", "TB 291/2025 – 26/06/2025", "Ban hành bộ cấu trúc, vị trí chức danh và chức năng nhiệm vụ chuẩn hóa toàn Công ty.", "Phù hợp", "Rà soát cập nhật theo bộ 2026–2027", "", ""),
    (22, "Phần mềm & CĐS", "Tăng cường ứng dụng CNTT và CĐS trong điều hành KD và quản trị hoạt động", "TB 405/2025 – 19/09/2025", "Thúc đẩy số hóa quy trình, dữ liệu và ứng dụng CNTT trong công tác điều hành.", "Phù hợp", "", "", ""),
    (23, "Quản trị Thị trường", "Quy định phân giao và quản lý thị trường kinh doanh xe", "TB 406/2025 – 19/09/2025", "Quy định phân giao địa bàn và cơ chế quản lý thị trường kinh doanh xe toàn Công ty.", "Phù hợp", "", "", ""),
    (24, "Điều hành Kinh doanh", "Định hướng điều hành kinh doanh tháng 10, Quý IV năm 2025", "TB 444/2025 – 16/10/2025", "Định hướng điều hành mục tiêu KD tháng 10 và Quý IV/2025.", "Hết kỳ áp dụng", "Thay bằng Định hướng điều hành 2027", "", ""),
    (25, "Điều hành & KPI", "Tổ chức họp \"Giao ban Tháng 10, Quý IV/2025 và giao KPI\"", "TB 455/2025 – 24/10/2025", "Kế hoạch tổ chức họp giao ban và giao chỉ tiêu KPI Quý IV/2025.", "Hết kỳ áp dụng", "", "", ""),
    (26, "Điều hành Nội bộ", "Lịch làm việc hàng tuần", "TB 465/2025 – 26/10/2025", "Quy định khung lịch họp, báo cáo và làm việc định kỳ hàng tuần tại Công ty.", "Phù hợp", "", "", ""),
    (27, "Quản lý Đại lý", "Phân giao trách nhiệm quản lý hoạt động KD xe và DVPT Đại lý Hoàng Hà – Hà Tĩnh", "TB 495/2025 – 01/11/2025", "Phân công cụ thể trách nhiệm quản lý mảng KD xe và DVPT đối với Đại lý Hoàng Hà.", "Phù hợp", "", "", ""),
]

wb = openpyxl.Workbook()
ws = wb.active
ws.title = "QD-QT Nghiep vu Ke hoach"

# Styles
thin_side = Side(style='thin', color='BFBFBF')
border_all = Border(left=thin_side, right=thin_side, top=thin_side, bottom=thin_side)
header_fill = PatternFill(start_color='D9E8F5', end_color='D9E8F5', fill_type='solid')
title_fill = PatternFill(start_color='004B87', end_color='004B87', fill_type='solid')
title_font = Font(name='Arial', size=13, bold=True, color='FFFFFF')
header_font = Font(name='Arial', size=10, bold=True, color='111827')
body_font = Font(name='Arial', size=10, color='1F2937')

# Title row
ws.merge_cells('A1:I1')
ws['A1'] = "HỆ THỐNG QUY ĐỊNH - QUY TRÌNH | NGHIỆP VỤ KẾ HOẠCH (PKH)"
ws['A1'].font = title_font
ws['A1'].fill = title_fill
ws['A1'].alignment = Alignment(horizontal='center', vertical='center')
ws.row_dimensions[1].height = 30

# Group headers (Row 2) & Sub-headers (Row 3)
ws.merge_cells('A2:A3')
ws['A2'] = 'Stt'
ws.merge_cells('B2:B3')
ws['B2'] = 'Chức năng'
ws.merge_cells('C2:F2')
ws['C2'] = 'HIỆN HỮU'
ws.merge_cells('G2:I2')
ws['G2'] = 'KẾ HOẠCH BAN HÀNH'

sub_headers = {
    'C3': 'Tên QĐ-QT',
    'D3': 'Theo TB/QĐ – Ngày ban hành',
    'E3': 'Nội dung chính',
    'F3': 'ĐÁNH GIÁ',
    'G3': 'Tên QĐ-QT',
    'H3': 'Nội dung chính',
    'I3': 'Thời gian hoàn thành',
}
for cell_ref, text in sub_headers.items():
    ws[cell_ref] = text

for r in (2, 3):
    ws.row_dimensions[r].height = 24
    for c in range(1, 10):
        cell = ws.cell(row=r, column=c)
        cell.font = header_font
        cell.fill = header_fill
        cell.alignment = Alignment(horizontal='center', vertical='center', wrap_text=True)
        cell.border = border_all

# Data rows
for idx, row_vals in enumerate(rows_data, start=4):
    for c_idx, val in enumerate(row_vals, start=1):
        cell = ws.cell(row=idx, column=c_idx, value=val)
        cell.font = body_font
        cell.border = border_all
        horiz = 'center' if c_idx in (1, 4, 6, 9) else 'left'
        cell.alignment = Alignment(horizontal=horiz, vertical='center', wrap_text=True)
    ws.row_dimensions[idx].height = 32

# Column widths
widths = [6, 24, 42, 24, 48, 20, 32, 30, 20]
for i, w in enumerate(widths, start=1):
    ws.column_dimensions[get_column_letter(i)].width = w

out_path = r"C:\Users\manhh\Downloads\He_Thong_Quy_Dinh_Quy_Trinh_PKH.xlsx"
wb.save(out_path)
print("Saved:", out_path)
