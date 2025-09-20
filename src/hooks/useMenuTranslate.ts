import { useState } from "react";
import { uploadImageAndTranslate } from "../api";
import type { TranslateMenuResponse } from "../api";

// メニュー翻訳の状態・ロジックをまとめたカスタムフック
export function useMenuTranslate() {
  // 選択された画像ファイル
  const [selectedImageFile, setSelectedImageFile] = useState<File | null>(null);
  // プレビュー用画像URL
  const [previewImageUrl, setPreviewImageUrl] = useState<string>("");
  // 翻訳後テキスト等のAPIレスポンス
  const [result, setResult] = useState<TranslateMenuResponse | null>(null);
  // ローディング状態
  const [isLoading, setIsLoading] = useState<boolean>(false);
  // エラーメッセージ
  const [errorMessage, setErrorMessage] = useState<string>("");
  // 選択中の翻訳先言語
  const [targetLanguage, setTargetLanguage] = useState<string>("en");

  // 画像が選択されたときの処理
  const handleImageSelected = (file: File) => {
    setSelectedImageFile(file);
    setPreviewImageUrl(URL.createObjectURL(file));
    setResult(null);
    setErrorMessage("");
  };

  // 「翻訳する」ボタン押下時の処理
  const handleTranslate = async () => {
    if (!selectedImageFile) return;
    setIsLoading(true);
    setErrorMessage("");
    setResult(null);
    try {
      const res = await uploadImageAndTranslate(selectedImageFile, targetLanguage);
      setResult(res);
    } catch (e) {
      setErrorMessage("翻訳に失敗しました。もう一度お試しください。");
    } finally {
      setIsLoading(false);
    }
  };

  return {
    selectedImageFile,
    setSelectedImageFile,
    previewImageUrl,
    setPreviewImageUrl,
    result,
    setResult,
    isLoading,
    setIsLoading,
    errorMessage,
    setErrorMessage,
    targetLanguage,
    setTargetLanguage,
    handleImageSelected,
    handleTranslate,
  };
}
