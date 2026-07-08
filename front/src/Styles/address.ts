import styled from "styled-components";

export const Container = styled.div`
  margin-top: 10px;
`;

export const Label = styled.label`
  font-weight: bold;
`;

export const Input = styled.input`
  margin-left: 10px;
  padding: 6px 10px;
  border: 1px solid #ccc;
  border-radius: 4px;
`;

export const Button = styled.button`
  margin-left: 10px;
  padding: 6px 14px;
  background: #08cbfc;
  color: white;
  border: none;
  border-radius: 4px;
  cursor: pointer;

  &:hover {
    opacity: 0.85;
  }
`;

export const ListContainer = styled.div`
  margin-top: 20px;
`;

export const ItemCard = styled.div<{ selected: boolean }>`
  border: 1px solid #ccc;
  padding: 10px;
  margin-bottom: 10px;
  border-radius: 6px;
  cursor: pointer;
  background: ${({ selected }) => (selected ? "#e0f7ff" : "white")};
  transition: background 0.2s ease;
`;

export const Title = styled.h3`
  margin-bottom: 8px;
`;

export const Text = styled.p`
  margin: 4px 0;
`;

export const SaveButton = styled.button`
  margin-top: 20px;
  padding: 10px 20px;
  background: #0077cc;
  color: white;
  border: none;
  border-radius: 6px;
  cursor: pointer;

  &:hover {
    opacity: 0.85;
  }
`;

export const SavedMessage = styled.p`
  margin-top: 10px;
  background: #e0f7ff;
  color: #08cbfc;
  padding: 8px 12px;
  border-radius: 4px;
`;

