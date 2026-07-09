import { useState,useEffect } from "react";
import { Link,useLocation } from "react-router-dom";
import {
  Sidebar as SidebarLayout,
  NavLink,
  SectionTitle,
  SubMenu
} from "../../Styles/layout";


export default function Sidebar() {
  const location = useLocation();
  const pathname = location.pathname; // ← React Router で現在のURLを取得
console.log(pathname)
  const [openSection, setOpenSection] = useState<string | null>(null);
useEffect(() => {
  const p = pathname;

  if (p.includes("/sales/dashboard")) setOpenSection("sales");
  else if (p.includes("/sales/customers")) setOpenSection("customers");
  else if (p.includes("/sales/projects")) setOpenSection("projects");
  else if (p.includes("/sales/quotes")) setOpenSection("quotes");
  else if (p.includes("/sales/reports")) setOpenSection("salesReport");
  else if (p.includes("/sales/notes")) setOpenSection("notes");
  else if (p.includes("/office")) setOpenSection("office");
  else if (p.includes("/service")) setOpenSection("service");
}, [pathname]);


  const toggle = (section: string) => {
    setOpenSection(prev => (prev === section ? null : section));
  };

  // active 判定
  const isActive = (href: string) => pathname === href;

  return (
    <SidebarLayout>

      {/* 営業ダッシュボード */}
      <SectionTitle open={openSection === "sales"} onClick={() => toggle("sales")}>
        📊 営業ダッシュボード
        <span>{openSection === "sales" ? "▼" : "▶"}</span>
      </SectionTitle>
      <SubMenu open={openSection === "sales"}>
        <NavLink active={isActive("/sales/dashboard")}>
          <Link to="/sales/dashboard">ダッシュボード</Link>
        </NavLink>
      </SubMenu>

      {/* 顧客管理 */}
      <SectionTitle open={openSection === "customers"} onClick={() => toggle("customers")}>
        🧑‍💼 顧客管理
        <span>{openSection === "customers" ? "▼" : "▶"}</span>
      </SectionTitle>
      <SubMenu open={openSection === "customers"}>
        <NavLink active={isActive("/sales/customers")}>
          <Link to="/sales/customers">顧客一覧</Link>
        </NavLink>
        <NavLink active={isActive("/sales/customers/new")}>
          <Link to="/sales/customers/new">新規顧客登録</Link>
        </NavLink>
      </SubMenu>

      {/* 案件管理 */}
      <SectionTitle open={openSection === "projects"} onClick={() => toggle("projects")}>
        📁 案件管理
        <span>{openSection === "projects" ? "▼" : "▶"}</span>
      </SectionTitle>
      <SubMenu open={openSection === "projects"}>
        <NavLink active={isActive("/sales/projects")}>
          <Link to="/sales/projects">案件一覧</Link>
        </NavLink>
        <NavLink active={isActive("/sales/projects/new")}>
          <Link to="/sales/projects/new">新規案件作成</Link>
        </NavLink>
      </SubMenu>

      {/* 見積管理 */}
      <SectionTitle open={openSection === "quotes"} onClick={() => toggle("quotes")}>
        🧾 見積管理
        <span>{openSection === "quotes" ? "▼" : "▶"}</span>
      </SectionTitle>
      <SubMenu open={openSection === "quotes"}>
        <NavLink active={isActive("/sales/quotes")}>
          <Link to="/sales/quotes">見積一覧</Link>
        </NavLink>
        <NavLink active={isActive("/sales/quotes/new")}>
          <Link to="/sales/quotes/new">新規見積作成</Link>
        </NavLink>
      </SubMenu>

      {/* 売上管理 */}
      <SectionTitle open={openSection === "salesReport"} onClick={() => toggle("salesReport")}>
        💰 売上管理
        <span>{openSection === "salesReport" ? "▼" : "▶"}</span>
      </SectionTitle>
      <SubMenu open={openSection === "salesReport"}>
        <NavLink active={isActive("/sales/reports/monthly")}>
          <Link to="/sales/reports/monthly">月次売上</Link>
        </NavLink>
        <NavLink active={isActive("/sales/reports/annual")}>
          <Link to="/sales/reports/annual">年次売上</Link>
        </NavLink>
      </SubMenu>

      {/* 営業メモ */}
      <SectionTitle open={openSection === "notes"} onClick={() => toggle("notes")}>
        📝 営業メモ
        <span>{openSection === "notes" ? "▼" : "▶"}</span>
      </SectionTitle>
      <SubMenu open={openSection === "notes"}>
        <NavLink active={isActive("/sales/notes")}>
          <Link to="/sales/notes">メモ一覧</Link>
        </NavLink>
        <NavLink active={isActive("/sales/notes/new")}>
          <Link to="/sales/notes/new">新規メモ</Link>
        </NavLink>
      </SubMenu>

      {/* 事務管理 */}
      <SectionTitle open={openSection === "office"} onClick={() => toggle("office")}>
        🏢 事務管理
        <span>{openSection === "office" ? "▼" : "▶"}</span>
      </SectionTitle>
      <SubMenu open={openSection === "office"}>
        <NavLink active={isActive("/office/attendance")}>
          <Link to="/office/attendance">勤怠管理</Link>
        </NavLink>
        <NavLink active={isActive("/office/payroll")}>
          <Link to="/office/payroll">給与管理</Link>
        </NavLink>
        <NavLink active={isActive("/office/accounting")}>
          <Link to="/office/accounting">経理</Link>
        </NavLink>
        <NavLink active={isActive("/office/general")}>
          <Link to="/office/general">総務</Link>
        </NavLink>
      </SubMenu>

      {/* サービス管理 */}
      <SectionTitle open={openSection === "service"} onClick={() => toggle("service")}>
        🏨 サービス管理
        <span>{openSection === "service" ? "▼" : "▶"}</span>
      </SectionTitle>
      <SubMenu open={openSection === "service"}>
        <NavLink active={isActive("/service/reservations")}>
          <Link to="/service/reservations">予約管理</Link>
        </NavLink>
        <NavLink active={isActive("/service/customers")}>
          <Link to="/service/customers">顧客管理</Link>
        </NavLink>
        <NavLink active={isActive("/service/sales")}>
          <Link to="/service/sales">売上管理</Link>
        </NavLink>
        <NavLink active={isActive("/service/inventory")}>
          <Link to="/service/inventory">在庫管理</Link>
        </NavLink>
      </SubMenu>

    </SidebarLayout>
  );
}
