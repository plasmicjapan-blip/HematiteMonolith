import { useState } from "react";
import { Link } from "react-router-dom";
import {
  Sidebar as SidebarLayout,
  NavLink,
  SectionTitle,
  SubMenu
} from "../../Styles/layout";



export default function Sidebar() {
  const [openSection, setOpenSection] = useState<string | null>("sales");

  const toggle = (section: string) => {
    setOpenSection(prev => (prev === section ? null : section));
  };

  return (
    <SidebarLayout>

      {/* 営業ダッシュボード */}
      <SectionTitle open={openSection === "sales"} onClick={() => toggle("sales")}>
        📊 営業ダッシュボード
        <span>{openSection === "sales" ? "▼" : "▶"}</span>
      </SectionTitle>
      <SubMenu open={openSection === "sales"}>
        <NavLink><Link to="/sales/dashboard">ダッシュボード</Link></NavLink>
      </SubMenu>

      {/* 顧客管理 */}
      <SectionTitle open={openSection === "customers"} onClick={() => toggle("customers")}>
        🧑‍💼 顧客管理
        <span>{openSection === "customers" ? "▼" : "▶"}</span>
      </SectionTitle>
      <SubMenu open={openSection === "customers"}>
        <NavLink><Link to="/sales/customers">顧客一覧</Link></NavLink>
        <NavLink><Link to="/sales/customers/new">新規顧客登録</Link></NavLink>
      </SubMenu>

      {/* 案件管理 */}
      <SectionTitle open={openSection === "projects"} onClick={() => toggle("projects")}>
        📁 案件管理
        <span>{openSection === "projects" ? "▼" : "▶"}</span>
      </SectionTitle>
      <SubMenu open={openSection === "projects"}>
        <NavLink><Link to="/sales/projects">案件一覧</Link></NavLink>
        <NavLink><Link to="/sales/projects/new">新規案件作成</Link></NavLink>
      </SubMenu>

      {/* 見積管理 */}
      <SectionTitle open={openSection === "quotes"} onClick={() => toggle("quotes")}>
        🧾 見積管理
        <span>{openSection === "quotes" ? "▼" : "▶"}</span>
      </SectionTitle>
      <SubMenu open={openSection === "quotes"}>
        <NavLink><Link to="/sales/quotes">見積一覧</Link></NavLink>
        <NavLink><Link to="/sales/quotes/new">新規見積作成</Link></NavLink>
      </SubMenu>

      {/* 売上管理 */}
      <SectionTitle open={openSection === "salesReport"} onClick={() => toggle("salesReport")}>
        💰 売上管理
        <span>{openSection === "salesReport" ? "▼" : "▶"}</span>
      </SectionTitle>
      <SubMenu open={openSection === "salesReport"}>
        <NavLink><Link to="/sales/reports/monthly">月次売上</Link></NavLink>
        <NavLink><Link to="/sales/reports/annual">年次売上</Link></NavLink>
      </SubMenu>

      {/* 営業メモ */}
      <SectionTitle open={openSection === "notes"} onClick={() => toggle("notes")}>
        📝 営業メモ
        <span>{openSection === "notes" ? "▼" : "▶"}</span>
      </SectionTitle>
      <SubMenu open={openSection === "notes"}>
        <NavLink><Link to="/sales/notes">メモ一覧</Link></NavLink>
        <NavLink><Link to="/sales/notes/new">新規メモ</Link></NavLink>
      </SubMenu>

      {/* 事務管理 */}
      <SectionTitle open={openSection === "office"} onClick={() => toggle("office")}>
        🏢 事務管理
        <span>{openSection === "office" ? "▼" : "▶"}</span>
      </SectionTitle>
      <SubMenu open={openSection === "office"}>
        <NavLink><Link to="/office/attendance">勤怠管理</Link></NavLink>
        <NavLink><Link to="/office/payroll">給与管理</Link></NavLink>
        <NavLink><Link to="/office/accounting">経理</Link></NavLink>
        <NavLink><Link to="/office/general">総務</Link></NavLink>
      </SubMenu>

      {/* サービス管理（新規追加） */}
      <SectionTitle open={openSection === "service"} onClick={() => toggle("service")}>
        🏨 サービス管理
        <span>{openSection === "service" ? "▼" : "▶"}</span>
      </SectionTitle>
      <SubMenu open={openSection === "service"}>
        <NavLink><Link to="/service/reservations">予約管理</Link></NavLink>
        <NavLink><Link to="/service/customers">顧客管理</Link></NavLink>
        <NavLink><Link to="/service/sales">売上管理</Link></NavLink>
        <NavLink><Link to="/service/inventory">在庫管理</Link></NavLink>
      </SubMenu>

    </SidebarLayout>
  );
}
