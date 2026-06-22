'use client';

import React, { useCallback } from 'react';
import { useDropzone } from 'react-dropzone';

interface FileInputContainerProps {
  onFileUpload: (file: File) => void;
  progress?: number | null;
  className?: string;
}

const FileInputContainer: React.FC<FileInputContainerProps> = ({
  onFileUpload,
  progress,
  className = '',
}) => {
  const onDrop = useCallback(
    (acceptedFiles: File[]) => {
      if (acceptedFiles.length > 0) {
        onFileUpload(acceptedFiles[0]);
      }
    },
    [onFileUpload]
  );

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    maxFiles: 1,
    maxSize: 10 * 1024 * 1024, // 10MB
    accept: {
      'application/pdf': ['.pdf'],
      'image/png': ['.png'],
      'image/jpeg': ['.jpg', '.jpeg'],
      'application/vnd.openxmlformats-officedocument.wordprocessingml.document': ['.docx'],
    },
  });

  return (
    <div className={className}>
      <div
        {...getRootProps()}
        className={`border-2 border-dashed rounded-2xl p-10 text-center cursor-pointer transition-all duration-300 ${
          isDragActive
            ? 'border-accent-blue bg-accent-blue/10 text-accent-blue shadow-glow-sm scale-[0.99]'
            : 'border-white/10 hover:border-accent-indigo/40 bg-primary-surface/40 hover:bg-primary-surface/60 text-slate-text'
        }`}
      >
        <input {...getInputProps()} />
        <div className="flex flex-col items-center justify-center space-y-3">
          <div className={`w-12 h-12 rounded-xl flex items-center justify-center text-2xl transition-transform ${isDragActive ? 'scale-110' : ''}`}>
            📤
          </div>
          {isDragActive ? (
            <p className="text-sm font-semibold text-accent-blue">Drop the file here...</p>
          ) : (
            <div>
              <p className="text-sm font-semibold text-white mb-1">
                Drag & drop your file here, or <span className="text-indigo-400 group-hover:text-indigo-300">browse</span>
              </p>
              <p className="text-xs text-slate-muted">
                PDF, PNG, JPG, or DOCX up to 10MB
              </p>
            </div>
          )}
        </div>
      </div>

      {progress !== null && progress !== undefined && (
        <div className="mt-5 space-y-2">
          <div className="w-full bg-white/[0.06] rounded-full h-2 overflow-hidden">
            <div
              className="bg-gradient-to-r from-accent-indigo to-accent-blue h-full rounded-full transition-all duration-300 shadow-glow-sm"
              style={{ width: `${progress}%` }}
            />
          </div>
          <p className="text-xs text-indigo-400 font-semibold text-center">{progress}% Uploaded</p>
        </div>
      )}
    </div>
  );
};

export default FileInputContainer;
