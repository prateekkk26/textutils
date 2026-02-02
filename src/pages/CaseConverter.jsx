import { useState } from 'react';
import { Layout } from '../components/Layout';
import { ToolContainer } from '../components/ToolContainer';
import { TextArea } from '../components/TextArea';
import { Button } from '../components/Button';
import { ButtonGroup } from '../components/ButtonGroup';
import { OutputArea } from '../components/OutputArea';
import { toUpperCase, toLowerCase, toTitleCase, toSentenceCase } from '../utils/textUtils';
import { copyToClipboard } from '../utils/copyToClipboard';

const CaseConverter = () => {
  const [text, setText] = useState('');
  const [output, setOutput] = useState('');

  const handleClear = () => {
    setText('');
    setOutput('');
  };

  const handleConvert = (converter) => {
    const converted = converter(text);
    setOutput(converted);
  };

  const handleCopy = async () => {
    if (output) {
      await copyToClipboard(output);
    }
  };

  const description = (
    <>
      <h2>What is a Case Converter?</h2>
      <p>
        A case converter is a tool that transforms the capitalization of your text. 
        It can convert text to uppercase, lowercase, title case, or sentence case 
        instantly with a single click.
      </p>

      <h2>Common Use Cases</h2>
      <ul>
        <li><strong>Document Formatting:</strong> Standardize capitalization in reports and documents</li>
        <li><strong>Title Creation:</strong> Convert headings to proper title case</li>
        <li><strong>Code Formatting:</strong> Convert variable names and constants to appropriate cases</li>
        <li><strong>Email Headers:</strong> Format subject lines and email content</li>
        <li><strong>Social Media:</strong> Create properly formatted posts and captions</li>
      </ul>

      <h2>Case Types Explained</h2>
      <ul>
        <li><strong>UPPERCASE:</strong> All letters are capitalized</li>
        <li><strong>lowercase:</strong> All letters are in lowercase</li>
        <li><strong>Title Case:</strong> First letter of each word is capitalized</li>
        <li><strong>Sentence case:</strong> First letter of the first word in each sentence is capitalized</li>
      </ul>

      <h2>Frequently Asked Questions</h2>
      <h3>How accurate is the case conversion?</h3>
      <p>
        The converter handles standard English text accurately. Title case capitalizes 
        the first letter of each word, while sentence case capitalizes only the first 
        letter of sentences.
      </p>

      <h3>Can I convert multiple paragraphs?</h3>
      <p>
        Yes, the converter works with any amount of text, including multiple paragraphs.
      </p>
    </>
  );

  const relatedTools = [
    { name: 'Word Counter', url: '/word-counter' },
    { name: 'Text to Slug', url: '/text-to-slug' },
    { name: 'Remove Line Breaks', url: '/remove-line-breaks' }
  ];

  return (
    <Layout>
      <ToolContainer
        title="Case Converter – Convert Text Case Online"
        playground={
          <>
            <TextArea value={text} onChange={setText} />
            <ButtonGroup>
              <Button onClick={handleClear}>Clear</Button>
              <Button onClick={() => handleConvert(toUpperCase)} variant="primary">UPPERCASE</Button>
              <Button onClick={() => handleConvert(toLowerCase)} variant="primary">lowercase</Button>
              <Button onClick={() => handleConvert(toTitleCase)} variant="primary">Title Case</Button>
              <Button onClick={() => handleConvert(toSentenceCase)} variant="primary">Sentence case</Button>
            </ButtonGroup>
            <OutputArea label="Converted Text" value={output} />
            {output && (
              <ButtonGroup>
                <Button onClick={handleCopy} variant="primary">Copy Output</Button>
              </ButtonGroup>
            )}
          </>
        }
        description={description}
        relatedTools={relatedTools}
      />
    </Layout>
  );
};

export default CaseConverter;

