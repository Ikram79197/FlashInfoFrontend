import React, { useState } from "react";

import { Layout, Menu } from "antd";
import {
  DashboardOutlined,
  FileTextOutlined,
  InfoCircleOutlined,
  SettingOutlined,
  MenuOutlined,
  CloseOutlined,
} from "@ant-design/icons";
const { Sider } = Layout;

export default function Sidebar({ selectedKey, onSelect }) {
  const [open, setOpen] = useState(true);

  return (
    <>
      {/* Bouton menu hamburger */}
      <div
        style={{ position: 'fixed', top: 20, left: 20, zIndex: 200, cursor: 'pointer', background: '#fff', borderRadius: 8, boxShadow: '0 2px 8px rgba(0,0,0,0.08)', padding: 8 }}
        onClick={() => setOpen(!open)}
      >
        {open ? <CloseOutlined style={{ fontSize: 24 }} /> : <MenuOutlined style={{ fontSize: 24 }} />}
      </div>

      {/* Menu latéral */}
      <div
        style={{
          position: 'fixed',
          top: 0,
          left: open ? 0 : -240,
          bottom: 0,
          width: 220,
          height: '100vh',
          zIndex: 100,
          background: '#f8fafc',
          borderRight: '1px solid #e5e7eb',
          boxShadow: open ? '2px 0 8px rgba(0,0,0,0.08)' : 'none',
          transition: 'left 0.3s cubic-bezier(.4,0,.2,1)',
          display: 'flex',
          flexDirection: 'column',
        }}
      >
        <div style={{ textAlign: "center", padding: 30, width: "100%" }}>
          <span className="text-lg font-bold text-primary">Flash Info</span>
        </div>
        <Menu
          mode="inline"
          selectedKeys={[selectedKey]}
          onClick={({ key }) => onSelect(key)}
          className="border-r-0 mt-2"
          items={[
            { key: "syntheseGlobale", icon: <FileTextOutlined />, label: "Synthèse globale" },
            { key: "flash-info", icon: <InfoCircleOutlined />, label: "Flash Info" },
            { key: "dashboard", icon: <DashboardOutlined />, label: "Dashboard" },
            { key: "settings", icon: <SettingOutlined />, label: "Settings" },
          ]}
        />
        {/* ...existing code... */}
      </div>
	</>
  );
}
