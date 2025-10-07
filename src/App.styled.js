import styled from 'styled-components';

export const Container = styled.div`
  padding: 2rem;
  background-color: #f5f8fa;
  text-align: center
`;

export const Title = styled.h1`
  color: #137cbd;
  font-size: 2rem;
`;

export const CustomButton = styled.button`
  background-color: #106ba3;
  color: white;
  border: none;
  padding: 10px 16px;
  margin: 10px;
  border-radius: 4px;
  cursor: pointer;
  font-weight: 500;
  &:hover {
    background-color: #0e5a8a;
  }
`;