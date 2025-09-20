import React from "react";

// 言語選択肢
const LANGUAGES = [
  { label: "英語", value: "en" },
  { label: "日本語", value: "ja" },
  { label: "中国語", value: "zh" },
  { label: "韓国語", value: "ko" },
];

interface LanguageSelectorProps {
  value: string;
  onChange: (lang: string) => void;
}

// 言語選択用のセレクトボックス
const LanguageSelector: React.FC<LanguageSelectorProps> = ({ value, onChange }) => (
  <div className="language-selector">
    <label htmlFor="target-language">翻訳先言語: </label>
    <select
      id="target-language"
      value={value}
      onChange={e => onChange(e.target.value)}
    >
      {LANGUAGES.map(lang => (
        <option key={lang.value} value={lang.value}>{lang.label}</option>
      ))}
    </select>
  </div>
);

export default LanguageSelector;
