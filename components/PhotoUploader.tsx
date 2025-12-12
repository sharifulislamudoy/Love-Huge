import React, { useRef } from 'react';

interface PhotoUploaderProps {
  label: string;
  imagePreview: string | null;
  onImageSelect: (base64: string, preview: string) => void;
  id: string;
}

export const PhotoUploader: React.FC<PhotoUploaderProps> = ({ label, imagePreview, onImageSelect, id }) => {
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        const result = reader.result as string;
        onImageSelect(result, result);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleRemove = (e: React.MouseEvent) => {
    e.stopPropagation();
    onImageSelect("", "");
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  return (
    <div className="flex flex-col items-center w-full">
      <label htmlFor={id} className="block text-lg font-medium text-love-800 mb-2 font-serif">
        {label}
      </label>
      
      <div 
        className={`relative group w-full aspect-[3/4] max-w-xs border-2 border-dashed rounded-2xl flex flex-col items-center justify-center cursor-pointer transition-all duration-300 overflow-hidden bg-white shadow-sm hover:shadow-md
          ${imagePreview ? 'border-love-300' : 'border-love-200 hover:border-love-400 hover:bg-love-50'}`}
        onClick={() => fileInputRef.current?.click()}
      >
        <input 
          type="file" 
          id={id}
          ref={fileInputRef}
          className="hidden" 
          accept="image/*"
          onChange={handleFileChange}
        />

        {imagePreview ? (
          <>
            <img src={imagePreview} alt={label} className="w-full h-full object-cover" />
            <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
               <span className="text-white font-medium">Change Photo</span>
            </div>
            <button 
              onClick={handleRemove}
              className="absolute top-2 right-2 bg-white/90 text-love-600 p-1.5 rounded-full shadow-lg hover:bg-white transition-transform hover:scale-110"
              title="Remove photo"
            >
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor" className="w-4 h-4">
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </>
        ) : (
          <div className="flex flex-col items-center text-love-300 p-6 text-center">
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-12 h-12 mb-3">
              <path strokeLinecap="round" strokeLinejoin="round" d="M6.827 6.175A2.31 2.31 0 015.186 7.23c-.38.054-.757.112-1.134.175C2.999 7.58 2.25 8.507 2.25 9.574V18a2.25 2.25 0 002.25 2.25h15A2.25 2.25 0 0021.75 18V9.574c0-1.067-.75-1.994-1.802-2.169a47.865 47.865 0 00-1.134-.175 2.31 2.31 0 01-1.64-1.055l-.822-1.316a2.192 2.192 0 00-1.736-1.039 48.774 48.774 0 00-5.232 0 2.192 2.192 0 00-1.736 1.039l-.821 1.316z" />
              <path strokeLinecap="round" strokeLinejoin="round" d="M16.5 12.75a4.5 4.5 0 11-9 0 4.5 4.5 0 019 0zM18.75 10.5h.008v.008h-.008V10.5z" />
            </svg>
            <span className="text-sm font-medium">Click to upload</span>
            <span className="text-xs mt-1 text-love-200">JPG or PNG</span>
          </div>
        )}
      </div>
    </div>
  );
};