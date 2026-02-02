import { Link } from 'react-router-dom';
import styled from 'styled-components';
import { Layout } from '../components/Layout';

const Container = styled.div`
  max-width: 900px;
  margin: 0 auto;
`;

const Title = styled.h1`
  font-size: 2.5rem;
  font-weight: 600;
  margin-bottom: 1rem;
  line-height: 1.2;
  color: #1a1a1a;
  text-align: center;

  @media (min-width: 768px) {
    font-size: 3rem;
  }
`;

const Subtitle = styled.p`
  font-size: 1.2rem;
  color: #666;
  text-align: center;
  margin-bottom: 3rem;
  line-height: 1.6;
`;

const ToolsGrid = styled.div`
  display: grid;
  grid-template-columns: 1fr;
  gap: 1.5rem;
  margin-bottom: 4rem;

  @media (min-width: 640px) {
    grid-template-columns: repeat(2, 1fr);
  }

  @media (min-width: 968px) {
    grid-template-columns: repeat(3, 1fr);
  }
`;

const ToolCard = styled(Link)`
  padding: 1.5rem;
  border: 2px solid #e5e5e5;
  border-radius: 4px;
  text-decoration: none;
  color: #1a1a1a;
  transition: all 0.2s;
  background: #ffffff;

  &:hover {
    border-color: #2563eb;
    transform: translateY(-2px);
  }
`;

const ToolName = styled.h2`
  font-size: 1.25rem;
  font-weight: 600;
  margin-bottom: 0.5rem;
  color: #1a1a1a;
`;

const ToolDescription = styled.p`
  font-size: 0.95rem;
  color: #666;
  line-height: 1.5;
`;

const InfoSection = styled.div`
  max-width: 700px;
  margin: 4rem auto 0;
  padding: 2rem;
  background: #f9f9f9;
  border-radius: 4px;
  text-align: center;
`;

const InfoTitle = styled.h2`
  font-size: 1.5rem;
  font-weight: 600;
  margin-bottom: 1rem;
  color: #1a1a1a;
`;

const InfoText = styled.p`
  font-size: 1rem;
  color: #4a4a4a;
  line-height: 1.7;
`;

const tools = [
  {
    name: 'Word Counter',
    description: 'Count words, characters, sentences, and paragraphs instantly.',
    url: '/word-counter'
  },
  {
    name: 'Case Converter',
    description: 'Convert text to uppercase, lowercase, title case, or sentence case.',
    url: '/case-converter'
  },
  {
    name: 'Remove Line Breaks',
    description: 'Remove hard line breaks and convert text into a single paragraph.',
    url: '/remove-line-breaks'
  },
  {
    name: 'Remove Extra Spaces',
    description: 'Clean up extra spaces, tabs, and empty lines from your text.',
    url: '/remove-extra-spaces'
  },
  {
    name: 'Sort Lines',
    description: 'Sort lines alphabetically in ascending or descending order.',
    url: '/sort-lines'
  },
  {
    name: 'Text to Slug',
    description: 'Convert text to URL-friendly slugs with hyphens and lowercase.',
    url: '/text-to-slug'
  },
  {
    name: 'Find and Replace',
    description: 'Find and replace text strings with instant results.',
    url: '/find-and-replace'
  },
  {
    name: 'Reverse Text',
    description: 'Reverse characters, words, or lines in your text.',
    url: '/reverse-text'
  },
  {
    name: 'Remove Duplicate Lines',
    description: 'Remove duplicate lines while preserving order.',
    url: '/remove-duplicate-lines'
  },
  {
    name: 'Add Line Numbers',
    description: 'Add line numbers to each line of text.',
    url: '/add-line-numbers'
  },
  {
    name: 'Remove HTML Tags',
    description: 'Strip all HTML tags from text, leaving only plain content.',
    url: '/remove-html-tags'
  },
  {
    name: 'Extract Emails',
    description: 'Extract all email addresses from text automatically.',
    url: '/extract-emails'
  },
  {
    name: 'Extract URLs',
    description: 'Extract all URLs and web links from text.',
    url: '/extract-urls'
  },
  {
    name: 'Remove Special Characters',
    description: 'Remove special characters or keep only alphanumeric text.',
    url: '/remove-special-characters'
  },
  {
    name: 'Add Prefix/Suffix to Lines',
    description: 'Add text to the start or end of each line.',
    url: '/add-prefix-suffix'
  },
  {
    name: 'Text Splitter',
    description: 'Split text by delimiter into separate lines.',
    url: '/text-splitter'
  },
  {
    name: 'Text Joiner',
    description: 'Join multiple lines with a delimiter.',
    url: '/text-joiner'
  },
  {
    name: 'Count Occurrences',
    description: 'Count how many times a word or phrase appears.',
    url: '/count-occurrences'
  }
];

export const Home = () => {
  return (
    <Layout>
      <Container>
        <Title>Text Utilities – Simple Online Tools to Format & Clean Text</Title>
        <Subtitle>
          Fast, privacy-friendly text utilities that run instantly in your browser. 
          No login required, no data stored.
        </Subtitle>

        <ToolsGrid>
          {tools.map((tool) => (
            <ToolCard key={tool.url} to={tool.url}>
              <ToolName>{tool.name}</ToolName>
              <ToolDescription>{tool.description}</ToolDescription>
            </ToolCard>
          ))}
        </ToolsGrid>

        <InfoSection>
          <InfoTitle>Privacy First</InfoTitle>
          <InfoText>
            All text processing happens locally in your browser. No login required, 
            no data stored, no information sent to any server. Your text never leaves 
            your device. Simply paste your text, get instant results, and copy the output.
          </InfoText>
        </InfoSection>
      </Container>
    </Layout>
  );
};

