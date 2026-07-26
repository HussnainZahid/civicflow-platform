"use client";

import { useState } from "react";
import { Upload, Camera, MapPin, X, Info } from "lucide-react";
import { cn } from "@/lib/utils";

interface ImageUploadProps {
  onImageSelect?: (file: File) => void;
  className?: string;
}

export function ImageUpload({ onImageSelect, className }: ImageUploadProps) {
  const [preview, setPreview] = useState<string | null>(null);
  const [fileName, setFileName] = useState<string>("");

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setFileName(file.name);
      const reader = new FileReader();
      reader.onloadend = () => {
        setPreview(reader.result as string);
      };
      reader.readAsDataURL(file);
      onImageSelect?.(file);
    }
  };

  const removeImage = () => {
    setPreview(null);
    setFileName("");
  };

  return (
    <div className={cn("space-y-3", className)}>
      {/* Info banner */}
      <div className="flex items-start gap-3 bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-lg p-3">
        <Info className="w-5 h-5 text-blue-600 dark:text-blue-400 shrink-0 mt-0.5" />
        <div>
          <p className="text-sm font-medium text-blue-800 dark:text-blue-300">
            GPS-Tagged Photo Required
          </p>
          <p className="text-xs text-blue-600 dark:text-blue-400 mt-0.5">
            Please ensure your camera has location services enabled. The image should contain GPS metadata for accurate issue location.
          </p>
        </div>
      </div>

      {/* Upload area */}
      {preview ? (
        <div className="relative rounded-xl overflow-hidden border-2 border-gray-200 dark:border-gray-700">
          <img
            src={preview}
            alt="Preview"
            className="w-full h-48 object-cover"
          />
          <button
            onClick={removeImage}
            className="absolute top-2 right-2 p-1.5 bg-red-500 text-white rounded-lg hover:bg-red-600 transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
          <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/60 to-transparent p-3">
            <p className="text-white text-xs truncate">{fileName}</p>
          </div>
        </div>
      ) : (
        <label className="flex flex-col items-center justify-center w-full h-48 border-2 border-dashed border-gray-300 dark:border-gray-700 rounded-xl cursor-pointer hover:border-primary-400 dark:hover:border-primary-600 hover:bg-primary-50/50 dark:hover:bg-primary-900/10 transition-all">
          <div className="flex flex-col items-center">
            <div className="w-12 h-12 bg-primary-100 dark:bg-primary-900/30 rounded-full flex items-center justify-center mb-3">
              <Camera className="w-6 h-6 text-primary-600 dark:text-primary-400" />
            </div>
            <p className="text-sm font-medium text-gray-700 dark:text-gray-300">
              Click to upload photo
            </p>
            <p className="text-xs text-gray-500 mt-1">
              JPG, PNG up to 10MB
            </p>
            <div className="flex items-center gap-1 mt-2 text-xs text-primary-600 dark:text-primary-400">
              <MapPin className="w-3 h-3" />
              <span>GPS metadata will be extracted</span>
            </div>
          </div>
          <input
            type="file"
            accept="image/*"
            onChange={handleFileChange}
            className="hidden"
          />
        </label>
      )}
    </div>
  );
}