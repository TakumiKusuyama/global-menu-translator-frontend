import React from "react";
// 画像アップロード用コンポーネント
import ImageUploader from "./components/ImageUploader";
// アップロード画像のプレビュー表示用コンポーネント
import Preview from "./components/Preview";
// 翻訳後画像の表示用コンポーネント
// import ResultImage from "./components/ResultImage"; // 画像表示が必要な場合は有効化
// 汎用エラー表示コンポーネント
import ErrorMessage from "./components/ErrorMessage";
// 汎用ローディングインジケータ
import LoadingIndicator from "./components/LoadingIndicator";
// 画像アップロード＆翻訳API呼び出し関数
import { useMenuTranslate } from "./hooks/useMenuTranslate";
import ResultSection from "./components/ResultSection";
// 言語選択コンポーネント
import LanguageSelector from "./components/LanguageSelector";
import "./styles/app.css";




// アプリのメインコンポーネント
const App: React.FC = () => {
  // カスタムフックで状態・ロジックを管理
  const {
    selectedImageFile,
    previewImageUrl,
    result,
    isLoading,
    errorMessage,
    targetLanguage,
    setTargetLanguage,
    handleImageSelected,
    handleTranslate,
  } = useMenuTranslate();



  // UI構成:
  // 1. タイトル
  // 2. 画像アップローダー
  // 3. プレビュー
  // 4. 翻訳ボタン
  // 5. ローディングインジケータ
  // 6. エラー表示
  // 7. 結果画像
  return (
    <div className="app-container">
      <h1>メニュー翻訳アプリ</h1>
      {/* 画像アップロード */}
      <ImageUploader onImageSelected={handleImageSelected} />
      {/* プレビュー表示 */}
      {previewImageUrl && <Preview imageUrl={previewImageUrl} />}
      {/* 言語選択UI（画像選択時のみ表示） */}
      {selectedImageFile && (
        <>
          <LanguageSelector value={targetLanguage} onChange={setTargetLanguage} />
          <button className="translate-btn" onClick={handleTranslate} disabled={isLoading}>
            翻訳する
          </button>
        </>
      )}
      {/* ローディングインジケータ */}
      {isLoading && <LoadingIndicator />}
      {/* エラー表示 */}
      {errorMessage && <ErrorMessage message={errorMessage} />}
      {/* 翻訳結果（画像＋テキスト）表示 */}
      {result && (
        <ResultSection result={result} imageUrl={previewImageUrl} />
      )}
    </div>
  );
};


// 今後の改善案：
// - APIエラーの詳細表示
// - 画像サイズや形式のバリデーション
// - 多言語対応
// - UI/UXの向上（ローディングインジケータや進捗バーなど）
// - アクセシビリティ対応
// - 型定義の強化

export default App;