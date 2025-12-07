// src/styles.js
import styled from 'styled-components';

export const Container = styled.div`
  display: flex;
  height: 100vh;
`;

export const Sidebar = styled.aside`
  width: 260px;
  background-color: #0f172a;
  color: white;
  display: flex;
  flex-direction: column;
  padding: 20px;
`;

export const Logo = styled.div`
  display: flex;
  align-items: center;
  gap: 10px;
  font-size: 20px;
  font-weight: bold;
  margin-bottom: 40px;
  color: #fff;
  
  svg { color: #60a5fa; }
`;

export const MenuButton = styled.div`
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 12px;
  
  /* Aqui mudamos de props.active para props.$active */
  background-color: ${props => props.$active ? '#1e293b' : 'transparent'};
  
  border-radius: 8px;
  cursor: pointer;
  transition: background 0.2s;

  /* Aqui também */
  color: ${props => props.$active ? '#fff' : '#94a3b8'};

  &:hover {
    background-color: #1e293b;
    color: #fff;
  }
`;

export const MainContent = styled.main`
  flex: 1;
  overflow-y: auto;
  padding: 0;
`;

export const Header = styled.header`
  background-color: white;
  padding: 20px 30px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  box-shadow: 0 2px 4px rgba(0,0,0,0.05);
`;

export const Avatar = styled.div`
  width: 40px;
  height: 40px;
  background-color: #3b82f6;
  border-radius: 50%;
  color: white;
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: bold;
`;

export const ContentArea = styled.div`
  padding: 30px;
`;

export const Card = styled.div`
  background-color: white;
  border-radius: 10px;
  box-shadow: 0 1px 3px rgba(0,0,0,0.1);
  overflow: hidden;
  margin-bottom: 30px;
  border: 1px solid #e5e7eb;
`;

export const CardHeader = styled.div`
  background-color: #f9fafb;
  padding: 15px 20px;
  border-bottom: 1px solid #e5e7eb;
  display: flex;
  justify-content: space-between;
  align-items: center;

  h2 {
    margin: 0;
    font-size: 18px;
    color: #1f2937;
  }
`;

export const SaveButton = styled.button`
  display: flex;
  align-items: center;
  gap: 8px;
  background-color: #2563eb;
  color: white;
  border: none;
  padding: 10px 20px;
  border-radius: 6px;
  cursor: pointer;
  font-weight: 600;
  transition: background 0.2s;

  &:hover {
    background-color: #1d4ed8;
  }
`;

export const Table = styled.table`
  width: 100%;
  border-collapse: collapse;
  font-size: 14px;

  th {
    text-align: left;
    padding: 15px 20px;
    background-color: #f9fafb;
    color: #6b7280;
    font-weight: 600;
    border-bottom: 1px solid #e5e7eb;
  }

  td {
    padding: 15px 20px;
    border-bottom: 1px solid #f3f4f6;
    color: #374151;
  }

  tr:last-child td {
    border-bottom: none;
  }
`;

export const Input = styled.input`
  width: 100%;
  padding: 8px;
  border: 1px solid #d1d5db;
  border-radius: 4px;
  outline: none;
  
  &:focus {
    border-color: #3b82f6;
    box-shadow: 0 0 0 2px rgba(59, 130, 246, 0.2);
  }

  ${props => props.$isFalta && `
    &:focus {
      border-color: #ef4444;
      box-shadow: 0 0 0 2px rgba(239, 68, 68, 0.2);
    }
  `}
`;
export const ActionButton = styled.button`
  background: transparent;
  border: none;
  color: #64748b;
  padding: 5px;
  margin-left: 10px;
  border-radius: 4px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: all 0.2s;

  &:hover {
    background-color: #e2e8f0;
    color: #2563eb; /* Azul ao passar o mouse */
  }
`;