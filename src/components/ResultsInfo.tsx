// components/ResultsInfo.tsx - Results information banner
// Shows what feature the current results are for
// Displayed above the output tabs

import React from 'react';
// Import Ant Design components
import { Alert, Typography } from 'antd';
// Import component-specific styles
import './ResultsInfo.css';

// Destructure Typography components
const { Text } = Typography;

// =============================================================================
// COMPONENT PROPS INTERFACE
// =============================================================================

/**
 * Props for the ResultsInfo component
 */
interface ResultsInfoProps {
  // Feature description to display
  featureDescription: string;
  // Maximum characters to show before truncating
  maxLength?: number;
}

// =============================================================================
// RESULTS INFO COMPONENT
// =============================================================================

/**
 * ResultsInfo component displays info about current results
 * Shows truncated feature description
 * 
 * @param props.featureDescription - The feature description text
 * @param props.maxLength - Max chars before truncating (default 100)
 */
const ResultsInfo: React.FC<ResultsInfoProps> = ({ 
  featureDescription, 
  maxLength = 100 
}) => {
  // Truncate text if needed
  const displayText = featureDescription.length > maxLength
    ? `${featureDescription.substring(0, maxLength)}...`
    : featureDescription;

  return (
    // Wrapper class for scoped styling
    <div className="results-info-wrapper">
      <Alert
        message={
          <Text strong className="results-info-text">
            Results for: {displayText}
          </Text>
        }
        type="info"
        className="results-info-alert"
      />
    </div>
  );
};

// Export the component
export default ResultsInfo;
