// modules/ai/OpenAiCompatProvider.ts — Gọi một cổng AI kiểu OpenAI (OmniRoute, OpenRouter...)
// bằng địa chỉ server + key + tên model người dùng tự nhập. Mọi mức (quick/fast/best) dùng chung một model.

import { AiKeyError, type AiProvider, type CompleteOptions } from './AiProvider';

export class OpenAiCompatProvider implements AiProvider {
  constructor(
    private key: string,
    private baseUrl: string,
    private model: string,
    readonly label = 'OmniRoute',
  ) {}

  async isAvailable(): Promise<boolean> {
    return !!(this.key.trim() && this.baseUrl.trim() && this.model.trim());
  }

  async complete(prompt: string, opts: CompleteOptions = {}): Promise<string> {
    const url = `${this.baseUrl.trim().replace(/\/+$/, '')}/chat/completions`;
    let res: Response;
    try {
      res = await fetch(url, {
        method: 'POST',
        signal: opts.signal,
        headers: { 'content-type': 'application/json', authorization: `Bearer ${this.key.trim()}` },
        body: JSON.stringify({ model: this.model.trim(), messages: [{ role: 'user', content: prompt }] }),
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
      // Sai tên model / sai đường dẫn: bỏ qua key này cho yêu cầu hiện tại, thử key kế tiếp
      throw new AiKeyError(`lỗi ${res.status} (xem lại địa chỉ server, tên model)`, 0);
    }
    const data = (await res.json()) as { choices?: { message?: { content?: string } }[] };
    const text = data.choices?.[0]?.message?.content;
    if (!text) throw new AiKeyError('trả về rỗng', 0);
    return text;
  }
}
