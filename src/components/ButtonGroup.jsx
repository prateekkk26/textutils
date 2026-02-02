import styled from 'styled-components';

const Container = styled.div`
  display: flex;
  gap: 1rem;
  margin-top: 1rem;
  flex-wrap: wrap;
`;

export const ButtonGroup = ({ children }) => {
  return <Container>{children}</Container>;
};

