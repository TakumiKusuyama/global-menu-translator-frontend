import { API_BASE_URL } from "./config/apiConfig";

// APIレスポンス型
export interface TranslateMenuResponse {
  source_text: string;
  source_language: string;
  target_language: string;
  translated_text: string;
}

// targetLanguage: 送信先APIのtarget_language引数（例: "en", "ja" など）
export async function uploadImageAndTranslate(
  file: File,
  targetLanguage: string = "en"
): Promise<TranslateMenuResponse> {
  const formData = new FormData();
  formData.append("file", file); // API側の引数名に合わせる
  formData.append("target_language", targetLanguage); // 言語指定

  // バックエンドのAPIエンドポイントに合わせてURLを設定（環境依存）
  const res = await fetch(`${API_BASE_URL}/translate_menu`, {
    method: "POST",
    body: formData,
  });

  if (!res.ok) throw new Error("API error");
  // レスポンスをJSONで返す
  return await res.json();
}