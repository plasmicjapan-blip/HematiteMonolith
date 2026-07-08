import { useEffect } from "react";
import type { CSSProperties } from "react";

type NotificationToastProps = {
  message: string;
  onClose: () => void;
};

export default function NotificationToast({ message, onClose }: NotificationToastProps) {
  useEffect(() => {
    const timer = setTimeout(onClose, 4000); // 4秒で自動消滅
    return () => clearTimeout(timer);
  }, [onClose]);

  return <div style={toastStyle}>{message}</div>;
}

const toastStyle: CSSProperties = {
  position: "fixed",
  top: "20px",
  right: "20px",
  background: "#333",
  color: "#fff",
  padding: "14px 18px",
  borderRadius: "8px",
  boxShadow: "0 4px 20px rgba(0,0,0,0.3)",
  zIndex: 99999,
  animation: "slideIn 0.3s ease-out",
};
