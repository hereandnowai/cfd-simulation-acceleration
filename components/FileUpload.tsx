
import React, { useState, useCallback } from 'react';
import { useDropzone } from 'react-dropzone';
import { UploadCloud, File, XCircle } from 'lucide-react';

interface FileUploadProps {
  onFileChange: (file: File | null) => void;
}

const FileUpload: React.FC<FileUploadProps> = ({ onFileChange }) => {
  const [file, setFile] = useState<File | null>(null);

  const onDrop = useCallback((acceptedFiles: File[]) => {
    if (acceptedFiles && acceptedFiles.length > 0) {
      const selectedFile = acceptedFiles[0];
      setFile(selectedFile);
      onFileChange(selectedFile);
    }
  }, [onFileChange]);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: {
      'model/stl': ['.stl'],
      'model/obj': ['.obj'],
      'application/octet-stream': ['.mesh'],
    },
    maxFiles: 1,
  });

  const removeFile = (e: React.MouseEvent) => {
    e.stopPropagation();
    setFile(null);
    onFileChange(null);
  };

  return (
    <div>
        <h3 className="text-lg font-semibold text-white mb-2">Upload Geometry</h3>
        <div
        {...getRootProps()}
        className={`w-full p-6 border-2 border-dashed rounded-lg cursor-pointer transition-colors
            ${isDragActive ? 'border-primary bg-secondary' : 'border-secondary hover:border-primary/80'}
            text-center`}
        >
        <input {...getInputProps()} />
        {file ? (
            <div className="flex flex-col items-center justify-center h-24">
                <div className="flex items-center text-white">
                    <File className="w-8 h-8 mr-3 text-primary" />
                    <div>
                        <p className="font-semibold">{file.name}</p>
                        <p className="text-sm text-gray-400">{(file.size / 1024).toFixed(2)} KB</p>
                    </div>
                    <button onClick={removeFile} className="ml-4 text-gray-500 hover:text-red-500 transition-colors">
                        <XCircle size={20} />
                    </button>
                </div>
            </div>
        ) : (
            <div className="flex flex-col items-center justify-center h-24 text-gray-400">
            <UploadCloud className="w-10 h-10 mb-2" />
            {isDragActive ? (
                <p className="text-lg font-semibold text-primary">Drop the file here ...</p>
            ) : (
                <p className="text-lg">
                <span className="font-semibold text-primary">Click to upload</span> or drag and drop
                </p>
            )}
            <p className="text-sm">STL, OBJ, or MESH files</p>
            </div>
        )}
        </div>
    </div>
  );
};

export default FileUpload;
