import time
from sentence_transformers import SentenceTransformer
import faiss

# 1. Khởi tạo mô hình và tải Index
print(" Đang tải mô hình học sâu (all-MiniLM-L6-v2)...")
embed_model = SentenceTransformer('all-MiniLM-L6-v2')

print(" Đang nạp CSDL Vector FAISS...")
# Lưu ý: Sửa lại đường dẫn nếu file index của bạn không nằm trong thư mục data
index = faiss.read_index("data/webmd_full_vectors.index") 

cau_hoi = "Tôi bị đau nhức đầu và cảm thấy chóng mặt, buồn nôn"

print("\n" + "="*60)
print(" BẮT ĐẦU ĐO LƯỜNG THỜI GIAN TRUY XUẤT (LATENCY MEASUREMENT)")
print("="*60)

# --- ĐẶT BỘ ĐẾM BẮT ĐẦU (T_start) ---
start_time = time.time()

# Ánh xạ câu hỏi thành Vector
query_vector = embed_model.encode([cau_hoi]).astype('float32')

# Quét FAISS tìm Top 3 (K=3)
distances, indices = index.search(query_vector, k=3)

# --- ĐẶT BỘ ĐẾM KẾT THÚC (T_end) ---
end_time = time.time()

# Tính toán ra mili-giây
latency_ms = (end_time - start_time) * 1000

print(f"▶ Câu hỏi đầu vào         : '{cau_hoi}'")
print(f"▶ Kích thước không gian   : {index.ntotal:,} vector bản ghi")
print(f"▶ Siêu tham số tìm kiếm   : K = 3")

print(f" HOÀN TẤT! Tổng thời gian (Ánh xạ + K-NN): {latency_ms:.2f} mili-giây")
