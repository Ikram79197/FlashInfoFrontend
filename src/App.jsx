import React, { useState } from "react";
import Dashboard from "./Dashboard.jsx";
import FlashInfo from "./FlashInfo";
import SyntheseGlobale from "./SyntheseGlobale.jsx";
import Sidebar from "./Sidebar.jsx";
import { Layout, Menu } from "antd";
import {
  DashboardOutlined,
  FileTextOutlined,
  InfoCircleOutlined,
} from "@ant-design/icons";


export default function App() {
  const [activeKey, setActiveKey] = useState("syntheseGlobale");
  return (
    <Layout className="min-h-screen bg-background-light text-zinc-800 font-display">
      <Sidebar selectedKey={activeKey} onSelect={setActiveKey} />
      <Layout style={{ marginLeft: 220 }}>
        {activeKey === "dashboard" && <Dashboard />}
        {activeKey === "syntheseGlobale" && <SyntheseGlobale />}
        {activeKey === "flash-info" && <FlashInfo />}
      </Layout>
    </Layout>
  );
}
