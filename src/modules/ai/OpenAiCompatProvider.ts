// modules/ai/OpenAiCompatProvider.ts — Gọi một cổng AI kiểu OpenAI (OmniRoute, OpenRouter...)
// bằng địa chỉ server + key + tên model người dùng tự nhập. Mọi mức (quick/fast/best) dùng chung một model.
// Gọi dạng stream: chữ dịch hiện dần ngay khi AI viết, giống key Gemini.

import { AiKeyError, type AiProvider, type CompleteOptions } from './AiProvider';

/** Quá thời gian này mà chưa có chữ nào thì chuyển sang key kế tiếp. */
const FIRST_TEXT_MS = 8_000;

export class OpenAiCompatProvider implements AiProvider {
  constructor(
    private key: string,
    private baseUrl: string,
    private model: string,
    readonly label = 'OmniRoute',
    private extraBody: Record<string, unknown> = {},
  ) {}

  async isAvailable(): Promise<boolean> {
    return !!(this.key.trim() && this.baseUrl.trim() && this.model.trim());
  }

  async complete(prompt: string, opts: CompleteOptions = {}): Promise<string> {
    const slow = new AbortController();
    const timer = setTimeout(() => slow.abort(), FIRST_TEXT_MS);
    const cancel = () => slow.abort();
    if (opts.signal?.aborted) cancel();
    opts.signal?.addEventListener('abort', cancel);
    const onText = (text: string) => {
      if (text) clearTimeout(timer);
      opts.onText?.(text);
    };
    try {
      return await this.request(prompt, { ...opts, signal: slow.signal, onText });
    } catch (err) {
      // Người dùng tự hủy thì giữ nguyên lỗi; còn lại là do quá giờ: cho key nghỉ 5 phút
      if (slow.signal.aborted && !opts.signal?.aborted) throw new AiKeyError('trả lời quá chậm', 5 * 60_000);
      throw err;
    } finally {
      clearTimeout(timer);
      opts.signal?.removeEventListener('abort', cancel);
    }
  }

  private async request(prompt: string, opts: CompleteOptions): Promise<string> {
    const url = `${this.baseUrl.trim().replace(/\/+$/, '')}/chat/completions`;
    let res: Response;
    try {
      res = await fetch(url, {
        method: 'POST',
        signal: opts.signal,
        headers: { 'content-type': 'application/json', authorization: `Bearer ${this.key.trim()}` },
        body: JSON.stringify({ ...this.extraBody, model: this.model.trim(), stream: true, messages: [{ role: 'user', content: prompt }] }),
      });
    } catch (err) {
      if ((err as Error).name === 'AbortError') throw err;
      // Server tắt / sai địa chỉ / chặn CORS: bỏ qua key này cho yêu cầu hiện tại, thử key kế tiếp
      throw new AiKeyError('không kết nối được server', 0);
    }
    if (!res.ok) {
      if (res.status === 401 || res.status === 403) throw new AiKeyError('key không đúng', 24 * 3600_000);
      if (res.status === 402) throw new AiKeyError('hết tiền nạp', 30 * 60_000);
      if (res.status === 429) throw new AiKeyError('hết lượt (429)');
      if (res.status >= 500) throw new AiKeyError(`server lỗi ${res.status}`, 60_000);
      // 404: model/combo không có hoặc chưa có nhà cung cấp nào chạy được — lỗi kéo dài, nghỉ 10 phút để khỏi gọi thử mỗi lần dịch
      if (res.status === 404) throw new AiKeyError('không có model chạy được (404)', 10 * 60_000);
      // Sai tên model / sai đường dẫn: bỏ qua key này cho yêu cầu hiện tại, thử key kế tiếp
      throw new AiKeyError(`lỗi ${res.status} (xem lại địa chỉ server, tên model)`, 0);
    }
    // Server không hỗ trợ stream thì trả JSON thường
    const text = /event-stream/.test(res.headers.get('content-type') ?? '')
      ? await readStream(res, opts.onText)
      : ((await res.json()) as Chunk).choices?.[0]?.message?.content ?? '';
    if (!text) throw new AiKeyError('trả về rỗng', 0);
    return text;
  }
}

type Chunk = { choices?: { delta?: { content?: string | null }; message?: { content?: string | null } }[] };

/** Đọc stream kiểu OpenAI: mỗi dòng "data: {...}" có một mẩu chữ, kết thúc bằng "data: [DONE]". */
async function readStream(res: Response, onText?: (textSoFar: string) => void): Promise<string> {
  const reader = res.body!.getReader();
  const decoder = new TextDecoder();
  let buf = '';
  let text = '';
  const take = (line: string) => {
    if (!line.startsWith('data:')) return false;
    try {
      const piece = (JSON.parse(line.slice(5).trim()) as Chunk).choices?.[0]?.delta?.content;
      if (piece) { text += piece; return true; }
    } catch { /* "[DONE]" hoặc dòng hỏng */ }
    return false;
  };
  for (;;) {
    const { done, value } = await reader.read();
    if (done) break;
    buf += decoder.decode(value, { stream: true });
    const lines = buf.split('\n');
    buf = lines.pop() ?? '';
    if (lines.map(take).some(Boolean)) onText?.(text);
  }
  take(buf);
  onText?.(text);
  return text;
}
