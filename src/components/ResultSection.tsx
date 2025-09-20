import React from "react";
import type { TranslateMenuResponse } from "../api";

interface ResultSectionProps {
  result: TranslateMenuResponse;
  imageUrl?: string;
}

// 画像と翻訳テキストをまとめて表示する共通セクション
const ResultSection: React.FC<ResultSectionProps> = ({ result, imageUrl }) => (
  <div className="result-section">
    {/* {imageUrl && (
      <div style={{ marginBottom: 16 }}>
        <img src={imageUrl} alt="翻訳結果画像" style={{ maxWidth: 400, border: "1px solid #ddd" }} />
      </div>
    )} */}
    <h2>翻訳結果</h2>
    <pre style={{whiteSpace: "pre-wrap"}}>{result.translated_text}</pre>
  </div>
);

export default ResultSection;
