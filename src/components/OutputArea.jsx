import styled from 'styled-components';

const Container = styled.div`
  margin-top: 1.5rem;
`;

const Label = styled.label`
  display: block;
  font-size: 0.9rem;
  font-weight: 500;
  color: #666;
  margin-bottom: 0.5rem;
`;

const Output = styled.div`
  width: 100%;
  min-height: 200px;
  padding: 1rem;
  font-size: 1rem;
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Roboto', 'Oxygen',
    'Ubuntu', 'Cantarell', 'Fira Sans', 'Droid Sans', 'Helvetica Neue',
    sans-serif;
  line-height: 1.6;
  border: 2px solid #e5e5e5;
  border-radius: 4px;
  background: #f9f9f9;
  color: #1a1a1a;
  white-space: pre-wrap;
  word-wrap: break-word;

  @media (min-width: 768px) {
    min-height: 300px;
    font-size: 1.05rem;
  }
`;

const StatsContainer = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));
  gap: 1rem;
  margin-top: 1rem;
`;

const Stat = styled.div`
  padding: 1rem;
  background: #f9f9f9;
  border: 1px solid #e5e5e5;
  border-radius: 4px;
`;

const StatLabel = styled.div`
  font-size: 0.85rem;
  color: #666;
  margin-bottom: 0.25rem;
`;

const StatValue = styled.div`
  font-size: 1.5rem;
  font-weight: 600;
  color: #1a1a1a;
`;

export const OutputArea = ({ label, value, stats }) => {
  if (stats) {
    return (
      <Container>
        <Label>{label}</Label>
        <StatsContainer>
          {stats.map((stat, index) => (
            <Stat key={index}>
              <StatLabel>{stat.label}</StatLabel>
              <StatValue>{stat.value}</StatValue>
            </Stat>
          ))}
        </StatsContainer>
      </Container>
    );
  }

  return (
    <Container>
      <Label>{label}</Label>
      <Output>{value || 'Output will appear here...'}</Output>
    </Container>
  );
};

