import { useState, useEffect } from 'react';
import { Layout } from '../components/Layout';
import { ToolContainer } from '../components/ToolContainer';
import { TextArea } from '../components/TextArea';
import { InputGroup } from '../components/InputGroup';
import { Button } from '../components/Button';
import { ButtonGroup } from '../components/ButtonGroup';
import { OutputArea } from '../components/OutputArea';
import { countOccurrences } from '../utils/textUtils';

const CountOccurrences = () => {
  const [text, setText] = useState('');
  const [searchText, setSearchText] = useState('');
  const [caseSensitive, setCaseSensitive] = useState(false);
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (searchText) {
      setCount(countOccurrences(text, searchText, caseSensitive));
    } else {
      setCount(0);
    }
  }, [text, searchText, caseSensitive]);

  const handleClear = () => {
    setText('');
    setSearchText('');
    setCount(0);
  };

  const description = (
    <>
      <h2>What is Count Occurrences?</h2>
      <p>
        This tool counts how many times a specific word or phrase appears in your text. 
        You can choose whether the search is case-sensitive or not, making it useful 
        for analyzing text content and finding patterns.
      </p>

      <h2>Common Use Cases</h2>
      <ul>
        <li><strong>Text Analysis:</strong> Count how often specific words or phrases appear</li>
        <li><strong>Content Review:</strong> Check frequency of keywords or terms</li>
        <li><strong>Data Analysis:</strong> Analyze patterns in text data</li>
        <li><strong>Quality Control:</strong> Verify specific terms appear the correct number of times</li>
        <li><strong>SEO Analysis:</strong> Count keyword occurrences in content</li>
      </ul>

      <h2>How It Works</h2>
      <p>
        Enter your text and the word or phrase you want to count. The tool will 
        search through the text and count all occurrences. You can toggle case-sensitive 
        search to match exactly or ignore case differences.
      </p>

      <h2>Frequently Asked Questions</h2>
      <h3>Is the search case-sensitive?</h3>
      <p>
        You can choose whether the search is case-sensitive. When case-sensitive is 
        enabled, "Hello" and "hello" are treated as different. When disabled, they 
        are treated as the same.
      </p>

      <h3>Does it count partial matches?</h3>
      <p>
        Yes, the tool counts all occurrences of the search text, including when it 
        appears as part of other words. For example, searching for "the" will also 
        count "there" and "other".
      </p>

      <h3>Can I search for phrases?</h3>
      <p>
        Yes, you can search for any phrase or string of characters, not just single words.
      </p>
    </>
  );

  const relatedTools = [
    { name: 'Find and Replace', url: '/find-and-replace' },
    { name: 'Word Counter', url: '/word-counter' },
    { name: 'Text Splitter', url: '/text-splitter' }
  ];

  return (
    <Layout>
      <ToolContainer
        title="Count Occurrences – Count Word/Phrase Frequency Online"
        playground={
          <>
            <TextArea value={text} onChange={setText} />
            <InputGroup
              label="Search For"
              value={searchText}
              onChange={setSearchText}
              placeholder="Word or phrase to count..."
            />
            <div style={{ marginTop: '1rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <input
                type="checkbox"
                id="caseSensitive"
                checked={caseSensitive}
                onChange={(e) => setCaseSensitive(e.target.checked)}
              />
              <label htmlFor="caseSensitive" style={{ fontSize: '0.9rem', color: '#666' }}>
                Case-sensitive search
              </label>
            </div>
            <ButtonGroup>
              <Button onClick={handleClear}>Clear</Button>
            </ButtonGroup>
            <OutputArea 
              label="Count Result" 
              stats={[
                { label: 'Occurrences', value: count }
              ]} 
            />
          </>
        }
        description={description}
        relatedTools={relatedTools}
      />
    </Layout>
  );
};

export default CountOccurrences;

