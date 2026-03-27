# Trợ lý Dược sĩ Ảo (Virtual Pharmacist Assistant) - Kiến trúc RAG & Phân tích Dữ liệu Y khoa

## Giới thiệu tổng quan

Dự án xây dựng hệ thống Trợ lý ảo hỗ trợ tra cứu thông tin y tế và gợi ý thuốc ứng dụng kiến trúc Truy xuất Tăng cường Sinh tạo (RAG - Retrieval-Augmented Generation). Hệ thống không hoạt động theo cơ sở luật cứng nhắc mà kết hợp công nghệ phân tích dữ liệu, cơ sở dữ liệu không gian vector và Mô hình Ngôn ngữ Lớn (LLM) để đảm bảo tính chính xác và minh bạch của thông tin y khoa.

## Công nghệ và Công cụ sử dụng

- Ngôn ngữ lập trình: Python, JavaScript.
- Xử lý & Phân tích dữ liệu: Pandas, Numpy.
- Cơ sở dữ liệu Vector & Tìm kiếm: FAISS (Facebook AI Similarity Search), Thuật toán K-Nearest Neighbors (K-NN).
- Lưu trữ & Quản lý trạng thái: Supabase (PostgreSQL).
- Mô hình Trí tuệ Nhân tạo: Sentence Transformers (all-MiniLM-L6-v2), Gemini 2.5 Flash.
- Framework Backend: FastAPI.

## Quy trình Xử lý Dữ liệu (Data Pipeline)

- Tiền xử lý dữ liệu (Data Preprocessing): Thu thập và làm sạch tập dữ liệu WebMD Drug Reviews với hơn 362.000 bản ghi. Xử lý các giá trị khuyết thiếu và đồng nhất hóa các trường thông tin (Reviews, Sides, Effectiveness) thành chuỗi ngữ cảnh hoàn chỉnh để tối ưu hóa cho mô hình AI.
- Phân tích Dữ liệu Khám phá (EDA): Trực quan hóa sự phân bổ của dữ liệu, phân tích ma trận tương quan giữa độ hiệu quả và tính dễ sử dụng của thuốc để thiết lập tham số cho hệ thống.
- Vector hóa Dữ liệu (Vectorization): Ứng dụng mô hình all-MiniLM-L6-v2 để ánh xạ toàn bộ tập dữ liệu thành 362.763 ma trận vector (kích thước 384 chiều).
- Truy xuất siêu tốc (Retrieval): Đưa toàn bộ vector vào cấu trúc chỉ mục IndexFlatL2 của FAISS, cho phép hệ thống tìm kiếm top 3 loại thuốc có độ tương đồng cao nhất với triệu chứng người bệnh với độ trễ (latency) dưới 0.1 giây.
- Kiểm soát chất lượng dữ liệu: Áp dụng kỹ thuật Self-Correction RAG để LLM đóng vai trò kiểm duyệt, chỉ sinh tạo câu trả lời dựa trên dữ liệu đối khớp chính xác từ WebMD, triệt tiêu hiện tượng ảo giác AI (Hallucination).

## Kết quả đạt được

- Xây dựng thành công luồng xử lý RAG khép kín, tích hợp cơ chế quản lý bộ nhớ hội thoại qua Supabase bằng cửa sổ trượt ngữ cảnh (Sliding Window Context).
- Giao diện minh bạch (Explainable AI) cho phép người dùng kiểm chứng trực tiếp dữ liệu thô từ WebMD ngay dưới câu trả lời của Trợ lý ảo.

_Lưu ý: Hệ thống được phát triển cho mục đích nghiên cứu kiến trúc dữ liệu và thuật toán học máy, các thông tin đầu ra không thay thế cho tư vấn y khoa chuyên nghiệp._
