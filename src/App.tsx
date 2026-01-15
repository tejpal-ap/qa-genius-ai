import React from 'react';
import { ConfigProvider } from 'antd';
import Home from './pages/Home';

const themeConfig = {
  token: {
    colorPrimary: '#667eea',
    borderRadius: 8,
    fontFamily: "'DM Sans', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif",
    colorLink: '#667eea',
    colorSuccess: '#52c41a',
    colorWarning: '#faad14',
    colorError: '#ff4d4f',
    colorInfo: '#1890ff',
  },
  components: {
    // Button component customization
    Button: {
      colorPrimary: '#667eea',
      colorPrimaryHover: '#764ba2',
      colorPrimaryActive: '#5a67d8',
    },
    Card: {
      borderRadiusLG: 12,
    },
    Tabs: {
      colorPrimary: '#667eea',
    },
  },
};

const App: React.FC = () => {
  return (
    <ConfigProvider theme={themeConfig}>
      <Home />
    </ConfigProvider>
  );
};

export default App;
