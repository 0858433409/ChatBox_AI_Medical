// Tạo session_id ngẫu nhiên cho mỗi lần mở web
const sessionId = "session_" + Math.random().toString(36).substring(2, 9);
const chatBox = document.getElementById('chat-box');
const userInput = document.getElementById('user-input');
const sendBtn = document.getElementById('send-btn');
const aiStatus = document.getElementById('ai-status');

// Tương tác Mini AI khi focus vào ô chat
userInput.addEventListener('focus', () => {
    aiStatus.textContent = "Hãy mô tả chi tiết để tôi phân tích nhé!";
});

userInput.addEventListener('blur', () => {
    if(userInput.value.trim() === "") {
        aiStatus.textContent = "Sẵn sàng hỗ trợ bạn";
    }
});

// Hàm thêm tin nhắn vào màn hình (Đã nâng cấp để nhận thêm extraData)
function appendMessage(text, sender, extraData = null) {
    const msgDiv = document.createElement('div');
    msgDiv.classList.add('message', sender === 'user' ? 'user-message' : 'bot-message');
    
    // Ép kiểu render Markdown cơ bản cho HTML hiểu
    let formattedText = text
        .replace(/\*\*(.*?)\*\*/g, '<b>$1</b>') // In đậm
        .replace(/\*(.*?)\*/g, '<i>$1</i>')     // In nghiêng
        .replace(/\n/g, '<br>');                // Xuống dòng
        
    msgDiv.innerHTML = formattedText;

    // --- HIỂN THỊ HỘP DỮ LIỆU GỐC WEBMD DÀNH CHO BÁO CÁO ĐỒ ÁN ---
    if (sender === 'bot' && extraData && extraData.faiss_drugs && extraData.faiss_drugs.length > 0) {
        let evidenceHTML = `
        <details style="margin-top: 15px; font-size: 13px; color: #555; background: #f0f7ff; padding: 10px; border-radius: 8px; border: 1px solid #cce5ff; text-align: left;">
            <summary style="cursor: pointer; font-weight: bold; color: #0056b3; outline: none; user-select: none;">
                 Xem dữ liệu gốc WebMD (FAISS trích xuất)
            </summary>
            <div style="margin-top: 10px;">
                <p style="margin: 0 0 5px 0;"><strong> Các thuốc tìm thấy:</strong> <span style="color: #d9534f; font-weight: bold;">${extraData.faiss_drugs.join(", ")}</span></p>
                <p style="margin: 0 0 5px 0;"><strong> Đánh giá thô từ Dataset (Review & Tác dụng phụ):</strong></p>
                <ul style="padding-left: 20px; margin: 0;">
                    ${extraData.faiss_reviews.map(review => `<li style="margin-bottom: 8px; border-bottom: 1px dashed #ccc; padding-bottom: 5px;">${review}</li>`).join('')}
                </ul>
            </div>
        </details>`;
        
        msgDiv.innerHTML += evidenceHTML;
    }
    // -----------------------------------------------------------

    chatBox.appendChild(msgDiv);
    chatBox.scrollTop = chatBox.scrollHeight;
}

// Xử lý gửi tin nhắn
async function sendMessage() {
    const text = userInput.value.trim();
    if (!text) return;

    appendMessage(text, 'user');
    userInput.value = '';
    
    // Đổi trạng thái AI
    aiStatus.textContent = "Đang quét cơ sở dữ liệu WebMD...";
    const loadingId = "loading_" + Date.now();
    appendMessage("...", "bot"); 
    chatBox.lastChild.id = loadingId; // Tin nhắn chờ

    try {
        const response = await fetch('http://127.0.0.1:8000/api/chat', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ session_id: sessionId, user_message: text })
        });

        const data = await response.json();
        
        // Xóa tin nhắn chờ và in kết quả
        document.getElementById(loadingId).remove();
        
        // Truyền BỘ CỤC DATA vào hàm để in ra màn hình (Gồm câu trả lời + Dữ liệu gốc)
        appendMessage(data.bot_response, 'bot', data); 
        
        aiStatus.textContent = "Sẵn sàng hỗ trợ bạn";

    } catch (error) {
        document.getElementById(loadingId).remove();
        appendMessage("Xin lỗi, hệ thống máy chủ đang gặp sự cố kết nối.", 'bot');
        aiStatus.textContent = "Mất kết nối!";
    }
}

sendBtn.addEventListener('click', sendMessage);
userInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') sendMessage();
});