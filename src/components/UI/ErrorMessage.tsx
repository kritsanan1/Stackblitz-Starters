
import React from 'react';
import { AlertCircle } from 'lucide-react';

interface ErrorMessageProps {
  message: string;
  onRetry?: () => void;
}

const ErrorMessage: React.FC<ErrorMessageProps> = ({ message, onRetry }) => {
  return (
    <div className="flex flex-col items-center justify-center p-8 text-center">
      <AlertCircle className="w-12 h-12 text-red-500 mb-4" />
      <h3 className="text-lg font-semibold text-gray-900 mb-2 font-thai">
        เกิดข้อผิดพลาด
      </h3>
      <p className="text-gray-600 mb-4 font-thai">{message}</p>
      {onRetry && (
        <button
          onClick={onRetry}
          className="btn-primary font-thai"
          type="button"
        >
          ลองใหม่อีกครั้ง
        </button>
      )}
    </div>
  );
};

export default ErrorMessage;
