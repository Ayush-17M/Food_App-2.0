import { useRef, useState } from 'react';
import { FiCamera, FiX } from 'react-icons/fi';

// Fully frontend-only image upload: reads the file with FileReader and
// hands the caller a base64 data URL, which is what gets persisted to
// localStorage (no server, no file storage).
export default function ImageUpload({ label, initialPreview, rounded = false, onChange }) {
  const inputRef = useRef(null);
  const [preview, setPreview] = useState(initialPreview || null);

  const handleFile = (file) => {
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      setPreview(reader.result);
      onChange?.(reader.result);
    };
    reader.readAsDataURL(file);
  };

  return (
    <div>
      {label && <span className="label">{label}</span>}
      <div
        onClick={() => inputRef.current?.click()}
        className={`group relative flex cursor-pointer items-center justify-center overflow-hidden border-2 border-dashed border-char/15 bg-char/[0.03] transition hover:border-chili ${
          rounded ? 'h-28 w-28 rounded-full' : 'h-36 w-full rounded-2xl'
        }`}
      >
        {preview ? (
          <img src={preview} alt="preview" className="h-full w-full object-cover" />
        ) : (
          <div className="flex flex-col items-center gap-1 text-char/40">
            <FiCamera size={22} />
            <span className="text-xs font-medium">Upload image</span>
          </div>
        )}
        {preview && (
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              setPreview(null);
              onChange?.(null);
            }}
            className="absolute right-2 top-2 rounded-full bg-char/70 p-1 text-white opacity-0 transition group-hover:opacity-100"
          >
            <FiX size={14} />
          </button>
        )}
      </div>
      <input
        ref={inputRef}
        type="file"
        accept="image/*"
        className="hidden"
        onChange={(e) => handleFile(e.target.files?.[0])}
      />
    </div>
  );
}
