import React, { useState } from "react";
import {
  MenuFoldOutlined,
  MenuUnfoldOutlined,
  UserOutlined,
} from "@ant-design/icons";
import { Button, Layout, theme, Image, type ImageProps } from "antd";
import { SideBar } from "./components";
import logo from "./assets/hero.png";

const { Header, Sider, Content, Footer } = Layout;

const styles: ImageProps["styles"] = {
  image: {
    borderRadius: "4px",
  },
};

const headerStyle: React.CSSProperties = {
  textAlign: "center",
  color: "#fff",
  height: 64,
  paddingInline: 48,
  lineHeight: "64px",
  backgroundColor: "#4096ff",
};

const footerStyle: React.CSSProperties = {
  textAlign: "center",
  color: "#fff",
  backgroundColor: "#4096ff",
};

const App: React.FC = () => {
  const [collapsed, setCollapsed] = useState(false);
  const {
    token: { colorBgContainer, borderRadiusLG },
  } = theme.useToken();

  return (
    <div className="app">
      <Layout style={{ height: "100%" }}>
        <Header style={headerStyle}>
          <div className="header-content">
            <div className="logo-header">
              <Image
                alt="quote-tracker-logo"
                src={logo}
                styles={styles}
                style={{ width: "65px", height: "40px", margin: "5px" }}
              />
              <h1>
                <b>Quote Trackr</b>
              </h1>
              <Button
                type="text"
                icon={collapsed ? <MenuUnfoldOutlined /> : <MenuFoldOutlined />}
                onClick={() => setCollapsed(!collapsed)}
                style={{
                  fontSize: "16px",
                  width: 64,
                  height: 64,
                }}
                shape="circle"
              />
            </div>
            <Button
              type="text"
              icon={<UserOutlined />}
              style={{
                fontSize: "16px",
                width: 64,
                height: 64,
              }}
              shape="circle"
            />
          </div>
        </Header>
        <Layout>
          <Sider trigger={null} collapsible collapsed={collapsed}>
            <SideBar />
          </Sider>
          <Content
            style={{
              margin: "24px 16px",
              padding: 24,
              minHeight: 280,
              background: colorBgContainer,
              borderRadius: borderRadiusLG,
            }}
          >
            Content
          </Content>
        </Layout>
        <Footer style={footerStyle}>Footer</Footer>
      </Layout>
    </div>
  );
};

export default App;
