import React, { useState } from 'react';
import { Tabs, Card, Button, Typography, Empty, message, List } from 'antd';
import { CopyOutlined, CheckOutlined } from '@ant-design/icons';
import type { OutputTabsProps } from '../types/ai';
import './OutputTabs.css';

const { Title, Text, Paragraph } = Typography;

interface TestCaseListProps {
  testCases: string[];
  copyTitle: string;
}

const TestCaseList: React.FC<TestCaseListProps> = ({ testCases, copyTitle }) => {
  // Track if copy was just performed for button feedback
  const [copied, setCopied] = useState(false);

  /**
   * Copies all test cases to clipboard
   * Uses modern Clipboard API for security
   */
  const handleCopy = async (): Promise<void> => {
    // Join test cases with bullet points for formatted copying
    const textToCopy = testCases
      .map((tc) => `• ${tc}`)
      .join('\n');

    try {
      // Use modern Clipboard API
      await navigator.clipboard.writeText(textToCopy);
      
      // Show success message using Ant Design message component
      message.success(`${copyTitle} copied to clipboard!`);
      
      // Set copied state for button feedback
      setCopied(true);
      
      // Reset copied state after 2 seconds
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Handle clipboard errors
      message.error('Failed to copy. Please try again.');
    }
  };

  // Show empty state if no test cases
  if (testCases.length === 0) {
    return (
      <div className="test-case-list-empty">
        <Empty
          description="No test cases generated for this section"
          image={Empty.PRESENTED_IMAGE_SIMPLE}
        />
      </div>
    );
  }

  return (
    <div className="test-case-list-wrapper">
      {/* Copy button positioned at top right */}
      <div className="test-case-list-header">
        <Button
          type="default"
          icon={copied ? <CheckOutlined /> : <CopyOutlined />}
          onClick={handleCopy}
          className={`test-case-copy-btn ${copied ? 'copied' : ''}`}
        >
          {copied ? 'Copied!' : 'Copy All'}
        </Button>
      </div>

      {/* List of test cases */}
      <List
        dataSource={testCases}
        className="test-case-list"
        renderItem={(item, index) => (
          <List.Item className={`test-case-item ${index % 2 === 0 ? 'even' : 'odd'}`}>
            <Text>
              <span className="test-case-bullet">{index + 1}.</span>
              {item}
            </Text>
          </List.Item>
        )}
      />
    </div>
  );
};

// =============================================================================
// CYPRESS CODE COMPONENT
// =============================================================================

interface CypressCodeProps {
  code: string;
}

const CypressCode: React.FC<CypressCodeProps> = ({ code }) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = async (): Promise<void> => {
    try {
      await navigator.clipboard.writeText(code);
      message.success('Cypress code copied to clipboard!');
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      message.error('Failed to copy. Please try again.');
    }
  };

  if (!code) {
    return (
      <div className="cypress-code-empty">
        <Empty
          description="No Cypress outline generated"
          image={Empty.PRESENTED_IMAGE_SIMPLE}
        />
      </div>
    );
  }

  return (
    <div className="cypress-code-wrapper">
      <div className="cypress-code-header">
        <Button
          type="default"
          icon={copied ? <CheckOutlined /> : <CopyOutlined />}
          onClick={handleCopy}
          className={`cypress-copy-btn ${copied ? 'copied' : ''}`}
        >
          {copied ? 'Copied!' : 'Copy Code'}
        </Button>
      </div>
      <pre className="cypress-code-block">
        <code>{code}</code>
      </pre>
    </div>
  );
};

// =============================================================================
// MAIN OUTPUT TABS COMPONENT
// =============================================================================
const OutputTabs: React.FC<OutputTabsProps> = ({ response }) => {
  const tabItems = [
    {
      key: 'positive',
      label: (
        <span className="output-tab-label">
          ✅ Positive ({response?.positiveTestCases.length})
        </span>
      ),
      children: (
        <TestCaseList
          testCases={response?.positiveTestCases || []}
          copyTitle="Positive test cases"
        />
      ),
    },
    {
      key: 'negative',
      label: (
        <span className="output-tab-label">
          ❌ Negative ({response?.negativeTestCases.length})
        </span>
      ),
      children: (
        <TestCaseList
          testCases={response?.negativeTestCases || []}
          copyTitle="Negative test cases"
        />
      ),
    },
    {
      key: 'edge',
      label: (
        <span className="output-tab-label">
          ⚠️ Edge Cases ({response?.edgeCases.length})
        </span>
      ),
      children: (
        <TestCaseList
          testCases={response?.edgeCases || []}
          copyTitle="Edge cases"
        />
      ),
    },
    {
      key: 'cypress',
      label: (
        <span className="output-tab-label">
          🔧 Cypress
        </span>
      ),
      children: <CypressCode code={response?.cypressOutline || ''} />,
    },
  ];

  return (
      <Card title="📋 Generated Test Cases">
        <Tabs
          defaultActiveKey="positive"
          items={tabItems}
          type="card"
        />
      </Card>
  );
};

export default OutputTabs;
