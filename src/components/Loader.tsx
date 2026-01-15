// components/Loader.tsx - Loading state indicator component
// Displays a spinner with optional message during AI generation
// Provides visual feedback that the app is working

import React from 'react';
// Import Spin component from Ant Design for the loading animation
import { Spin } from 'antd';
// Import the loading icon for custom spinner
import { LoadingOutlined } from '@ant-design/icons';
// Import types for props definition
import type { LoaderProps } from '../types/ai';
// Import component-specific styles
import './Loader.css';

// =============================================================================
// LOADER COMPONENT
// =============================================================================

/**
 * Loader component displays a centered loading indicator
 * Used during AI generation to show progress
 * 
 * @param props.isLoading - Controls visibility of the loader
 * @param props.message - Optional custom message (defaults to standard text)
 */
const Loader: React.FC<LoaderProps> = ({ 
  isLoading, 
  message = 'Generating test cases...'
}) => {
  // Don't render anything if not loading
  if (!isLoading) {
    return null;
  }

  // Custom loading icon with larger size for better visibility
  const antIcon = (
    <LoadingOutlined className="loader-icon" spin />
  );

  return (
    // Wrapper class for scoped styling
    <div className="loader-wrapper">
      {/* Container for centering */}
      <div className="loader-container">
        {/* Ant Design Spin component with custom indicator */}
        <Spin 
          indicator={antIcon}
          tip={message}
          size="large"
          className="loader-spin"
        >
          {/* Empty children required for tip to display */}
          <div className="loader-content" />
        </Spin>
      </div>
    </div>
  );
};

// Export the component
export default Loader;
