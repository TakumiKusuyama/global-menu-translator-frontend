import React from "react";

// 汎用エラー表示コンポーネント
// message: 表示するエラーメッセージ
const ErrorMessage: React.FC<{ message: string }> = ({ message }) => (
  <div className="error">{message}</div>
);

export default ErrorMessage;
