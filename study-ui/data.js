// Auto-generated from Document/ markdown & csv files
window.BPM_DATA = {
  "lectures": [
    {
      "id": "L1",
      "title": "Lecture 1: Giới thiệu BPM (Introduction)",
      "markdown": "## Lecture 1: Giới thiệu BPM (Introduction)\n\n### 1.1. Quy trình nghiệp vụ (Business Process) là gì?\n- Là một **chuỗi các sự kiện (events), hoạt động (activities) và quyết định (decisions)** liên quan đến nhiều tác nhân (actors) và đối tượng (objects), được kích hoạt bởi một nhu cầu và dẫn đến một **kết quả mang lại giá trị cho khách hàng** (positive outcome / value-adding; hoặc negative outcome nếu thất bại).\n- **4 quy trình kinh điển:**\n  - `Order-to-Cash` (Đặt hàng → Thu tiền)\n  - `Procure-to-Pay` / `Purchase-to-Pay` (Mua sắm → Thanh toán)\n  - `Application-to-Approval` (Nộp đơn → Phê duyệt)\n  - `Issue-to-Resolution` (Sự cố/Khiếu nại → Giải quyết)\n\n> [!WARNING]\n> **Phân biệt Quy trình (Process) vs Chức năng (Function):**  \n> *Human Resource Management*, *CRM*, *Accounts Payable* là **Chức năng/Phòng ban** (Function), KHÔNG phải quy trình cốt lõi. *Order-to-Cash*, *Bill-to-Cash* mới là **Quy trình** (vắt ngang nhiều phòng ban).\n\n### 1.2. Quản lý Quy trình Nghiệp vụ (BPM) & 3 Chiều Hiệu suất\n- **BPM:** Tập hợp các nguyên lý, phương pháp và công cụ để thiết kế, phân tích, thực thi và giám sát quy trình nhằm **cải thiện hiệu suất**.\n- **3 chiều hiệu suất (Faster – Cheaper – Better):**\n  1. **Time (Thời gian):** Cycle time, Waiting time...\n  2. **Cost (Chi phí):** Chi phí xử lý, chi phí sai lỗi (lỗi tính thiếu & lỗi tính thừa hóa đơn đều gây chi phí vì phát sinh khiếu nại), chi phí lãi vay do thu tiền chậm (Cycle time dài).\n  3. **Quality (Chất lượng):** Tỷ lệ lỗi (defect rate), tỷ lệ giao đúng hạn, mức độ hài lòng khách hàng.\n- **Quy tắc Bill Gates:** Tự động hóa một quy trình hiệu quả sẽ khuếch đại hiệu quả; tự động hóa một quy trình kém hiệu quả sẽ **khuếch đại sự kém hiệu quả** (IT + Process Change → Business Value).\n\n### 1.3. Các vai trò trong tổ chức định hướng quy trình\n| Vai trò | Trách nhiệm chính | Chịu trách nhiệm trực tiếp khi quy trình kém? |\n| :--- | :--- | :---: |\n| **Process Owner** (Chủ sở hữu quy trình) | Chịu trách nhiệm vận hành và cải tiến toàn bộ một quy trình cụ thể | **CÓ (Trực tiếp chịu trách nhiệm giải trình)** |\n| **Process Participants** | Nhân viên trực tiếp thực hiện các tác vụ trong quy trình | Không (chỉ chia sẻ trách nhiệm) |\n| **Executive Management** | Giám sát tổng thể toàn doanh nghiệp | Không (ủy quyền cho Process Owner) |\n| **Process Analyst / BPM Group** | Hỗ trợ phân tích, mô hình hóa, tư vấn cải tiến | Không (chỉ đóng vai trò hỗ trợ) |\n\n---"
    },
    {
      "id": "L2",
      "title": "Lecture 2: Xác định Quy trình (Process Identification)",
      "markdown": "## Lecture 2: Xác định Quy trình (Process Identification)\n\nGồm **2 bước chính** (Davenport, 1993):\n1. **Designation (Chỉ định / Liệt kê & Phân phạm vi)** → Đầu ra: **Process Architecture** (Kiến trúc quy trình).\n2. **Prioritization (Ưu tiên / Chọn quy trình)** → Đầu ra: **Prioritized Process Portfolio**.\n\n### 2.1. Phân loại 3 nhóm quy trình (Michael Porter, 1985)\n| Loại quy trình | Định nghĩa | Ví dụ |\n| :--- | :--- | :--- |\n| **Core Processes** (Cốt lõi) | Tạo ra giá trị **trực tiếp cho khách hàng bên ngoài** | Sales (`Order-to-Cash`), Direct procurement, Distribution, Service, `Bill-to-cash` & `Infrastructure inspection` (công ty cấp nước), Giảng dạy (đại học) |\n| **Support Processes** (Hỗ trợ) | Cung cấp **nguồn lực** cho các quy trình khác vận hành | HR, IT, Finance/Accounting, Indirect procurement (mua văn phòng phẩm/MRO) |\n| **Management Processes** (Quản trị) | Đưa ra **định hướng, quy tắc, chính sách, kiểm soát** | Strategic management, Risk management, Suppliers management, Curriculum management |\n\n### 2.2. Scoping & Value Chain (Chuỗi giá trị)\n- **3 chiều quan hệ:**\n  - **Specialization (Chuyên biệt hóa):** Tổng quát – Chuyên biệt (VD: Stocked vs MTO vs ETO).\n  - **Horizontal (Ngang):** Thượng nguồn – Hạ nguồn trong **Value Chain** (thường 3–7 quy trình; tư duy: *Imagine it → Build it → Sell it*).\n  - **Vertical (Dọc):** Phân cấp từ cao xuống thấp:\n    - **Level 1:** Process Landscape / Value Chains.\n    - **Level 2:** Main / Root Processes (VD: Lead-to-quote, Order-to-cash).\n    - **Level 3+:** Sub-processes → Atomic Tasks (vẽ bằng BPMN).\n- **4 quy tắc xác định ranh giới ngang (Horizontal boundaries):** Thay đổi về (1) Đối tượng kinh doanh chính, (2) Mức độ chi tiết (granularity), (3) Tần suất/thời gian, (4) Kết quả/mục tiêu trung gian.\n- **Reference Models (Mô hình tham chiếu):** ITIL, SCOR, **APQC PCF** (4 cấp: *Category → Process Group → Process → Activity*), COBIT, VRM, eTOM.\n\n### 2.3. Tiêu chí Ưu tiên quy trình (Hammer & Champy, 1993)\n1. **Importance (Tầm quan trọng):** Tác động lớn nhất đến mục tiêu chiến lược.\n2. **Health / Dysfunction (Sức khỏe / Mức độ trục trặc):** Quy trình nào đang gặp vấn đề nặng nhất.\n3. **Feasibility (Tính khả thi):** Mức độ dễ thành công khi cải tiến (văn hóa, chính trị, nguồn lực).  \n→ Biểu diễn bằng **Process Portfolio Matrix** hoặc **PICK Chart** (Ưu tiên hành động ngắn hạn: Importance cao + Health kém + Feasibility cao).\n\n---"
    },
    {
      "id": "L3",
      "title": "Lecture 3: Mô hình hóa BPMN Cơ bản (Process Modeling 1)",
      "markdown": "## Lecture 3: Mô hình hóa BPMN Cơ bản (Process Modeling 1)\n\n### 3.1. 4 Phần tử lõi & Quy ước đặt tên\n1. **Activity (Task):** Hình chữ nhật bo góc — Đặt tên: **Động từ + Danh từ** (*Check stock availability, Emit invoice*). Tránh động từ chung chung như *Handle, Record*.\n2. **Event:** Hình tròn (Start: viền mảnh, End: viền đậm) — Đặt tên: **Danh từ + Phân từ quá khứ** (*Purchase order received, Order fulfilled*).\n3. **Gateway:** Hình thoi — Điều phối luồng token. Nhánh đi ra từ **XOR-split** phải ghi **điều kiện** (*Items in stock / Items not in stock*).\n4. **Sequence Flow:** Mũi tên liền nét biểu thị thứ tự thực thi.\n\n### 3.2. Token Game & 3 loại Gateway cơ bản\n| Gateway | Ký hiệu | Split (Tách luồng) | Join (Gộp luồng) |\n| :--- | :---: | :--- | :--- |\n| **XOR (Exclusive)** | `X` | Chọn **đúng 1** nhánh dựa trên điều kiện | Đẩy tiếp **mỗi token** nhận được từ **bất kỳ** nhánh vào nào (\"dumb\" gateway) |\n| **AND (Parallel)** | `+` | Kích hoạt **tất cả** các nhánh song song | Chờ **tất cả** các nhánh vào đều có token rồi mới đi tiếp (đồng bộ) |\n| **OR (Inclusive)** | `O` | Chọn **1 hoặc nhiều** nhánh ($n$ trong $m$) tùy điều kiện | Chờ tất cả các nhánh vào **đang hoạt động (active)** hoàn tất |\n\n> [!CAUTION]\n> **Implicit vs Explicit Gateways (Cực hay ra thi!):**\n> - 1 Task có **≥ 2 cung đi ra** ⟺ tương đương **AND-split**.\n> - 1 Task có **≥ 2 cung đi vào** ⟺ tương đương **XOR-join**.\n> - **Rework Loop (Vòng lặp làm lại):** Điểm vào vòng lặp là **XOR-join**, điểm ra vòng lặp là **XOR-split**.\n> - **Lỗi kinh điển (Deadlock / Lack of Synchronization):**\n>   - Tách bằng `XOR-split` mà gộp bằng `AND-join` → **Deadlock** (kẹt vĩnh viễn vì không bao giờ đủ token ở mọi nhánh).\n>   - Tách bằng `AND-split` mà gộp bằng `XOR-join` → **Lack of synchronization** (tạo ra nhiều token chạy trùng lặp các bước phía sau).\n>   - Nhánh song song có xen vòng lặp quay lại 1 nhánh → Cổng gộp cuối phải là **OR-join** (không dùng AND-join).\n\n### 3.3. Pools, Lanes, Message Flow & Artifacts\n- **Pool:** Đại diện cho một **thực thể/tổ chức độc lập** (*Customer, Company, Subcontractor*).\n  - *White-box pool:* Hiển thị chi tiết quy trình bên trong.\n  - *Black-box pool:* Chỉ vẽ khung tên bên ngoài (ẩn chi tiết).\n- **Lane:** Phân chia bên trong 1 Pool thành **phòng ban, vai trò, hệ thống** (*Sales, Finance, ERP*).\n- **3 quy tắc cú pháp bắt buộc:**\n  1. **Sequence Flow** KHÔNG ĐƯỢC vượt qua ranh giới Pool (nhưng được vượt qua Lane).\n  2. **Message Flow** (mũi tên nét đứt, đầu tròn rỗng) CHỈ nối giữa **2 Pool khác nhau** (có thể nối tới biên Pool hoặc tới Task/Event bên trong Pool).\n  3. **Message Flow** KHÔNG ĐƯỢC nối 2 phần tử trong **cùng một Pool**.\n- **Data Object vs Data Store:**\n  - **Data Object:** Tài liệu/dữ liệu được tạo ra hoặc dùng trong 1 instance (*Shopping cart, Invoice, Purchase order [approved]*).\n  - **Data Store:** Kho lưu trữ **bền vững** tồn tại lâu hơn vòng đời 1 instance (*CRM system, Product catalog, Orders DB*).\n- **Text Annotation:** Ghi chú giải thích, không ảnh hưởng luồng token.\n\n---"
    },
    {
      "id": "L4",
      "title": "Lecture 4: Mô hình hóa BPMN Nâng cao (Process Modeling 2)",
      "markdown": "## Lecture 4: Mô hình hóa BPMN Nâng cao (Process Modeling 2)\n\n### 4.1. Sub-processes (Quy trình con)\n**3 lý do sử dụng Sub-process:**\n1. **Giảm độ phức tạp:** Khi mô hình quá lớn khó hiểu/bảo trì (Multi-level modeling: Level 1 Value Chain → Level 2+ mở rộng chi tiết).\n2. **Tránh dư thừa (Redundancy):** Tái sử dụng các đoạn quy trình chung giữa nhiều mô hình khác nhau.\n3. **Khoanh vùng phạm vi:** Để áp dụng **lặp lại (Repetition)** hoặc **ngắt ngoại lệ (Interruption)** cho cả một nhóm hoạt động.\n*(Lưu ý: Sub-process KHÔNG giảm số cung cắt nhau và KHÔNG giảm số End Events).*\n\n### 4.2. Lặp lại (Repetition Markers)\n- **Activity Loop Marker** (mũi tên xoay tròn `↺`): Lặp tuần tự (structured cycle) cho đến khi thỏa *completion condition*.\n- **Parallel Multi-Instance Marker** (`|||`): Thực hiện song song nhiều bản sao cho từng phần tử trong tập dữ liệu (VD: gửi yêu cầu báo giá đến 5 nhà cung cấp cùng lúc).\n\n### 4.3. Events (Sự kiện) & Event-Based Gateway\n| Loại sự kiện | Start | Intermediate Catching | Intermediate Throwing | End |\n| :--- | :---: | :---: | :---: | :---: |\n| **Untyped (None)** | Khởi tạo không rõ nguyên nhân | — | — | Kết thúc bình thường |\n| **Message (Phong bì)** | Nhận tin nhắn → tạo instance | Chờ nhận tin nhắn | Gửi tin nhắn giữa quy trình | Gửi tin nhắn & kết thúc |\n| **Timer (Đồng hồ)** | Chạy theo lịch (VD: 6pm thứ 6) | Chờ đến mốc giờ / độ trễ (delay) | — | — |\n| **Error (Tia sét)** | — | **Bắt lỗi (chỉ gắn trên biên / Boundary)** | — | Ném lỗi nội bộ (cùng tên với Catch) |\n| **Signal (Tam giác)** | Nhận tín hiệu broadcast | Bắt tín hiệu (có thể gắn Boundary) | Phát tín hiệu | Phát tín hiệu & kết thúc |\n| **Terminate (Chấm đen đậm)** | — | — | — | **Hủy toàn bộ quy trình**, xóa sạch mọi token còn lại |\n\n- **Data-based XOR-split vs Event-based Gateway:**\n  - `XOR-split`: Quyết định **ngay lập tức** dựa trên dữ liệu sẵn có.\n  - `Event-based Gateway`: Trì hoãn quyết định, chờ **\"cuộc đua\" giữa các sự kiện** (sự kiện nào đến trước thì đi nhánh đó).\n  - **Quy tắc:** Ngay sau Event-based Gateway CHỈ được là **Intermediate Catching Event** (Message, Timer, Signal...) hoặc **Receive Task** (KHÔNG được là Start Event hay Send Task).\n\n### 4.4. Xử lý Ngoại lệ (Boundary Events)\n- **Boundary Event** luôn là **Intermediate Catching Event** gắn lên viền của Task hoặc Sub-process (KHÔNG bao giờ dùng End Event):\n  - **External exception:** Boundary **Message** event (VD: khách hàng gửi yêu cầu hủy/đổi PO).\n  - **Internal exception:** Boundary **Error** event — bắt lỗi từ End Error Event **cùng tên** ném ra từ *bên trong* Sub-process đó.\n  - **Timeout:** Boundary **Timer** event (VD: quá 48h không xong thì ngắt).\n  - **Signal:** Có thể kích hoạt ngắt từ trong quy trình nhưng **bên ngoài** Sub-process đó.\n- **Interrupting (Viền nét liền):** Ngắt ngay lập tức hoạt động đang chạy, chuyển sang luồng xử lý ngoại lệ.\n- **Non-Interrupting (Viền nét đứt):** Không ngắt luồng chính, tạo thêm luồng song song để xử lý phụ (VD: khách đổi địa chỉ giao hàng).\n\n### 4.5. Choreography (Vũ đạo tương tác)\n- Một **Choreography Activity** biểu diễn sự tương tác (trao đổi thông điệp) giữa **2 bên** (có thể 1 chiều hoặc 2 chiều; *Sub-choreography* có thể gồm > 2 bên).\n- KHÔNG biểu diễn một đơn vị công việc nội bộ (unit of work).\n- **Quy tắc nối tiếp:** Hoạt động B chỉ có thể đứng ngay sau hoạt động A nếu **bên khởi xướng (initiator) của B có tham gia vào A**.\n\n---"
    },
    {
      "id": "L5",
      "title": "Lecture 5: Phân tích Quy trình Định tính (Qualitative Analysis)",
      "markdown": "## Lecture 5: Phân tích Quy trình Định tính (Qualitative Analysis)\n\n### 5.1. Value-Added Analysis (Phân tích Giá trị Gia tăng)\nTách quy trình thành từng bước nhỏ (trước – trong – sau task) và phân loại:\n| Phân loại | Tiêu chí nhận diện | Hành động | Ví dụ |\n| :--- | :--- | :---: | :--- |\n| **VA (Value-Adding)** | Tạo giá trị trực tiếp cho **khách hàng**; khách sẵn sàng trả tiền | **Maximize** | Giao hàng, xác nhận ngày giao, điều tra & giải quyết khiếu nại, thông báo kết quả cho khách |\n| **BVA (Business Value-Adding)** | Cần cho **doanh nghiệp** (thu tiền, giảm rủi ro, tuân thủ luật, kiểm soát nội bộ) | **Minimize** | Kiểm tra tồn kho, đối chiếu thanh toán, nhắc nợ, phê duyệt quản lý, nhập hồ sơ vào hệ thống, yêu cầu báo cáo y tế |\n| **NVA (Non-Value-Adding)** | Khách không muốn trả tiền: **chuyển giao (handovers), chờ đợi (waiting), làm lại (rework)** | **Remove** | Chuyển hồ sơ giữa các phòng ban, chờ báo cáo y tế, xử lý hàng trả lại do lỗi nội bộ |\n\n### 5.2. Waste Analysis — 7 Nguồn Lãng Phí (Toyota / Taiichi Ohno)\nNhớ theo **3 nhóm (Move – Hold – Over-do)**:\n1. **Move (Di chuyển):**\n   - **Transportation:** Gửi/nhận tài liệu, vật tư giữa các bước (kể cả gửi email/chuyển tiếp điện tử).\n   - **Motion:** Nhân sự di chuyển vật lý trong nội bộ (VD: đi xin chữ ký các phòng).\n2. **Hold (Lưu giữ / Tồn đọng):**\n   - **Inventory:** Tồn kho nguyên vật liệu hoặc **Work-in-Process (WIP)** (VD: 3000 hồ sơ đang xử lý cùng lúc).\n   - **Waiting:** Chờ tài liệu, chờ người duyệt, hoặc tài nguyên nhàn rỗi chờ việc.\n3. **Over-do (Làm thừa / Làm lỗi):**\n   - **Defects:** Sai lỗi cần sửa lại / vòng lặp làm lại (rework loops).\n   - **Over-processing:** Làm các bước thừa so với kết quả cuối (VD: kiểm tra xác thực rất tốn công cho 100% hồ sơ dù hội đồng loại tới 80%).\n   - **Over-production:** Thực hiện cả các quy trình không tạo ra giá trị cuối cùng (VD: làm 50% báo giá nhưng không ra đơn hàng; thuê thiết bị về nhưng không dùng).\n\n### 5.3. Issue Register, Pareto Chart & PICK Chart\n- **Issue Register:** Bảng ghi nhận có hệ thống các vấn đề gồm: *ID, Tên ngắn, Mô tả, Giả định/Dữ liệu, Tác động Định tính & Định lượng (Quantitative Impact), Hành động cải tiến*.\n- **Kỹ thuật sắp xếp thứ tự ưu tiên (Prioritizing issues):** **Pareto Chart** (quy tắc 80/20) và **Issue Register** (kết hợp **PICK Chart**: Possible, Implement, Challenge, Kill).\n\n### 5.4. Root-Cause Analysis (Phân tích Nguyên nhân Gốc rễ)\n- **Why-Why Diagram (5 Whys):** Hỏi \"Tại sao?\" lặp lại (~5 tầng) để lần ra nguyên nhân sâu xa.\n- **Cause-Effect / Fishbone Diagram (Biểu đồ Xương cá — 6Ms):**\n  1. **Machine:** Công nghệ, phần mềm, UI kém, thiếu tích hợp hệ thống.\n  2. **Method:** Cách thiết kế quy trình, phân công không rõ, thiếu quy chuẩn/giao tiếp.\n  3. **Material:** Dữ liệu/nguyên liệu đầu vào thiếu, sai, lỗi thời.\n  4. **Man:** Con người (thiếu đào tạo, thiếu động lực, quá tải).\n  5. **Measurement:** Ước lượng sai, tính toán nhầm.\n  6. **Milieu:** Môi trường bên ngoài (đối tác phản hồi chậm, đột biến lượng việc).\n\n---"
    },
    {
      "id": "L6",
      "title": "Lecture 6: Phân tích Quy trình Định lượng 1 — Flow Analysis",
      "markdown": "## Lecture 6: Phân tích Quy trình Định lượng 1 — Flow Analysis\n\n*(Xem toàn bộ công thức toán học và bài giải chi tiết tại [02-Cong-Thuc-Va-Bai-Tap-Dinh-Luong.md](./02-Cong-Thuc-Va-Bai-Tap-Dinh-Luong.md))*\n\n- **Đo lường Thời gian:** $\\text{Cycle Time (CT)} = \\text{Processing Time (PT)} + \\text{Waiting Time (WT)}$; $\\text{CTE} = \\frac{\\text{PT}}{\\text{CT}}$.\n- **Đo lường Chi phí:** Per-Instance Cost = Processing Cost + Cost of Waste (gồm Material Cost + Resource Cost).\n- **Resource Utilization ($\\rho$):** Tỷ lệ thời gian làm việc trên tổng thời gian sẵn có. Khi $\\rho > 90\\%$, **Waiting Time tăng vọt theo hàm mũ**.\n- **Đo lường Chất lượng:** Product quality (Defect rate), Delivery quality (On-time rate, SLA violation rate, CT variance), Customer satisfaction.\n  - *Lưu ý:* Số lượng đơn/khiếu nại đầu vào (VD: số khiếu nại hàng tháng) **KHÔNG phải chỉ số hiệu suất**, chỉ là chỉ số đầu vào!\n- **Flow Analysis:** Tính CT/PT/Cost cho toàn quy trình từ thông số từng bước qua 4 cấu trúc: **Sequence**, **XOR**, **AND**, **Rework Loop**.\n- **2 Hạn chế của Flow Analysis:**\n  1. Chỉ áp dụng chuẩn cho mô hình có cấu trúc (block-structured).\n  2. **Bỏ qua Arrival Rate ($\\lambda$) và tranh chấp tài nguyên (Resource contention)** — không tính được thời gian chờ do xếp hàng.\n- **Little's Law:** $WIP = \\lambda \\cdot CT$ (liên kết lượng việc đang tồn đọng, tốc độ đến và thời gian chu kỳ).\n\n---"
    },
    {
      "id": "L7",
      "title": "Lecture 7: Phân tích Quy trình Định lượng 2 — Queuing & Simulation",
      "markdown": "## Lecture 7: Phân tích Quy trình Định lượng 2 — Queuing & Simulation\n\n### 7.1. Lý thuyết Hàng đợi (Queuing Analysis)\n- Nguyên nhân sinh ra hàng đợi: **Biến thiên (variability)** về khoảng cách thời gian đến (burstiness) và/hoặc thời gian xử lý (job size variation), trầm trọng hơn khi $\\rho \\to 100\\%$.\n- **Quá trình Poisson:** Thời gian giữa 2 lần đến tuân theo phân phối **mũ âm (Negative Exponential)** với tính chất **không nhớ (memoryless)**: $P(X > 40 \\mid X \\ge 30) = P(X > 10)$.\n- **Mô hình $M/M/1$ và $M/M/c$:**\n  - $\\lambda$: tốc độ đến trung bình; $\\mu$: tốc độ phục vụ của 1 server; $c$: số server; $\\rho = \\frac{\\lambda}{c\\mu}$.\n  - Tính được $L_q, L, W_q, W$ (chi tiết công thức ở file 02).\n\n### 7.2. Mô phỏng Quy trình (Business Process Simulation)\n- **5 thành phần của một Simulation Scenario:**\n  1. Thời gian xử lý từng hoạt động (Fixed / Normal / Exponential).\n  2. Xác suất rẽ nhánh có điều kiện (Branching probabilities).\n  3. Tốc độ đến ($\\lambda$), phân phối inter-arrival time & lịch đến (Arrival calendar).\n  4. Resource pools (Tên, kích thước, chi phí/giờ, lịch làm việc).\n  5. Gán tác vụ cho Resource pools.\n- **Chọn phân phối xác suất:**\n  - **Fixed:** Ít biến động (VD: tác vụ phần mềm).\n  - **Normal:** Lặp lại ổn định (cần *mean* & *std dev*).\n  - **Exponential:** Tác vụ phức tạp, có **đuôi dài (long tail)** — thường nhanh nhưng thỉnh thoảng mất rất lâu (chỉ cần *mean*).\n- **3 Cạm bẫy của Simulation (Pitfalls):**\n  1. **Stochasticity (Tính ngẫu nhiên):** Mỗi lần chạy ra kết quả khác nhau → *Giải pháp:* Chạy đủ dài, chạy nhiều lần (multiple runs), tính trung bình & khoảng tin cậy (confidence intervals).\n  2. **Data quality (Chất lượng dữ liệu):** \"Garbage in, garbage out\" → *Giải pháp:* Dùng dữ liệu thực tế thay vì đoán mò, đối chiếu kết quả mô phỏng As-Is với thực tế.\n  3. **Simplifying assumptions (Giả định đơn giản hóa):** Giả định quy trình luôn tuân thủ 100%, không làm đa nhiệm (no multitasking), không gom lô (no batching), không mệt mỏi/gián đoạn.\n\n---"
    },
    {
      "id": "L8",
      "title": "Lecture 8: Tái thiết kế Quy trình 1 — BPR",
      "markdown": "## Lecture 8: Tái thiết kế Quy trình 1 — BPR\n\n### 8.1. Hai hướng tiếp cận Tái thiết kế\n| Tiêu chí | Transformational Redesign (BPR) | Transactional Redesign (Heuristic) |\n| :--- | :--- | :--- |\n| **Bản chất** | Đặt lại toàn bộ giả định nền tảng của quy trình | Giữ nguyên cấu trúc chính, cải tiến từng bước (incremental) |\n| **Mục tiêu** | Đổi mới đột phá (Breakthrough innovation) | Xử lý từng vấn đề cụ thể, cân bằng đánh đổi |\n| **Đại diện** | **Business Process Reengineering (BPR)** | **Heuristic Redesign (Lecture 9)** |\n\n### 8.2. Case Study kinh điển: Ford vs Mazda (Hammer, 1990)\n- **As-Is (Ford):** Bộ phận Accounts Payable có **> 500 nhân viên** đối chiếu thủ công 3 chứng từ (PO – Phiếu nhận hàng – Hóa đơn). Tự động hóa kiểu cũ chỉ cải thiện 20%.\n- **Mazda:** Chỉ có **~15 nhân viên** (gấp 6–7 lần hiệu quả hơn sau khi quy đổi quy mô).\n- **To-Be (Evaluated Receipts Settlement — ERS):** Dùng CSDL chung; khi hàng đến kho, nhân viên kho quét xác nhận khớp PO → **tự động kích hoạt thanh toán, bỏ luôn bước kiểm tra hóa đơn**!\n- **Kết quả:** Giảm **75% nhân sự**, giảm sai sót và chậm thanh toán.\n- **Khẩu hiệu nổi tiếng:** *\"Don't Automate, Obliterate!\"* (Đừng tự động hóa cái không cần làm — hãy xóa bỏ nó trước!).\n\n### 8.3. 5 Nguyên tắc cốt lõi của BPR\n1. **Capture information once and at the source:** Nhập dữ liệu 1 lần tại nguồn (dùng CSDL chung / Self-service, không gửi lòng vòng).\n2. **Subsume information-processing work into the real work:** Gộp việc xử lý thông tin vào chính công việc tạo ra thông tin đó (VD: ERS tại kho hàng).\n3. **Have those who use the output drive the process:** Để người hưởng kết quả tự dẫn dắt quy trình (VD: Vendor-managed inventory, Scan-based trading).\n4. **Put the decision point where the work is performed & build control into the process:** Trao quyền cho nhân viên tuyến đầu tự quyết định, thay kiểm duyệt rườm rà bằng kiểm soát thống kê (statistical controls).\n5. **Treat geographically dispersed resources as though they were centralized:** Gom nhóm tài nguyên phân tán thành pool tập trung → giảm thời gian chờ dù utilization cao.\n\n---"
    },
    {
      "id": "L9",
      "title": "Lecture 9: Tái thiết kế Quy trình 2 — Heuristic Redesign",
      "markdown": "## Lecture 9: Tái thiết kế Quy trình 2 — Heuristic Redesign\n\n### 9.1. Devil's Quadrangle (Tứ giác Ác quỷ)\nMọi cải tiến quy trình đều là sự **đánh đổi (trade-off)** giữa 4 chiều:\n- **Time** (Thời gian) — **Cost** (Chi phí) — **Quality** (Chất lượng) — **Flexibility** (Tính linh hoạt: khả năng ứng phó biến động tải, nhu cầu, nguồn lực ở cấp Resource / Process / Management).\n- *Thường cải thiện 1 chiều sẽ làm suy giảm 1 chiều khác!*\n\n### 9.2. 9 Nhóm Heuristic Tái thiết kế (Tóm tắt nhanh)\n*(Xem bảng chi tiết có tác động T/C/Q/F tại [redesign-heuristics.csv](./redesign-heuristics.csv))*\n\n- **Cấp Task (Task-level):**\n  - **H1. Task elimination:** Bỏ bước NVA, giảm kiểm duyệt tay bằng statistical control / miễn duyệt đơn nhỏ `(T+, C+/-, Q-)`.\n  - **H2. Task composition / decomposition:** Gộp task để giảm handover/context switch `(T+, C+/-, F+)` HOẶC tách task cho chuyên viên chuyên biệt `(T-, C+, F-)`.\n  - **H3. Triage:** Chuyên biệt hóa 1 task thành nhiều nhánh theo loại `(T+, C+/-, F-)` HOẶC tổng quát hóa nhiều task thành 1 `(T-, C+/-, F+)`.\n- **Cấp Luồng (Flow-level):**\n  - **H4. Re-sequencing:** Đưa kiểm tra loại sớm (**knock-out checks**) lên đầu; đẩy bước tốn kém xuống sau `(T+, C+)`.\n  - **H5. Parallelism enhancement:** Chạy song song các tác vụ độc lập để giảm Cycle Time `(T+, C-)`.\n- **Cấp Quy trình (Process-level):**\n  - **H6. Process specialization & standardization:** Tách quy trình theo mùa/phân khúc `(F-)` HOẶC gộp chuẩn hóa chung `(C+, F+)`.\n  - **H7. Resource optimization:** Gom pool tập trung, giao việc đúng sở trường, ưu tiên giao chuyên viên trước để giữ tính linh hoạt, giảm setup bằng **chaining** (tuần tự) hoặc **batching** (gom lô) `(T+, C+, F+/-)`.\n  - **H8. Communication optimization:** Tối ưu số lần, loại hình (đồng bộ cho lỗi nhỏ / bất đồng bộ cho thông báo & lỗi lớn) và thời điểm tương tác (**Front-loaded / Complete-Kit Concept** — không bắt đầu việc khi chưa đủ hồ sơ) `(T+, Q+, C+/-, F-)`.\n  - **H9. Automation:** Chia sẻ dữ liệu, self-service, RFID/GPS, BRMS/DMN, RPA, BPMS `(T+, C+/-, Q+/-, F-)`.\n\n---"
    },
    {
      "id": "L10",
      "title": "Lecture 10: Tự động hóa Quy trình (Process Automation)",
      "markdown": "## Lecture 10: Tự động hóa Quy trình (Process Automation)\n\n### 10.1. Conceptual Model vs Executable Model\n- **Conceptual \"To-Be\" Model:** Do chuyên gia nghiệp vụ vẽ, dễ hiểu, phục vụ giao tiếp, có thể còn mơ hồ.\n- **Executable Model:** Do chuyên gia IT xây dựng cho **BPMS**, máy đọc được, **không được mơ hồ**, đầy đủ chi tiết kỹ thuật.\n\n### 10.2. 5 Bước chuyển từ Conceptual sang Executable Model\n1. **Identify automation boundaries:** Phân loại từng tác vụ: **Automated** (Service/Script/Rule), **User task** (người dùng tương tác qua BPMS), **Manual task** (ngoài hệ thống).\n2. **Review manual tasks:** *\"If it can't be seen by the BPMS, it doesn't exist\"* → Tìm cách hỗ trợ qua IT (biến thành User/Automated task) hoặc bỏ ra khỏi phạm vi tự động hóa.\n3. **Complete the process model:**\n   - *Exceptions are the rule:* Xử lý đủ timeout, không phản hồi, sai định dạng, lỗi tác vụ.\n   - *No data = no decisions, no handovers:* Khai báo đủ đối tượng dữ liệu và phân tích **CRUD** (Create, Read, Update, Delete) cho từng task/decision.\n4. **Adjust task granularity:** Gộp các task liên tiếp do **cùng 1 người** làm; tách task nếu cần **nhiều người khác nhau**.\n5. **Specify execution properties:** Biến quy trình (process variables), mapping dữ liệu, API/Service endpoints, biểu thức rẽ nhánh, luật gán người thực hiện, giao diện Form.\n\n### 10.3. Kiến trúc một BPMS (VD: Camunda, Bonita, Flowable, Bizagi, Pega)\n- **Process Modeling Tool** & **Repository**\n- **Execution Engine:** Khởi tạo case, điều phối work items, ghi log thực thi.\n- **Worklist Handler:** \"Hộp thư đến\" (inbox) hiển thị và cho nhân viên nhận việc.\n- **Administration & Monitoring Tools:** Quản trị phân quyền, theo dõi trạng thái case.\n- **External Services / APIs:** Kết nối DB, CRM, BRMS, Email...\n\n---"
    },
    {
      "id": "L12",
      "title": "Lecture 12: Giám sát & Khai phá Quy trình (Monitoring & Process Mining)",
      "markdown": "## Lecture 12: Giám sát & Khai phá Quy trình (Monitoring & Process Mining)\n\n### 12.1. Process Performance Dashboards\n| Loại Dashboard | Đối tượng | Dữ liệu | Mục tiêu chính |\n| :--- | :--- | :---: | :--- |\n| **Operational** | Nhân viên vận hành, quản lý trực tiếp | **Runtime** (thời gian thực) | Phát hiện & xử lý ngay (WIP, ca quá hạn/rủi ro, tải tài nguyên) |\n| **Tactical** | Process Owner, Quản lý quy trình | **Historical** (lịch sử) | Phân tích tìm nút thắt cổ chai (Cycle time, Error rate, Utilization) |\n| **Strategic** | Ban lãnh đạo (Executives) | **Historical** | Liên kết hiệu suất quy trình với mục tiêu chiến lược (Balanced Scorecard) |\n\n- **4 loại Widget:**\n  1. **1D:** 1 chỉ số đơn lẻ (KPI card).\n  2. **2D:** Biểu đồ 2 trục — **Longitudinal** (x = thời gian), **Cross-sectional** (x = thuộc tính: nhân viên/quốc gia), **Histogram** (x = chỉ số, y = tần suất).\n  3. **3D:** 3 biến — **Heat map** (màu/đậm nhạt), **Bubble chart** (kích thước), **Scatter plot**.\n  4. **N-D:** Bảng dữ liệu (Tables).\n\n### 12.2. Process Mining — 4 Năng lực cốt lõi\nĐầu vào tối thiểu của **Event Log** gồm 3 cột bắt buộc: **`Case ID` (CID) + `Activity/Task` + `Timestamp`** (có thể thêm Resource, Cost...).\n\n1. **Automated Process Discovery (Khám phá quy trình tự động):**\n   - **Process Map / Directly-Follows Graph (DFG):** Nút = hoạt động (kèm tần suất), cung $A \\to B$ = $B$ theo ngay sau $A$ trong ít nhất 1 trace. Có thể trừu tượng hóa (abstraction sliders) theo tần suất hoặc thời gian.\n   - **Hạn chế của DFG:** **Over-generalize** (cho phép các đường đi vô lý không có trong log) và **không phân biệt rõ XOR, AND (song song), Loop**.\n   - **Giải pháp:** Khám phá mô hình **BPMN** (VD: thuật toán **Split Miner** trong Apromore).\n     - `[abc, abd]` → **XOR** (chọn c hoặc d).\n     - `[abcd, acbd]` → **AND** (b và c song song).\n     - `[abcd, abcbcd]` → **Loop** (lặp b–c).\n2. **Conformance Checking (Kiểm tra tuân thủ):**\n   - **Model-based:** So sánh Event Log với mô hình chuẩn để tìm *Unfitting behavior* (lệch chuẩn, bỏ bước) và *Additional behavior* (mô hình thừa đường đi).\n   - **Rule-based:** Kiểm tra luật tuân thủ (VD: bước bắt buộc, tối đa 1 lần, **four-eyes principle** — 2 bước A và B không được làm bởi cùng 1 người).\n3. **Performance Mining:** Tô màu hiệu suất lên Process Map (hiển thị thời gian thực thi từng nút & thời gian chờ trên từng cung → lộ rõ **Bottleneck node** nơi mọi cung đi vào đều chậm), Dashboards, Log Animation.\n4. **Variant Analysis (Phân tích biến thể):** Cắt (slice) log thành nhiều tập con theo sản phẩm/khách hàng/nhanh vs chậm, rồi so sánh song song (process map, multi-log dashboard, animation) để tìm nguyên nhân khác biệt hiệu suất.\n\n### 12.3. Log Filtering (Lọc Event Log)\n- **Case-Level Filter:** Giữ lại hoặc xóa **toàn bộ case** (Attribute, Timeframe, Performance/Duration, Path, Repetition).\n- **Event-Level Filter:** Chỉ giữ hoặc xóa **từng sự kiện riêng lẻ** bên trong case (Attribute, Timeframe, Between filter)."
    }
  ],
  "cheatsheet": "> [!IMPORTANT]\n> **10 điểm cực dễ mất điểm trong đề trắc nghiệm BPM:**\n> 1. **Task vs Event vs Condition (L1/L3):**\n>    - **Task (Activity):** Bắt đầu bằng **động từ chủ động** (*Check..., Notify..., Calculate...*).\n>    - **Event:** **Danh từ + phân từ quá khứ** (*Order received, Claim withdrawn, Payment expired*).\n>    - **Condition:** Mệnh đề đúng/sai ở nhánh XOR (*Policy does not cover damage*).\n> 2. **Ai chịu trách nhiệm trực tiếp khi quy trình kém hiệu quả? (L1)**  \n>    → **Process Owner** (KHÔNG phải Process Participants, Executive Management, hay BPM Group).\n> 3. **Implicit Gateways (L3):**\n>    - 1 Task có **2 cung đi ra** = tương đương **AND-split** (không phải XOR!).\n>    - 1 Task có **2 cung đi vào** = tương đương **XOR-join** (không phải AND!).\n>    - **XOR-join** là cổng \"ngây thơ\" (dumb): nhận mỗi token từ bất kỳ nhánh vào nào đều đẩy thẳng ra ngoài.\n> 4. **Pool vs Lane & Message Flow (L3):**\n>    - **Pool** = tổ chức/thực thể độc lập (*Customer, Subcontractor*). **Lane** = phòng ban/vai trò/hệ thống nội bộ.\n>    - **Sequence Flow** KHÔNG vượt qua ranh giới Pool (được vượt Lane).\n>    - **Message Flow** CHỈ nối giữa 2 Pool khác nhau (KHÔNG nối 2 phần tử trong cùng 1 Pool).\n> 5. **Data Object vs Data Store (L3):**\n>    - **Data Object:** Tồn tại gắn với 1 instance quy trình (*Shopping cart, Invoice, Purchase history*).\n>    - **Data Store:** Lưu trữ bền vững vượt ra ngoài vòng đời 1 instance (*CRM system, Product catalog, Database*).\n> 6. **Event-Based Gateway & Boundary Events (L4):**\n>    - Sau **Event-Based Gateway** chỉ được là **Intermediate Catching Event** hoặc **Receive Task** (KHÔNG được là Start Event hay Send Task).\n>    - **Boundary Event** chỉ được là **Intermediate Catching Event** (Timer, Error, Message, Signal...) — KHÔNG dùng End Event.\n> 7. **VA vs BVA vs NVA (L5):**\n>    - **VA (Value-Adding):** Khách hàng sẵn sàng trả tiền (*Assess entitlement, Notify customer, Deliver goods*).\n>    - **BVA (Business Value-Adding):** Cần cho doanh nghiệp quản trị/giảm rủi ro/tuân thủ (*Check stock, Match payment, Manager approval, Enter details into system*).\n>    - **NVA (Non-Value-Adding):** Lãng phí cần loại bỏ (*Waiting, Handovers/Forwarding, Rework do lỗi nội bộ*).\n> 8. **Sắp xếp ưu tiên vấn đề (L5):**  \n>    → **Pareto Chart** và **Issue Register** (cùng PICK Chart). *Cause-effect / Why-why / VA Analysis* là để **phân tích**, không phải để xếp ưu tiên trực tiếp.\n> 9. **Phân phối xác suất trong Simulation (L7):**\n>    - Thời gian cố định/phần mềm → **Fixed**.\n>    - Công việc lặp lại, ổn định → **Normal** (cần mean + std dev).\n>    - Công việc phức tạp, đa số nhanh nhưng thỉnh thoảng rất lâu (**đuôi dài / long tail**) → **Exponential** (chỉ cần mean).\n> 10. **Flow Analysis vs Arrival Rate (L6):**  \n>     → Tính **Cycle Time** và **CTE** bằng Flow Analysis **KHÔNG cần biết Arrival Rate ($\\lambda$)** (ví dụ: \"2000 claims/year\" là dữ kiện nhiễu khi tính CTE!). Nhưng tính **WIP** bằng Little's Law ($WIP = \\lambda \\cdot CT$) hoặc **Hàng đợi M/M/c** thì **BẮT BUỘC** cần $\\lambda$.",
  "formulas": "# 🧮 Sổ Tay Công Thức & Giải Chi Tiết Bài Tập Định Lượng (L5, L6, L7)\n\n> Tổng hợp toàn bộ công thức tính toán xuất hiện trong bài giảng, bài giải trên bảng ([`Giabaitap tren slide Lecture6and7.jpg`](./ref/Quiz%20v%C3%A0%20%C4%91%C3%A1p%20%C3%A1n/Giabaitap%20tren%20slide%20Lecture6and7.jpg)) và Quiz 6.  \n> [⬅️ Quay lại Trang chủ Ôn thi](./README.md)\n\n---\n\n## 1. Bảng Công Thức Tổng Hợp\n\n### 1.1. Thời gian & Hiệu suất Chu kỳ (Time & CTE — Lecture 6)\n\n$$\\text{Cycle Time (CT)} = \\text{Processing Time (PT)} + \\text{Waiting Time (WT)}$$\n\n$$\\text{Cycle Time Efficiency (CTE)} = \\frac{\\text{Theoretical Cycle Time (Processing Time)}}{\\text{Actual Cycle Time (bao gồm Waiting Time)}} \\times 100\\%$$\n\n> [!TIP]\n> **Chú ý đổi đơn vị khi tính CTE!**  \n> Trong nhiều bài tập (VD: Lecture 6 slide 24), `Processing Time` tính theo **giờ** còn `Cycle Time` tính theo **ngày làm việc**. Quy ước chuẩn trong giáo trình: **1 ngày làm việc = 8 giờ** (kiểm tra kỹ đề bài nếu đề ghi khác).\n\n---\n\n### 1.2. Flow Analysis — 4 Cấu Trúc Chuẩn (Lecture 6)\n\n| Cấu trúc BPMN | Công thức tính Cycle Time ($CT$) | Ghi chú |\n| :--- | :--- | :--- |\n| **Tuần tự (Sequence)** | $$CT = T_1 + T_2 + \\dots + T_n$$ | Cộng tổng các bước |\n| **Rẽ nhánh loại trừ (XOR)** | $$CT = p_1 T_1 + p_2 T_2 + \\dots + p_n T_n$$ | Với $\\sum p_i = 1$ (trung bình có trọng số) |\n| **Song song (AND)** | $$CT = \\max(T_1, T_2, \\dots, T_n)$$ | Lấy nhánh **chậm nhất** (khi tính **Cost** thì cộng tổng, không lấy max!) |\n| **Vòng lặp làm lại (Rework Loop)** | $$CT = \\frac{T}{1 - r}$$ | $r$: xác suất lặp lại (rework); $(1 - r)$: xác suất thoát vòng lặp |\n\n> [!IMPORTANT]\n> **Mẹo nhớ công thức Rework Loop:**  \n> Nếu xác suất làm lại là $r = 20\\%$ (tức thoát ra là $80\\% = 0.8$), số lần thực hiện trung bình là $\\frac{1}{1 - 0.2} = \\frac{1}{0.8} = 1.25$ lần → $CT = T / 0.8 = 1.25 T$.  \n> **Flow Analysis KHÔNG cần dùng Arrival Rate ($\\lambda$)!**\n\n---\n\n### 1.3. Mức độ Sử dụng Tài nguyên & Định luật Little (Lecture 6)\n\n$$\\text{Resource Utilization } (\\rho) = \\frac{\\text{Thời gian thực làm trên quy trình}}{\\text{Tổng thời gian sẵn có của tài nguyên}}$$\n\n$$\\text{Little's Law:} \\quad WIP = \\lambda \\cdot CT \\quad \\Longleftrightarrow \\quad L = \\lambda \\cdot W$$\n\nTrong đó:\n- $WIP$ (hay $L$): Số lượng hồ sơ/khách hàng trung bình đang nằm trong hệ thống (*Work-in-Process*).\n- $\\lambda$: Tốc độ đến trung bình (*Arrival rate*, đơn vị: khách/giờ hoặc đơn/ngày).\n- $CT$ (hay $W$): Thời gian trung bình 1 khách/đơn ở trong hệ thống (*Cycle time*).\n\n---\n\n### 1.4. Lý thuyết Hàng đợi: $M/M/1$ và $M/M/c$ (Lecture 7)\n\nKý hiệu chung:\n- $\\lambda$: tốc độ đến trung bình (arrivals / time unit).\n- $\\mu$: tốc độ phục vụ trung bình của **1 server** (jobs / time unit) $\\Rightarrow$ Thời gian phục vụ trung bình $E[S] = \\frac{1}{\\mu}$.\n- $c$: số lượng server chạy song song.\n\n#### Trường hợp 1 server: **$M/M/1$** ($c = 1$, điều kiện ổn định $\\rho < 1$)\n| Đại lượng | Ý nghĩa | Công thức |\n| :---: | :--- | :--- |\n| $\\rho$ | Hiệu suất sử dụng server (Utilization) | $$\\rho = \\frac{\\lambda}{\\mu}$$ |\n| $L$ | Số khách trung bình trong **hệ thống** (WIP) | $$L = \\frac{\\rho}{1 - \\rho}$$ |\n| $L_q$ | Số khách trung bình trong **hàng đợi** | $$L_q = \\frac{\\rho^2}{1 - \\rho} = L - \\rho$$ |\n| $W$ | Thời gian trung bình trong **hệ thống** (CT) | $$W = \\frac{L}{\\lambda} = \\frac{1}{\\mu - \\lambda}$$ |\n| $W_q$ | Thời gian trung bình chờ trong **hàng đợi** | $$W_q = \\frac{L_q}{\\lambda} = \\frac{\\lambda}{\\mu(\\mu - \\lambda)} = W - \\frac{1}{\\mu}$$ |\n\n#### Trường hợp nhiều server: **$M/M/c$** ($c \\ge 2$, điều kiện ổn định $\\rho < 1$)\n- Hiệu suất sử dụng: $$\\rho = \\frac{\\lambda}{c \\cdot \\mu}$$\n- Mối liên hệ Little's Law luôn đúng:\n  $$W_q = \\frac{L_q}{\\lambda}, \\qquad W = W_q + \\frac{1}{\\mu}, \\qquad L = \\lambda \\cdot W$$\n- *(Trong thực tế/thi, $L_q$ của $M/M/c$ được tra bảng hoặc dùng Queue Theory Calculator).*\n\n---\n\n### 1.5. Tác động Định lượng trong Issue Register (Lecture 5)\n\n$$\\text{Quantitative Impact (năm)} = \\text{Tổng số ca/năm} \\times \\text{Tỷ lệ xảy ra lỗi} \\times \\text{Chi phí thiệt hại mỗi ca lỗi}$$\n\n---\n\n## 2. Giải Chi Tiết Các Bài Tập Trong Slide, Ảnh Bảng & Quiz\n\n### Bài Tập 1: Flow Analysis & Cycle Time Efficiency (Lecture 6 — Slide 23 & 24)\n\n**Đề bài:** Cho một quy trình gồm 4 khối nối tiếp nhau:\n1. **Khối 1 (Rework Loop):** Xác suất lặp lại $r = 20\\%$ (thoát ra $80\\%$). Thời gian chu kỳ $T = 1\\text{ ngày}$, thời gian xử lý $PT = 2\\text{ giờ}$.\n2. **Khối 2 (Parallel — AND):** 2 nhánh song song có $CT = (1\\text{ ngày}, 3\\text{ ngày})$ và $PT = (0.5\\text{ giờ}, 3\\text{ giờ})$.\n3. **Khối 3 (Sequence):** 1 tác vụ có $CT = 3\\text{ ngày}$, $PT = 2\\text{ giờ}$.\n4. **Khối 4 (Exclusive — XOR):** Nhánh 1 ($60\\%$) có $CT = 1\\text{ ngày}, PT = 2\\text{ giờ}$; Nhánh 2 ($40\\%$) có $CT = 2\\text{ ngày}, PT = 0.5\\text{ giờ}$.\n\n**Lời giải chi tiết:**\n- **Bước 1 — Tính Cycle Time ($CT$):**\n  $$CT = \\frac{1}{1 - 0.2} + \\max(1, 3) + 3 + (0.6 \\times 1 + 0.4 \\times 2)$$\n  $$CT = 1.25 + 3 + 3 + 1.4 = \\mathbf{8.65\\text{ ngày}}$$\n- **Bước 2 — Tính Processing Time ($PT$):**\n  $$PT = \\frac{2}{0.8} + \\max(0.5, 3) + 2 + (0.6 \\times 2 + 0.4 \\times 0.5)$$\n  $$PT = 2.5 + 3 + 2 + 1.4 = \\mathbf{8.9\\text{ giờ}}$$\n- **Bước 3 — Tính Cycle Time Efficiency ($CTE$):**  \n  Quy đổi $1\\text{ ngày làm việc} = 8\\text{ giờ} \\Rightarrow CT = 8.65 \\times 8 = 69.2\\text{ giờ}$.\n  $$CTE = \\frac{8.9}{69.2} \\approx \\mathbf{12.86\\% \\approx 12.9\\%}$$\n\n---\n\n### Bài Tập 2: Little's Law — Nhà Hàng Fast-Food (Lecture 6 Slide 30–31 & Ảnh Giải Bảng)\n\n> Đối chiếu trực tiếp với ảnh bảng [`Giabaitap tren slide Lecture6and7.jpg`](./ref/Quiz%20v%C3%A0%20%C4%91%C3%A1p%20%C3%A1n/Giabaitap%20tren%20slide%20Lecture6and7.jpg).\n\n**Đề bài:**  \nMột nhà hàng fast-food mở cửa từ **10:00 đến 22:00** (12 giờ/ngày), đón trung bình **1200 khách/ngày**:\n- **Giờ cao điểm (Peak times):** `12:00–15:00` (3 giờ) và `18:00–21:00` (3 giờ) → tổng **6 giờ**. Tổng lượng khách: **900 khách**, số khách trung bình có mặt trong quán tại một thời điểm: **90 khách**.\n- **Giờ thấp điểm (Non-peak times):** 6 giờ còn lại (`10:00–12:00`, `15:00–18:00`, `21:00–22:00`). Tổng lượng khách: **300 khách**, số khách trung bình có mặt trong quán: **30 khách**.\n\n**Câu 1: Thời gian trung bình 1 khách ở trong nhà hàng vào giờ cao điểm?**\n- Tổng thời gian cao điểm: $3 + 3 = 6\\text{ giờ}$.\n- Tốc độ khách đến: $\\lambda_1 = \\frac{900}{6} = 150\\text{ khách/giờ}$.\n- Số khách trung bình trong quán: $L_1 = 90\\text{ khách}$.\n- Áp dụng Little's Law ($L = \\lambda \\cdot W$):\n  $$W_1 = \\frac{L_1}{\\lambda_1} = \\frac{90}{150} = \\mathbf{0.6\\text{ giờ} = 36\\text{ phút}}$$\n\n**Câu 2: Thời gian trung bình 1 khách ở trong nhà hàng vào giờ thấp điểm?**\n- Tổng thời gian thấp điểm: $12 - 6 = 6\\text{ giờ}$.\n- Tốc độ khách đến: $\\lambda_2 = \\frac{300}{6} = 50\\text{ khách/giờ}$.\n- Số khách trung bình trong quán: $L_2 = 30\\text{ khách}$.\n- Áp dụng Little's Law:\n  $$W_2 = \\frac{L_2}{\\lambda_2} = \\frac{30}{50} = \\mathbf{0.6\\text{ giờ} = 36\\text{ phút}}$$\n\n**Câu 3 (Mở rộng tư duy thi tự luận): Quán muốn chạy marketing hút thêm khách nhưng giờ cao điểm đã chật kín chỗ ($L$ không tăng thêm được). Làm sao giải quyết mà KHÔNG cần mở rộng mặt bằng?**\nTừ công thức $L = \\lambda \\cdot W$, nếu sức chứa $L$ cố định, muốn tăng $\\lambda$ (đón nhiều khách hơn) thì có 2 hướng:\n1. **Giảm thời gian ở lại ($W$) vào giờ cao điểm:** Tăng tốc phục vụ (kiosk tự đặt hàng, thanh toán trước, mở thêm quầy/nhân viên giờ cao điểm), đẩy mạnh **take-away / delivery** để khách không chiếm chỗ ngồi.\n2. **Dịch chuyển nhu cầu sang giờ thấp điểm:** Khuyến mãi/giảm giá giờ thấp điểm (*happy hour*) để tăng $\\lambda_2$ khi quán đang trống chỗ.\n\n---\n\n### Bài Tập 3: Hàng Đợi $M/M/1$ vs $M/M/2$ — Phòng Cấp Cứu ER (Lecture 7 — Slide 17–18)\n\n**Đề bài:**  \nBệnh nhân đến phòng cấp cứu theo quá trình Poisson với $\\lambda = 2\\text{ bệnh nhân/giờ}$. Thời gian khám của 1 bác sĩ theo phân phối mũ với tốc độ phục vụ $\\mu = 3\\text{ bệnh nhân/giờ}$ (tức trung bình $1/\\mu = 20\\text{ phút/bệnh nhân}$). So sánh phương án **1 bác sĩ ($c=1$)** và **2 bác sĩ ($c=2$)**.\n\n**Lời giải ($c = 1$, dùng công thức $M/M/1$):**\n- $\\rho = \\frac{\\lambda}{\\mu} = \\frac{2}{3} \\approx 66.7\\%$\n- $L = \\frac{\\rho}{1 - \\rho} = \\frac{2/3}{1/3} = \\mathbf{2\\text{ bệnh nhân}}$\n- $L_q = \\frac{\\rho^2}{1 - \\rho} = \\frac{4/9}{1/3} = \\mathbf{\\frac{4}{3} \\approx 1.33\\text{ bệnh nhân}}$\n- $W = \\frac{1}{\\mu - \\lambda} = \\frac{1}{3 - 2} = \\mathbf{1\\text{ giờ} = 60\\text{ phút}}$\n- $W_q = \\frac{L_q}{\\lambda} = \\frac{4/3}{2} = \\mathbf{\\frac{2}{3}\\text{ giờ} = 40\\text{ phút}}$\n\n**Bảng so sánh $c = 1$ vs $c = 2$ (theo Slide 18):**\n| Chỉ số | 1 Bác sĩ ($c = 1$) | 2 Bác sĩ ($c = 2$) | Nhận xét |\n| :--- | :---: | :---: | :--- |\n| Utilization ($\\rho$) | $2/3 \\approx 66.7\\%$ | $1/3 \\approx 33.3\\%$ | Tải mỗi bác sĩ giảm một nửa |\n| Số người chờ ($L_q$) | $4/3 \\approx 1.33$ người | $1/12 \\approx 0.08$ người | Gần như không phải xếp hàng |\n| Tổng số người trong ER ($L$) | $2$ người | $3/4 = 0.75$ người | Giảm mạnh WIP |\n| Thời gian chờ ($W_q$) | **$40$ phút** | **$2.5$ phút** | **Giảm 16 lần!** (rất đáng thuê thêm bác sĩ với phòng cấp cứu) |\n| Tổng thời gian ở ER ($W$) | $60$ phút | $22.5$ phút | ($W = 2.5 + 20 = 22.5$ phút) |\n\n---\n\n### Bài Tập 4: Case Bảo Hiểm InsureIT (Quiz 6 — Câu 2, 3, 4)\n\n**Tóm tắt dữ kiện:**\n- Tổng lượng yêu cầu bồi thường: $2000\\text{ claims/năm}$ ($\\rightarrow$ **không dùng** khi tính CT & CTE bằng Flow Analysis!).\n- Nhánh phân loại: **$20\\%$ ngắn hạn** (short-term) và **$80\\%$ dài hạn** (long-term).\n- **Bước 1 (Chung):** Nhập liệu & kiểm tra cơ bản = **$10\\text{ phút}$**.\n- **Nhánh ngắn hạn ($20\\%$):** Đánh giá & thông báo = **$20\\text{ phút}$**. Tổng thời gian chu kỳ thực tế = **$3\\text{ ngày làm việc}$**.\n- **Nhánh dài hạn ($80\\%$):**\n  - Liên hệ khách xin giấy ủy quyền = **$10\\text{ phút}$**.\n  - Gửi yêu cầu báo cáo y tế cho bệnh viện = **$10\\text{ phút}$**.\n  - Chờ bệnh viện trả lời = trung bình $15\\text{ ngày}$ (*đây là Waiting time, KHÔNG tính vào Theoretical CT!*).\n  - Đánh giá quyền lợi = **$60\\text{ phút}$** (1 giờ).\n  - Tổng thời gian chu kỳ thực tế = **$20\\text{ ngày làm việc}$**.\n- **Bước cuối (Thanh toán):** $80\\%$ tổng số yêu cầu được duyệt hưởng quyền lợi → Nhân viên tài chính xử lý mất **$20\\text{ phút}$**.\n\n**Lời giải:**\n1. **Average Cycle Time (bao gồm thời gian chờ):**\n   $$CT = 0.2 \\times 3 + 0.8 \\times 20 = 0.6 + 16 = \\mathbf{16.6\\text{ ngày làm việc}}$$\n2. **Theoretical Cycle Time (Tổng thời gian xử lý — loại bỏ thời gian chờ):**\n   $$TCT = 10 + 0.2 \\times 20 + 0.8 \\times (10 + 10 + 60) + 0.8 \\times 20$$\n   $$TCT = 10 + 4 + 64 + 16 = \\mathbf{94\\text{ phút}}$$\n3. **Cycle Time Efficiency (tham khảo thêm):**  \n   Với $1\\text{ ngày} = 8\\text{ giờ} = 480\\text{ phút} \\Rightarrow CT = 16.6 \\times 480 = 7968\\text{ phút}$:\n   $$CTE = \\frac{94}{7968} \\approx \\mathbf{1.18\\%}$$ *(cực thấp vì chờ báo cáo y tế quá lâu!)*.\n\n---\n\n### Bài Tập 5: Tính Quantitative Impact trong Issue Register (Lecture 5 — Slide 29)\n\n**Case BuildIT (Thuê thiết bị xây dựng):** $3000$ lượt thuê/năm, giá thuê $100\\text{ EUR/ngày}$, thời gian thuê trung bình $4\\text{ ngày}$.\n1. **Giữ thiết bị lâu hơn cần thiết:** $10\\%$ ca giữ thừa $2\\text{ ngày}$:\n   $$\\text{Impact} = 0.1 \\times 3000 \\times 2 \\times 100 = \\mathbf{60,000\\text{ EUR/năm}}$$\n2. **Giao sai thiết bị do lỗi nội bộ:** $5\\%$ ca bị trả lại, mỗi ca bị tính phí $100\\text{ EUR}$:\n   $$\\text{Impact} = 0.05 \\times 3000 \\times 100 = \\mathbf{15,000\\text{ EUR/năm}}$$\n3. **Phí phạt thanh toán hóa đơn trễ:** $10\\%$ hóa đơn trả trễ, phí phạt $2\\%$ giá trị hóa đơn ($4\\text{ ngày} \\times 100\\text{ EUR}$):\n   $$\\text{Impact} = 0.1 \\times 3000 \\times 4 \\times 100 \\times 0.02 = \\mathbf{2,400\\text{ EUR/năm}}$$\n→ **Ưu tiên xử lý vấn đề #1 trước** (chiếm gần $78\\%$ tổng thiệt hại tài chính — đúng nguyên lý Pareto!).\n",
  "heuristics": [
    {
      "Code": "H1",
      "Level": "Task-level",
      "Heuristic_EN": "Task elimination",
      "Heuristic_VI": "Loại bỏ tác vụ",
      "Variant": "Eliminate NVA / Controls",
      "Time": "+",
      "Cost": "+/-",
      "Quality": "-",
      "Flexibility": "",
      "Description_And_Example": "Bỏ bước NVA (forward, send/receive); giảm duyệt tay bằng statistical control hoặc miễn duyệt đơn nhỏ (< $500)."
    },
    {
      "Code": "H2",
      "Level": "Task-level",
      "Heuristic_EN": "Task composition",
      "Heuristic_VI": "Gộp tác vụ",
      "Variant": "Composition",
      "Time": "+",
      "Cost": "+/-",
      "Quality": "",
      "Flexibility": "+",
      "Description_And_Example": "Gộp 2 tác vụ liên tiếp để giảm handover & context switch (VD: gộp Kiểm tra nhu cầu + Kiểm tra ngân sách)."
    },
    {
      "Code": "H2",
      "Level": "Task-level",
      "Heuristic_EN": "Task decomposition",
      "Heuristic_VI": "Tách tác vụ",
      "Variant": "Decomposition",
      "Time": "-",
      "Cost": "+",
      "Quality": " ",
      "Flexibility": "-",
      "Description_And_Example": "Tách tác vụ lớn giao cho chuyên viên chuyên biệt (VD: tách Lập báo giá thành BOM + Kế hoạch SX + Ước tính chi phí)."
    },
    {
      "Code": "H3",
      "Level": "Task-level",
      "Heuristic_EN": "Triage",
      "Heuristic_VI": "Phân loại / Điều phối tác vụ",
      "Variant": "Specialization",
      "Time": "+",
      "Cost": "+/-",
      "Quality": "",
      "Flexibility": "-",
      "Description_And_Example": "Tách 1 tác vụ chung thành nhiều nhánh chuyên biệt (VD: duyệt mua nhỏ / vừa / lớn)."
    },
    {
      "Code": "H3",
      "Level": "Task-level",
      "Heuristic_EN": "Triage",
      "Heuristic_VI": "Phân loại / Điều phối tác vụ",
      "Variant": "Generalization",
      "Time": "-",
      "Cost": "+/-",
      "Quality": "",
      "Flexibility": "+",
      "Description_And_Example": "Gộp nhiều tác vụ tương tự thành 1 tác vụ chung (VD: gộp lập báo giá cho 2 dòng sản phẩm)."
    },
    {
      "Code": "H4",
      "Level": "Flow-level",
      "Heuristic_EN": "Re-sequencing",
      "Heuristic_VI": "Sắp xếp lại trình tự",
      "Variant": "Knock-out first / Postpone expensive",
      "Time": "+",
      "Cost": "+",
      "Quality": "",
      "Flexibility": "",
      "Description_And_Example": "Đưa kiểm tra loại sớm (knock-out rate cao) lên đầu; đẩy bước tốn kém xuống sau để tránh over-processing."
    },
    {
      "Code": "H5",
      "Level": "Flow-level",
      "Heuristic_EN": "Parallelism enhancement",
      "Heuristic_VI": "Tăng cường song song hóa",
      "Variant": "Parallelize tasks",
      "Time": "+",
      "Cost": "-",
      "Quality": "",
      "Flexibility": "",
      "Description_And_Example": "Chạy đồng thời các tác vụ độc lập (VD: duyệt ngân sách song song duyệt nhu cầu) để giảm Cycle Time nhưng tăng chi phí phối hợp."
    },
    {
      "Code": "H6",
      "Level": "Process-level",
      "Heuristic_EN": "Process specialization",
      "Heuristic_VI": "Chuyên biệt hóa quy trình",
      "Variant": "Split process",
      "Time": "",
      "Cost": "+/-",
      "Quality": "+/-",
      "Flexibility": "-",
      "Description_And_Example": "Tách 1 quy trình thành nhiều quy trình theo khách hàng/mùa/loại hàng (VD: Direct vs Indirect procurement; mùa cao điểm vs thấp điểm)."
    },
    {
      "Code": "H6",
      "Level": "Process-level",
      "Heuristic_EN": "Process standardization",
      "Heuristic_VI": "Chuẩn hóa quy trình",
      "Variant": "Merge processes",
      "Time": "",
      "Cost": "+",
      "Quality": "+/-",
      "Flexibility": "+",
      "Description_And_Example": "Gộp nhiều quy trình tương đồng và gom chung nguồn lực (VD: gộp xử lý bồi thường xe giữa các thương hiệu trong tập đoàn)."
    },
    {
      "Code": "H7",
      "Level": "Process-level",
      "Heuristic_EN": "Resource optimization",
      "Heuristic_VI": "Tối ưu hóa nguồn lực",
      "Variant": "Pool / Chaining / Batching",
      "Time": "+",
      "Cost": "+",
      "Quality": "",
      "Flexibility": "+/-",
      "Description_And_Example": "Gom pool tập trung như ở chung 1 phòng; giao việc đúng sở trường; ưu tiên chuyên viên trước; giảm setup bằng Chaining (tuần tự) hoặc Batching (gom lô)."
    },
    {
      "Code": "H8",
      "Level": "Process-level",
      "Heuristic_EN": "Communication optimization",
      "Heuristic_VI": "Tối ưu hóa giao tiếp",
      "Variant": "Complete-Kit & Sync/Async",
      "Time": "+",
      "Cost": "+/-",
      "Quality": "+",
      "Flexibility": "-",
      "Description_And_Example": "Giảm số lần tương tác; dùng đồng bộ (synchronous) cho lỗi nhỏ, bất đồng bộ (asynchronous) cho thông báo/lỗi lớn; áp dụng Complete-Kit (đủ hồ sơ mới bắt đầu)."
    },
    {
      "Code": "H9",
      "Level": "Process-level",
      "Heuristic_EN": "Automation",
      "Heuristic_VI": "Tự động hóa",
      "Variant": "Data/Network/Tracking/BRMS/BPMS",
      "Time": "+",
      "Cost": "+/-",
      "Quality": "+/-",
      "Flexibility": "-",
      "Description_And_Example": "CSDL dùng chung, Self-service portal, RFID/QR/GPS, Business Rules (DMN/BRMS), RPA và BPMS để giảm nhập liệu trùng & tăng tốc."
    }
  ],
  "flashcards": [
    {
      "ID": "FC01",
      "Lecture": "L1",
      "Category": "Core Concept",
      "Term_EN": "Business Process",
      "Term_VI": "Quy trình nghiệp vụ",
      "Definition_Short": "Chuỗi sự kiện, hoạt động và quyết định liên quan nhiều tác nhân/đối tượng, tạo ra kết quả có giá trị cho khách hàng.",
      "Exam_Tip": "Phân biệt với Function (HRM, CRM, Accounts Payable là chức năng, không phải quy trình)."
    },
    {
      "ID": "FC02",
      "Lecture": "L1",
      "Category": "Core Concept",
      "Term_EN": "BPM Lifecycle",
      "Term_VI": "Vòng đời BPM",
      "Definition_Short": "6 giai đoạn: Identification -> Discovery -> Analysis -> Redesign -> Implementation -> Monitoring & Controlling.",
      "Exam_Tip": "Đầu ra từng bước: Process Architecture -> As-Is -> Insights -> To-Be -> Executable -> Conformance & Performance insights."
    },
    {
      "ID": "FC03",
      "Lecture": "L1",
      "Category": "Performance",
      "Term_EN": "Three Performance Dimensions",
      "Term_VI": "3 chiều hiệu suất",
      "Definition_Short": "Time (Faster) - Cost (Cheaper) - Quality (Better).",
      "Exam_Tip": "Khi sang Redesign (L9) sẽ thêm chiều thứ 4 là Flexibility -> Devil's Quadrangle."
    },
    {
      "ID": "FC04",
      "Lecture": "L1",
      "Category": "Roles",
      "Term_EN": "Process Owner",
      "Term_VI": "Chủ sở hữu quy trình",
      "Definition_Short": "Người quản lý gần quy trình nhất, chịu trách nhiệm trực tiếp về hiệu suất và cải tiến quy trình.",
      "Exam_Tip": "Hay ra thi: Ai chịu trách nhiệm trực tiếp (directly accountable) khi quy trình kém? -> Process Owner."
    },
    {
      "ID": "FC05",
      "Lecture": "L1",
      "Category": "Principle",
      "Term_EN": "Bill Gates' Law of Automation",
      "Term_VI": "Quy tắc tự động hóa của Bill Gates",
      "Definition_Short": "Tự động hóa quy trình hiệu quả khuếch đại hiệu quả; tự động hóa quy trình kém hiệu quả khuếch đại sự kém hiệu quả.",
      "Exam_Tip": "Cần cải tiến quy trình (Process Change) trước hoặc song song với công nghệ (IT)."
    },
    {
      "ID": "FC06",
      "Lecture": "L2",
      "Category": "Identification",
      "Term_EN": "Core / Support / Management Processes",
      "Term_VI": "3 loại quy trình (Porter)",
      "Definition_Short": "Core: trực tiếp tạo giá trị khách hàng; Support: cung cấp nguồn lực (HR, IT); Management: định hướng, chính sách, kiểm soát.",
      "Exam_Tip": "Direct procurement = Core; Indirect procurement (MRO) = Support."
    },
    {
      "ID": "FC07",
      "Lecture": "L2",
      "Category": "Identification",
      "Term_EN": "Value Chain",
      "Term_VI": "Chuỗi giá trị",
      "Definition_Short": "Chuỗi quy trình cấp cao theo thứ tự thực hiện (thường 3-7 quy trình) để tạo giá trị (Imagine it -> Build it -> Sell it).",
      "Exam_Tip": "4 dấu hiệu tách ranh giới ngang: đổi đối tượng chính, đổi mức độ chi tiết, đổi tần suất, đổi mục tiêu trung gian."
    },
    {
      "ID": "FC08",
      "Lecture": "L2",
      "Category": "Identification",
      "Term_EN": "APQC PCF",
      "Term_VI": "Khung phân loại quy trình APQC",
      "Definition_Short": "Mô hình tham chiếu trung lập ngành gồm 4 cấp: Category -> Process Group -> Process -> Activity.",
      "Exam_Tip": "Các mô hình tham chiếu khác: ITIL, SCOR, COBIT, VRM, eTOM."
    },
    {
      "ID": "FC09",
      "Lecture": "L2",
      "Category": "Identification",
      "Term_EN": "Prioritization Criteria",
      "Term_VI": "3 tiêu chí ưu tiên quy trình",
      "Definition_Short": "Importance (Tầm quan trọng chiến lược), Health/Dysfunction (Mức độ trục trặc), Feasibility (Tính khả thi).",
      "Exam_Tip": "Ưu tiên làm ngay (Short-term action): Importance cao + Health kém + Feasibility cao."
    },
    {
      "ID": "FC10",
      "Lecture": "L3",
      "Category": "BPMN Naming",
      "Term_EN": "Task vs Event Naming",
      "Term_VI": "Quy ước đặt tên Task & Event",
      "Definition_Short": "Task: Động từ chủ động + Danh từ (Check stock). Event: Danh từ + Phân từ quá khứ (Order received).",
      "Exam_Tip": "Tránh động từ chung chung như Handle, Record. Condition là mệnh đề đúng/sai ở nhánh XOR."
    },
    {
      "ID": "FC11",
      "Lecture": "L3",
      "Category": "BPMN Gateways",
      "Term_EN": "XOR Gateway",
      "Term_VI": "Cổng loại trừ (Exclusive)",
      "Definition_Short": "XOR-split: chọn đúng 1 nhánh theo điều kiện. XOR-join: đẩy thẳng mọi token nhận từ bất kỳ nhánh vào nào ('dumb').",
      "Exam_Tip": "Rework loop: vào bằng XOR-join, ra bằng XOR-split."
    },
    {
      "ID": "FC12",
      "Lecture": "L3",
      "Category": "BPMN Gateways",
      "Term_EN": "AND Gateway",
      "Term_VI": "Cổng song song (Parallel)",
      "Definition_Short": "AND-split: kích hoạt tất cả nhánh. AND-join: chờ tất cả nhánh vào hoàn tất rồi mới đi tiếp.",
      "Exam_Tip": "Tách bằng XOR mà gộp bằng AND -> Deadlock!"
    },
    {
      "ID": "FC13",
      "Lecture": "L3",
      "Category": "BPMN Gateways",
      "Term_EN": "OR Gateway",
      "Term_VI": "Cổng bao hàm (Inclusive)",
      "Definition_Short": "OR-split: chọn 1 hoặc nhiều nhánh (n trong m). OR-join: chờ tất cả nhánh đang hoạt động (active) hoàn tất.",
      "Exam_Tip": "Dùng OR-join khi gộp nhánh song song có xen vòng lặp quay lại 1 nhánh."
    },
    {
      "ID": "FC14",
      "Lecture": "L3",
      "Category": "BPMN Gateways",
      "Term_EN": "Implicit Gateways",
      "Term_VI": "Cổng ngầm định",
      "Definition_Short": "Task có >=2 cung ra = AND-split. Task có >=2 cung vào = XOR-join.",
      "Exam_Tip": "Cực hay ra thi! Nhớ ngược là mất điểm ngay."
    },
    {
      "ID": "FC15",
      "Lecture": "L3",
      "Category": "BPMN Org",
      "Term_EN": "Pool vs Lane",
      "Term_VI": "Nhóm (Pool) và Làn (Lane)",
      "Definition_Short": "Pool = thực thể/tổ chức độc lập (Customer, Company, Subcontractor). Lane = phòng ban/vai trò/hệ thống nội bộ.",
      "Exam_Tip": "Sequence Flow không vượt Pool (vượt được Lane). Message Flow chỉ nối giữa 2 Pool khác nhau."
    },
    {
      "ID": "FC16",
      "Lecture": "L3",
      "Category": "BPMN Data",
      "Term_EN": "Data Object vs Data Store",
      "Term_VI": "Đối tượng dữ liệu vs Kho dữ liệu",
      "Definition_Short": "Data Object: gắn với 1 instance (Shopping cart, Invoice). Data Store: lưu trữ bền vững ngoài vòng đời 1 instance (CRM, Product catalog).",
      "Exam_Tip": "Quiz 3 Q6 hỏi đúng cặp CRM + Product catalog là Data Store."
    },
    {
      "ID": "FC17",
      "Lecture": "L4",
      "Category": "BPMN Advanced",
      "Term_EN": "Sub-process",
      "Term_VI": "Quy trình con",
      "Definition_Short": "Dùng để: (1) thu gọn mô hình lớn, (2) tránh dư thừa phần chung, (3) khoanh vùng lặp lại hoặc ngắt ngoại lệ.",
      "Exam_Tip": "KHÔNG giúp giảm crossing arcs và KHÔNG làm giảm số lượng End Events."
    },
    {
      "ID": "FC18",
      "Lecture": "L4",
      "Category": "BPMN Advanced",
      "Term_EN": "Loop vs Multi-Instance",
      "Term_VI": "Vòng lặp tuần tự vs Đa thể hiện song song",
      "Definition_Short": "Loop (↺): lặp tuần tự từng lần đến khi đạt điều kiện. Multi-Instance (|||): chạy song song nhiều bản sao cho từng phần tử.",
      "Exam_Tip": "VD Multi-Instance: xin báo giá từ 5 nhà cung cấp cùng lúc."
    },
    {
      "ID": "FC19",
      "Lecture": "L4",
      "Category": "BPMN Advanced",
      "Term_EN": "Event-Based Gateway",
      "Term_VI": "Cổng dựa trên sự kiện",
      "Definition_Short": "Trì hoãn quyết định dựa trên 'cuộc đua' giữa các sự kiện (sự kiện nào đến trước thì đi nhánh đó).",
      "Exam_Tip": "Ngay sau nó CHỈ được là Intermediate Catching Event hoặc Receive Task (KHÔNG phải Start Event hay Send Task)."
    },
    {
      "ID": "FC20",
      "Lecture": "L4",
      "Category": "BPMN Advanced",
      "Term_EN": "Boundary Event",
      "Term_VI": "Sự kiện biên",
      "Definition_Short": "Intermediate Catching Event gắn trên viền Task/Sub-process (Timer, Error, Message, Signal).",
      "Exam_Tip": "KHÔNG bao giờ dùng End Event làm Boundary Event. Viền liền = Interrupting; viền đứt = Non-interrupting."
    },
    {
      "ID": "FC21",
      "Lecture": "L4",
      "Category": "BPMN Advanced",
      "Term_EN": "Terminate End Event",
      "Term_VI": "Sự kiện kết thúc hủy bỏ",
      "Definition_Short": "Chấm đen đậm bên trong: hủy toàn bộ process instance và xóa sạch mọi token đang chạy ở các nhánh khác.",
      "Exam_Tip": "Dùng cho ngoại lệ nghiêm trọng buộc dừng toàn bộ quy trình."
    },
    {
      "ID": "FC22",
      "Lecture": "L4",
      "Category": "BPMN Advanced",
      "Term_EN": "Error vs Signal Boundary",
      "Term_VI": "Lỗi nội bộ vs Tín hiệu",
      "Definition_Short": "Error Boundary bắt lỗi từ End Error Event cùng tên ném ra TỪ BÊN TRONG hoạt động. Signal có thể kích hoạt TỪ BÊN NGOÀI hoạt động (nhưng trong cùng quy trình).",
      "Exam_Tip": "Nhớ Quiz 4 Q5 (Acquire raw materials): Error = nội bộ, Signal = từ luồng hủy bên ngoài."
    },
    {
      "ID": "FC23",
      "Lecture": "L4",
      "Category": "BPMN Advanced",
      "Term_EN": "Choreography Activity",
      "Term_VI": "Hoạt động vũ đạo",
      "Definition_Short": "Biểu diễn sự tương tác (1 chiều hoặc 2 chiều) giữa 2 bên (>2 bên nếu là sub-choreography), KHÔNG phải đơn vị công việc nội bộ.",
      "Exam_Tip": "Bước B chỉ nối tiếp A nếu bên khởi xướng (initiator) của B có tham gia vào A."
    },
    {
      "ID": "FC24",
      "Lecture": "L5",
      "Category": "Qualitative",
      "Term_EN": "VA / BVA / NVA",
      "Term_VI": "Phân tích giá trị gia tăng",
      "Definition_Short": "VA: khách sẵn sàng trả tiền (Maximize). BVA: cần cho DN kiểm soát/tuân thủ/thu tiền (Minimize). NVA: chờ đợi, chuyển giao, làm lại (Remove).",
      "Exam_Tip": "Manager approval, Check stock, Enter details = BVA. Notify customer, Assess entitlement = VA. Waiting/Rework = NVA."
    },
    {
      "ID": "FC25",
      "Lecture": "L5",
      "Category": "Qualitative",
      "Term_EN": "7 Sources of Waste",
      "Term_VI": "7 nguồn lãng phí (Toyota)",
      "Definition_Short": "Move (Transportation, Motion) - Hold (Inventory/WIP, Waiting) - Over-do (Defects, Over-processing, Over-production).",
      "Exam_Tip": "Gửi email/chuyển hồ sơ = Transportation; WIP tồn đọng = Inventory; Làm bước thừa cho ca bị loại = Over-processing."
    },
    {
      "ID": "FC26",
      "Lecture": "L5",
      "Category": "Qualitative",
      "Term_EN": "Issue Register & Pareto",
      "Term_VI": "Đăng ký vấn đề & Biểu đồ Pareto",
      "Definition_Short": "Issue Register tổng hợp điểm yếu kèm tác động định tính/định lượng. Pareto (80/20) & Issue Register dùng để XẾP ƯU TIÊN vấn đề.",
      "Exam_Tip": "Cause-effect, Why-why, VA Analysis KHÔNG dùng trực tiếp để xếp ưu tiên."
    },
    {
      "ID": "FC27",
      "Lecture": "L5",
      "Category": "Qualitative",
      "Term_EN": "5 Whys & Fishbone (6Ms)",
      "Term_VI": "Phân tích nguyên nhân gốc rễ",
      "Definition_Short": "Why-why diagram (hỏi 5 tầng Tại sao). Cause-effect / Fishbone chia 6 nhóm: Machine, Method, Material, Man, Measurement, Milieu.",
      "Exam_Tip": "Milieu = yếu tố bên ngoài phạm vi quy trình (đối tác chậm, đột biến tải)."
    },
    {
      "ID": "FC28",
      "Lecture": "L6",
      "Category": "Quantitative",
      "Term_EN": "Cycle Time Efficiency (CTE)",
      "Term_VI": "Hiệu suất thời gian chu kỳ",
      "Definition_Short": "CTE = Processing Time / Cycle Time (nhớ đổi cùng đơn vị, thường 1 ngày làm việc = 8 giờ).",
      "Exam_Tip": "Tính CTE bằng Flow Analysis KHÔNG cần biết Arrival Rate."
    },
    {
      "ID": "FC29",
      "Lecture": "L6",
      "Category": "Quantitative",
      "Term_EN": "Flow Analysis Formulas",
      "Term_VI": "4 công thức Flow Analysis",
      "Definition_Short": "Sequence: sum(Ti); XOR: sum(pi*Ti); AND: max(Ti); Rework loop: T / (1 - r).",
      "Exam_Tip": "Lưu ý: tính Cost cho nhánh AND thì CỘNG TỔNG, không lấy max."
    },
    {
      "ID": "FC30",
      "Lecture": "L6",
      "Category": "Quantitative",
      "Term_EN": "Resource Utilization",
      "Term_VI": "Mức độ sử dụng tài nguyên",
      "Definition_Short": "rho = Thời gian thực làm / Tổng thời gian sẵn có. Khi rho > 90%, Waiting Time tăng vọt theo hàm mũ.",
      "Exam_Tip": "Utilization đo hiệu quả/chi phí, KHÔNG phải chỉ số chất lượng (Quality metric)."
    },
    {
      "ID": "FC31",
      "Lecture": "L6",
      "Category": "Quantitative",
      "Term_EN": "Little's Law",
      "Term_VI": "Định luật Little",
      "Definition_Short": "WIP = lambda * CT (hay L = lambda * W).",
      "Exam_Tip": "Nhớ kiểm tra đơn vị của lambda (khách/giờ) phải khớp với đơn vị của W (giờ)."
    },
    {
      "ID": "FC32",
      "Lecture": "L6",
      "Category": "Quantitative",
      "Term_EN": "Quality Metrics",
      "Term_VI": "Chỉ số chất lượng",
      "Definition_Short": "Gồm Product quality (Defect rate, tỷ lệ bị khách phản đối) và Delivery quality (On-time rate, tỷ lệ vi phạm SLA).",
      "Exam_Tip": "Số đơn đầu vào hàng tháng KHÔNG phải chỉ số hiệu suất (chỉ là input)."
    },
    {
      "ID": "FC33",
      "Lecture": "L7",
      "Category": "Queuing",
      "Term_EN": "Poisson Process",
      "Term_VI": "Quá trình Poisson",
      "Definition_Short": "Thời gian giữa 2 lần đến tuân theo phân phối mũ âm, có tính không nhớ: P(X > 40 | X >= 30) = P(X > 10).",
      "Exam_Tip": "Lý do sinh ra hàng đợi: biến thiên khoảng cách đến (burstiness) và biến thiên thời gian xử lý."
    },
    {
      "ID": "FC34",
      "Lecture": "L7",
      "Category": "Queuing",
      "Term_EN": "M/M/1 Queue Formulas",
      "Term_VI": "Công thức hàng đợi M/M/1",
      "Definition_Short": "rho = lambda/mu; L = rho/(1-rho); Lq = rho^2/(1-rho); W = 1/(mu-lambda); Wq = Lq/lambda.",
      "Exam_Tip": "Điều kiện ổn định: rho < 1 (tức lambda < mu)."
    },
    {
      "ID": "FC35",
      "Lecture": "L7",
      "Category": "Queuing",
      "Term_EN": "M/M/c Queue",
      "Term_VI": "Hàng đợi nhiều server M/M/c",
      "Definition_Short": "rho = lambda/(c*mu); W = Wq + 1/mu; Wq = Lq/lambda; L = lambda*W.",
      "Exam_Tip": "Tăng từ 1 lên 2 bác sĩ ở ER (lambda=2, mu=3) giúp Wq giảm từ 40 phút xuống còn 2.5 phút!"
    },
    {
      "ID": "FC36",
      "Lecture": "L7",
      "Category": "Simulation",
      "Term_EN": "Probability Distributions",
      "Term_VI": "Chọn phân phối xác suất",
      "Definition_Short": "Fixed: ổn định/phần mềm. Normal: lặp lại đều (mean + std). Exponential: phức tạp, đuôi dài/long tail (chỉ cần mean).",
      "Exam_Tip": "Quiz 6 Q1: chẩn đoán động cơ mean=1h, có lúc 8h -> Exponential."
    },
    {
      "ID": "FC37",
      "Lecture": "L7",
      "Category": "Simulation",
      "Term_EN": "3 Pitfalls of Simulation",
      "Term_VI": "3 cạm bẫy của mô phỏng",
      "Definition_Short": "(1) Stochasticity (ngẫu nhiên -> chạy nhiều lần, tính CI), (2) Data quality (dùng data thật, đối chiếu As-Is), (3) Simplifying assumptions (không đa nhiệm, không gom lô, không mệt mỏi).",
      "Exam_Tip": "Nhớ đủ 3 nhóm: Stochasticity, Data quality, Simplifying assumptions."
    },
    {
      "ID": "FC38",
      "Lecture": "L8",
      "Category": "Redesign",
      "Term_EN": "Transformational vs Transactional",
      "Term_VI": "Tái thiết kế đột phá vs từng bước",
      "Definition_Short": "Transformational (BPR): đặt lại giả định nền tảng để đột phá. Transactional (Heuristic): giữ cấu trúc, cải tiến dần từng bước.",
      "Exam_Tip": "BPR = 'Don't Automate, Obliterate!' (Hammer, 1990)."
    },
    {
      "ID": "FC39",
      "Lecture": "L8",
      "Category": "Redesign",
      "Term_EN": "Ford vs Mazda (ERS)",
      "Term_VI": "Case study Ford & Evaluated Receipts Settlement",
      "Definition_Short": "Ford bỏ kiểm tra hóa đơn (Accounts Payable >500 người -> giảm 75%) bằng CSDL chung và ERS (nhận hàng khớp PO là tự thanh toán).",
      "Exam_Tip": "Minh họa cho nguyên tắc BPR 1 & 2."
    },
    {
      "ID": "FC40",
      "Lecture": "L8",
      "Category": "Redesign",
      "Term_EN": "5 Principles of BPR",
      "Term_VI": "5 nguyên tắc BPR",
      "Definition_Short": "(1) Nhập dữ liệu 1 lần tại nguồn, (2) Gộp xử lý TT vào việc thật, (3) Người dùng đầu ra dẫn dắt quy trình, (4) Trao quyền quyết định tại nơi làm việc + kiểm soát thống kê, (5) Coi tài nguyên phân tán như tập trung.",
      "Exam_Tip": "Nguyên tắc 5 liên hệ trực tiếp với hàng đợi M/M/c (pool lớn -> ít chờ)."
    },
    {
      "ID": "FC41",
      "Lecture": "L9",
      "Category": "Redesign",
      "Term_EN": "Devil's Quadrangle",
      "Term_VI": "Tứ giác Ác quỷ",
      "Definition_Short": "4 chiều đánh đổi khi tái thiết kế: Time, Cost, Quality, Flexibility.",
      "Exam_Tip": "Cải thiện chiều này thường làm giảm chiều khác (VD: Parallelism tăng Time+ nhưng giảm Cost-)."
    },
    {
      "ID": "FC42",
      "Lecture": "L9",
      "Category": "Redesign",
      "Term_EN": "Complete-Kit Concept",
      "Term_VI": "Khái niệm Hồ sơ đầy đủ",
      "Definition_Short": "Không bắt đầu xử lý công việc cho đến khi có đủ mọi thành phần cần thiết (thuộc H8: Communication optimization - Front-loaded).",
      "Exam_Tip": "Giúp tránh lãng phí chờ đợi & vòng lặp sửa đổi giữa chừng."
    },
    {
      "ID": "FC43",
      "Lecture": "L9",
      "Category": "Redesign",
      "Term_EN": "Knock-out Checks (H4)",
      "Term_VI": "Kiểm tra loại sớm",
      "Definition_Short": "Trong H4 (Re-sequencing): đưa bước kiểm tra có tỷ lệ loại cao/rẻ lên đầu, đẩy bước tốn kém xuống sau.",
      "Exam_Tip": "VD: Hội đồng loại 80% hồ sơ nên phải chạy trước bước xác thực bằng cấp rất chậm mà chỉ loại 1%."
    },
    {
      "ID": "FC44",
      "Lecture": "L10",
      "Category": "Automation",
      "Term_EN": "Conceptual vs Executable Model",
      "Term_VI": "Mô hình khái niệm vs Mô hình thực thi",
      "Definition_Short": "Conceptual: cho người đọc/giao tiếp, có thể mơ hồ. Executable: cho BPMS chạy, máy đọc được, không mơ hồ.",
      "Exam_Tip": "Chuyển đổi qua 5 bước chuẩn."
    },
    {
      "ID": "FC45",
      "Lecture": "L10",
      "Category": "Automation",
      "Term_EN": "5 Steps to Executable",
      "Term_VI": "5 bước sang mô hình thực thi",
      "Definition_Short": "(1) Xác định biên tự động hóa (Automated/User/Manual), (2) Rà soát Manual tasks, (3) Hoàn thiện ngoại lệ & dữ liệu CRUD, (4) Điều chỉnh độ mịn task, (5) Khai báo thuộc tính thực thi.",
      "Exam_Tip": "Bước 2: 'If it can't be seen by the BPMS, it doesn't exist'. Bước 4: gộp task liên tiếp cùng 1 người."
    },
    {
      "ID": "FC46",
      "Lecture": "L10",
      "Category": "Automation",
      "Term_EN": "BPMS Components",
      "Term_VI": "Thành phần của BPMS",
      "Definition_Short": "Modeling Tool + Repository, Execution Engine, Worklist Handler (inbox), Admin & Monitoring Tools, External Services/APIs.",
      "Exam_Tip": "Open-source: Camunda, Bonita, Flowable, jBPM. Closed-source: Bizagi, Pega, IBM BPM, Oracle BPMS."
    },
    {
      "ID": "FC47",
      "Lecture": "L12",
      "Category": "Monitoring",
      "Term_EN": "3 Types of Dashboards",
      "Term_VI": "3 loại Dashboard",
      "Definition_Short": "Operational (Runtime - nhân viên/quản lý vận hành), Tactical (Historical - Process Owner tìm bottleneck), Strategic (Historical - Lãnh đạo / Balanced Scorecard).",
      "Exam_Tip": "Operational nhấn mạnh 'detect-and-respond' (WIP, ca quá hạn)."
    },
    {
      "ID": "FC48",
      "Lecture": "L12",
      "Category": "Monitoring",
      "Term_EN": "2D Chart Types",
      "Term_VI": "3 loại biểu đồ 2D",
      "Definition_Short": "Longitudinal (x = thời gian), Cross-sectional (x = thuộc tính: nhân viên/quốc gia), Histogram (x = chỉ số hiệu suất, y = số lượng/count).",
      "Exam_Tip": "3D widgets: Heat map, Bubble chart, Scatter plot. N-D widgets: Tables."
    },
    {
      "ID": "FC49",
      "Lecture": "L12",
      "Category": "Process Mining",
      "Term_EN": "Event Log Minimum Columns",
      "Term_VI": "Cấu trúc tối thiểu của Event Log",
      "Definition_Short": "3 cột bắt buộc: Case ID (CID), Activity/Task, Timestamp.",
      "Exam_Tip": "Có thể bổ sung thêm Resource, Cost, thuộc tính case..."
    },
    {
      "ID": "FC50",
      "Lecture": "L12",
      "Category": "Process Mining",
      "Term_EN": "4 Process Mining Capabilities",
      "Term_VI": "4 năng lực Process Mining",
      "Definition_Short": "(1) Automated Process Discovery, (2) Conformance Checking, (3) Performance Mining, (4) Variant Analysis.",
      "Exam_Tip": "Nhớ kỹ đầu vào/đầu ra từng năng lực."
    },
    {
      "ID": "FC51",
      "Lecture": "L12",
      "Category": "Process Mining",
      "Term_EN": "Process Map (DFG) Limitations",
      "Term_VI": "Hạn chế của Directly-Follows Graph",
      "Definition_Short": "Over-generalize (tạo đường đi không tồn tại trong log) và khó phân biệt XOR, AND (song song) và Loop.",
      "Exam_Tip": "Giải pháp: dùng thuật toán khám phá BPMN (VD: Split Miner)."
    },
    {
      "ID": "FC52",
      "Lecture": "L12",
      "Category": "Process Mining",
      "Term_EN": "Log to BPMN Patterns",
      "Term_VI": "Nhận diện mẫu Log -> BPMN",
      "Definition_Short": "[abc, abd] -> XOR; [abcd, acbd] -> AND (b song song c); [abcd, abcbcd] -> Loop (lặp b-c).",
      "Exam_Tip": "Cực kỳ dễ ra câu hỏi đọc nhanh event log!"
    },
    {
      "ID": "FC53",
      "Lecture": "L12",
      "Category": "Process Mining",
      "Term_EN": "Conformance Checking",
      "Term_VI": "Kiểm tra tuân thủ",
      "Definition_Short": "Model-based (tìm unfitting behavior & additional behavior) và Rule-based (VD: four-eyes principle - 2 bước không do cùng 1 người làm).",
      "Exam_Tip": "So sánh thực tế (Event Log) với kỳ vọng (Process Model / Compliance Rules)."
    },
    {
      "ID": "FC54",
      "Lecture": "L12",
      "Category": "Process Mining",
      "Term_EN": "Case-Level vs Event-Level Filters",
      "Term_VI": "Lọc mức Case vs mức Event",
      "Definition_Short": "Case-level: giữ hoặc xóa TOÀN BỘ case (Attribute, Timeframe, Performance, Path, Repetition). Event-level: giữ/xóa từng sự kiện riêng lẻ (Attribute, Timeframe, Between).",
      "Exam_Tip": "Phân biệt rõ: Case-level giữ nguyên hoặc bỏ cả trace; Event-level cắt bớt sự kiện bên trong trace."
    },
    {
      "ID": "FC55",
      "Lecture": "L12",
      "Category": "Process Mining",
      "Term_EN": "Bottleneck in Performance Map",
      "Term_VI": "Nhận diện Nút thắt cổ chai",
      "Definition_Short": "Trên Performance-Enhanced Process Map, nút thắt cổ chai (Bottleneck node) là nút có TẤT CẢ các cung đi vào đều chậm (thời gian chờ lớn).",
      "Exam_Tip": "Performance Mining hỗ trợ qua: Performance-enhanced map, Dashboards, Log animation."
    }
  ],
  "quizzes": [
    {
      "id": "Q1.1",
      "title": "Phân biệt Task và Condition",
      "quiz": "Quiz 1",
      "lecture": "L1",
      "topic": "Task vs Condition",
      "multi": false,
      "prompt": "**Which of the following is NOT a task?** *(Điều nào sau đây KHÔNG phải là một tác vụ / task?)*",
      "mermaid": "",
      "options": [
        {
          "key": "a",
          "text": "Check insurance policy details *(Kiểm tra chi tiết hợp đồng bảo hiểm)*"
        },
        {
          "key": "b",
          "text": "Insurance policy does not cover the damage *(Hợp đồng bảo hiểm không bao gồm thiệt hại)*"
        },
        {
          "key": "c",
          "text": "Calculate settlement amount *(Tính toán số tiền bồi thường)*"
        },
        {
          "key": "d",
          "text": "Determine if customer is liable for damage *(Xác định khách hàng có chịu trách nhiệm về thiệt hại hay không)*"
        }
      ],
      "correctKeys": [
        "b"
      ],
      "explanation": "- **Đáp án đúng:** **b) Insurance policy does not cover the damage**\n- **Giải thích:** Đây là một **điều kiện (condition)** đúng/sai gắn ở nhánh rẽ quyết định (XOR-split), không phải hành động thực thi. Các đáp án còn lại đều bắt đầu bằng động từ chủ động (*Check, Calculate, Determine*)."
    },
    {
      "id": "Q1.2",
      "title": "Phân biệt Event và Task",
      "quiz": "Quiz 1",
      "lecture": "L1",
      "topic": "Event vs Task",
      "multi": false,
      "prompt": "**Which of the following is NOT an event?** *(Điều nào sau đây KHÔNG phải là một sự kiện / event?)*",
      "mermaid": "",
      "options": [
        {
          "key": "a",
          "text": "Purchase order received *(Đơn đặt hàng đã được nhận)*"
        },
        {
          "key": "b",
          "text": "Claim withdrawn by customer *(Khiếu nại đã được khách hàng rút lại)*"
        },
        {
          "key": "c",
          "text": "Notify settlement decision to customer *(Thông báo quyết định giải quyết cho khách hàng)*"
        },
        {
          "key": "d",
          "text": "Payment delay expired *(Thời hạn chậm thanh toán đã hết)*"
        }
      ],
      "correctKeys": [
        "c"
      ],
      "explanation": "- **Đáp án đúng:** **c) Notify settlement decision to customer**\n- **Giải thích:** Bắt đầu bằng động từ chủ động (\"Notify\") và cần người thực hiện → đây là **Task**, không phải Event. Event có dạng **Danh từ + Phân từ quá khứ** (*received, withdrawn, expired*)."
    },
    {
      "id": "Q1.3",
      "title": "Phân biệt Core Process và Function",
      "quiz": "Quiz 1",
      "lecture": "L1",
      "topic": "Process vs Function",
      "multi": false,
      "prompt": "**Which of the following statements refer to a critical (core) process of a company?** *(Mục nào sau đây đề cập đến một quy trình cốt lõi của công ty?)*",
      "mermaid": "",
      "options": [
        {
          "key": "a",
          "text": "Human resource management *(Quản lý nguồn nhân lực)*"
        },
        {
          "key": "b",
          "text": "Accounts payable *(Kế toán phải trả)*"
        },
        {
          "key": "c",
          "text": "Order-to-cash *(Đặt hàng đến thu tiền)*"
        },
        {
          "key": "d",
          "text": "Customer relationship management *(Quản lý quan hệ khách hàng)*"
        }
      ],
      "correctKeys": [
        "c"
      ],
      "explanation": "- **Đáp án đúng:** **c) Order-to-cash**\n- **Giải thích:** `Order-to-cash` là **quy trình cốt lõi** xuất hiện ở hầu hết doanh nghiệp tư nhân. HRM, CRM và Accounts Payable là các **chức năng / phòng ban (functions)**, không phải quy trình end-to-end."
    },
    {
      "id": "Q1.4",
      "title": "Xác định Core Processes của công ty cấp nước *(Chọn nhiều đáp án)*",
      "quiz": "Quiz 1",
      "lecture": "L1",
      "topic": "Core Processes",
      "multi": true,
      "prompt": "**A water utility company provides drinking water to residents and businesses, as well as wastewater treatment services. Which processes are likely to be core processes of this company?**",
      "mermaid": "",
      "options": [
        {
          "key": "0",
          "text": "Bill-to-cash *(Xuất hóa đơn → Thu tiền)*"
        },
        {
          "key": "1",
          "text": "Procure-to-pay *(Mua sắm → Thanh toán)*"
        },
        {
          "key": "2",
          "text": "Issue-to-resolution *(Xử lý sự cố cấp nước)*"
        },
        {
          "key": "3",
          "text": "Infrastructure inspection *(Kiểm tra cơ sở hạ tầng ống nước)*"
        },
        {
          "key": "4",
          "text": "Debt collection *(Thu hồi nợ)*"
        }
      ],
      "correctKeys": [
        "0",
        "2",
        "3"
      ],
      "explanation": "- **Đáp án đúng:** **Bill-to-cash + Issue-to-resolution + Infrastructure inspection**\n- **Giải thích:**\n  - `Bill-to-cash`: Đảm bảo dòng tiền trực tiếp từ khách hàng.\n  - `Issue-to-resolution`: Sự cố nước ảnh hưởng trực tiếp tới khách hàng, uy tín và pháp lý.\n  - `Infrastructure inspection`: Hạ tầng đường ống là tài sản cốt lõi của công ty cấp nước.\n  - `Procure-to-pay` là quy trình hỗ trợ; `Debt collection` có thể thuê ngoài (outsource) nên không phải core."
    },
    {
      "id": "Q1.5",
      "title": "Thước đo hiệu suất liên quan trực tiếp đến Chi phí *(Chọn nhiều đáp án)*",
      "quiz": "Quiz 1",
      "lecture": "L1",
      "topic": "Cost Performance Measures",
      "multi": true,
      "prompt": "**In a measurement-to-cash process of an electricity company, which of the following performance measures are directly related to costs?**",
      "mermaid": "",
      "options": [
        {
          "key": "0",
          "text": "Average electricity consumption per customer *(Mức tiêu thụ điện trung bình/khách)*"
        },
        {
          "key": "1",
          "text": "Cycle time *(Thời gian chu kỳ)*"
        },
        {
          "key": "2",
          "text": "Percentage of under-billing errors *(Tỷ lệ lỗi tính thiếu hóa đơn)*"
        },
        {
          "key": "3",
          "text": "Percentage of over-billing errors *(Tỷ lệ lỗi tính thừa hóa đơn)*"
        },
        {
          "key": "4",
          "text": "Price per kilowatt-hour (KWh) *(Giá mỗi KWh)*"
        }
      ],
      "correctKeys": [
        "1",
        "2",
        "3"
      ],
      "explanation": "- **Đáp án đúng:** **Cycle time + Percentage of under-billing errors + Percentage of over-billing errors**\n- **Giải thích:**\n  - `Cycle time` kéo dài → thu tiền chậm → mất chi phí lãi suất/vốn lưu động.\n  - `Under-billing` → thất thoát doanh thu trực tiếp.\n  - `Over-billing` → phát sinh khiếu nại từ khách hàng → tốn chi phí xử lý khiếu nại & làm lại.\n  - Mức tiêu thụ điện và giá KWh không phải thước đo chi phí hiệu suất quy trình."
    },
    {
      "id": "Q1.6",
      "title": "Trách nhiệm giải trình trực tiếp (Accountability)",
      "quiz": "Quiz 1",
      "lecture": "L1",
      "topic": "Accountability",
      "multi": false,
      "prompt": "**In a process-oriented organization, who is directly accountable for poor performance of a process?** *(Ai chịu trách nhiệm trực tiếp khi quy trình hoạt động kém?)*",
      "mermaid": "",
      "options": [
        {
          "key": "a",
          "text": "The process participants"
        },
        {
          "key": "b",
          "text": "The executive management team"
        },
        {
          "key": "c",
          "text": "The process owner"
        },
        {
          "key": "d",
          "text": "The process analyst"
        },
        {
          "key": "e",
          "text": "The BPM group"
        }
      ],
      "correctKeys": [
        "c"
      ],
      "explanation": "- **Đáp án đúng:** **c) The process owner** *(Chủ sở hữu quy trình)*\n- **Giải thích:** Ban lãnh đạo ủy quyền trách nhiệm giải trình trực tiếp cho người quản lý gần quy trình nhất là **Process Owner**. Participants chỉ chia sẻ trách nhiệm thực thi; Process Analyst và BPM Group chỉ đóng vai trò hỗ trợ."
    },
    {
      "id": "Q3.1",
      "title": "Implicit Split Gateway",
      "quiz": "Quiz 3",
      "lecture": "L3",
      "topic": "Implicit Gateway",
      "multi": false,
      "prompt": "**If a task has two output arcs (flows), it is the same as if the task was followed by an:**",
      "mermaid": "",
      "options": [
        {
          "key": "a",
          "text": "XOR-split"
        },
        {
          "key": "b",
          "text": "XOR-join"
        },
        {
          "key": "c",
          "text": "AND-split"
        },
        {
          "key": "d",
          "text": "AND-join"
        },
        {
          "key": "e",
          "text": "OR-split"
        },
        {
          "key": "f",
          "text": "OR-join"
        }
      ],
      "correctKeys": [
        "c"
      ],
      "explanation": "- **Đáp án đúng:** **c) AND-split**\n- **Giải thích:** Theo quy tắc Implicit Gateway của BPMN, một Task có 2 cung đi ra trực tiếp sẽ kích hoạt đồng thời cả 2 nhánh ⟺ **AND-split**."
    },
    {
      "id": "Q3.2",
      "title": "Implicit Join Gateway",
      "quiz": "Quiz 3",
      "lecture": "L3",
      "topic": "Implicit Gateway",
      "multi": false,
      "prompt": "**If a task has two input arcs, it is the same as if the task was preceded by an:**",
      "mermaid": "",
      "options": [
        {
          "key": "a",
          "text": "XOR-split"
        },
        {
          "key": "b",
          "text": "XOR-join"
        },
        {
          "key": "c",
          "text": "AND-split"
        },
        {
          "key": "d",
          "text": "AND-join"
        },
        {
          "key": "e",
          "text": "OR-split"
        },
        {
          "key": "f",
          "text": "OR-join"
        }
      ],
      "correctKeys": [
        "b"
      ],
      "explanation": "- **Đáp án đúng:** **b) XOR-join**\n- **Giải thích:** Một Task có 2 cung đi vào trực tiếp sẽ được kích hoạt mỗi khi bất kỳ cung nào có token đến ⟺ **XOR-join**."
    },
    {
      "id": "Q3.3",
      "title": "Cổng đẩy mọi token đi qua",
      "quiz": "Quiz 3",
      "lecture": "L3",
      "topic": "XOR-join Semantics",
      "multi": false,
      "prompt": "**Which type of gateway moves each token it receives in one of its input arcs to its output arc?**",
      "mermaid": "",
      "options": [
        {
          "key": "a",
          "text": "XOR-split"
        },
        {
          "key": "b",
          "text": "XOR-join"
        },
        {
          "key": "c",
          "text": "AND-split"
        },
        {
          "key": "d",
          "text": "AND-join"
        },
        {
          "key": "e",
          "text": "OR-split"
        },
        {
          "key": "f",
          "text": "OR-join"
        }
      ],
      "correctKeys": [
        "b"
      ],
      "explanation": "- **Đáp án đúng:** **b) XOR-join**\n- **Giải thích:** `XOR-join` là cổng \"ngây thơ\" (*dumb gateway*): không chờ đồng bộ, cứ nhận token từ bất kỳ cung vào nào là chuyển thẳng ra cung ra (nếu 2 cung vào cùng gửi 1 token, nó sẽ đẩy ra 2 token)."
    },
    {
      "id": "Q3.4",
      "title": "Tìm cổng sai trong sơ đồ BPMN (Vòng lặp trong nhánh song song)",
      "quiz": "Quiz 3",
      "lecture": "L3",
      "topic": "Gateway Error (Loop)",
      "multi": false,
      "prompt": "**The following BPMN diagram contains an incorrect gateway. Which one?**",
      "mermaid": "flowchart LR\n    S((\"Start\")) --> A[\"A\"] --> G1{\"+ (AND)\"}\n    G1 --> B[\"B\"] --> C[\"C\"] --> G3{\"+ (AND)\"}\n    G1 --> D[\"D\"] --> G2{\"X (XOR)\"} --> E[\"E\"] --> G3\n    G3 --> F[\"F\"] --> G4{\"X (XOR)\"} --> E_END((\"End\"))\n    G4 --> G[\"G\"] --> G2",
      "options": [
        {
          "key": "a",
          "text": "The AND gateway following task A"
        },
        {
          "key": "b",
          "text": "The XOR gateway following task D"
        },
        {
          "key": "c",
          "text": "The AND gateway preceding task F"
        },
        {
          "key": "d",
          "text": "The XOR gateway following task F"
        }
      ],
      "correctKeys": [
        "c"
      ],
      "explanation": "- **Đáp án đúng:** **c) The AND gateway preceding task F**\n- **Giải thích:** Sau `F`, nếu đi theo vòng lặp `G → XOR (sau D) → E`, thì chỉ có nhánh dưới (`E`) gửi token vào cổng trước `F`, trong khi nhánh trên (`B → C`) không chạy lại → `AND-join` sẽ bị **Deadlock** (chờ mãi token từ C). Do đó cổng trước F phải đổi thành **OR-join**."
    },
    {
      "id": "Q3.5",
      "title": "Tìm 2 cổng sai trong sơ đồ tiếp nhận bệnh nhân *(Chọn nhiều đáp án)*",
      "quiz": "Quiz 3",
      "lecture": "L3",
      "topic": "Gateway Errors (2)",
      "multi": true,
      "prompt": "**The following BPMN diagram contains two incorrect gateways. Which ones?**",
      "mermaid": "flowchart LR\n    P1[\"Store and print notice\"] --> X1{\"X (XOR)\"}\n    X1 -->|\"unknown\"| T1[\"Create patient file\"] --> X2[\"Skip\"]\n    X1 -->|\"known\"| X2\n    X2 --> A1{\"+ (AND-split)\"}\n    A1 --> U1[\"Update file\"] --> X3{\"X (XOR)\"}\n    A1 --> U2[\"Produce cards\"] --> X3\n    A1 --> L1[\"List new case\"] --> T2[\"Assign intakers\"] --> T3[\"Store assignment\"] --> X3\n    X3 --> H[\"Hand out cards\"] --> A2{\"+ (AND-split)\"}\n    A2 --> M1[\"Plan meeting 1st intaker\"] --> C1[\"Complete file 1st\"] --> A4{\"+ (AND-join)\"}\n    A2 --> X4{\"X (XOR)\"}\n    X4 -->|\"file not req\"| A3{\"+ (AND-join)\"}\n    X4 -->|\"file req\"| ASK[\"Ask and receive medical file\"] --> A3\n    A3 --> M2[\"Plan meeting 2nd intaker\"] --> C2[\"Complete file 2nd\"] --> A4\n    A4 --> WM2((\"Wednesday morning 2\")) --> DT[\"Determine treatment\"]",
      "options": [
        {
          "key": "0",
          "text": "The XOR gateway after task \"Store and print notice\""
        },
        {
          "key": "1",
          "text": "The XOR gateway preceding task \"Hand out cards\""
        },
        {
          "key": "2",
          "text": "The AND gateway preceding event \"Wednesday morning 2\""
        },
        {
          "key": "3",
          "text": "The AND gateway before task \"Plan meeting second intaker\""
        },
        {
          "key": "4",
          "text": "The AND split after task \"Hand out cards\""
        }
      ],
      "correctKeys": [
        "1",
        "3"
      ],
      "explanation": "- **Đáp án đúng:** **The XOR gateway preceding task \"Hand out cards\" + The AND gateway before task \"Plan meeting second intaker\"**\n- **Giải thích:**\n  1. **Cổng XOR trước `Hand out cards`:** Trước đó 3 nhánh được tách bằng `AND-split`, nên gộp lại phải dùng **AND-join** (nếu dùng XOR-join sẽ phát thẻ 3 lần!).\n  2. **Cổng AND trước `Plan meeting second intaker`:** Nhận vào 1 nhánh từ `AND-split` và 2 nhánh loại trừ từ `XOR-split` (có cần hồ sơ y tế hay không) → không bao giờ có đủ cả 3 token nên sẽ bị **Deadlock**! Phải đổi thành **OR-join** hoặc thêm một `XOR-join` gộp 2 nhánh hồ sơ y tế trước khi vào `AND-join`."
    },
    {
      "id": "Q3.6",
      "title": "Phân biệt Data Store và Data Object *(Chọn nhiều đáp án)*",
      "quiz": "Quiz 3",
      "lecture": "L3",
      "topic": "Data Store vs Object",
      "multi": true,
      "prompt": "**In an online IT hardware store's order-to-cash process, which of the following is likely to be modeled as a data store?**",
      "mermaid": "",
      "options": [
        {
          "key": "0",
          "text": "The Customer Relationship Management (CRM) system"
        },
        {
          "key": "1",
          "text": "The shopping cart of a customer purchasing via the Web front-end"
        },
        {
          "key": "2",
          "text": "The history of a customer's past purchases"
        },
        {
          "key": "3",
          "text": "An invoice"
        },
        {
          "key": "4",
          "text": "The store's product catalog"
        }
      ],
      "correctKeys": [
        "0",
        "4"
      ],
      "explanation": "- **Đáp án đúng:** **The Customer Relationship Management (CRM) system + The store's product catalog**\n- **Giải thích:** **Data Store** là kho dữ liệu bền vững tồn tại lâu dài ngoài vòng đời 1 instance (`CRM system`, `Product catalog`). Còn *Shopping cart*, *History of past purchases* (truy xuất từ DB/CRM) và *Invoice* là các **Data Objects**."
    },
    {
      "id": "Q3.7",
      "title": "Phân biệt Pool và Lane *(Chọn nhiều đáp án)*",
      "quiz": "Quiz 3",
      "lecture": "L3",
      "topic": "Pool vs Lane",
      "multi": true,
      "prompt": "**Consider the order-to-cash process of CoolIT (sells air conditioning systems). Which of the following is likely to be modeled as a pool?**",
      "mermaid": "",
      "options": [
        {
          "key": "0",
          "text": "The customer *(Khách hàng)*"
        },
        {
          "key": "1",
          "text": "A subcontractor of CoolIT *(Nhà thầu phụ của CoolIT)*"
        },
        {
          "key": "2",
          "text": "A salesperson at CoolIT *(Nhân viên bán hàng tại CoolIT)*"
        },
        {
          "key": "3",
          "text": "A clerk at the accounts payable department of CoolIT *(Nhân viên kế toán phải trả tại CoolIT)*"
        },
        {
          "key": "4",
          "text": "The accounts receivable department of CoolIT *(Phòng kế toán phải thu của CoolIT)*"
        }
      ],
      "correctKeys": [
        "0",
        "1"
      ],
      "explanation": "- **Đáp án đúng:** **The customer + A subcontractor of CoolIT**\n- **Giải thích:** **Pool** dùng cho thực thể kinh doanh độc lập (*Customer*, *Subcontractor*). Nhân viên và các phòng ban nội bộ của CoolIT được mô hình hóa là **Lane** bên trong Pool CoolIT."
    },
    {
      "id": "Q3.8",
      "title": "Quy tắc Message Flow *(Tìm phát biểu SAI)*",
      "quiz": "Quiz 3",
      "lecture": "L3",
      "topic": "Message Flow Rules",
      "multi": false,
      "prompt": "**Which of the following statement(s) do NOT hold?**",
      "mermaid": "",
      "options": [
        {
          "key": "0",
          "text": "The target of a message flow may be a task. The source of a message flow may be a task"
        },
        {
          "key": "1",
          "text": "A message flow can connect a task in a pool to the boundary of another pool"
        },
        {
          "key": "2",
          "text": "A message flow can connect a task in a pool to another task in the same pool"
        },
        {
          "key": "3",
          "text": "A message flow may lead to the creation of a data object by the task that receives the message"
        }
      ],
      "correctKeys": [
        "2"
      ],
      "explanation": "- **Đáp án đúng:** **A message flow can connect a task in a pool to another task in the same pool**\n- **Giải thích:** Message Flow **CHỈ** nối phần tử ở Pool này sang Pool khác (hoặc biên Pool khác), **tuyệt đối không** dùng để nối 2 phần tử trong cùng một Pool."
    },
    {
      "id": "Q4.1",
      "title": "Lý do dùng Sub-process *(Chọn nhiều đáp án)*",
      "quiz": "Quiz 4",
      "lecture": "L4",
      "topic": "Sub-processes",
      "multi": true,
      "prompt": "**Which of the following are possible reasons for decomposing a process model into sub-process models?**",
      "mermaid": "",
      "options": [
        {
          "key": "A",
          "text": "When the process model is getting too large to understand and maintain"
        },
        {
          "key": "B",
          "text": "When two events of the same type cannot be linked by a sequence flow"
        },
        {
          "key": "C",
          "text": "When there are too many crossing arcs in the model"
        },
        {
          "key": "D",
          "text": "When we want to avoid redundancies between multiple process models that share common parts"
        },
        {
          "key": "E",
          "text": "When there are too many end events in a process model and we wish to reduce their number"
        }
      ],
      "correctKeys": [
        "A",
        "D"
      ],
      "explanation": "- **Đáp án đúng:** **A + D**\n- **Giải thích:** Sub-process giúp thu gọn mô hình quá lớn (A) và tái sử dụng phần chung để tránh dư thừa (D). Nó không giải quyết cung cắt nhau (C) và không làm giảm số lượng End Events (E)."
    },
    {
      "id": "Q4.2",
      "title": "Lỗi Deadlock trong Collaboration Diagram",
      "quiz": "Quiz 4",
      "lecture": "L4",
      "topic": "Collaboration Deadlock",
      "multi": false,
      "prompt": "**What is wrong with this collaboration diagram?**",
      "mermaid": "flowchart TB\n    subgraph Seller[\"Pool: Seller\"]\n        S1((\"Start\")) --> ST1[\"Request auction creation\"] --> SM1((\"Account creation<br/>request received\")) --> ST2[\"Prepare registration info\"] --> SM2((\"Creation confirmation<br/>received\")) --> S2((\"Auction created\"))\n    end\n    subgraph Service[\"Pool: Auctioning Service\"]\n        A1((\"Auction creation<br/>request received\")) --> AT1[\"Check registration status\"] --> AX1{\"X\"}\n        AX1 -->|\"not yet registered\"| AT2[\"Request account creation\"] --> AM1((\"Registration info<br/>received\")) --> AX2{\"X\"}\n        AX1 -->|\"already registered\"| AX2\n        AX2 --> AT3[\"Confirm auction creation\"] --> A2((\"Auction created\"))\n    end\n    ST1 -.->|\"Auction creation request\"| A1\n    AT2 -.->|\"Account creation request\"| SM1\n    ST2 -.->|\"Registration info\"| AM1\n    AT3 -.->|\"Creation confirmation\"| SM2",
      "options": [
        {
          "key": "A",
          "text": "This collaboration can be fixed by replacing the XOR-split with an event-based gateway"
        },
        {
          "key": "B",
          "text": "The XOR-join needs to be replaced by an OR-join"
        },
        {
          "key": "C",
          "text": "The intermediate message flow in the Auctioning Service pool should be replaced by a receive task"
        },
        {
          "key": "D",
          "text": "This collaboration may deadlock if the seller is already registered"
        },
        {
          "key": "E",
          "text": "An internal decision in one party must be matched by an XOR-join in the other party"
        }
      ],
      "correctKeys": [
        "D"
      ],
      "explanation": "- **Đáp án đúng:** **D) This collaboration may deadlock if the seller is already registered**\n- **Giải thích:** Nếu người bán đã đăng ký (`already registered`), `Auctioning Service` đi thẳng tới `Confirm auction creation` và gửi `Creation confirmation`. Trong khi đó, bên `Seller` vẫn đang đứng chờ sự kiện `Account creation request received` (không bao giờ tới) → **Deadlock**! *(Cách sửa: đặt Event-based Gateway bên Pool Seller để chờ 1 trong 2 tin nhắn).*"
    },
    {
      "id": "Q4.3",
      "title": "Phần tử đi ngay sau Event-based Gateway *(Chọn nhiều đáp án)*",
      "quiz": "Quiz 4",
      "lecture": "L4",
      "topic": "Event-Based Gateway",
      "multi": true,
      "prompt": "**Which of the following modeling elements can immediately follow an event-based gateway?**",
      "mermaid": "",
      "options": [
        {
          "key": "A",
          "text": "Any intermediate catching event"
        },
        {
          "key": "B",
          "text": "Any start message event"
        },
        {
          "key": "C",
          "text": "Any timer event"
        },
        {
          "key": "D",
          "text": "Any receive task"
        },
        {
          "key": "E",
          "text": "Any send task"
        }
      ],
      "correctKeys": [
        "A",
        "D"
      ],
      "explanation": "- **Đáp án đúng:** **A + D**\n- **Giải thích:** Sau Event-based Gateway chỉ được là **Intermediate Catching Event** (A) hoặc **Receive Task** (D). Không thể là Start Event (loại B; và loại C vì \"Any timer event\" bao gồm cả Start Timer Event) hay Send Task (loại E)."
    },
    {
      "id": "Q4.4",
      "title": "Sự kiện có thể dùng làm Boundary Event *(Chọn nhiều đáp án)*",
      "quiz": "Quiz 4",
      "lecture": "L4",
      "topic": "Boundary Events",
      "multi": true,
      "prompt": "**Which of the following events can be used as a boundary event?**",
      "mermaid": "",
      "options": [
        {
          "key": "A",
          "text": "An end error event"
        },
        {
          "key": "B",
          "text": "An intermediate timer event"
        },
        {
          "key": "C",
          "text": "An end timer event"
        },
        {
          "key": "D",
          "text": "An intermediate error event"
        },
        {
          "key": "E",
          "text": "An intermediate message event"
        }
      ],
      "correctKeys": [
        "B",
        "D",
        "E"
      ],
      "explanation": "- **Đáp án đúng:** **B + D + E**\n- **Giải thích:** Boundary event bắt buộc phải là **Intermediate (Catching) Event** — không bao giờ là End Event (loại A và C)."
    },
    {
      "id": "Q4.5",
      "title": "Đọc hiểu Sub-process & Boundary Events (Error, Non-interrupting Message, Signal) *(Chọn nhiều đáp án)*",
      "quiz": "Quiz 4",
      "lecture": "L4",
      "topic": "Exception Handling",
      "multi": true,
      "prompt": "**Consider the following model (`Acquire raw materials` sub-process):**\n\n\n\n**Which of the following statements is true?**",
      "mermaid": "flowchart TB\n    subgraph SUB[\"Sub-process: Acquire raw materials\"]\n        S0((\"Stock checked\")) --> C1[\"Check raw materials availability\"] --> X1{\"X\"}\n        X1 -->|\"not all available\"| E_ERR((\"End Error:<br/>Materials unavailable\"))\n        X1 -->|\"all available\"| R1[\"Retrieve Suppliers list\"] --> P1[\"Purchase raw materials<br/>(Multi-instance)\"] --> S_END((\"Raw materials acquired\"))\n    end\n    SUB -.->|\"Boundary Error (Interrupting):<br/>Materials unavailable\"| N1[\"Notify unavailability\"] --> T1((\"Terminate\"))\n    SUB -.->|\"Boundary Signal (Interrupting):<br/>Order canceled\"| CH1[\"Charge penalty\"] --> T2((\"Terminate\"))\n    SUB -.->|\"Boundary Message (Non-Interrupting):<br/>Order cancelation request received\"| D1[\"Determine cancelation penalty<br/>(Multi-instance)\"] --> N2[\"Notify penalty\"] --> EBG{\"Event-Based\"}\n    EBG --> M_CONT((\"Continue cancelation<br/>request received\")) --> SIG_THROW((\"End Signal:<br/>Order canceled\"))\n    EBG --> TMR((\"Timer: 48 hours\")) --> SIG_THROW\n    EBG --> M_STOP((\"Stop cancelation<br/>request received\")) --> OK_EVT((\"Order not canceled\"))",
      "options": [
        {
          "key": "A",
          "text": "If a cancelation request is received after raw materials have been acquired, the request is not considered"
        },
        {
          "key": "B",
          "text": "An order may be cancelled either if a cancelation request is made by the customer, or if materials are unavailable"
        },
        {
          "key": "C",
          "text": "Task \"Purchase raw materials from Supplier\" is always executed"
        },
        {
          "key": "D",
          "text": "An order may still be canceled even if a customer sends a \"Stop cancelation request\""
        },
        {
          "key": "E",
          "text": "The interruption of the raw materials acquisition sub-process may be triggered from within the process, but outside the activity itself"
        }
      ],
      "correctKeys": [
        "A",
        "B",
        "D",
        "E"
      ],
      "explanation": "- **Đáp án đúng:** **A + B + D + E**\n- **Giải thích:**\n  - **A đúng:** Boundary event chỉ lắng nghe khi sub-process đang chạy; khi đã mua xong nguyên liệu (thoát sub-process), yêu cầu hủy không còn được bắt.\n  - **B đúng:** Hủy được qua 2 đường: Error (`Materials unavailable`) hoặc Signal (`Order canceled` từ yêu cầu hủy).\n  - **C sai:** Nếu không đủ nguyên liệu, quy trình ném lỗi Error ngay và không chạy `Purchase raw materials`.\n  - **D đúng:** Nếu khách gửi `Stop cancelation request` **sau 48 giờ**, sự kiện `Timer 48 hours` đã kích hoạt trước và phát Signal hủy đơn!\n  - **E đúng:** Sub-process có thể bị ngắt từ bên trong (Error event) **hoặc** từ bên ngoài hoạt động nhưng vẫn trong cùng quy trình (Signal event `Order canceled` được phát ra từ luồng xử lý hủy)."
    },
    {
      "id": "Q4.6",
      "title": "Hoạt động Choreography *(Chọn nhiều đáp án)*",
      "quiz": "Quiz 4",
      "lecture": "L4",
      "topic": "Choreography",
      "multi": true,
      "prompt": "**Which of the following statements are true about a choreography activity?**",
      "mermaid": "",
      "options": [
        {
          "key": "A",
          "text": "A choreography activity represents an interaction between two parties"
        },
        {
          "key": "B",
          "text": "A choreography activity can be one-way or two-way"
        },
        {
          "key": "C",
          "text": "A choreography activity captures a unit of work"
        },
        {
          "key": "D",
          "text": "A choreography activity can only follow another activity if the former involves the initiation of the latter activity"
        },
        {
          "key": "E",
          "text": "A choreography activity may involve more than two parties"
        }
      ],
      "correctKeys": [
        "A",
        "B",
        "D",
        "E"
      ],
      "explanation": "- **Đáp án đúng:** **A + B + D + E**\n- **Giải thích:** Choreography mô tả sự **tương tác** giữa 2 bên (A), 1 chiều hoặc 2 chiều (B), có thể gồm > 2 bên nếu là *sub-choreography* (E), và bên khởi xướng tương tác sau phải có mặt trong tương tác trước (D). Nó **không** mô tả đơn vị công việc nội bộ (C sai)."
    },
    {
      "id": "Q5.1",
      "title": "Xác định bước BVA trong Order-to-Cash *(Chọn nhiều đáp án)*",
      "quiz": "Quiz 5",
      "lecture": "L5",
      "topic": "BVA Steps",
      "multi": true,
      "prompt": "**In the context of an order-to-cash process, which of the following is/are likely to be business-value-adding (BVA) step(s)?**",
      "mermaid": "",
      "options": [
        {
          "key": "A",
          "text": "Check availability of products in stock *(Kiểm tra tồn kho)*"
        },
        {
          "key": "B",
          "text": "Match payment with invoice *(Đối chiếu thanh toán với hóa đơn)*"
        },
        {
          "key": "C",
          "text": "Remind customer that payment is overdue *(Nhắc khách thanh toán quá hạn)*"
        },
        {
          "key": "D",
          "text": "Confirm delivery date with the customer *(Xác nhận ngày giao hàng với khách)*"
        },
        {
          "key": "E",
          "text": "Handle returned merchandise due to internal mistake *(Xử lý hàng trả lại do lỗi nội bộ)*"
        }
      ],
      "correctKeys": [
        "A",
        "B",
        "C"
      ],
      "explanation": "- **Đáp án đúng:** **A + B + C**\n- **Giải thích:** A, B, C là các bước doanh nghiệp cần làm để vận hành & thu tiền (**BVA**). D mang giá trị trực tiếp cho khách hàng (**VA**). E là làm lại do lỗi nội bộ (**NVA**)."
    },
    {
      "id": "Q5.2",
      "title": "Xác định bước VA trong Complaint-to-Resolution *(Chọn nhiều đáp án)*",
      "quiz": "Quiz 5",
      "lecture": "L5",
      "topic": "VA Steps",
      "multi": true,
      "prompt": "**In a complaint-to-resolution process, which of the following is/are likely to be value-adding (VA) steps?**",
      "mermaid": "",
      "options": [
        {
          "key": "A",
          "text": "Enter complaint details in the issue tracking system"
        },
        {
          "key": "B",
          "text": "Send e-mail to customer to acknowledge receipt of complaint"
        },
        {
          "key": "C",
          "text": "Investigate complaint and devise possible resolution"
        },
        {
          "key": "D",
          "text": "Obtain approval from manager for proposed resolution"
        },
        {
          "key": "E",
          "text": "Discuss proposed resolution with customer"
        },
        {
          "key": "F",
          "text": "Apply approved resolution"
        }
      ],
      "correctKeys": [
        "B",
        "C",
        "E",
        "F"
      ],
      "explanation": "- **Đáp án đúng:** **B + C + E + F**\n- **Giải thích:**\n  - **VA:** B (giúp khách yên tâm khiếu nại đang được xử lý), C, E, F (trực tiếp giải quyết vấn đề cho khách).\n  - **BVA:** A (nhập hệ thống để doanh nghiệp theo dõi), D (xin duyệt quản lý để kiểm soát nội bộ)."
    },
    {
      "id": "Q5.3",
      "title": "Kỹ thuật sắp xếp thứ tự ưu tiên vấn đề *(Chọn nhiều đáp án)*",
      "quiz": "Quiz 5",
      "lecture": "L5",
      "topic": "Issue Prioritization",
      "multi": true,
      "prompt": "**Which of the following techniques are useful when prioritizing issues in a process?**",
      "mermaid": "",
      "options": [
        {
          "key": "A",
          "text": "Cause-effect diagrams *(Biểu đồ nhân quả / Xương cá)*"
        },
        {
          "key": "B",
          "text": "Why-why diagrams *(Biểu đồ 5 Whys)*"
        },
        {
          "key": "C",
          "text": "Value-added analysis *(Phân tích giá trị gia tăng)*"
        },
        {
          "key": "D",
          "text": "Pareto charts *(Biểu đồ Pareto)*"
        },
        {
          "key": "E",
          "text": "Issue register *(Bảng đăng ký vấn đề)*"
        }
      ],
      "correctKeys": [
        "D",
        "E"
      ],
      "explanation": "- **Đáp án đúng:** **D + E**\n- **Giải thích:** `Pareto charts` và `Issue register` được thiết kế để **xếp hạng ưu tiên** vấn đề. Ba kỹ thuật còn lại dùng để **phân tích** vấn đề/nguyên nhân gốc rễ, không trực tiếp dùng để xếp ưu tiên."
    },
    {
      "id": "Q5.4",
      "title": "Xác định bước VA trong quy trình Bảo hiểm tàn tật InsureIT *(Chọn nhiều đáp án)*",
      "quiz": "Quiz 5",
      "lecture": "L5",
      "topic": "VA Steps (InsureIT)",
      "multi": true,
      "prompt": "*(Tóm tắt case InsureIT: Nhân viên cấp dưới nhập liệu & kiểm tra cơ bản → Nhân viên cấp cao đánh giá quyền lợi; với ca dài hạn > 3 tháng thì yêu cầu khách ký ủy quyền, gửi bưu điện xin báo cáo y tế bệnh viện, chờ báo cáo, sau đó đánh giá & thông báo khách hàng → Tài chính thanh toán).*\n\n**Which steps in the above process are value-adding (VA)?**",
      "mermaid": "",
      "options": [
        {
          "key": "A",
          "text": "Perform basic check *(Thực hiện kiểm tra cơ bản)*"
        },
        {
          "key": "B",
          "text": "Request medical report from health provider *(Yêu cầu báo cáo y tế từ bệnh viện)*"
        },
        {
          "key": "C",
          "text": "Assess benefit entitlements *(Đánh giá quyền lợi được hưởng)*"
        },
        {
          "key": "D",
          "text": "Notify customer *(Thông báo cho khách hàng)*"
        },
        {
          "key": "E",
          "text": "Wait for medical report *(Chờ báo cáo y tế)*"
        }
      ],
      "correctKeys": [
        "C",
        "D"
      ],
      "explanation": "- **Đáp án đúng:** **C + D**\n- **Giải thích:** `Assess benefit entitlements` (C) và `Notify customer` (D) là **VA**. `Perform basic check` (A) và `Request medical report` (B) là **BVA**. `Wait for medical report` (E) là **NVA** (lãng phí chờ đợi)."
    },
    {
      "id": "Q6.1",
      "title": "Chọn phân phối xác suất cho Simulation",
      "quiz": "Quiz 6",
      "lecture": "L7",
      "topic": "Simulation Distributions",
      "multi": false,
      "prompt": "**In a car repair garage, task \"Diagnose engine failure\" is often simple (< 1h or slightly > 1h), but not uncommonly takes 2–4h and occasionally a full workday (8h). Mean execution time is 1h. What probability distribution would you choose?**",
      "mermaid": "",
      "options": [
        {
          "key": "A",
          "text": "Normal"
        },
        {
          "key": "B",
          "text": "Exponential"
        },
        {
          "key": "C",
          "text": "Fixed-value"
        },
        {
          "key": "D",
          "text": "Uniform"
        }
      ],
      "correctKeys": [
        "B"
      ],
      "explanation": "- **Đáp án đúng:** **B) Exponential** *(Phân phối hàm mũ)*\n- **Giải thích:** Thời gian thực hiện có đặc trưng **đuôi dài (long tail)** — đa số ngắn ($\\le 1$h) nhưng thỉnh thoảng kéo rất dài (tới 8h), và chỉ biết mỗi giá trị trung bình (mean = 1h). Đây là đặc trưng kinh điển của phân phối **Exponential**."
    },
    {
      "id": "Q6.2",
      "title": "Tính Average Cycle Time (Case InsureIT)",
      "quiz": "Quiz 6",
      "lecture": "L6",
      "topic": "Cycle Time Calculation",
      "multi": false,
      "prompt": "**In InsureIT, 20% of claims are short-term (average 3 working days) and 80% are long-term (average 20 working days). What is the (average) cycle time of the process (including waiting time)?**",
      "mermaid": "",
      "options": [
        {
          "key": "A",
          "text": "3 days"
        },
        {
          "key": "B",
          "text": "16.6 days"
        },
        {
          "key": "C",
          "text": "20 days"
        },
        {
          "key": "D",
          "text": "24.4 days"
        }
      ],
      "correctKeys": [
        "B"
      ],
      "explanation": "- **Đáp án đúng:** **B) 16.6 days**\n- **Giải thích:** Công thức XOR-split: $CT = 0.2 \\times 3 + 0.8 \\times 20 = 0.6 + 16 = \\mathbf{16.6\\text{ ngày}}$."
    },
    {
      "id": "Q6.3",
      "title": "Tính Theoretical Cycle Time (Case InsureIT)",
      "quiz": "Quiz 6",
      "lecture": "L6",
      "topic": "Theoretical Cycle Time",
      "multi": false,
      "prompt": "**Given the InsureIT scenario (10m basic check; 20% short-term take 20m; 80% long-term take 10m contact + 10m send request + 60m assess; 80% of all claims give rise to entitlement taking 20m finance handling), which calculation corresponds to the theoretical cycle time?**",
      "mermaid": "",
      "options": [
        {
          "key": "A",
          "text": "`10 + 0.8*20 + 0.2*(10+10+60) + 0.8*20`"
        },
        {
          "key": "B",
          "text": "`10 + 0.2*20 + 0.8*(10+10+60) + 20`"
        },
        {
          "key": "C",
          "text": "`10 + 0.2*20 + 0.8*(10+10+60) + 0.8*20`"
        },
        {
          "key": "D",
          "text": "`10 + 0.2*20 + 0.8*(10+10+60 + 0.8*20)`"
        }
      ],
      "correctKeys": [
        "C"
      ],
      "explanation": "- **Đáp án đúng:** **C) `10 + 0.2*20 + 0.8*(10+10+60) + 0.8*20`** (= 94 phút)\n- **Giải thích:**\n  - `10`: kiểm tra cơ bản ban đầu (100% ca).\n  - `0.2*20`: nhánh ngắn hạn (20%).\n  - `0.8*(10+10+60)`: nhánh dài hạn (80%) — chỉ cộng thời gian xử lý, **bỏ qua** 15 ngày chờ báo cáo y tế!\n  - `0.8*20`: bước thanh toán độc lập ở cuối (80% tổng số ca được duyệt quyền lợi, áp dụng cho cả ngắn hạn lẫn dài hạn nên đứng ngoài ngoặc)."
    },
    {
      "id": "Q6.4",
      "title": "Dữ kiện KHÔNG cần thiết khi tính Cycle Time Efficiency (CTE)",
      "quiz": "Quiz 6",
      "lecture": "L6",
      "topic": "CTE Requirements",
      "multi": false,
      "prompt": "**Which of the following statements is NOT needed when calculating cycle time efficiency?**",
      "mermaid": "",
      "options": [
        {
          "key": "A",
          "text": "For short-term disability insurance, it takes 3 working days to complete"
        },
        {
          "key": "B",
          "text": "20% of claims are for short-term disability"
        },
        {
          "key": "C",
          "text": "80% of claims are for long-term disability"
        },
        {
          "key": "D",
          "text": "There are 2000 disability claims per year"
        }
      ],
      "correctKeys": [
        "D"
      ],
      "explanation": "- **Đáp án đúng:** **D) There are 2000 disability claims per year**\n- **Giải thích:** Tính CT và CTE dựa trên **Flow Analysis** không cần biết tốc độ đến (**arrival rate**). Ba dữ kiện A, B, C đều cần để tính Cycle Time trung bình."
    },
    {
      "id": "Q6.5",
      "title": "Xác định Chỉ số Chất lượng (Quality Metric) *(Chọn nhiều đáp án)*",
      "quiz": "Quiz 6",
      "lecture": "L6",
      "topic": "Quality Metrics",
      "multi": true,
      "prompt": "**Which of the following statements defines a quality metric in the context of the claims handling process?**",
      "mermaid": "",
      "options": [
        {
          "key": "A",
          "text": "Number of monthly claims received *(Số khiếu nại nhận được hàng tháng)*"
        },
        {
          "key": "B",
          "text": "Percentage of the working time of senior claims handlers spent in claims assessment *(% thời gian làm việc của nhân viên cấp cao dành cho đánh giá)*"
        },
        {
          "key": "C",
          "text": "Percentage of claims that give rise to entitlements *(% khiếu nại đủ điều kiện hưởng quyền lợi)*"
        },
        {
          "key": "D",
          "text": "Percentage of claim decisions that are contested by customers *(% quyết định bị khách hàng phản đối/khiếu nại lại)*"
        },
        {
          "key": "E",
          "text": "Percentage of short-term disability claims that take more than 5 work days to be assessed *(% ca ngắn hạn mất > 5 ngày — vi phạm SLA)*"
        }
      ],
      "correctKeys": [
        "D",
        "E"
      ],
      "explanation": "- **Đáp án đúng:** **D + E**\n- **Giải thích:**\n  - **D:** Đo tỷ lệ sai sót/quyết định bị khách hàng phản đối → **Quality metric** (Product quality).\n  - **E:** Đo tỷ lệ vi phạm SLA (vượt mốc 5 ngày) → **Quality metric** (Delivery quality / Defect rate).\n  - **A & C:** Chỉ đo **đầu vào** (input volume / eligibility), không đo hiệu suất quy trình.\n  - **B:** Đo **Resource Utilization** (hiệu quả sử dụng tài nguyên / chi phí), không phải chất lượng."
    }
  ]
};
