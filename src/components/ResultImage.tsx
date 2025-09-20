import React from "react";

interface Props {
  resultUrl: string;
}

const ResultImage: React.FC<Props> = ({ resultUrl }) => (
  <div className="result">
    <h3>翻訳結果</h3>
    <img src={resultUrl} alt="翻訳結果" style={{ maxWidth: 400, border: "1px solid #ddd" }} />
    <div>
      <a href={resultUrl} download="translated_menu.jpg">
        画像をダウンロード
      </a>
    </div>
  </div>
);

export default ResultImage;