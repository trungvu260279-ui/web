import React from 'react';
import { 
  Palette, Search, ShieldCheck, Zap, Globe, Server, Activity, 
  Brain, Network, Sparkles, Mail, Layers, Router, Wifi, Lock, FileText, Cpu 
} from 'lucide-react';

export const KNOWLEDGE_DATA = {
  colors: {
    label: "Màu sắc",
    icon: <Palette size={14}/>,
    themeColor: "blue",
    concepts: [
      {
        title: "CSS là gì?",
        desc: "CSS (Cascading Style Sheets) là lớp 'da thịt' trang trí cho bộ khung xương HTML. Nó giúp website đẹp và trực quan hơn."
      },
      {
        title: "6 Hệ màu & Thông số",
        desc: (
          <ul className="list-disc pl-4 space-y-1 text-xs text-slate-300">
            <li><strong>RGB:</strong> Cộng màu ánh sáng (Màn hình). Đỏ+Lục=Vàng.</li>
            <li><strong>CMYK:</strong> Trừ màu (In ấn). Lơ+Hồng=Xanh dương.</li>
            <li><strong>Hex:</strong> Hệ 16 (0-9, A-F). F=255, 0=0. VD: #FF0000 (Đỏ).</li>
            <li><strong>HSL:</strong> Hue (Màu), Saturation (Độ đậm), Lightness (Độ sáng).</li>
          </ul>
        )
      }
    ],
    items: [
      { id: 'black', name: "Black", code: "#000000", detail: "L=0% • RGB(0,0,0)", desc: "Đen tuyệt đối. Không có ánh sáng." },
      { id: 'white', name: "White", code: "#FFFFFF", detail: "L=100% • RGB(255,255,255)", desc: "Trắng tinh khiết. Ánh sáng tối đa." },
      { id: 'gray', name: "Gray", code: "#808080", detail: "L=50%", desc: "Xám chuẩn. Nằm chính giữa Đen và Trắng." },
      { id: 'silver', name: "Silver", code: "#C0C0C0", detail: "L=75%", desc: "Màu Bạc. Sáng hơn Gray. C0 hex = 192 dec." },
      { id: 'red', name: "Red", code: "#FF0000", detail: "H=0°", desc: "Đỏ chuẩn. Màu gốc RGB." },
      { id: 'lime', name: "Lime", code: "#00FF00", detail: "H=120°", desc: "Xanh lá siêu sáng (Flash). Đừng nhầm với Green." },
      { id: 'blue', name: "Blue", code: "#0000FF", detail: "H=240°", desc: "Xanh dương chuẩn." },
      { id: 'yellow', name: "Yellow", code: "#FFFF00", detail: "R+G", desc: "Vàng = Đỏ + Lục. H=60°." },
      { id: 'cyan', name: "Cyan/Aqua", code: "#00FFFF", detail: "G+B", desc: "Xanh lơ = Lục + Lam. H=180°." },
      { id: 'magenta', name: "Magenta/Fuchsia", code: "#FF00FF", detail: "R+B", desc: "Hồng cánh sen = Đỏ + Lam. H=300°." },
      { id: 'maroon', name: "Maroon", code: "#800000", detail: "Dark Red", desc: "Đỏ sậm. Red giảm sáng 50%." },
      { id: 'olive', name: "Olive", code: "#808000", detail: "Dark Yellow", desc: "Xanh Ô-liu. Yellow giảm sáng 50%." },
      { id: 'green', name: "Green", code: "#008000", detail: "Dark Lime", desc: "Xanh lá thường (Đậm)." },
      { id: 'purple', name: "Purple", code: "#800080", detail: "Dark Magenta", desc: "Tím. Magenta giảm sáng 50%." },
      { id: 'teal', name: "Teal", code: "#008080", detail: "Dark Cyan", desc: "Xanh lam ngọc. Cyan giảm sáng 50%." },
      { id: 'navy', name: "Navy", code: "#000080", detail: "Dark Blue", desc: "Xanh hải quân. Blue giảm sáng 50%." },
    ]
  },
  network: {
    label: "Mạng & Giao thức",
    icon: <Globe size={14}/>,
    themeColor: "purple",
    concepts: [
      { 
        title: "Mô hình OSI (7 Tầng) - Ví dụ Gửi Quà", 
        desc: (
          <ul className="list-none space-y-1 text-xs text-slate-300">
            <li><strong className="text-pink-400">7. Application:</strong> Người gửi viết thư, chọn quà (HTTP, FTP).</li>
            <li><strong className="text-pink-400">6. Presentation:</strong> Gói quà, nén, mã hóa (Encryption).</li>
            <li><strong className="text-pink-400">5. Session:</strong> Gọi điện báo trước "Sắp gửi nhé" (Kiểm soát phiên).</li>
            <li><strong className="text-cyan-400">4. Transport:</strong> Shipper nhận hàng, chia nhỏ gói (TCP/UDP).</li>
            <li><strong className="text-cyan-400">3. Network:</strong> Trung tâm phân loại, tìm đường đi (Router, IP).</li>
            <li><strong className="text-green-400">2. Data Link:</strong> Xe tải chở hàng trong nội thành (Switch, MAC).</li>
            <li><strong className="text-green-400">1. Physical:</strong> Đường nhựa, dây cáp, xăng xe (Cáp quang, Hub).</li>
          </ul>
        )
      },
      {
        title: "Rủi ro Chia sẻ Tài nguyên (SMB)",
        desc: "Chia sẻ file/máy in (SMB) rất tiện nhưng nguy hiểm. Nếu cấp quyền 'Full Control' cho 'Everyone', mã độc Ransomware có thể lây lan và mã hóa toàn bộ dữ liệu trong mạng LAN."
      }
    ],
    items: [
      // --- THIẾT BỊ MẠNG ---
      { 
        id: 'nic', name: "Card mạng (NIC)", 
        icon: <Cpu size={24} className="text-slate-400"/>, 
        title: "Cánh cửa đầu tiên",
        desc: "Linh kiện giúp máy tính chuyển đổi dữ liệu số thành tín hiệu điện/sóng để vào mạng.", 
        detail: "Mỗi NIC có 1 địa chỉ MAC duy nhất."
      },
      { 
        id: 'hub', name: "Hub", 
        icon: <Activity size={24} className="text-red-400"/>, 
        title: "Loa phường (Cũ)",
        desc: "Nhận tin xong 'hét toáng lên' cho tất cả cùng nghe. Gây ồn ào, tắc nghẽn mạng.", 
        detail: "Hoạt động ở Tầng 1 (Vật lý)."
      },
      { 
        id: 'switch', name: "Switch", 
        icon: <Network size={24} className="text-green-400"/>, 
        title: "Người đưa thư nội bộ",
        desc: "Thông minh hơn Hub. Biết gửi tin 'thầm thì' đến đúng người nhận nhờ bảng địa chỉ MAC.", 
        detail: "Hoạt động ở Tầng 2 (Data Link)."
      },
      { 
        id: 'router', name: "Router", 
        icon: <Router size={24} className="text-blue-400"/>, 
        title: "Cảnh sát giao thông",
        desc: "Tìm đường đi nhanh nhất cho gói tin ra Internet (biển lớn). Kết nối các mạng khác nhau.", 
        detail: "Hoạt động ở Tầng 3 (Network). Dùng IP."
      },
      { 
        id: 'modem', name: "Modem", 
        icon: <Activity size={24} className="text-yellow-400"/>, 
        title: "Người phiên dịch",
        desc: "Biến đổi tín hiệu số (Digital) của máy tính thành tín hiệu Analog/Quang để truyền đi xa và ngược lại.", 
        detail: "Modulate & Demodulate."
      },
      // --- GIAO THỨC CỐT LÕI ---
      { 
        id: 'ipv4v6', name: "IPv4 vs IPv6", 
        icon: <Globe size={24} className="text-indigo-400"/>, 
        title: "Địa chỉ nhà",
        desc: "IPv4 (32-bit) đang cạn kiệt (vd: 192.168.1.1). IPv6 (128-bit) cung cấp lượng địa chỉ vô hạn.", 
        anim: "spin"
      },
      { 
        id: 'mac', name: "MAC Address", 
        icon: <Cpu size={24} className="text-slate-300"/>, 
        title: "Căn cước công dân",
        desc: "Địa chỉ vật lý gắn cứng vào máy, không đổi (vd: 00:1A:2B...). Khác với IP có thể đổi khi chuyển nhà.", 
      },
      { 
        id: 'dhcp', name: "DHCP", port: "67/68",
        icon: <Server size={24} className="text-purple-400"/>, 
        title: "Lễ tân khách sạn",
        desc: "Tự động cấp IP, Subnet Mask, Gateway cho thiết bị mới vào mạng.", 
        anim: "none"
      },
      { 
        id: 'arp', name: "ARP", 
        icon: <Search size={24} className="text-pink-400"/>, 
        title: "Cầu nối IP - MAC",
        desc: "Hỏi: 'Ai có IP 192.168.x.x thì cho xin số MAC'. Giúp phần mềm tìm thấy phần cứng.", 
        anim: "ping"
      },
      { 
        id: 'icmp', name: "ICMP", 
        icon: <Activity size={24} className="text-red-300"/>, 
        title: "Báo cáo sự cố",
        desc: "Dùng để kiểm tra kết nối (Lệnh PING). Báo lỗi khi không tìm thấy đích.", 
      },
      // --- EMAIL & WEB ---
      { 
        id: 'smtp', name: "SMTP", port: "25",
        icon: <Mail size={24} className="text-orange-400"/>, 
        title: "Gửi thư đi",
        desc: "Simple Mail Transfer Protocol. Chỉ dùng để GỬI email từ máy lên server hoặc giữa các server.", 
        anim: "fly"
      },
      { 
        id: 'pop3', name: "POP3", port: "110",
        icon: <Mail size={24} className="text-yellow-600"/>, 
        title: "Nhận thư (Cắt về máy)",
        desc: "Tải email về máy và XÓA trên server. Chỉ xem được trên 1 thiết bị.", 
      },
      { 
        id: 'imap', name: "IMAP", port: "143",
        icon: <Mail size={24} className="text-green-500"/>, 
        title: "Nhận thư (Đồng bộ)",
        desc: "Đồng bộ email trên mọi thiết bị. Xóa trên điện thoại thì trên máy tính cũng mất.", 
      },
      { 
        // ĐÃ SỬA LỖI TẠI ĐÂY: className phải là chuỗi tĩnh
        id: 'http', name: "HTTP / HTTPS", port: "80/443",
        icon: <Lock size={24} className="text-blue-400"/>, 
        title: "Giao thức Web",
        desc: "HTTP (80) truyền văn bản trần (kém bảo mật). HTTPS (443) có ổ khóa SSL/TLS mã hóa dữ liệu.", 
      },
      { 
        id: 'dns', name: "DNS", port: "53",
        icon: <Search size={24} className="text-cyan-300"/>, 
        title: "Danh bạ Internet",
        desc: "Dịch tên miền (google.com) sang IP. Dùng UDP cho nhanh, TCP cho gói tin lớn.", 
      },
    ]
  },
  ai: {
    label: "Trí tuệ nhân tạo (AI)",
    icon: <Brain size={14}/>,
    themeColor: "pink",
    concepts: [
      { 
        title: "5 Đặc trưng cốt lõi của AI", 
        desc: (
          <ul className="list-disc pl-4 space-y-1 text-xs text-slate-300">
            <li><strong>Học (Learning):</strong> Tự rút kinh nghiệm từ dữ liệu.</li>
            <li><strong>Suy luận (Reasoning):</strong> Dùng logic để kết luận (như bác sĩ chẩn bệnh).</li>
            <li><strong>Nhận thức (Perception):</strong> Cảm nhận qua Camera/Mic (Xe tự lái).</li>
            <li><strong>Hiểu ngôn ngữ:</strong> Dịch thuật, trợ lý ảo (Siri/Google).</li>
            <li><strong>Giải quyết vấn đề:</strong> Tìm giải pháp tối ưu (Cờ vua, tìm đường).</li>
          </ul>
        )
      },
      {
        title: "Lịch sử hình thành",
        desc: "1950: Alan Turing & 'Phép thử Turing'. 1956: Hội thảo Dartmouth - nơi thuật ngữ AI ra đời."
      },
      {
        title: "Rủi ro của AI",
        desc: "1. Thất nghiệp. 2. Xâm phạm quyền riêng tư (Deepfake). 3. Hộp đen (Thiếu minh bạch). 4. An ninh (Vũ khí tự hành)."
      }
    ],
    items: [
      { 
        id: 'ml', name: "Machine Learning", 
        icon: <Brain size={24} className="text-cyan-400"/>, 
        title: "Học máy",
        desc: "Máy tự học từ dữ liệu thay vì được lập trình sẵn luật lệ. Có 3 loại: Giám sát, Không giám sát, Tăng cường.", 
        anim: "pulse"
      },
      { 
        id: 'dl', name: "Deep Learning", 
        icon: <Network size={24} className="text-indigo-400"/>, 
        title: "Học sâu & Mạng Nơ-ron",
        desc: "Mô phỏng não bộ với các lớp ẩn (Hidden Layers). Tạo ra vấn đề 'Hộp đen' (Black box) - không ai hiểu tại sao nó ra kết quả đó.", 
      },
      { 
        id: 'genai', name: "Generative AI", 
        icon: <Sparkles size={24} className="text-fuchsia-400"/>, 
        title: "AI Tạo sinh (ChatGPT)",
        desc: "AI không chỉ phân loại mà còn biết SÁNG TẠO nội dung mới (Văn bản, Ảnh). Dùng mô hình ngôn ngữ lớn (LLM).", 
        anim: "spin"
      },
      { 
        id: 'narrow_ai', name: "AI Hẹp (Weak AI)", 
        icon: <Cpu size={24} className="text-slate-400"/>, 
        title: "AI hiện tại",
        desc: "Chỉ giỏi 1 việc cụ thể (Cờ vua, Nhận diện mặt). Chưa có cảm xúc hay ý thức.", 
      },
      { 
        id: 'agi', name: "AI Tổng quát (Strong AI)", 
        icon: <Globe size={24} className="text-red-500"/>, 
        title: "Mục tiêu tương lai",
        desc: "Thông minh như con người, làm được mọi việc. Hiện tại chưa đạt được.", 
      }
    ]
  }
};