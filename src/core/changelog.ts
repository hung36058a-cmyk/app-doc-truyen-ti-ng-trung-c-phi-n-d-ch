// core/changelog.ts — Lịch sử phiên bản app. Mỗi lần phát hành bản mới: thêm một mục lên ĐẦU danh sách
// (và tăng "version" trong package.json cho khớp). Mục đầu tiên là phiên bản hiện tại.

export interface Release {
  version: string;
  date: string; // ngày phát hành, dạng dd/mm/yyyy
  notes: string[];
}

export const CHANGELOG: Release[] = [
  {
    version: '4.13',
    date: '15/12/2026',
    notes: [
      'Dịch phần tô đen: chỉ dịch đúng chỗ đã tô, không còn dịch lan sang cả đoạn hay phần đứng trước',
    ],
  },
  {
    version: '4.12',
    date: '15/12/2026',
    notes: [
      'Thêm được key DeepSeek: trong Cài đặt chọn Loại = DeepSeek, dán key (sk-…). App dùng model nhanh deepseek-flash và tắt chế độ "suy nghĩ" để dịch nhanh',
      'Đang mở nghĩa từ hoặc khung dịch: chạm vào chỗ bất kỳ trên trang chỉ đóng nó để đọc tiếp, không còn tra nhầm chữ vừa chạm',
    ],
  },
  {
    version: '4.11',
    date: '14/12/2026',
    notes: [
      'Key OmniRoute quá 8 giây chưa trả chữ nào thì app tự chuyển sang key kế tiếp và cho key đó nghỉ 5 phút',
    ],
  },
  {
    version: '4.10',
    date: '08/12/2026',
    notes: [
      'Dịch câu/đoạn giữ đúng thứ tự họ tên nhân vật như bản gốc (林小雨 → Lâm Tiểu Vũ), không còn bị đảo kiểu phương Tây. Câu đã dịch sẽ được dịch lại',
    ],
  },
  {
    version: '4.9',
    date: '08/12/2026',
    notes: [
      'Dịch câu theo văn phong truyện dịch: tên người, danh xưng, kỹ năng, cảnh giới… giữ âm Hán Việt (天賦 = thiên phú, 馭鬼者 = Ngự Quỷ Giả), không còn bị dịch thuần Việt làm mất mạch truyện',
      'AI đọc thêm ngữ cảnh phía trước để dịch tên và thuật ngữ thống nhất. Các câu đã dịch trước đây sẽ được dịch lại theo cách mới',
    ],
  },
  {
    version: '4.8',
    date: '03/12/2026',
    notes: [
      'Key OmniRoute báo "không có model chạy được" (lỗi 404) thì app tạm bỏ qua key đó 10 phút và dịch thẳng bằng key kế tiếp, không còn mỗi lần dịch phải chờ OmniRoute báo lỗi trước',
    ],
  },
  {
    version: '4.7',
    date: '02/12/2026',
    notes: [
      'Key OmniRoute dịch nhanh hơn: chữ dịch hiện dần ngay khi AI viết (giống key Gemini), không phải chờ AI viết xong cả bản dịch',
      'Cài đặt → AI có dòng "Lần gọi AI gần nhất" cho biết key nào vừa trả lời',
    ],
  },
  {
    version: '4.6',
    date: '02/12/2026',
    notes: [
      'Thêm được key OmniRoute (cổng AI kiểu OpenAI): trong Cài đặt chọn Loại = OmniRoute, nhập địa chỉ server (https://…/v1), tên model và key. Key này xếp ưu tiên chung với key Gemini/Claude',
    ],
  },
  {
    version: '4.5',
    date: '26/11/2026',
    notes: [
      'Sửa âm Hán Việt: đổi sang bộ dữ liệu Hán Việt chuẩn (tổng hợp từ Thiều Chửu, Trần Văn Chánh…). Bản cũ lấy nhầm âm Nôm nên ra 你 "nể", 鏡 "kẻng", 馭 "ngựa"; giờ đúng là nễ, kính, ngự',
      'Chữ nhiều cách đọc chọn âm theo pinyin của từ: 快樂 = khoái lạc, 音樂 = âm nhạc; 銀行 = ngân hàng, 行動 = hành động',
      'Các từ đã lưu trước đây được tự sửa lại âm Hán Việt một lần khi mở app',
    ],
  },
  {
    version: '4.4',
    date: '22/11/2026',
    notes: [
      'Từ đã lưu có sao vàng nhỏ cạnh chữ Hán: trong bảng chi tiết, bong bóng tra từ và các từ tách nhỏ của cụm',
      'Bong bóng tra cụm: bấm thẳng vào một từ tách nhỏ là mở luôn chi tiết từ đó, không cần qua nút "Chi tiết"',
      'Bảng chi tiết: đổi sang từ khác (bấm từ nhỏ, nút ‹ ›, quay lại cụm) không còn bị kéo lên đầu, màn hình giữ nguyên chỗ đang đọc',
    ],
  },
  {
    version: '4.3',
    date: '21/11/2026',
    notes: [
      'Bảng tra từ chi tiết: nút "Nâng cao" và VI/EN chuyển lên một hàng riêng ở trên cùng. Chữ Hán và pinyin giờ nằm ngang hết bề rộng màn hình, thành ngữ dài không còn bị ép thành cột dọc',
    ],
  },
  {
    version: '4.2',
    date: '19/11/2026',
    notes: [
      'Sửa lỗi bấm giữ ở truyện tiếng Việt (và chữ không phải chữ Hán): giữ chỗ nào cũng tô nhầm chữ đầu đoạn. Giờ tô đúng vế câu chứa chữ dưới ngón tay',
      'Truyện tiếng Việt: bấm giữ tô cả vế câu (không chỉ một từ); số như 3,4 hay 3.500 không bị cắt đôi',
      'Bấm giữ trúng khe giữa hai dòng chữ cũng chọn được',
    ],
  },
  {
    version: '4.1',
    date: '19/11/2026',
    notes: [
      'Thêm nút Sao chép: ở thanh chọn chữ (giữa "Bỏ chọn" và "Dịch"), trong khung dịch (chép chữ Trung và chép bản dịch) và trong bảng tra từ chi tiết (chép từ/cụm đang xem)',
      'Bấm chép xong icon đổi thành dấu ✓ để biết đã chép',
    ],
  },
  {
    version: '4.0',
    date: '18/11/2026',
    notes: [
      'Trang đọc toàn màn hình: thanh trên cùng (mục lục, Aa) mặc định ẩn, chỉ hiện khi chạm vào chỗ trống ở giữa màn hình; chạm vào chữ, cuộn hay mở bảng dịch không làm nó hiện nữa',
      'Sửa lỗi chạm vào chữ gần mép trên làm cả trang bị dịch xuống: thanh trên cùng giờ nằm đè lên trang, ẩn/hiện không đẩy chữ',
    ],
  },
  {
    version: '3.9',
    date: '17/11/2026',
    notes: [
      'Bỏ hẳn "chạm mép để lật trang": chạm vào khoảng trống không còn làm trang tự trượt, chỉ cuộn bằng tay',
      'Thanh kéo nhanh dọc nhỏ gọn hơn (mảnh và ngắn hơn)',
      'Bấm giữ một chữ là tô sẵn cả câu chứa nó; câu được ngắt ở mọi dấu (chấm, phẩy, hai chấm, chấm phẩy, ngoặc kép 「」…), vẫn kéo 2 con trỏ để chỉnh được',
    ],
  },
  {
    version: '3.8',
    date: '17/11/2026',
    notes: [
      'Thanh kéo nhanh dọc ở mép phải trang đọc: đặt ngón tay lên nút vàng rồi kéo lên/xuống để chạy ngay tới chỗ muốn đọc trong chương (hiện số trang khi kéo), không phải vuốt từng màn hình',
    ],
  },
  {
    version: '3.7',
    date: '17/11/2026',
    notes: [
      'Giao diện tối mới "Đêm xanh": nền xanh đêm, điểm nhấn vàng kim (thư viện, sổ từ, cài đặt và trang đọc nền tối)',
      'Bìa truyện hiện đủ tên truyện viết dọc thay cho một chữ; truyện EPUB tải từ bản này trở đi sẽ dùng ảnh bìa có sẵn trong file',
    ],
  },
  {
    version: '3.6',
    date: '17/11/2026',
    notes: [
      'Tô chọn chữ bằng 2 con trỏ riêng của app: bấm giữ một chữ rồi kéo con trỏ. Không còn menu Copy/Share của Android và thanh tìm kiếm Google chen vào',
      'Nút / cử chỉ Quay lại của điện thoại lùi từng bước: bỏ vùng đang chọn hoặc đóng khung dịch, bảng tra từ → trang đọc → thư viện, không thoát app ngay',
      'Thêm nút "Bỏ chọn" cạnh nút "Dịch phần đã chọn"; chạm ra ngoài cũng bỏ chọn',
    ],
  },
  {
    version: '3.5',
    date: '17/11/2026',
    notes: [
      'Dịch nhanh hơn nhiều: khung dịch luôn dùng model nhanh nhất (Gemini Flash-Lite), AI chỉ viết bản dịch nên chữ hiện ra gần như ngay',
      'Khung dịch chỉ còn bản dịch tiếng Việt thuần (bỏ dòng Hán Việt, cụm và công tắc Nâng cao trong khung này)',
      'Tự chọn chữ để dịch: bấm giữ chữ trong truyện, kéo 2 con trỏ để tô đúng phần muốn dịch, rồi bấm nút "Dịch phần đã chọn" ở đáy màn hình',
    ],
  },
  {
    version: '3.4',
    date: '16/11/2026',
    notes: [
      'Bảng tra từ: dưới phần Từ điển có mục "Từ đồng nghĩa" — 3 từ gần nghĩa (kèm loại từ và nghĩa ngắn) theo đúng nghĩa trong câu',
      'Chạm một từ đồng nghĩa để tra riêng từ đó; có bong bóng ↩ quay lại từ gốc và nút ‹ › chuyển qua lại giữa 3 từ',
      'Từ đồng nghĩa chỉ hỏi AI một lần cho mỗi từ, lần sau hiện ngay',
    ],
  },
  {
    version: '3.3',
    date: '16/11/2026',
    notes: [
      'Bảng tra từ: khi tra riêng một chữ của từ ghép (vd 熄 trong 熄滅) hoặc một từ nhỏ của cụm, hai bên nút Lưu từ có nút ‹ › để chuyển sang chữ / từ nhỏ trước, sau — giống nút chuyển câu trong khung dịch câu',
      'Tra một chữ của từ ghép cũng có bong bóng ↩ quay lại cả từ ghép, kèm các chữ để bấm chọn',
    ],
  },
  {
    version: '3.2',
    date: '16/11/2026',
    notes: [
      'Khung dịch câu: thêm hàng bong bóng CỤM (vd 墜樓身亡) phía trên hàng bong bóng từng từ. Chạm bong bóng cụm để tra cả cụm, kèm các từ nhỏ bên dưới',
      'Cụm do AI tìm trong lúc dịch câu, cộng thêm các cụm đã tra trước đây có trong câu',
      'Bảng tra từ: khi bấm vào một từ nhỏ trong cụm (vd 墜樓), phía dưới có bong bóng ↩ cụm 墜樓身亡 để quay lại cả cụm, cùng các từ nhỏ khác để chuyển qua lại',
    ],
  },
  {
    version: '3.1.1',
    date: '15/11/2026',
    notes: [
      'Dịch câu / đoạn (Dịch tự động) nhanh hơn: chuyển sang Gemini 3.6 Flash ở mức suy nghĩ thấp nhất (minimal). Gemini 3.8 Flash không cho giảm xuống mức này nên phải nghĩ vài giây rồi mới bắt đầu dịch',
      'Tra từ và tạo thẻ Anki vẫn dùng Gemini 3.8 Flash như cũ',
    ],
  },
  {
    version: '3.1',
    date: '15/11/2026',
    notes: [
      'Bong bóng tra từ hiện loại từ trước nghĩa: N, V, ADJ, ADV, PRON, NUM, MW (lượng từ), PREP, CONJ, PART (trợ từ), INTJ',
      'Cụm thì ghi cụm danh từ / cụm động từ / cụm tính từ / thành ngữ; từng từ nhỏ trong cụm cũng có loại từ',
      'Loại từ hiện khi AI đã chọn nghĩa theo câu (nghĩa từ điển offline hiện tức thì chưa có loại từ)',
    ],
  },
  {
    version: '3.0',
    date: '15/11/2026',
    notes: [
      'Từ điển Trung–Việt offline (CVDICT, hơn 122.000 từ): chạm từ là có nghĩa tiếng Việt NGAY, không cần mạng, không chờ AI. AI vẫn chạy ngầm để chọn nghĩa đúng câu và nhận ra cụm, xong thì tự thay vào',
      'Bảng Chi tiết: nghĩa theo câu (AI) ở trên, các nghĩa của từ điển ở dưới',
      'Dịch câu / đoạn nhanh hơn: chữ hiện dần ngay khi AI đang viết thay vì chờ viết xong',
      'Dịch nâng cao (Gemini Pro) suy nghĩ ít lại nên trả lời nhanh hơn nhiều',
      'Dịch xong một câu thì app dịch sẵn câu kế tiếp, bấm › là có ngay',
      'Lần đầu mở bản này app tải lại dữ liệu từ điển (khoảng 6 MB)',
    ],
  },
  {
    version: '2.9.1',
    date: '15/11/2026',
    notes: [
      'Từ điển riêng tự lớn dần: từ / cụm nào AI đã giải nghĩa thì lưu luôn trên máy; lần sau chạm lại (ở bất kỳ câu nào) hiện ngay, không chờ AI, không tốn lượt API. Các từ đã tra từ bản cũ vẫn dùng được',
      'Cụm đã biết (vd 汗毛直立) gặp lại ở chỗ khác cũng nhận ra ngay, không cần hỏi AI',
      'Sửa lỗi cụm bị ghép dư phó từ (有點哭笑不得 -> 哭笑不得); chạm 有點 không còn bị hiện thành cả cụm',
      'Chạm vào phó từ (有點, 很, 都…) chỉ tra đúng từ đó, không ghép thành cụm',
      'Sửa lỗi bong bóng tra cụm dài: pinyin và Hán Việt bị bóp thành cột dọc từng chữ, giờ nằm trên một dòng riêng',
    ],
  },
  {
    version: '2.8',
    date: '15/11/2026',
    notes: [
      'Tra cụm từ (collocation): chạm vào một từ, nếu từ đó nằm trong cụm cố định/thành ngữ thì bong bóng hiện cả cụm (vd 汗毛直立 = lông tơ dựng đứng), bên dưới là từng từ nhỏ kèm nghĩa (汗毛 = lông tơ · 直立 = dựng đứng). Cả cụm được tô sáng trên trang',
      'Lưu từ khi đang xem cụm thì lưu cả cụm (vào Anki cũng cả cụm). Trong bảng Chi tiết, bấm một từ nhỏ để tra riêng từ đó',
      'Cụm chỉ nhận ra khi xem nghĩa Tiếng Việt (VI); xem Tiếng Anh vẫn tra đúng từ vừa chạm',
      'Bấm giữ để dịch câu không còn làm điện thoại rung',
    ],
  },
  {
    version: '2.7',
    date: '15/11/2026',
    notes: [
      'Tải được truyện file .txt (ngoài .epub): tự nhận bảng mã UTF-8, GBK/GB18030 (Giản thể), Big5 (Phồn thể), UTF-16',
      'File .txt tự chia chương theo dòng tiêu đề kiểu 第一章 / 第12回 / 楔子 / 番外 / Chapter 3; không có tiêu đề chương thì chia đều thành từng phần',
      'Truyện .txt Giản thể cũng tự chuyển sang Phồn thể như EPUB',
    ],
  },
  {
    version: '2.6',
    date: '15/11/2026',
    notes: [
      'Chuyển Giản thể → Phồn thể (chuẩn chữ Đài Loan, dữ liệu OpenCC, chạy trên máy, không tốn API): tải truyện Giản thể lên là tự chuyển; bật/tắt ở Cài đặt',
      'Truyện đã có trong Thư viện: bấm giữ truyện → "Chuyển sang Phồn thể". Vị trí đang đọc giữ nguyên',
      'Nhờ chuyển sang Phồn thể, truyện Giản thể giờ tra từ được (từ điển của app dùng chữ Phồn thể)',
    ],
  },
  {
    version: '2.5',
    date: '09/11/2026',
    notes: [
      'Sửa lỗi bản dịch dài tràn ra ngoài khung, đè lên nút "Dịch cả đoạn": khung dịch giờ cuộn được, các nút ‹ Dịch cả đoạn › luôn nằm ở đáy',
      'Dịch câu: mỗi vế ngăn bằng dấu phẩy (，) hoặc hai chấm (：) cũng tính là một câu; dấu 、 (liệt kê) không cắt',
    ],
  },
  {
    version: '2.4',
    date: '09/11/2026',
    notes: [
      'Thanh "Dịch tự động / Dịch nâng cao" đổi thành công tắc nhỏ "Nâng cao" ở góc trên (bong bóng tra từ, bảng tra từ, khung dịch), xa nút Lưu để khó bấm nhầm',
    ],
  },
  {
    version: '2.3',
    date: '09/11/2026',
    notes: [
      'Bong bóng tra từ và bảng tra từ đầy đủ có nút "Dịch tự động / Dịch nâng cao" (nghĩa từ/cụm từ bằng Gemini Flash hoặc Gemini Pro)',
      'Chạm vào giữa trang (kể cả chạm vào chữ) là hiện thanh tiêu đề có nút Aa; cuộn ngược lên một chút cũng hiện lại',
    ],
  },
  {
    version: '2.2',
    date: '09/11/2026',
    notes: [
      'Sửa tra từ chậm/treo: Gemini Flash được đặt mức suy nghĩ thấp nên nghĩa tiếng Việt về nhanh hơn nhiều',
      'Bong bóng tra từ hiện ngay nghĩa tiếng Anh trong lúc chờ nghĩa Việt; chờ quá 25 giây thì báo lỗi thay vì quay mãi',
      'Nút Aa: thêm "Gạch chân từ đã tra" Hiện / Ẩn và nút xóa gạch chân của các từ đã tra',
    ],
  },
  {
    version: '2.1',
    date: '09/11/2026',
    notes: [
      'Khung dịch câu/đoạn có nút "Dịch tự động" / "Dịch nâng cao" ngay trong khung, không cần vào Cài đặt',
      'Dịch tự động, tra từ và tạo thẻ dùng Gemini Flash (thay cho Flash-Lite); Dịch nâng cao dùng Gemini Pro',
      'Mỗi mức dịch có bộ nhớ riêng: chuyển sang Nâng cao là dịch lại, chuyển về Tự động vẫn còn bản cũ',
      'Key miễn phí hết lượt Pro không bị tạm nghỉ, vẫn dùng tiếp cho Dịch tự động',
    ],
  },
  {
    version: '2.0',
    date: '09/11/2026',
    notes: [
      'Logo mới: quyển sách mở, trang phải là bản dịch có từ tô vàng',
      'Thư viện: thẻ "Đọc tiếp" ghi số từ đã lưu từ truyện đó; chip lọc Tất cả / Đang đọc / Chưa đọc / Xong; bìa tự tạo đẹp hơn (chữ đầu tên truyện cỡ lớn, 6 màu)',
      'Trang đọc toàn màn hình: cuộn xuống tự ẩn thanh tiêu đề, chạm giữa trang để hiện/ẩn; chạm mép trái/phải để lật trang (tắt được trong Aa)',
      'Chạm một từ: hiện bong bóng nghĩa nhỏ ngay cạnh từ (Lưu, Nghe, Chi tiết) thay vì bảng che nửa màn hình',
      'Từ đã tra nhưng chưa lưu có gạch chân chấm; từ đã lưu vẫn tô vàng',
      'Cuối chương có thẻ tổng kết: các từ đã lưu trong chương, nút lớn sang chương sau',
      'Sổ từ: nhóm theo truyện, thẻ xuất Anki nằm ngay đầu kèm số thẻ đang chờ',
    ],
  },
  {
    version: '1.1',
    date: '08/11/2026',
    notes: [
      'Đầu mỗi chương có thêm nút Chương trước / Chương sau (cuối chương vẫn giữ)',
      'Tiêu đề chương bấm giữ để bôi đen, chép được',
      'Thanh tiến độ sát mép dưới trang đọc giống Moon Reader: pin + giờ, "Chương X (trang a/b)", % đã đọc cả cuốn',
      'Số phiên bản chỉ hiện ở các màn hình ngoài, không còn hiện trong trang đọc',
    ],
  },
  {
    version: '1.0',
    date: '08/11/2026',
    notes: [
      'Dịch câu: AI viết luôn dòng Hán Việt của cả câu, chọn đúng âm theo nghĩa (cùng một lần gọi với bản dịch)',
      'Số phiên bản hiện nhỏ ở góc dưới màn hình',
    ],
  },
  {
    version: '0.9',
    date: '08/11/2026',
    notes: [
      'Bấm giữ một chữ: tô sáng đúng câu đó và dịch ngay cả câu',
      'Khung dịch câu: từng từ trong câu (chạm để tra), pinyin và Hán Việt cả câu, nút câu trước / câu sau',
      'Nút "Dịch cả đoạn" trong khung dịch câu (thay cho chọn nhiều câu)',
    ],
  },
  {
    version: '0.8',
    date: '08/11/2026',
    notes: [
      'Thẻ Anki: câu ví dụ không còn kèm nghĩa tiếng Việt',
      'Phân biệt từ gần nghĩa: mỗi từ một dòng (thẻ cũ cũng được tách)',
      'Câu ví dụ do AI viết nâng lên trình độ B2 trở lên; câu đầu vẫn là câu gốc trong truyện',
    ],
  },
  {
    version: '0.7',
    date: '08/11/2026',
    notes: [
      'Xuất thẻ ra file .txt, import thẳng vào note type Cơ bản (Basic) của Anki',
      'Nút đưa cả lần xuất gần nhất về Chưa xuất để xuất lại',
      'Mục lục: chương chỉ có số được ghép tên phần; trang 目錄 bấm được',
      'Sửa khung chọn câu bị đè chữ khi câu dài',
      'Hiện phiên bản app trong Cài đặt',
    ],
  },
  {
    version: '0.6',
    date: '08/11/2026',
    notes: [
      'Chế độ AI: Tiết kiệm / Chất lượng cao',
      'Nhiều API key xếp theo thứ tự ưu tiên, hết lượt hoặc hết tiền thì tự chuyển key',
      'Bấm giữ đoạn để chọn từng câu muốn dịch',
      'Nhận key Gemini dạng mới (AQ.…)',
    ],
  },
  { version: '0.5', date: '08/11/2026', notes: ['Thêm Gemini làm nhà cung cấp AI (có gói miễn phí)', 'Báo rõ lỗi hết tiền nạp trước (402)'] },
  {
    version: '0.4',
    date: '08/11/2026',
    notes: ['Cài được lên màn hình chính điện thoại (PWA), dùng được khi không có mạng', 'Sửa không chọn được file EPUB trên Android'],
  },
  { version: '0.3', date: '08/11/2026', notes: ['Sổ từ: AI tạo nội dung thẻ, sửa thẻ, tạo lại', 'Xuất thẻ sang Anki (.apkg)'] },
  {
    version: '0.2',
    date: '07/11/2026',
    notes: ['Bấm giữ đoạn để dịch', 'Thanh chỉnh hiển thị: cỡ chữ, dòng, đoạn, lề, font, màu nền', 'Cắt chương EPUB theo mục lục'],
  },
  { version: '0.1', date: '07/11/2026', notes: ['Thư viện, đọc EPUB, chạm từ để tra pinyin, Hán Việt, nghĩa Việt/Anh, lưu từ'] },
];

export const APP_VERSION = CHANGELOG[0].version;
