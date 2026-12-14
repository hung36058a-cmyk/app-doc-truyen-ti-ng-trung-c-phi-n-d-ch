// core/types.ts — Kiểu dữ liệu dùng chung giữa các module. Không chứa logic.

/** Một chương truyện đã được tách thành các đoạn văn thuần (không HTML). */
export interface Chapter {
  id: string;
  title: string;
  paragraphs: string[];
}

/** Một mục trong mục lục, trỏ tới chỉ số chương. */
export interface TocItem {
  title: string;
  chapterIndex: number;
}

/** Truyện đã phân tích xong, sẵn sàng lưu và hiển thị. */
export interface Book {
  id: string;
  title: string;
  author: string;
  chapters: Chapter[];
  toc: TocItem[];
  addedAt: number;
  cover?: string; // ảnh bìa lấy từ file EPUB (data URL đã thu nhỏ); không có thì app tự vẽ bìa
}

/** Thông tin rút gọn để hiện ở Thư viện (không kèm nội dung chương). */
export interface BookSummary {
  id: string;
  title: string;
  author: string;
  chapterCount: number;
  addedAt: number;
  cover?: string;
}

/** Vị trí đang đọc của một truyện. */
export interface ReadingProgress {
  bookId: string;
  chapterIndex: number;
  paragraphIndex: number;
  updatedAt: number;
}

/** Một cách đọc của từ trong từ điển (một từ có thể có nhiều cách đọc). */
export interface DictSense {
  pinyin: string; // dạng có dấu thanh, ví dụ "chēng hu"
  english: string[];
  vietnamese: string[]; // nghĩa tiếng Việt từ CVDICT (offline); rỗng nếu không có
}

/** Kết quả tra từ điển offline. */
export interface DictEntry {
  word: string;
  senses: DictSense[];
  hanviet: string; // "xưng hô"; chữ không có dữ liệu được ghi là "?"
}

/** Một từ nhỏ nằm trong cụm (collocation), ví dụ 汗毛 trong 汗毛直立. */
export interface PhrasePart {
  text: string;
  meaning: string;
  pos?: string; // loại từ (N, V, ADJ…), không có ở các cụm đã lưu từ bản cũ
}

/** Nghĩa tiếng Việt do AI tạo, được lưu cache. */
export interface VietMeaning {
  meaning: string; // nghĩa tiếng Việt ngắn gọn (của cả cụm nếu có cụm)
  partOfSpeech: string; // từ loại bằng tiếng Việt
  hanviet?: string; // âm Hán Việt AI bổ sung khi từ điển thiếu (của cả cụm nếu có cụm)
  phrase?: string; // cụm chứa từ vừa chạm (vd 汗毛直立); không có hoặc bằng chính từ = không có cụm
  pinyin?: string; // pinyin của cả cụm, dùng khi từ điển offline không có cụm đó
  parts?: PhrasePart[]; // các từ nhỏ ghép nên cụm, theo thứ tự (rỗng nếu không có cụm)
  synonyms?: PhrasePart[]; // chỉ có ở mục cache "syn|…": 3 từ đồng nghĩa / gần nghĩa, kèm loại từ và nghĩa ngắn
}

/** Một đơn vị sau khi tách từ. isWord = false cho dấu câu, khoảng trắng, chữ Latin. */
export interface Token {
  text: string;
  isWord: boolean;
}

/** Nội dung mặt sau thẻ Anki (AI tạo, người dùng sửa được). Theo mẫu thẻ của người dùng. */
export interface CardContent {
  pinyin: string;
  hanviet: string;
  vietnamese: string; // nghĩa tiếng Việt
  english: string; // nghĩa tiếng Anh
  partOfSpeech: string; // từ loại
  sentenceVi: string; // bản dịch câu gốc trong truyện
  examples: { zh: string; vi: string }[]; // 2–3 câu ví dụ AI tạo
  patterns: string[]; // cấu trúc thường đi kèm
  comparison: string; // phân biệt với từ gần nghĩa
  generatedAt: number;
  edited?: boolean; // người dùng đã sửa tay
}

/** Từ người dùng đã lưu. */
export interface SavedWord {
  word: string; // khóa chính
  pinyin: string;
  hanviet: string;
  english: string;
  vietnamese: string;
  sentence: string; // câu gốc trong truyện
  bookId: string;
  bookTitle: string;
  chapterIndex: number;
  savedAt: number;
  exported: boolean;
  exportedAt?: number;
  card?: CardContent; // chưa có = AI chưa tạo
}

export type MeaningLang = 'vi' | 'en';
export type ThemeMode = 'system' | 'light' | 'dark';

export type ReaderFont = 'serif' | 'sans';
export type ReaderPaper = 'auto' | 'white' | 'ivory' | 'dark';

/** Cách hiển thị chữ ở trang đọc (chỉnh bằng thanh chỉnh nhanh). */
export interface ReaderDisplay {
  fontSize: number; // px
  lineHeight: number; // bội số cỡ chữ
  paraSpacing: number; // em
  margin: number; // px, lề trái/phải
  font: ReaderFont;
  paper: ReaderPaper; // 'auto' = theo giao diện sáng/tối của app
  showLooked: boolean; // gạch chân chấm dưới các từ đã tra
}

export type AiKeyProvider = 'gemini' | 'claude' | 'omni' | 'deepseek';
export const PROVIDER_NAMES: Record<AiKeyProvider, string> = { gemini: 'Gemini', claude: 'Claude', omni: 'OmniRoute', deepseek: 'DeepSeek' };

/** Một API key người dùng nhập. Key đứng trước được dùng trước; hết lượt / hết tiền thì chuyển key sau. */
export interface AiKey {
  id: string;
  provider: AiKeyProvider;
  label: string; // tên tự đặt, ví dụ "Miễn phí", "Trả phí"
  key: string;
  baseUrl?: string; // chỉ cho 'omni': địa chỉ server kiểu OpenAI, ví dụ https://…/v1
  model?: string; // chỉ cho 'omni'
}

/** Mức dịch câu/đoạn, đổi ngay trong khung dịch: save = Dịch tự động (Gemini Flash), quality = Dịch nâng cao (Gemini Pro). */
export type AiMode = 'save' | 'quality';

export interface AppSettings {
  meaningLang: MeaningLang;
  theme: ThemeMode;
  aiKeys: AiKey[]; // API key riêng, xếp theo thứ tự ưu tiên (dùng khi app chạy ngoài claude.ai)
  aiMode: AiMode;
  reader: ReaderDisplay;
  ankiDeck: string; // tên deck khi xuất thẻ
  autoTraditional: boolean; // tải truyện Giản thể lên thì tự chuyển sang Phồn thể
}
