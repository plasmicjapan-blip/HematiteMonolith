import styled from "styled-components";

export const LogoutBtn = styled.button`
  padding: 8px 12px;
  background: #ffffff22; /* ★ 薄い白で上バーと調和 */
  color: #ffffff;
  border: 1px solid #ffffff55; /* ★ 白の半透明で視認性UP */
  border-radius: 6px;
  cursor: pointer;
  font-size: 14px;
  transition: 0.2s;

  &:hover {
    background: #ffffff44; /* ★ ホバーで少し濃く */
  }
`;
