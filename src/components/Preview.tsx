import React from "react";

interface Props {
  imageUrl: string;
}

const Preview: React.FC<Props> = ({ imageUrl }) => (
  <div className="preview">
    <h3>プレビュー</h3>
    <img src={imageUrl} alt="プレビュー" style={{ maxWidth: 320 }} />
  </div>
);

export default Preview;