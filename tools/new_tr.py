"""Translations for the redesigned homepage (Dec 2026).

Each row: English inner text, then zh-Hant, th, id, vi.
Text nodes are matched as >text<, attributes as name="text".
OBSOLETE lists keys of en.EN that the redesign removed.
"""

OBSOLETE = ["cta_header", "h1", "lede", "why_h2", "cmp_search", "cmp_you", "cmp_ai",
            "comp_a", "comp_b", "comp_c", "cmp_missing", "price_h2", "price_head",
            "p1", "p2", "p3", "p4", "p5", "team_h2", "faq_h2", "contact_h2",
            # self-test section replaced by the managed snapshot offer (issue #40)
            "note", "l_service", "ph_service", "l_location", "ph_location", "l_name", "ph_name",
            "btn_show", "res_title", "res_reset", "verdict_q", "verdict_aria", "v_first", "v_listed", "v_missing",
            "verdict_cta"]

T = [
 ("t", "Get your free AI snapshot now", "立即取得免費 AI 快照", "รับสแนปช็อต AI ฟรี", "Dapatkan snapshot AI gratis", "Nhận ảnh chụp AI miễn phí"),
 ("t", "Menu", "選單", "เมนู", "Menu", "Menu"),
 ("t", "AI SEARCH &amp; SEO CONSULTANCY", "AI 搜尋與 SEO 顧問", "ที่ปรึกษา AI Search และ SEO", "KONSULTAN AI SEARCH &amp; SEO", "TƯ VẤN AI SEARCH &amp; SEO"),
 ("t", "When buyers ask AI who to hire, does it name you?",
  "當客戶問 AI 該找誰，它會提到你嗎？",
  "เมื่อลูกค้าถาม AI ว่าควรจ้างใคร AI เอ่ยชื่อคุณไหม?",
  "Saat pembeli bertanya ke AI siapa yang sebaiknya dipilih, apakah nama Anda disebut?",
  "Khi khách hàng hỏi AI nên thuê ai, AI có nhắc tên bạn không?"),
 ("t", "Find out where your business appears in AI answers, what sources shape those answers, and what you can improve.",
  "了解你的企業在 AI 回答中的位置、哪些來源影響這些回答，以及你可以改善什麼。",
  "ดูว่าธุรกิจของคุณปรากฏตรงไหนในคำตอบของ AI แหล่งข้อมูลใดกำหนดคำตอบเหล่านั้น และคุณปรับปรุงอะไรได้บ้าง",
  "Ketahui di mana bisnis Anda muncul dalam jawaban AI, sumber apa yang membentuk jawaban itu, dan apa yang bisa Anda perbaiki.",
  "Tìm hiểu doanh nghiệp của bạn xuất hiện ở đâu trong câu trả lời của AI, nguồn nào định hình các câu trả lời đó và bạn có thể cải thiện điều gì."),
 ("t", "Get my free AI snapshot", "取得我的免費 AI 快照", "รับสแนปช็อต AI ฟรีของฉัน", "Dapatkan snapshot AI gratis saya", "Nhận ảnh chụp AI miễn phí của tôi"),
 ("t", "Get my free snapshot", "取得我的免費快照", "รับสแนปช็อตฟรีของฉัน", "Dapatkan snapshot gratis saya", "Nhận ảnh chụp miễn phí"),
 ("t", "See what&rsquo;s inside", "看看包含什麼", "ดูว่ามีอะไรบ้าง", "Lihat isinya", "Xem bên trong có gì"),
 ("t", "Free snapshot &bull; Five questions &bull; Two AI platforms",
  "免費快照 &bull; 五個問題 &bull; 兩個 AI 平台",
  "สแนปช็อตฟรี &bull; ห้าคำถาม &bull; สองแพลตฟอร์ม AI",
  "Snapshot gratis &bull; Lima pertanyaan &bull; Dua platform AI",
  "Ảnh chụp miễn phí &bull; Năm câu hỏi &bull; Hai nền tảng AI"),
 ("t", "THE ANSWER GAP / ILLUSTRATIVE", "答案落差 / 示意", "ช่องว่างในคำตอบ / ตัวอย่าง", "KESENJANGAN JAWABAN / ILUSTRASI", "KHOẢNG TRỐNG CÂU TRẢ LỜI / MINH HỌA"),
 ("t", "Which business should I hire?", "我應該找哪一家？", "ฉันควรจ้างธุรกิจไหนดี?", "Bisnis mana yang sebaiknya saya pilih?", "Tôi nên thuê doanh nghiệp nào?"),
 ("t", "Example answer structure", "回答結構示例", "ตัวอย่างโครงสร้างคำตอบ", "Contoh struktur jawaban", "Cấu trúc câu trả lời mẫu"),
 ("t", "Example recommendation", "推薦示例", "ตัวอย่างคำแนะนำ", "Contoh rekomendasi", "Đề xuất mẫu"),
 ("t", "Source reference &middot; supporting evidence", "來源引用 &middot; 支持證據", "แหล่งอ้างอิง &middot; หลักฐานประกอบ", "Rujukan sumber &middot; bukti pendukung", "Nguồn tham chiếu &middot; bằng chứng hỗ trợ"),
 ("t", "Would your business appear here?", "你的企業會出現在這裡嗎？", "ธุรกิจของคุณจะอยู่ตรงนี้ไหม?", "Apakah bisnis Anda akan muncul di sini?", "Doanh nghiệp của bạn có xuất hiện ở đây không?"),
 ("t", "Illustrative example &mdash; not live AI results.", "示意範例 &mdash; 並非即時 AI 結果。", "ตัวอย่างประกอบ &mdash; ไม่ใช่ผลลัพธ์จริงจาก AI", "Contoh ilustrasi &mdash; bukan hasil AI langsung.", "Ví dụ minh họa &mdash; không phải kết quả AI thực tế."),
 ("t", "Buyer questions", "客戶問題", "คำถามของลูกค้า", "Pertanyaan pembeli", "Câu hỏi của khách hàng"),
 ("t", "AI platforms", "AI 平台", "แพลตฟอร์ม AI", "Platform AI", "Nền tảng AI"),
 ("t", "One-page screenshot summary", "一頁截圖摘要", "สรุปภาพหน้าจอหนึ่งหน้า", "Ringkasan tangkapan layar satu halaman", "Bản tóm tắt ảnh chụp màn hình một trang"),
 ("t", "01 / The discovery shift", "01 / 搜尋方式的轉變", "01 / การค้นหาที่เปลี่ยนไป", "01 / Pergeseran cara menemukan", "01 / Sự thay đổi trong cách tìm kiếm"),
 ("t", "Search has changed. Has your visibility?", "搜尋已經改變。你的曝光呢？", "การค้นหาเปลี่ยนไปแล้ว การมองเห็นของคุณล่ะ?", "Pencarian sudah berubah. Bagaimana dengan visibilitas Anda?", "Tìm kiếm đã thay đổi. Độ hiển thị của bạn thì sao?"),
 ("t", "Traditional search", "傳統搜尋", "การค้นหาแบบเดิม", "Pencarian tradisional", "Tìm kiếm truyền thống"),
 ("t", "A list of results", "一串結果列表", "รายการผลลัพธ์", "Daftar hasil", "Một danh sách kết quả"),
 ("t", "Can buyers find your pages?", "客戶找得到你的網頁嗎？", "ลูกค้าหาหน้าเว็บของคุณเจอไหม?", "Bisakah pembeli menemukan halaman Anda?", "Khách hàng có tìm thấy trang của bạn không?"),
 ("t", "AI answers", "AI 回答", "คำตอบของ AI", "Jawaban AI", "Câu trả lời của AI"),
 ("t", "A recommendation with sources", "附來源的推薦", "คำแนะนำพร้อมแหล่งที่มา", "Rekomendasi beserta sumbernya", "Một đề xuất kèm nguồn"),
 ("t", "Does the answer name your business?", "回答有提到你的企業嗎？", "คำตอบเอ่ยชื่อธุรกิจของคุณไหม?", "Apakah jawabannya menyebut bisnis Anda?", "Câu trả lời có nhắc tên doanh nghiệp của bạn không?"),
 ("t", "COMPLIMENTARY AI VISIBILITY SNAPSHOT", "免費 AI 能見度快照", "สแนปช็อตการมองเห็นบน AI ฟรี", "SNAPSHOT VISIBILITAS AI GRATIS", "ẢNH CHỤP MỨC ĐỘ HIỂN THỊ TRÊN AI MIỄN PHÍ"),
 ("t", "Are your competitors being recommended instead of you?", "競爭對手被推薦，而不是你嗎？", "คู่แข่งของคุณกำลังถูกแนะนำแทนคุณอยู่หรือเปล่า?", "Apakah pesaing Anda direkomendasikan sebagai gantinya?", "Đối thủ của bạn có đang được giới thiệu thay cho bạn không?"),
 ("t", "Send us your website. We'll check how your business appears when buyers ask AI who to hire &mdash; and show you the evidence.",
  "把你的網站寄給我們。我們會檢查當買家問 AI 該找誰時，你的企業如何出現 &mdash; 並向你展示證據。",
  "ส่งเว็บไซต์ของคุณมาให้เรา เราจะตรวจสอบว่าธุรกิจของคุณปรากฏอย่างไรเมื่อลูกค้าถาม AI ว่าควรจ้างใคร และแสดงหลักฐานให้คุณดู",
  "Kirimkan situs web Anda kepada kami. Kami akan memeriksa bagaimana bisnis Anda muncul saat pembeli bertanya kepada AI siapa yang sebaiknya dipilih &mdash; dan menunjukkan buktinya kepada Anda.",
  "Gửi website của bạn cho chúng tôi. Chúng tôi sẽ kiểm tra doanh nghiệp của bạn xuất hiện thế nào khi người mua hỏi AI nên thuê ai &mdash; và cho bạn thấy bằng chứng."),
 ("t", "Free &bull; No obligation &bull; Within two working days",
  "免費 &bull; 沒有任何義務 &bull; 兩個工作天內",
  "ฟรี &bull; ไม่มีข้อผูกมัด &bull; ภายในสองวันทำการ",
  "Gratis &bull; Tanpa kewajiban &bull; Dalam dua hari kerja",
  "Miễn phí &bull; Không ràng buộc &bull; Trong vòng hai ngày làm việc"),
 ("t", "WHAT WE CHECK FOR YOU", "我們為你檢查的內容", "สิ่งที่เราตรวจสอบให้คุณ", "YANG KAMI PERIKSA UNTUK ANDA", "NHỮNG GÌ CHÚNG TÔI KIỂM TRA CHO BẠN"),
 ("t", "01 Discover", "01 探索", "01 ค้นหา", "01 Temukan", "01 Khám phá"),
 ("t", "02 Analyse", "02 分析", "02 วิเคราะห์", "02 Analisis", "02 Phân tích"),
 ("t", "03 Report", "03 報告", "03 รายงาน", "03 Laporan", "03 Báo cáo"),
 ("t", "What are your buyers asking?", "你的客戶正在問什麼？", "ลูกค้าของคุณกำลังถามอะไร?", "Apa yang ditanyakan pembeli Anda?", "Người mua của bạn đang hỏi điều gì?"),
 ("t", "EXAMPLE BUYER QUESTION", "客戶問題範例", "ตัวอย่างคำถามของลูกค้า", "CONTOH PERTANYAAN PEMBELI", "CÂU HỎI MẪU CỦA NGƯỜI MUA"),
 ("t", "Which accounting firms in Singapore can help an SME with GST?", "哪家新加坡會計師事務所可以協助中小企業處理 GST？", "บริษัทบัญชีในสิงคโปร์รายใดช่วย SME เรื่อง GST ได้บ้าง?", "Firma akuntansi mana di Singapura yang dapat membantu UKM dengan GST?", "Công ty kế toán nào ở Singapore có thể giúp SME xử lý GST?"),
 ("t", "We choose five questions relevant to your business.", "我們會挑選五個與你的企業相關的問題。", "เราเลือกห้าคำถามที่เกี่ยวข้องกับธุรกิจของคุณ", "Kami memilih lima pertanyaan yang relevan dengan bisnis Anda.", "Chúng tôi chọn năm câu hỏi phù hợp với doanh nghiệp của bạn."),
 ("t", "What does AI actually say?", "AI 實際上說了什麼？", "AI พูดว่าอย่างไรกันแน่?", "Apa yang sebenarnya dikatakan AI?", "AI thực sự nói gì?"),
 ("t", "EVIDENCE WE COLLECT", "我們收集的證據", "หลักฐานที่เรารวบรวม", "BUKTI YANG KAMI KUMPULKAN", "BẰNG CHỨNG CHÚNG TÔI THU THẬP"),
 ("t", "Brand mentions &middot; named competitors &middot; cited sources", "品牌提及 &middot; 被提名的競爭對手 &middot; 引用的來源", "การถูกกล่าวถึงแบรนด์ &middot; คู่แข่งที่ถูกเอ่ยชื่อ &middot; แหล่งที่มาที่ถูกอ้างอิง", "Penyebutan merek &middot; pesaing yang disebutkan &middot; sumber yang dikutip", "Đề cập thương hiệu &middot; đối thủ được nêu tên &middot; nguồn được trích dẫn"),
 ("t", "We check two AI platforms and record the actual answers.", "我們會檢查兩個 AI 平台，並記錄實際的回答。", "เราตรวจสอบสองแพลตฟอร์ม AI และบันทึกคำตอบจริงไว้", "Kami memeriksa dua platform AI dan mencatat jawaban yang sebenarnya.", "Chúng tôi kiểm tra hai nền tảng AI và ghi lại câu trả lời thực tế."),
 ("t", "What does your snapshot show?", "你的快照會顯示什麼？", "สแนปช็อตของคุณแสดงอะไร?", "Apa yang ditunjukkan snapshot Anda?", "Ảnh chụp của bạn cho thấy điều gì?"),
 ("t", "YOUR DELIVERABLE", "你的交付成果", "ผลลัพธ์ที่คุณได้รับ", "HASIL UNTUK ANDA", "KẾT QUẢ BẠN NHẬN ĐƯỢC"),
 ("t", "One-page summary &middot; screenshots &middot; practical next steps", "一頁摘要 &middot; 截圖 &middot; 實用的下一步", "สรุปหนึ่งหน้า &middot; ภาพหน้าจอ &middot; ขั้นตอนต่อไปที่นำไปใช้ได้จริง", "Ringkasan satu halaman &middot; tangkapan layar &middot; langkah praktis berikutnya", "Bản tóm tắt một trang &middot; ảnh chụp màn hình &middot; các bước tiếp theo thiết thực"),
 ("t", "Optional 15-minute walkthrough. No guaranteed rankings.", "可選的 15 分鐘說明。不保證排名。", "มีการอธิบายเพิ่มเติม 15 นาที (ไม่บังคับ) ไม่มีการรับประกันอันดับ", "Walkthrough opsional 15 menit. Tanpa jaminan peringkat.", "Buổi trao đổi 15 phút không bắt buộc. Không đảm bảo thứ hạng."),
 ("t", "Illustrative process preview &mdash; not a live test or client result.", "示意流程預覽 &mdash; 並非即時測試或客戶結果。", "ตัวอย่างการทำงานเพื่อประกอบการอธิบาย &mdash; ไม่ใช่การทดสอบจริงหรือผลของลูกค้า", "Pratinjau proses ilustratif &mdash; bukan tes langsung atau hasil klien.", "Xem trước quy trình minh họa &mdash; không phải bài kiểm tra trực tiếp hay kết quả của khách hàng."),
 ("t", "02 / Evidence first", "02 / 先看證據", "02 / หลักฐานมาก่อน", "02 / Bukti lebih dulu", "02 / Bằng chứng trước tiên"),
 ("t", "Know where you stand before investing.", "投資之前，先了解你的現況。", "รู้สถานะของคุณก่อนลงทุน", "Ketahui posisi Anda sebelum berinvestasi.", "Biết rõ vị trí của bạn trước khi đầu tư."),
 ("t", "The free snapshot helps you identify whether your brand is named when buyers ask AI tools who to hire, and which sources appear in those answers.",
  "免費快照幫你確認：當客戶問 AI 工具該找誰時，你的品牌有沒有被提到，以及這些回答引用了哪些來源。",
  "สแนปช็อตฟรีช่วยให้คุณรู้ว่าแบรนด์ของคุณถูกเอ่ยถึงหรือไม่เมื่อลูกค้าถามเครื่องมือ AI ว่าควรจ้างใคร และแหล่งข้อมูลใดปรากฏในคำตอบเหล่านั้น",
  "Snapshot gratis membantu Anda mengetahui apakah merek Anda disebut saat pembeli bertanya ke alat AI siapa yang sebaiknya dipilih, dan sumber apa yang muncul dalam jawaban tersebut.",
  "Ảnh chụp miễn phí giúp bạn biết thương hiệu của mình có được nhắc tên khi khách hàng hỏi các công cụ AI nên thuê ai hay không, và những nguồn nào xuất hiện trong các câu trả lời đó."),
 ("t", "Illustrative report / not client results", "示意報告 / 非客戶結果", "รายงานตัวอย่าง / ไม่ใช่ผลของลูกค้า", "Laporan ilustrasi / bukan hasil klien", "Báo cáo minh họa / không phải kết quả của khách hàng"),
 ("t", "One-page snapshot summary", "一頁快照摘要", "สรุปสแนปช็อตหนึ่งหน้า", "Ringkasan snapshot satu halaman", "Bản tóm tắt ảnh chụp một trang"),
 ("t", "Buyer question", "客戶問題", "คำถามของลูกค้า", "Pertanyaan pembeli", "Câu hỏi của khách hàng"),
 ("t", "Question 1", "問題 1", "คำถามที่ 1", "Pertanyaan 1", "Câu hỏi 1"),
 ("t", "AI platform", "AI 平台", "แพลตฟอร์ม AI", "Platform AI", "Nền tảng AI"),
 ("t", "Platform 1", "平台 1", "แพลตฟอร์มที่ 1", "Platform 1", "Nền tảng 1"),
 ("t", "Brand named?", "品牌被提到？", "เอ่ยชื่อแบรนด์ไหม?", "Merek disebut?", "Có nhắc tên thương hiệu?"),
 ("t", "Yes / No", "是 / 否", "ใช่ / ไม่ใช่", "Ya / Tidak", "Có / Không"),
 ("t", "Sources that appear", "出現的來源", "แหล่งข้อมูลที่ปรากฏ", "Sumber yang muncul", "Các nguồn xuất hiện"),
 ("t", "Source list from the answer", "回答中的來源列表", "รายการแหล่งข้อมูลจากคำตอบ", "Daftar sumber dari jawaban", "Danh sách nguồn từ câu trả lời"),
 ("t", "Platform 2", "平台 2", "แพลตฟอร์มที่ 2", "Platform 2", "Nền tảng 2"),
 ("t", "Field layout only. Your snapshot uses your business, your buyers&rsquo; questions and the sources in the actual answers.",
  "僅示意欄位版面。你的快照會使用你的企業、你的客戶問題，以及實際回答中的來源。",
  "แสดงเฉพาะรูปแบบช่องข้อมูล สแนปช็อตของคุณจะใช้ธุรกิจของคุณ คำถามของลูกค้าคุณ และแหล่งข้อมูลจากคำตอบจริง",
  "Hanya tata letak kolom. Snapshot Anda memakai bisnis Anda, pertanyaan pembeli Anda, dan sumber dari jawaban yang sebenarnya.",
  "Chỉ là bố cục các trường. Ảnh chụp của bạn sẽ dùng doanh nghiệp của bạn, câu hỏi của khách hàng bạn và các nguồn trong câu trả lời thực tế."),
 ("t", "03 / GEO in action — Industry use cases", "03 / GEO 實戰 — 行業應用案例", "03 / GEO ในการใช้งานจริง — ตัวอย่างตามอุตสาหกรรม", "03 / GEO dalam praktik — Contoh penggunaan per industri", "03 / GEO trong thực tế — Ví dụ theo ngành"),
 ("t", "Different businesses. One discovery challenge.", "不同的企業，同一個被發現的挑戰。", "ธุรกิจต่างกัน แต่เจอโจทย์เดียวกันในการถูกค้นพบ", "Bisnis berbeda. Satu tantangan untuk ditemukan.", "Doanh nghiệp khác nhau. Cùng một thách thức để được tìm thấy."),
 ("t", "Explore how GEO could help businesses like yours become easier to discover.", "看看 GEO 如何讓像你這樣的企業更容易被發現。", "ดูว่า GEO ช่วยให้ธุรกิจแบบคุณถูกค้นพบได้ง่ายขึ้นอย่างไร", "Lihat bagaimana GEO dapat membantu bisnis seperti Anda lebih mudah ditemukan.", "Khám phá cách GEO có thể giúp những doanh nghiệp như bạn dễ được tìm thấy hơn."),
 ("t", "01 / Food &amp; Beverage", "01 / 餐飲", "01 / อาหารและเครื่องดื่ม", "01 / Makanan &amp; Minuman", "01 / Ẩm thực"),
 ("t", "Restaurant", "餐廳", "ร้านอาหาร", "Restoran", "Nhà hàng"),
 ("t", "Business challenge", "業務挑戰", "ความท้าทายทางธุรกิจ", "Tantangan bisnis", "Thách thức kinh doanh"),
 ("t", "Diners may miss a restaurant in local AI dining suggestions.", "食客在 AI 的本地餐飲推薦中可能看不到某家餐廳。", "ลูกค้าอาจมองข้ามร้านอาหารในคำแนะนำร้านอาหารท้องถิ่นจาก AI", "Pengunjung bisa saja tidak melihat sebuah restoran dalam saran tempat makan lokal dari AI.", "Thực khách có thể bỏ lỡ một nhà hàng trong các gợi ý ăn uống địa phương của AI."),
 ("t", "&ldquo;Where should I have dinner in Singapore?&rdquo;", "「在新加坡晚餐該去哪裡吃？」", "&ldquo;ในสิงคโปร์ควรไปกินมื้อเย็นที่ไหนดี?&rdquo;", "&ldquo;Di mana sebaiknya saya makan malam di Singapura?&rdquo;", "&ldquo;Tôi nên ăn tối ở đâu tại Singapore?&rdquo;"),
 ("t", "Recommended GEO strategy", "建議的 GEO 策略", "กลยุทธ์ GEO ที่แนะนำ", "Strategi GEO yang disarankan", "Chiến lược GEO đề xuất"),
 ("t", "Make menus, location and reliable business information easier to discover.", "讓菜單、地點和可靠的商家資訊更容易被找到。", "ทำให้เมนู ที่ตั้ง และข้อมูลธุรกิจที่เชื่อถือได้ค้นพบได้ง่ายขึ้น", "Buat menu, lokasi, dan informasi bisnis yang andal lebih mudah ditemukan.", "Giúp thực đơn, vị trí và thông tin doanh nghiệp đáng tin cậy dễ được tìm thấy hơn."),
 ("t", "Intended benefit", "預期效益", "ประโยชน์ที่ตั้งใจ", "Manfaat yang dituju", "Lợi ích hướng tới"),
 ("t", "Help prospective diners find relevant menu and location details.", "幫助潛在食客找到相關的菜單和地點資訊。", "ช่วยให้ลูกค้าที่สนใจหาข้อมูลเมนูและที่ตั้งได้", "Bantu calon pengunjung menemukan detail menu dan lokasi yang relevan.", "Giúp thực khách tiềm năng tìm thấy thông tin thực đơn và vị trí phù hợp."),
 ("t", "02 / Professional Services", "02 / 專業服務", "02 / บริการวิชาชีพ", "02 / Jasa Profesional", "02 / Dịch vụ chuyên nghiệp"),
 ("t", "Accounting firm", "會計師事務所", "สำนักงานบัญชี", "Kantor akuntan", "Công ty kế toán"),
 ("t", "SMEs may not discover suitable firms when asking AI for accounting support.", "中小企業向 AI 詢問會計服務時，可能找不到合適的事務所。", "SME อาจหาสำนักงานที่เหมาะสมไม่เจอเมื่อถาม AI เรื่องบริการบัญชี", "UKM mungkin tidak menemukan kantor yang cocok saat bertanya ke AI soal layanan akuntansi.", "Doanh nghiệp vừa và nhỏ có thể không tìm được công ty phù hợp khi hỏi AI về dịch vụ kế toán."),
 ("t", "&ldquo;Who can help my SME with accounting?&rdquo;", "「誰能幫我的中小企業處理會計？」", "&ldquo;ใครช่วยเรื่องบัญชีให้ SME ของฉันได้บ้าง?&rdquo;", "&ldquo;Siapa yang bisa membantu akuntansi UKM saya?&rdquo;", "&ldquo;Ai có thể giúp doanh nghiệp nhỏ của tôi về kế toán?&rdquo;"),
 ("t", "Clarify service expertise, buyer questions and credible references.", "清楚說明服務專長、客戶問題和可信的引用來源。", "ระบุความเชี่ยวชาญ คำถามของลูกค้า และแหล่งอ้างอิงที่น่าเชื่อถือให้ชัดเจน", "Perjelas keahlian layanan, pertanyaan pembeli, dan rujukan yang kredibel.", "Làm rõ chuyên môn dịch vụ, câu hỏi của khách hàng và các nguồn tham chiếu đáng tin cậy."),
 ("t", "Make relevant services easier to evaluate.", "讓相關服務更容易被評估。", "ทำให้ประเมินบริการที่เกี่ยวข้องได้ง่ายขึ้น", "Buat layanan yang relevan lebih mudah dinilai.", "Giúp các dịch vụ liên quan dễ đánh giá hơn."),
 ("t", "03 / Local Services", "03 / 本地服務", "03 / บริการในพื้นที่", "03 / Jasa Lokal", "03 / Dịch vụ địa phương"),
 ("t", "Home services", "居家服務", "บริการสำหรับบ้าน", "Jasa rumah tangga", "Dịch vụ gia đình"),
 ("t", "Homeowners may overlook local specialists in location-specific AI searches.", "屋主在針對地區的 AI 搜尋中，可能忽略本地專業人士。", "เจ้าของบ้านอาจมองข้ามช่างผู้เชี่ยวชาญในพื้นที่เมื่อค้นหาด้วย AI แบบระบุสถานที่", "Pemilik rumah bisa melewatkan spesialis lokal dalam pencarian AI berbasis lokasi.", "Chủ nhà có thể bỏ qua các chuyên gia địa phương trong các tìm kiếm AI theo khu vực."),
 ("t", "&ldquo;Which local specialist should I hire?&rdquo;", "「我該找哪位本地專業人士？」", "&ldquo;ควรจ้างช่างในพื้นที่คนไหนดี?&rdquo;", "&ldquo;Spesialis lokal mana yang sebaiknya saya pilih?&rdquo;", "&ldquo;Tôi nên thuê chuyên gia địa phương nào?&rdquo;"),
 ("t", "Strengthen service-area information and relevant sources.", "加強服務地區資訊和相關來源。", "เสริมข้อมูลพื้นที่ให้บริการและแหล่งข้อมูลที่เกี่ยวข้อง", "Perkuat informasi area layanan dan sumber yang relevan.", "Củng cố thông tin khu vực phục vụ và các nguồn liên quan."),
 ("t", "Help potential customers discover relevant expertise and service areas.", "幫助潛在客戶發現相關專長和服務地區。", "ช่วยให้ลูกค้าที่สนใจพบความเชี่ยวชาญและพื้นที่ให้บริการที่ตรงกับความต้องการ", "Bantu calon pelanggan menemukan keahlian dan area layanan yang relevan.", "Giúp khách hàng tiềm năng tìm thấy chuyên môn và khu vực phục vụ phù hợp."),
 ("t", "Start with the questions your buyers actually ask. ", "從客戶真正會問的問題開始。", "เริ่มจากคำถามที่ลูกค้าของคุณถามจริง ", "Mulailah dari pertanyaan yang benar-benar diajukan pembeli Anda. ", "Bắt đầu từ những câu hỏi khách hàng của bạn thực sự hỏi. "),
 ("t", "04 / Transparent pricing", "04 / 透明定價", "04 / ราคาโปร่งใส", "04 / Harga transparan", "04 / Giá minh bạch"),
 ("t", "Start free. Scale with evidence.", "免費開始，憑證據擴展。", "เริ่มฟรี ขยายด้วยหลักฐาน", "Mulai gratis. Kembangkan berdasarkan bukti.", "Bắt đầu miễn phí. Mở rộng dựa trên bằng chứng."),
 ("t", "AI snapshot", "AI 快照", "สแนปช็อต AI", "Snapshot AI", "Ảnh chụp AI"),
 ("t", "Free", "免費", "ฟรี", "Gratis", "Miễn phí"),
 ("t", "5 buyer questions on 2 AI platforms, one page of screenshots", "在 2 個 AI 平台上測試 5 個客戶問題，附一頁截圖", "5 คำถามของลูกค้าบน 2 แพลตฟอร์ม AI พร้อมภาพหน้าจอหนึ่งหน้า", "5 pertanyaan pembeli di 2 platform AI, satu halaman tangkapan layar", "5 câu hỏi của khách hàng trên 2 nền tảng AI, một trang ảnh chụp màn hình"),
 ("t", "Visibility audit", "曝光審核", "ตรวจสอบการมองเห็น", "Audit visibilitas", "Kiểm tra độ hiển thị"),
 ("t", "S$1,500 one-off", "S$1,500 一次性", "S$1,500 ครั้งเดียว", "S$1.500 sekali bayar", "S$1.500 một lần"),
 ("t", "30 to 50 questions on 4 platforms, 3 competitors, SEO and crawler checks, 90-day fix list, walkthrough call",
  "4 個平台上 30 至 50 個問題、3 個競爭對手、SEO 與爬蟲檢查、90 天修正清單、講解通話",
  "30 ถึง 50 คำถามบน 4 แพลตฟอร์ม คู่แข่ง 3 ราย ตรวจ SEO และ crawler รายการแก้ไข 90 วัน และโทรอธิบายผล",
  "30 sampai 50 pertanyaan di 4 platform, 3 pesaing, pemeriksaan SEO dan crawler, daftar perbaikan 90 hari, panggilan penjelasan",
  "30 đến 50 câu hỏi trên 4 nền tảng, 3 đối thủ, kiểm tra SEO và crawler, danh sách sửa lỗi 90 ngày, cuộc gọi giải thích"),
 ("t", "Monitoring", "監測", "ติดตามผล", "Pemantauan", "Theo dõi"),
 ("t", "S$300 / month", "S$300 / 月", "S$300 / เดือน", "S$300 / bulan", "S$300 / tháng"),
 ("t", "Monthly tracking and a short report, for teams that make the fixes themselves",
  "每月追蹤加簡短報告，適合自行修正的團隊",
  "ติดตามรายเดือนพร้อมรายงานสั้น สำหรับทีมที่แก้ไขเอง",
  "Pelacakan bulanan dan laporan singkat, untuk tim yang melakukan perbaikan sendiri",
  "Theo dõi hằng tháng và báo cáo ngắn, dành cho đội tự thực hiện các bản sửa"),
 ("t", "Growth retainer", "成長月費方案", "แพ็กเกจรายเดือน Growth", "Retainer Growth", "Gói hằng tháng Growth"),
 ("t", "S$2,400 / month", "S$2,400 / 月", "S$2,400 / เดือน", "S$2.400 / bulan", "S$2.400 / tháng"),
 ("t", "50 tracked questions, 4 pages a month, outreach for mentions, technical SEO, monthly report. Six-month minimum",
  "追蹤 50 個問題、每月 4 個頁面、爭取提及的外聯、技術 SEO、每月報告。最少六個月",
  "ติดตาม 50 คำถาม 4 หน้าต่อเดือน ติดต่อเพื่อให้ถูกกล่าวถึง SEO เชิงเทคนิค รายงานรายเดือน ขั้นต่ำหกเดือน",
  "50 pertanyaan dilacak, 4 halaman per bulan, outreach untuk penyebutan, SEO teknis, laporan bulanan. Minimal enam bulan",
  "Theo dõi 50 câu hỏi, 4 trang mỗi tháng, tiếp cận để được nhắc tên, SEO kỹ thuật, báo cáo hằng tháng. Tối thiểu sáu tháng"),
 ("t", "Scale retainer", "規模月費方案", "แพ็กเกจรายเดือน Scale", "Retainer Scale", "Gói hằng tháng Scale"),
 ("t", "From S$4,000 / month", "S$4,000 / 月起", "เริ่มต้น S$4,000 / เดือน", "Mulai S$4.000 / bulan", "Từ S$4.000 / tháng"),
 ("t", "100+ questions across several markets and languages, a dedicated content plan, quarterly strategy review",
  "跨多個市場和語言的 100+ 個問題、專屬內容計畫、每季策略檢討",
  "มากกว่า 100 คำถามในหลายตลาดและหลายภาษา แผนคอนเทนต์เฉพาะ และทบทวนกลยุทธ์รายไตรมาส",
  "100+ pertanyaan di beberapa pasar dan bahasa, rencana konten khusus, tinjauan strategi per kuartal",
  "Hơn 100 câu hỏi trên nhiều thị trường và ngôn ngữ, kế hoạch nội dung riêng, đánh giá chiến lược hằng quý"),
 ("t", "05 / Who you work with", "05 / 與你合作的人", "05 / คนที่คุณจะทำงานด้วย", "05 / Dengan siapa Anda bekerja", "05 / Người bạn sẽ làm việc cùng"),
 ("t", "Evidence. Clarity. No shortcuts.", "講證據，說清楚，不走捷徑。", "มีหลักฐาน ชัดเจน ไม่ใช้ทางลัด", "Bukti. Kejelasan. Tanpa jalan pintas.", "Bằng chứng. Rõ ràng. Không đi tắt."),
 ("t", "Questions / Clear answers", "問題 / 清楚的回答", "คำถาม / คำตอบที่ชัดเจน", "Pertanyaan / Jawaban yang jelas", "Câu hỏi / Câu trả lời rõ ràng"),
 ("t", "What business owners ask us.", "企業主常問我們的問題。", "คำถามที่เจ้าของธุรกิจถามเรา", "Yang ditanyakan pemilik bisnis kepada kami.", "Những điều chủ doanh nghiệp hỏi chúng tôi."),
 ("t", "06 / Your next step", "06 / 你的下一步", "06 / ก้าวต่อไปของคุณ", "06 / Langkah Anda berikutnya", "06 / Bước tiếp theo của bạn"),
 ("t", "Find out before your next buyer asks.", "在下一位客戶開口之前，先弄清楚。", "รู้ไว้ก่อนที่ลูกค้าคนต่อไปจะถาม", "Cari tahu sebelum pembeli berikutnya bertanya.", "Hãy tìm hiểu trước khi khách hàng tiếp theo hỏi."),
 ("a", "GeoWin Consultancy home", "GeoWin Consultancy 首頁", "หน้าแรก GeoWin Consultancy", "Beranda GeoWin Consultancy", "Trang chủ GeoWin Consultancy"),
 ("a", "Illustrative example of an AI answer", "AI 回答的示意範例", "ตัวอย่างประกอบของคำตอบจาก AI", "Contoh ilustrasi jawaban AI", "Ví dụ minh họa về câu trả lời của AI"),
 ("a", "Free snapshot at a glance", "免費快照一覽", "สแนปช็อตฟรีโดยสรุป", "Sekilas snapshot gratis", "Tóm tắt ảnh chụp miễn phí"),
 ("a", "Hugh Chow on LinkedIn", "Hugh Chow 的 LinkedIn", "Hugh Chow บน LinkedIn", "Hugh Chow di LinkedIn", "Hugh Chow trên LinkedIn"),
 ("alt", "Singapore lion head symbol", "新加坡獅頭標誌", "สัญลักษณ์หัวสิงโตของสิงคโปร์", "Simbol kepala singa Singapura", "Biểu tượng đầu sư tử Singapore"),
 ("a", "Hugo Chow on LinkedIn", "Hugo Chow 的 LinkedIn", "Hugo Chow บน LinkedIn", "Hugo Chow di LinkedIn", "Hugo Chow trên LinkedIn"),
 ("a", "Snapshot stages", "快照階段", "ขั้นตอนของสแนปช็อต", "Tahapan snapshot", "Các giai đoạn ảnh chụp"),
]

_COL = {"zh_hant": 2, "th": 3, "id_": 4, "vi": 5}


def _raw(kind, text, s):
    """The exact source form of a snippet: >text< with any surrounding whitespace, or aria-label="text"."""
    if kind == "a":
        return f'aria-label="{text}"'
    import re
    m = re.search(r">(\s*)" + re.escape(text) + r"(\s*)<", s)
    if not m:
        raise SystemExit(f"new snippet not found: {text[:60]!r}")
    return m.group(0), m.group(1), m.group(2)


def pairs(modname, source):
    """(english, translated) pairs for one language, matched against the English page source."""
    col = _COL[modname]
    out = []
    for row in T:
        kind, en, tr = row[0], row[1], row[col]
        if kind == "a":
            out.append((f'aria-label="{en}"', f'aria-label="{tr}"'))
        elif kind == "alt":
            out.append((f'alt="{en}"', f'alt="{tr}"'))
        else:
            raw, a, b = _raw(kind, en, source)
            out.append((raw, f">{a}{tr}{b}<"))
    return out
