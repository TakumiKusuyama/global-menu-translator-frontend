import React, { useRef } from "react";

interface Props {
  onImageSelected: (file: File) => void;
}

const ImageUploader: React.FC<Props> = ({ onImageSelected }) => {
  const inputRef = useRef<HTMLInputElement>(null);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      onImageSelected(e.target.files[0]);
    }
  };

  return (
    <div>
      <input
        ref={inputRef}
        type="file"
        accept="image/*"
        style={{ display: "none" }}
        onChange={handleChange}
      />
      <button onClick={() => inputRef.current?.click()}>画像を選択</button>
    </div>
  );
};

export default ImageUploader;