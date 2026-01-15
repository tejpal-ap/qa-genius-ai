
import React from 'react';
import { 
  Drawer, 
  List, 
  Button, 
  Typography, 
  Empty, 
  Popconfirm,
  Space,
  Tag,
} from 'antd';
import { DeleteOutlined, ClockCircleOutlined, ClearOutlined } from '@ant-design/icons';
import type { HistoryDrawerProps } from '../types/ai';
import './HistoryDrawer.css';

const { Text, Paragraph } = Typography;

const HistoryDrawer: React.FC<HistoryDrawerProps> = (props) => {
  const { isOpen, onClose, history, onSelectItem, onDeleteItem, onClearHistory } = props;
  const formatDate = (date: Date): string => {
    const dateObj = new Date(date);
    
    // Get time difference in milliseconds
    const now = new Date();
    const diffMs = now.getTime() - dateObj.getTime();
    const diffMins = Math.floor(diffMs / 60000);
    const diffHours = Math.floor(diffMins / 60);
    const diffDays = Math.floor(diffHours / 24);

    // Return relative time for recent items
    if (diffMins < 1) return 'Just now';
    if (diffMins < 60) return `${diffMins} min ago`;
    if (diffHours < 24) return `${diffHours} hour${diffHours > 1 ? 's' : ''} ago`;
    if (diffDays < 7) return `${diffDays} day${diffDays > 1 ? 's' : ''} ago`;

    // Return formatted date for older items
    return dateObj.toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  const truncateText = (text: string, maxLength: number): string => {
    if (text.length <= maxLength) return text;
    return text.substring(0, maxLength).trim() + '...';
  };

  const getTotalTestCases = (item: HistoryDrawerProps['history'][0]): number => {
    return (
      item.response.positiveTestCases.length +
      item.response.negativeTestCases.length +
      item.response.edgeCases.length
    );
  };

  return (
    <Drawer
      title={
        <Space className="history-drawer-title">
          <ClockCircleOutlined />
          <span>Generation History</span>
        </Space>
      }
      placement="right"
      onClose={onClose}
      open={isOpen}
      width={400}
      className="history-drawer-wrapper"
      extra={
        history.length > 0 && (
          <Popconfirm
            title="Clear all history?"
            description="This action cannot be undone."
            onConfirm={onClearHistory}
            okText="Clear"
            cancelText="Cancel"
            okButtonProps={{ danger: true }}
          >
            <Button
              type="text"
              danger
              icon={<ClearOutlined />}
              size="small"
              className="history-drawer-clear-btn"
            >
              Clear All
            </Button>
          </Popconfirm>
        )
      }
    >
      {/* Show empty state if no history */}
      {history.length === 0 ? (
        <div className="history-drawer-empty">
          <Empty
            description={
              <span>
                <Paragraph className="history-drawer-empty-title">
                  No history yet
                </Paragraph>
                <Text className="history-drawer-empty-text">
                  Your generated test cases will appear here
                </Text>
              </span>
            }
            image={Empty.PRESENTED_IMAGE_SIMPLE}
          />
        </div>
      ) : (
        // List of history items
        <List
          dataSource={history}
          className="history-drawer-list"
          renderItem={(item) => (
            <List.Item
              key={item.id}
              className="history-drawer-item"
              onClick={() => {
                onSelectItem(item);
                onClose();
              }}
              actions={[
                <Popconfirm
                  key="delete"
                  title="Delete this item?"
                  onConfirm={(e) => {
                    e?.stopPropagation();
                    onDeleteItem(item.id);
                  }}
                  onCancel={(e) => e?.stopPropagation()}
                  okText="Delete"
                  cancelText="Cancel"
                  okButtonProps={{ danger: true }}
                >
                  <Button
                    type="text"
                    danger
                    icon={<DeleteOutlined />}
                    size="small"
                    onClick={(e) => e.stopPropagation()}
                    className="history-drawer-delete-btn"
                  />
                </Popconfirm>,
              ]}
            >
              <List.Item.Meta
                title={
                  <Text strong className="history-drawer-item-title">
                    {truncateText(item.featureDescription, 50)}
                  </Text>
                }
                description={
                  <Space direction="vertical" size={4} className="history-drawer-item-meta">
                    {/* Timestamp */}
                    <Text className="history-drawer-item-time">
                      <ClockCircleOutlined className="history-drawer-item-icon" />
                      {formatDate(item.timestamp)}
                    </Text>
                    {/* Test case counts as tags */}
                    <Space size={4} className="history-drawer-item-tags">
                      <Tag color="green" className="history-drawer-tag">
                        {item.response.positiveTestCases.length} positive
                      </Tag>
                      <Tag color="red" className="history-drawer-tag">
                        {item.response.negativeTestCases.length} negative
                      </Tag>
                      <Tag color="orange" className="history-drawer-tag">
                        {item.response.edgeCases.length} edge
                      </Tag>
                    </Space>
                    {/* Total count */}
                    <Text className="history-drawer-item-total">
                      {getTotalTestCases(item)} total test cases
                    </Text>
                  </Space>
                }
              />
            </List.Item>
          )}
        />
      )}
    </Drawer>
  );
};

// Export the component
export default HistoryDrawer;
