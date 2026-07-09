import styled from "styled-components";
import { Link } from "react-router-dom";
export const TopBarLayout = styled.div`
  height: 50px;
  background-color: #64B5F6; 
  color: white;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 20px;
  font-size: 16px;
  font-weight: bold;
`;

export const LayoutWrapper = styled.div`
  display: flex;
 flex-direction: column;
  height: 98vh;
  width: 98vw; 
  background: #66a1fa; 
`;

export const Sidebar = styled.nav`
  width: 240px;
  background: linear-gradient(180deg, #f5f6fa, #ebedf1); 
  color: white;
  padding: 24px 20px;
  display: flex;
  flex-direction: column;
  gap: 16px;
  box-shadow: 2px 0 8px rgba(0, 0, 0, 0.15); 
  overflow-y: auto; 
`;
export const MainArea = styled.div`
  display: flex;
  flex: 1;
   overflow: hidden;
`;

export const NavLink = styled.div.withConfig({
  shouldForwardProp: (prop) => prop !== "active"
})<{ active?: boolean }>`
  padding: 8px 12px;
  border-radius: 6px;

  background: ${({ active }) =>
    active ? "rgba(0, 150, 255, 0.25)" : "transparent"};
  color: ${({ active }) => (active ? "#00aaff" : "#0cb8fc")};
  font-weight: ${({ active }) => (active ? "bold" : "normal")};

  a {
    color: inherit;
    text-decoration: none;
  }

  &:hover {
    background: rgba(0, 150, 255, 0.15);
  }
`;

export const Content = styled.div`
  flex: 1;
  padding: 24px;
  background: #e8edf7;
  overflow-y: auto;
`;

export const BottomBarLayout = styled.div`
  height: 50px;
  background-color: #9fd2f7; 
  display: flex;
  align-items: center;
  justify-content: center;
  border-top: 1px solid #ccc;
`;
export const BottomButtonGroup = styled.div`
  display: flex;
  gap: 12px; 
`;

export const BottomLink = styled(Link)`
  padding: 8px 14px;
  background: #ffffffb6; /* ★ 白ベースで統一 */
  color: #1E90FF;        /* ★ 青文字で統一 */
  border-radius: 6px;
  text-decoration: none;
  font-size: 14px;
  font-weight: 600;
  transition: 0.2s;

  &:hover {
    background: #ffffff; /* ★ ホバーで少し明るく */
  }
`;
export const LoginBtn = styled(Link)`
  padding: 8px 12px;
  background: #ffffff22;
  color: #ffffff;
  border: 1px solid #ffffff55;
  border-radius: 6px;
  cursor: pointer;
  font-size: 14px;
  transition: 0.2s;

  &:hover {
    background: #ffffff44;
  }
`;
export const badgeStyle: React.CSSProperties = {
  position: "absolute",
  top: "-4px",
  right: "-4px",
  background: "red",
  color: "white",
  borderRadius: "50%",
  width: "20px",
  height: "20px",
  fontSize: "12px",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
};


export const HomeGrid = styled.div`
  display: grid;
  grid-template-columns: 2fr 1fr; /* 左を大きく、右を小さく */
  gap: 20px;
  margin-bottom: 20px;

  @media (max-width: 768px) {
    grid-template-columns: 1fr;
  }
`;


export const Container = styled.div`
  background: #fff;
  padding: 20px;
  border-radius: 12px;
  box-shadow: 0 2px 8px rgba(0,0,0,0.08);
`;


export const Card = styled.div`
  display: flex;
  flex-direction: column;
  gap: 10px;
  padding: 16px;
  background: #f9fafb;
  border-radius: 10px;
  border: 1px solid #e5e7eb;
`;

export const CardItem = styled.div`
  padding: 10px 12px;
  background: #fff;
  border-radius: 8px;
  border: 1px solid #e5e7eb;
  font-size: 14px;
  color: #444;
`;
/* 現場一覧ページのコンテナ */
export const SitesContainer = styled.div`
  padding: 20px;
`;

/* グリッドレイアウト（レスポンシブ） */
export const SitesGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
  gap: 20px;
`;

/* 現場カード */
export const SiteCard = styled.div`
  background: #ffffff;
  padding: 16px;
  border-radius: 12px;
  box-shadow: 0 2px 8px rgba(0,0,0,0.08);
  transition: transform 0.2s ease, box-shadow 0.2s ease;

  &:hover {
    transform: translateY(-4px);
    box-shadow: 0 4px 12px rgba(0,0,0,0.12);
  }
`;

/* 現場名 */
export const SiteTitle = styled.h2`
  margin-bottom: 8px;
  font-size: 18px;
  font-weight: 600;
  color: #222;
`;

/* 現場の住所など */
export const SiteAddress = styled.p`
  font-size: 14px;
  color: #555;
  margin-bottom: 12px;
`;

/* カード内の情報（担当者数・工程数など） */
export const SiteInfo = styled.div`
  margin-top: 12px;
  font-size: 14px;
  color: #444;
  line-height: 1.6;
`;

/* 詳細ページへのリンク */
export const DetailLink = styled.div`
  margin-top: 12px;
  font-weight: bold;
  color: #00a0a0;
  cursor: pointer;

  &:hover {
    text-decoration: underline;
  }
`;
/* 現場詳細ページのコンテナ */
export const SiteDetailContainer = styled.div`
  padding: 20px;
`;

/* タイトル */
export const SiteDetailTitle = styled.h1`
  margin-bottom: 8px;
  font-size: 24px;
  font-weight: 600;
`;

/* 住所 */
export const SiteDetailAddress = styled.p`
  font-size: 14px;
  color: #555;
  margin-bottom: 16px;
`;

/* タブボタン */
export const Tabs = styled.div`
  display: flex;
  gap: 12px;
  margin-top: 20px;
`;

export const TabButton = styled.button`
  padding: 8px 16px;
  border-radius: 8px;
  border: none;
  background: #f0f0f0;
  cursor: pointer;
  font-size: 14px;

  &:hover {
    background: #e0e0e0;
  }

  &.active {
    background: #00a0a0;
    color: white;
  }
`;

/* タブの中身 */
export const TabContent = styled.div`
  margin-top: 20px;
`;

/* 担当者カード */
export const StaffCard = styled.div`
  padding: 12px;
  background: #fff;
  border-radius: 8px;
  border: 1px solid #e5e7eb;
  margin-bottom: 10px;
`;
/* 工程ページのコンテナ */
export const TasksContainer = styled.div`
  padding: 20px;
`;

/* 工程カード */
export const TaskCard = styled.div`
  background: #fff;
  padding: 16px;
  border-radius: 12px;
  box-shadow: 0 2px 8px rgba(0,0,0,0.08);
  margin-bottom: 16px;
  border-left: 6px solid #00a0a0;
`;

/* 工程タイトル */
export const TaskTitle = styled.h3`
  font-size: 18px;
  margin-bottom: 6px;
`;

/* 工程の詳細 */
export const TaskInfo = styled.div`
  font-size: 14px;
  color: #444;
  line-height: 1.6;
`;

/* ステータス */
export const TaskStatus = styled.span<{ status: string }>`
  display: inline-block;
  padding: 4px 10px;
  border-radius: 8px;
  font-size: 12px;
  color: white;
  background: ${(props) =>
    props.status === "done"
      ? "#00a060"
      : props.status === "doing"
      ? "#ffaa00"
      : "#888"};
`;

/* 写真管理ページのコンテナ */
export const PhotosContainer = styled.div`
  padding: 20px;
`;

/* 写真アップロードボックス */
export const UploadBox = styled.div`
  background: #fff;
  padding: 20px;
  border-radius: 12px;
  box-shadow: 0 2px 8px rgba(0,0,0,0.08);
  margin-bottom: 20px;
`;

/* 写真一覧グリッド */
export const PhotosGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(240px, 1fr));
  gap: 16px;
`;

/* 写真カード */
export const PhotoCard = styled.div`
  background: #fff;
  padding: 12px;
  border-radius: 12px;
  box-shadow: 0 2px 8px rgba(0,0,0,0.08);
`;

/* Before/After コンテナ */
export const BeforeAfterContainer = styled.div`
  display: flex;
  gap: 16px;
  margin-top: 20px;

  @media (max-width: 768px) {
    flex-direction: column;
  }
`;

export const BeforeAfterBox = styled.div`
  flex: 1;
  background: #fff;
  padding: 12px;
  border-radius: 12px;
  box-shadow: 0 2px 8px rgba(0,0,0,0.08);
  text-align: center;
`;


/* 日報ページのコンテナ */
export const ReportsContainer = styled.div`
  padding: 20px;
`;

/* 日報入力フォーム */
export const ReportForm = styled.div`
  background: #fff;
  padding: 20px;
  border-radius: 12px;
  box-shadow: 0 2px 8px rgba(0,0,0,0.08);
  margin-bottom: 20px;
`;

/* 日報一覧 */
export const ReportsList = styled.div`
  margin-top: 20px;
`;

/* 日報カード */
export const ReportCard = styled.div`
  background: #fff;
  padding: 16px;
  border-radius: 12px;
  box-shadow: 0 2px 8px rgba(0,0,0,0.08);
  margin-bottom: 16px;
`;

/* 現場追加ページのコンテナ */
export const SiteAddContainer = styled.div`
  padding: 20px;
`;

/* 入力フォーム */
export const SiteAddForm = styled.div`
  background: #fff;
  padding: 20px;
  border-radius: 12px;
  box-shadow: 0 2px 8px rgba(0,0,0,0.08);
  margin-bottom: 20px;
`;

/* ラベル */
export const FormLabel = styled.label`
  display: block;
  margin-bottom: 6px;
  font-weight: bold;
`;

/* テキスト入力 */
export const FormInput = styled.input`
  width: 100%;
  padding: 10px;
  border-radius: 8px;
  border: 1px solid #ccc;
  margin-bottom: 16px;
`;

/* 担当者リスト */
export const StaffList = styled.div`
  margin-top: 12px;
`;

export const StaffItem = styled.div`
  padding: 8px;
  border-radius: 8px;
  background: #f8f8f8;
  margin-bottom: 8px;
  cursor: pointer;

  &.selected {
    background: #00a0a0;
    color: white;
  }
`;

/* 保存ボタン */
export const SaveButton = styled.button`
  padding: 10px 20px;
  background: #00a0a0;
  color: white;
  border: none;
  border-radius: 8px;
  cursor: pointer;
`;

/* 工程表ページのコンテナ */
export const ScheduleContainer = styled.div`
  padding: 20px;
`;

/* ガントチャートの行 */
export const GanttRow = styled.div`
  margin-bottom: 20px;
`;

/* 工程名 */
export const GanttTitle = styled.div`
  font-weight: bold;
  margin-bottom: 6px;
`;

/* ガントチャートのバー */
export const GanttBar = styled.div<{
  status: "doing" | "pending" | "done";
  width: number;
}>`
  height: 24px;
  border-radius: 6px;
  background: ${(props) =>
    props.status === "done"
      ? "#00a060"
      : props.status === "doing"
      ? "#ffaa00"
      : "#888"};
  width: ${(props) => props.width}%;
  color: white;
  display: flex;
  align-items: center;
  padding-left: 8px;
  font-size: 12px;
`;

/* 写真アップロードページのコンテナ */
export const PhotoUploadContainer = styled.div`
  padding: 20px;
`;

/* アップロードフォーム */
export const PhotoUploadForm = styled.div`
  background: #fff;
  padding: 20px;
  border-radius: 12px;
  box-shadow: 0 2px 8px rgba(0,0,0,0.08);
  margin-bottom: 20px;
`;

/* プレビューグリッド */
export const PreviewGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(180px, 1fr));
  gap: 12px;
  margin-top: 16px;
`;

export const PreviewImage = styled.img`
  width: 100%;
  border-radius: 8px;
`;
/* 日報新規作成ページのコンテナ */
export const ReportNewContainer = styled.div`
  padding: 20px;
`;

/* 入力フォーム */
export const ReportNewForm = styled.div`
  background: #fff;
  padding: 20px;
  border-radius: 12px;
  box-shadow: 0 2px 8px rgba(0,0,0,0.08);
`;

/* プレビューグリッド */
export const ReportPreviewGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(180px, 1fr));
  gap: 12px;
  margin-top: 16px;
`;

export const ReportPreviewImage = styled.img`
  width: 100%;
  border-radius: 8px;
`;
/* Daily Schedule ページのコンテナ */
export const DailyContainer = styled.div`
  padding: 20px;
`;

/* 日付選択 */
export const DailyDatePicker = styled.input`
  padding: 10px;
  border-radius: 8px;
  border: 1px solid #ccc;
  margin-bottom: 20px;
`;

/* 工程カード */
export const DailyTaskCard = styled.div`
  background: #fff;
  padding: 16px;
  border-radius: 12px;
  box-shadow: 0 2px 8px rgba(0,0,0,0.08);
  margin-bottom: 16px;
  border-left: 6px solid #00a0a0;
`;

export const DailyTaskTitle = styled.h3`
  font-size: 18px;
  margin-bottom: 6px;
`;

export const DailyTaskInfo = styled.div`
  font-size: 14px;
  color: #444;
  line-height: 1.6;
`;

export const DailyTaskStatus = styled.span<{ status: "doing" | "pending" | "done" }>`
  display: inline-block;
  padding: 4px 10px;
  border-radius: 8px;
  font-size: 12px;
  color: white;
  background: ${(props) =>
    props.status === "done"
      ? "#00a060"
      : props.status === "doing"
      ? "#ffaa00"
      : "#888"};
`;
/* Settings ページ全体 */
export const SettingsContainer = styled.div`
  padding: 20px;
`;

/* セクションカード */
export const SettingsCard = styled.div`
  background: #fff;
  padding: 20px;
  border-radius: 12px;
  box-shadow: 0 2px 8px rgba(0,0,0,0.08);
  margin-bottom: 20px;
`;

/* セクションタイトル */
export const SettingsTitle = styled.h2`
  margin-bottom: 12px;
`;

/* 入力 */
export const SettingsInput = styled.input`
  width: 100%;
  padding: 10px;
  border-radius: 8px;
  border: 1px solid #ccc;
  margin-bottom: 16px;
`;

/* セレクト */
export const SettingsSelect = styled.select`
  width: 100%;
  padding: 10px;
  border-radius: 8px;
  border: 1px solid #ccc;
  margin-bottom: 16px;
`;

/* 保存ボタン */
export const SettingsButton = styled.button`
  padding: 10px 20px;
  background: #00a0a0;
  color: white;
  border: none;
  border-radius: 8px;
  cursor: pointer;
`;

export const WorkerInfoContainer = styled.div`
  padding: 20px;
`;

export const WorkerCard = styled.div`
  background: #fff;
  padding: 20px;
  border-radius: 12px;
  box-shadow: 0 2px 8px rgba(0,0,0,0.08);
  margin-bottom: 20px;
`;

export const WorkerTitle = styled.h2`
  margin-bottom: 12px;
`;

export const WorkerStatus = styled.span<{ status: string }>`
  display: inline-block;
  padding: 6px 12px;
  border-radius: 8px;
  color: white;
  background: ${(props) =>
    props.status === "working"
      ? "#00a0a0"
      : props.status === "moving"
      ? "#ffaa00"
      : props.status === "rest"
      ? "#888"
      : "#00a060"};
`;

export const LeaderContainer = styled.div`
  padding: 20px;
`;

export const LeaderCard = styled.div`
  background: #fff;
  padding: 20px;
  border-radius: 12px;
  box-shadow: 0 2px 8px rgba(0,0,0,0.08);
  margin-bottom: 20px;
`;

export const LeaderTitle = styled.h2`
  margin-bottom: 12px;
`;

export const LeaderTextarea = styled.textarea`
  width: 100%;
  height: 120px;
  padding: 10px;
  border-radius: 8px;
  border: 1px solid #ccc;
  margin-bottom: 16px;
`;

export const LeaderInput = styled.input`
  width: 100%;
  padding: 10px;
  border-radius: 8px;
  border: 1px solid #ccc;
  margin-bottom: 16px;
`;

export const LeaderButton = styled.button`
  padding: 10px 20px;
  background: #00a0a0;
  color: white;
  border: none;
  border-radius: 8px;
  cursor: pointer;
`;

export const AdminContainer = styled.div`
  padding: 20px;
`;

export const AdminCard = styled.div`
  background: #fff;
  padding: 20px;
  border-radius: 12px;
  box-shadow: 0 2px 8px rgba(0,0,0,0.08);
  margin-bottom: 20px;
`;

export const AdminTitle = styled.h2`
  margin-bottom: 12px;
`;

export const AdminTextarea = styled.textarea`
  width: 100%;
  height: 120px;
  padding: 10px;
  border-radius: 8px;
  border: 1px solid #ccc;
  margin-bottom: 16px;
`;

export const AdminInput = styled.input`
  width: 100%;
  padding: 10px;
  border-radius: 8px;
  border: 1px solid #ccc;
  margin-bottom: 16px;
`;

export const AdminButton = styled.button`
  padding: 10px 20px;
  background: #00a0a0;
  color: white;
  border: none;
  border-radius: 8px;
  cursor: pointer;
`;
export const SubMenu = styled.div<{ open?: boolean }>`
  overflow: hidden;
  max-height: ${({ open }) => (open ? "500px" : "0px")};
  transition: max-height 0.35s ease, opacity 0.25s ease;
  opacity: ${({ open }) => (open ? 1 : 0)};
  padding-left: ${({ open }) => (open ? "12px" : "0px")};
`;
export const SectionTitle = styled.div<{ open?: boolean }>`
  cursor: pointer;
  padding: 10px 12px;
  font-weight: bold;
  color: ${({ open }) => (open ? "#00a0a0" : "#333")};
  display: flex;
  justify-content: space-between;
  align-items: center;
  transition: color 0.25s ease;
`;
