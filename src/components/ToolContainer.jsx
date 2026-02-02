import { Link } from 'react-router-dom';
import styled from 'styled-components';

const Container = styled.div`
  display: grid;
  grid-template-columns: 1fr;
  gap: 3rem;
  margin-top: 2rem;

  @media (min-width: 968px) {
    grid-template-columns: 1.2fr 1fr;
    gap: 4rem;
  }
`;

const PlaygroundSection = styled.section`
  order: 1;
`;

const DescriptionSection = styled.section`
  order: 2;
`;

const Title = styled.h1`
  font-size: 2rem;
  font-weight: 600;
  margin-bottom: 2rem;
  line-height: 1.3;
  color: #1a1a1a;

  @media (min-width: 968px) {
    font-size: 2.5rem;
  }
`;

const Content = styled.div`
  font-size: 1rem;
  line-height: 1.7;
  color: #4a4a4a;

  h2 {
    font-size: 1.5rem;
    font-weight: 600;
    margin-top: 2rem;
    margin-bottom: 1rem;
    color: #1a1a1a;
  }

  h3 {
    font-size: 1.2rem;
    font-weight: 600;
    margin-top: 1.5rem;
    margin-bottom: 0.75rem;
    color: #1a1a1a;
  }

  p {
    margin-bottom: 1rem;
  }

  ul, ol {
    margin-left: 1.5rem;
    margin-bottom: 1rem;
  }

  li {
    margin-bottom: 0.5rem;
  }

  a {
    color: #2563eb;
    text-decoration: none;
    &:hover {
      text-decoration: underline;
    }
  }
`;

const RelatedTools = styled.div`
  margin-top: 3rem;
  padding-top: 2rem;
  border-top: 1px solid #e5e5e5;
`;

const RelatedToolsTitle = styled.h3`
  font-size: 1.2rem;
  font-weight: 600;
  margin-bottom: 1rem;
  color: #1a1a1a;
`;

const RelatedToolsList = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
`;

const RelatedToolLink = styled(Link)`
  color: #2563eb;
  text-decoration: none;
  font-size: 1rem;
  &:hover {
    text-decoration: underline;
  }
`;

export const ToolContainer = ({ title, playground, description, relatedTools = [] }) => {
  return (
    <Container>
      <PlaygroundSection>
        <Title>{title}</Title>
        {playground}
      </PlaygroundSection>
      <DescriptionSection>
        <Content>{description}</Content>
        {relatedTools.length > 0 && (
          <RelatedTools>
            <RelatedToolsTitle>Related Tools</RelatedToolsTitle>
            <RelatedToolsList>
              {relatedTools.map((tool, index) => (
                <RelatedToolLink key={index} to={tool.url}>
                  {tool.name}
                </RelatedToolLink>
              ))}
            </RelatedToolsList>
          </RelatedTools>
        )}
      </DescriptionSection>
    </Container>
  );
};

