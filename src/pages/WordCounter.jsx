import { useState } from 'react';
import { Layout } from '../components/Layout';
import { ToolContainer } from '../components/ToolContainer';
import { TextArea } from '../components/TextArea';
import { Button } from '../components/Button';
import { ButtonGroup } from '../components/ButtonGroup';
import { OutputArea } from '../components/OutputArea';
import { countWords, countCharacters, countSentences, countParagraphs } from '../utils/textUtils';
import { copyToClipboard } from '../utils/copyToClipboard';

const WordCounter = () => {
  const [text, setText] = useState('');

  const handleClear = () => {
    setText('');
  };

  const stats = [
    { label: 'Words', value: countWords(text) },
    { label: 'Characters (with spaces)', value: countCharacters(text, true) },
    { label: 'Characters (no spaces)', value: countCharacters(text, false) },
    { label: 'Sentences', value: countSentences(text) },
    { label: 'Paragraphs', value: countParagraphs(text) }
  ];

  const description = (
    <>
      <h2>What is a Word Counter?</h2>
      <p>
        A word counter is a tool that analyzes your text and provides detailed statistics 
        about its content. It counts words, characters (with and without spaces), sentences, 
        and paragraphs instantly as you type.
      </p>

      <h2>Common Use Cases</h2>
      <ul>
        <li><strong>Academic Writing:</strong> Check word count for essays, research papers, and assignments</li>
        <li><strong>Content Creation:</strong> Ensure blog posts and articles meet length requirements</li>
        <li><strong>Social Media:</strong> Stay within character limits for tweets and posts</li>
        <li><strong>Professional Writing:</strong> Verify document length for reports and proposals</li>
        <li><strong>Creative Writing:</strong> Track progress on novels, short stories, and scripts</li>
      </ul>

      <h2>Frequently Asked Questions</h2>
      <h3>How does the word counter work?</h3>
      <p>
        The word counter analyzes your text in real-time, splitting it by whitespace to count 
        words and using punctuation patterns to identify sentences and paragraphs.
      </p>

      <h3>Does it count numbers as words?</h3>
      <p>
        Yes, numbers and alphanumeric combinations are counted as words in the word count.
      </p>

      <h3>Is my text stored anywhere?</h3>
      <p>
        No. All processing happens locally in your browser. Your text never leaves your device.
      </p>
    </>
  );

  const relatedTools = [
    { name: 'Case Converter', url: '/case-converter' },
    { name: 'Remove Extra Spaces', url: '/remove-extra-spaces' },
    { name: 'Text to Slug', url: '/text-to-slug' }
  ];

  return (
    <Layout>
      <ToolContainer
        title="Word Counter – Count Words & Characters Online"
        playground={
          <>
            <TextArea value={text} onChange={setText} />
            <ButtonGroup>
              <Button onClick={handleClear}>Clear</Button>
            </ButtonGroup>
            <OutputArea label="Statistics" stats={stats} />
          </>
        }
        description={description}
        relatedTools={relatedTools}
      />
    </Layout>
  );
};

export default WordCounter;

