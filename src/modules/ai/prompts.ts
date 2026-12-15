// modules/ai/prompts.ts — Toàn bộ prompt gửi cho AI nằm ở đây, để chỉnh nội dung không cần đụng code khác.

import { POS_CODES_PHRASE, POS_CODES_WORD } from '@/services/partOfSpeech';

/** Luật dịch kiểu "truyện dịch": tên riêng và thuật ngữ trong truyện giữ âm Hán Việt, phần còn lại dịch tự nhiên. */
const VI_STORY_RULES = `Dịch sang tiếng Việt theo văn phong truyện dịch (tiên hiệp, huyền huyễn, linh dị, đô thị…).
- GIỮ ÂM HÁN VIỆT, viết hoa từng chữ, cho: tên người, biệt danh, địa danh, tổ chức, môn phái, chức danh/danh xưng riêng của truyện
  (vd 馭鬼者 = Ngự Quỷ Giả), tên công pháp, kỹ năng, cảnh giới, pháp bảo, quái vật.
- Từ quen của truyện dịch cũng giữ Hán Việt (viết thường): 天賦 = thiên phú, 鬼 = quỷ, 靈異 = linh dị, 修煉 = tu luyện, 靈氣 = linh khí.
- Còn lại dịch tự nhiên, mượt, đúng giọng và xưng hô theo ngữ cảnh; không dịch word-by-word.
- Cùng một tên/thuật ngữ thì luôn dịch giống nhau.
- Họ tên giữ ĐÚNG thứ tự chữ như bản gốc, họ đứng trước, KHÔNG đảo kiểu phương Tây (vd 林小雨 = Lâm Tiểu Vũ, không phải Tiểu Vũ Lâm).`;

/** Dịch NHANH một câu / một đoạn người dùng tự tô chọn: chỉ bản dịch, prompt ngắn để AI trả lời sớm nhất. */
export function translateFastPrompt(text: string, target: 'vi' | 'en', context: string): string {
  if (target === 'en') {
    return `Translate into natural English in the style of web-novel translations; keep names and story terms consistent.
Keep Chinese name order exactly as in the original, surname first; never flip to Western order (林小雨 = Lin Xiaoyu).
Return ONLY the translation: no notes, no separate pinyin line, no bracketed explanations.
${context ? `Background only, NEVER translate or quote it: <context>${context}</context>\n` : ''}Translate ONLY the text inside <text>, nothing before or after it, even if it is a fragment:
<text>${text}</text>`;
  }
  return `${VI_STORY_RULES}
CHỈ trả về bản dịch: không ghi chú, không thêm dòng phiên âm/pinyin riêng, không ngoặc giải thích.
${context ? `Ngữ cảnh chỉ để hiểu xưng hô, TUYỆT ĐỐI không dịch, không nhắc lại: <context>${context}</context>\n` : ''}CHỈ dịch đúng phần nằm trong <text>, không dịch thêm câu trước hay sau, kể cả khi nó chỉ là một vế câu:
<text>${text}</text>`;
}

export interface CardPromptInput {
  word: string;
  sentence: string; // câu gốc trong truyện
  pinyin: string;
  english: string;
  hanviet: string;
}

/** Tạo nội dung mặt sau thẻ Anki theo mẫu thẻ của người dùng (deck zhongwenB1). */
export function cardContentPrompt(w: CardPromptInput): string {
  return `Bạn soạn thẻ từ vựng Anki cho người Việt học tiếng Trung PHỒN THỂ (Đài Loan).
Từ: ${w.word}
Câu gốc trong truyện: ${w.sentence || '(không có)'}
Dữ liệu từ điển (có thể thiếu hoặc chưa sát ngữ cảnh): pinyin "${w.pinyin}", Hán Việt "${w.hanviet}", nghĩa Anh "${w.english}"

Yêu cầu:
- Chọn nghĩa đúng theo câu gốc.
- Mọi câu tiếng Trung viết bằng chữ PHỒN THỂ, tự nhiên, mỗi câu đều chứa đúng từ "${w.word}".
- "examples": 2–3 câu ví dụ trình độ B2 TRỞ LÊN (TOCFL Band C, HSK 5–6): ngữ cảnh đời sống hoặc báo chí thật,
  có cấu trúc câu phức (liên từ, mệnh đề phụ, thành ngữ…) và từ vựng nâng cao. KHÔNG viết câu ngắn, đơn giản kiểu sơ cấp.
  Chỉ viết câu tiếng Trung, KHÔNG kèm bản dịch.
- "patterns": 1–3 cấu trúc hay đi kèm, dạng "${w.word} + ..." kèm nghĩa Việt ngắn.
- "comparison": phân biệt với 1 từ gần nghĩa hay nhầm. Mảng, MỖI TỪ MỘT PHẦN TỬ, ví dụ ["稱呼 (trang trọng, cách xưng hô)", "叫 (gọi thông thường)"]. Không có từ nào hay nhầm thì để [].

Trả về DUY NHẤT một JSON, không giải thích:
{"pinyin": "pinyin có dấu thanh, các âm tiết cách nhau bằng dấu cách",
 "hanviet": "âm Hán Việt từng chữ, viết thường",
 "vietnamese": "nghĩa tiếng Việt ngắn gọn, các nghĩa cách nhau bằng dấu ;",
 "english": "nghĩa tiếng Anh ngắn gọn",
 "partOfSpeech": "từ loại bằng tiếng Việt",
 "examples": ["câu ví dụ B2+", "..."],
 "patterns": ["..."],
 "comparison": ["từ A (giải thích)", "từ B (giải thích)"]}`;
}

/**
 * Giải nghĩa MỘT từ vừa chạm, đồng thời nhận ra cụm cố định (collocation) chứa từ đó trong câu.
 * exact = true: người dùng chủ ý tra đúng từ này (bấm từ nhỏ trong cụm) nên KHÔNG mở rộng thành cụm.
 */
export function vietMeaningPrompt(word: string, sentence: string, englishHint: string, exact = false): string {
  const phraseRule = exact
    ? `Chỉ giải nghĩa đúng "${word}", KHÔNG mở rộng thành cụm: "phrase" = "${word}", "parts" = [].`
    : `1) Tìm cụm: trong câu trên, "${word}" có nằm trong một CỤM CỐ ĐỊNH (collocation) không? Gồm thành ngữ, cụm 4 chữ,
   cụm động từ + tân ngữ quen dùng, cụm hay đi liền nhau mà nghĩa của cả cụm khác hoặc tự nhiên hơn nghĩa cộng từng từ
   (ví dụ 汗毛直立, 頭皮發麻, 哭笑不得, 騙吃騙喝). Nếu có: "phrase" = cả cụm, PHẢI là chuỗi chữ liền nhau y hệt trong câu và
   chứa "${word}". Nếu không: "phrase" = "${word}". Không mở rộng thành cả mệnh đề hay cả câu.
   KHÔNG ghép phó từ mức độ / hư từ vào cụm (有點, 很, 非常, 都, 也, 了, 的, 得…): 有點哭笑不得 → cụm là 哭笑不得.
   Bản thân "${word}" đã là thành ngữ / cụm 4 chữ thì giữ nguyên "${word}". Đa số từ KHÔNG nằm trong cụm nào: khi phân vân, chọn "${word}".
2) "meaning" = nghĩa của "phrase" (cả cụm) theo ngữ cảnh.
3) "parts": nếu "phrase" gồm từ 2 từ nhỏ trở lên thì liệt kê từng từ nhỏ theo thứ tự, ghép lại PHẢI đúng bằng "phrase",
   mỗi từ kèm loại từ ("pos", một mã: ${POS_CODES_WORD}) và nghĩa ngắn (tối đa 6 từ).
   Ví dụ 汗毛直立 → [{"text":"汗毛","pos":"N","meaning":"lông tơ"},{"text":"直立","pos":"V","meaning":"dựng đứng"}].
   Nếu "phrase" chỉ là một từ: "parts" = [].`;
  return `Bạn là từ điển Trung–Việt cho người Việt học tiếng Trung phồn thể.
Từ người học vừa chạm: ${word}
Câu chứa từ (để chọn đúng nghĩa theo ngữ cảnh): ${sentence}
Gợi ý nghĩa tiếng Anh của riêng "${word}" từ CC-CEDICT: ${englishHint || '(không có)'}

${phraseRule}

Trả về DUY NHẤT một JSON, không giải thích thêm:
{"phrase": "cụm (hoặc chính từ nếu không có cụm)",
 "pinyin": "pinyin có dấu thanh của phrase, các âm tiết cách nhau bằng dấu cách",
 "meaning": "nghĩa tiếng Việt ngắn gọn của phrase, đúng ngữ cảnh câu trên, tối đa 15 từ",
 "partOfSpeech": "loại từ của phrase theo nghĩa trong câu. phrase là MỘT từ: đúng một mã trong ${POS_CODES_WORD}. phrase là cụm nhiều từ: một trong ${POS_CODES_PHRASE}",
 "hanviet": "âm Hán Việt của từng chữ trong phrase, cách nhau bằng dấu cách, viết thường",
 "parts": [{"text": "từ nhỏ", "pos": "mã loại từ", "meaning": "nghĩa ngắn"}]}`;
}

/** 3 từ đồng nghĩa / gần nghĩa của một từ (hoặc cụm), theo đúng nghĩa đang dùng trong câu. */
export function synonymsPrompt(word: string, meaning: string, sentence: string): string {
  return `Bạn là từ điển Trung–Việt cho người Việt học tiếng Trung phồn thể (trình độ khoảng HSK4–5).
Từ: ${word}
Nghĩa đang dùng: ${meaning || '(theo câu)'}
Câu chứa từ: ${sentence}

Liệt kê đúng 3 từ ĐỒNG NGHĨA hoặc GẦN NGHĨA với "${word}" theo nghĩa trên, viết bằng chữ PHỒN THỂ, hay gặp trong truyện,
ưu tiên từ thông dụng trước. Không lặp lại chính "${word}", không đưa từ trái nghĩa.
Mỗi từ kèm loại từ ("pos", một mã: ${POS_CODES_WORD}; nếu là cụm nhiều từ dùng một trong ${POS_CODES_PHRASE})
và nghĩa tiếng Việt ngắn (tối đa 6 từ).
Trả về DUY NHẤT một JSON, không giải thích thêm:
[{"text": "từ", "pos": "mã", "meaning": "nghĩa ngắn"}]`;
}
