import React from 'react';
import { Alert } from 'antd';
import './ErrorAlert.css';

interface ErrorAlertProps {
  error: string | null;
  onClose: () => void;
}

export const ErrorAlert: React.FC<ErrorAlertProps> = ({ error, onClose }) => {
  if (!error) {
    return null;
  }

  return (
    <div className="error-alert-wrapper-0">
      <Alert
        message="Generation Failed"
        description={error}
        type="error"
        showIcon
        closable
        onClose={onClose}
      />
    </div>
  );
};
