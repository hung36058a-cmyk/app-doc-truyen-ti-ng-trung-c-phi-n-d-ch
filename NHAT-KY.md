# Nhật ký (mới nhất ở trên, mỗi dòng 1 việc; giữ tối đa ~30 dòng, cũ hơn thì gộp)

- 15/12/2026 v4.13 — Dịch phần tô lan sang cả đoạn: AI dịch luôn ngữ cảnh gửi kèm. Prompt (prompts.ts) nay bọc <context>/<text>, dặn chỉ dịch <text>; PROMPT_REV fast4.
- 15/12/2026 v4.12 — Loại key DeepSeek (dùng lại OpenAiCompatProvider: api.deepseek.com, model deepseek-flash, thinking disabled vì mặc định bật mức cao). DeepSeek cho phép CORS. Chạm trang khi đang mở bong bóng/khung dịch → chỉ đóng (onClickCapture ReaderScreen).
- 14/12/2026 v4.11 — OmniRoute chậm: quá 8 giây (FIRST_TEXT_MS, OpenAiCompatProvider.ts) chưa có chữ thì chuyển key kế tiếp, nghỉ 5 phút.
- 08/12/2026 v4.10 — Prompt dịch dặn giữ thứ tự họ tên như bản gốc (AI hay đảo kiểu phương Tây); PROMPT_REV fast3. Ưu tiên dịch nhanh: người dùng tự đưa key OmniRoute model nhanh lên đầu trong Cài đặt (không sửa code).
- 08/12/2026 v4.9 — Prompt dịch câu (`translateFastPrompt` trong prompts.ts) đổi sang văn phong truyện dịch: giữ Hán Việt cho tên/thuật ngữ; ngữ cảnh 200 ký tự; cache key `fast2` (đổi prompt thì đổi PROMPT_REV).
- 03/12/2026 v4.8 — OmniRoute 404 ("Combo has no executable targets": nhà cung cấp trong OmniRoute đều lỗi 401) → key nghỉ 10 phút. Người dùng cần sửa key nhà cung cấp trong trang quản lý OmniRoute (Railway).
- 02/12/2026 v4.7 — OmniRoute gọi dạng stream (chữ hiện dần); Cài đặt hiện "Lần gọi AI gần nhất" (ProviderChain.lastUsed).
- 02/12/2026 v4.6 — Thêm loại key OmniRoute (cổng AI kiểu OpenAI: địa chỉ server + model + key), file `src/modules/ai/OpenAiCompatProvider.ts`. Server phải bật CORS và chạy https.
- 26/11/2026 v4.5 — Hán Việt chuẩn: thay Unihan (âm Nôm) bằng hanviet-pinyin-wordlist, chọn âm theo pinyin, tự sửa từ đã lưu. Thêm CLAUDE.md + nhật ký này.
- ≤22/11/2026 v4.4 trở về trước — xem `src/core/changelog.ts`.

## Việc còn treo
- Bảng thuật ngữ riêng cho từng truyện (người dùng tự thêm 天賦 = thiên phú…) — cần làm giao diện, chờ người dùng duyệt.
