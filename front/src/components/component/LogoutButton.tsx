import { LogoutBtn } from "../../Styles/logout";
import { useAuthStore } from "../../store/auth";
import { useNavigate } from "react-router-dom";

export default function LogoutButton() {
  const logout = useAuthStore((s) => s.logout);
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login"); 
  };

  return (
    <LogoutBtn onClick={handleLogout}>
      ログアウト
    </LogoutBtn>
  );
}
