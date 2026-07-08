import styled from "styled-components";

export const FormWrapper = styled.div`
  width: 100%;
  max-width: 480px;
  margin: 20px auto;
  padding: 24px;
  border-radius: 12px;
  background: #ffffff;
  box-shadow: 0 4px 12px rgba(0,0,0,0.08);
`;

export const Field = styled.div`
  display: flex;
  flex-direction: column;
  margin-bottom: 16px;
`;

export const Label = styled.label`
  font-size: 14px;
  font-weight: 600;
  margin-bottom: 6px;
  color: #333;
`;

export const Input = styled.input`
  padding: 10px 12px;
  border: 1px solid #ccc;
  border-radius: 6px;
  font-size: 14px;
  transition: 0.2s;

  &:focus {
    border-color: #007aff;
    box-shadow: 0 0 0 3px rgba(0,122,255,0.2);
    outline: none;
  }
`;

export const Button = styled.button`
  width: 100%;
  padding: 12px;
  background: #007aff;
  color: white;
  font-size: 16px;
  border: none;
  border-radius: 8px;
  cursor: pointer;
  margin-top: 12px;
  transition: 0.2s;

  &:hover {
    background: #005fcc;
  }
`;
