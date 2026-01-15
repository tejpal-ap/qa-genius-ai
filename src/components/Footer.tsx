import React from 'react';
import { Space, Typography } from 'antd';
import './Footer.css';

const { Text } = Typography;

export const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer-wrapper">
      <div className="footer-container">
        <Text className="footer-copyright">
          AI Test Case & QA Helper © {currentYear}
        </Text>

        <Space className="footer-links" size={16}>
          <Text className="footer-powered-by">
            Powered by Groq & Llama 3.1
          </Text>

          <Text className="footer-separator">•</Text>

          {/* <a
            href="https://github.com"
            target="_blank"
            rel="noopener noreferrer"
            className="footer-github-link"
          >
            <GithubOutlined /> Source Code
          </a> */}
        </Space>
      </div>
    </footer>
  );
};