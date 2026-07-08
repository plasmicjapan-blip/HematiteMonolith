import styled from "styled-components";
import { Link } from "react-router-dom";

export const Td = styled.td`
  border: 1px solid #333;
  padding: 8px;

  &:hover {
    background: #f0f0f0;
  }
`;

export const Th = styled.th`
  border: 1px solid #333;
  padding: 8px;
  background: #eee;
`;

export const Tr = styled.tr`
  &:hover {
    background: #fafafa;
  }
`;

export const Container = styled.div`
  padding: 24px;
  background: #fafafa;
  border-radius: 12px;
  border: 1px solid #ddd;
  max-width: 800px;
  margin: 0 auto;
`;

export const SectionTitle = styled.h2`
  font-size: 20px;
  margin-bottom: 12px;
  color: #333;
  border-left: 4px solid #0078ff;
  padding-left: 8px;
`;

export const List = styled.ul`
  list-style: none;
  padding: 0;
  margin: 0 0 24px 0;
`;

export const Item = styled.li`
  padding: 10px 14px;
  margin-bottom: 8px;
  background: white;
  border-radius: 8px;
  border: 1px solid #eee;
  font-size: 15px;
  line-height: 1.5;
  display: flex;
  gap: 8px;

  &::before {
    content: "✔";
    color: #0078ff;
    font-weight: bold;
  }

  a {
    color: #0078ff;
    text-decoration: underline;
  }
`;
export const StyledLink = styled(Link)`
  color: #08cbfc;
  text-decoration: underline;
  cursor: pointer;

  &:hover {
    opacity: 0.85;
  }
`;
