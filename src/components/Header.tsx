import React from "react";
import { Button, Row, Col } from "antd";
import { HistoryOutlined, ThunderboltOutlined } from "@ant-design/icons/lib/icons";
import "./Header.css";


interface HeaderProps {
  historyCount: number;
  onHistoryClick: () => void;
}

const Header: React.FC<HeaderProps> = (props) => {
  const { historyCount, onHistoryClick } = props;
  return (
    <header className="header-wrapper">
      <Row>
        <Col span={10}>
          <Button
            type="text"
            icon={<ThunderboltOutlined className="header-logo" />}
          >
            AI Test Case Helper
          </Button>
        </Col>
        <Col span={12}>
          <h3>Generate Test Cases in Seconds</h3>
        </Col>
        <Col span={2}>
          <Button
            type="text"
            icon={<HistoryOutlined />}
            onClick={onHistoryClick}
            className="header-history-btn"
          >
            History ({historyCount})
          </Button>
        </Col>
      </Row>
    </header>
  );
};

// Export the component
export default Header;
