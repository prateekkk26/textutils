import { useState, useEffect } from 'react';
import { Layout } from '../components/Layout';
import { ToolContainer } from '../components/ToolContainer';
import { TextArea } from '../components/TextArea';
import { Button } from '../components/Button';
import { ButtonGroup } from '../components/ButtonGroup';
import { OutputArea } from '../components/OutputArea';
import { removeLineBreaks } from '../utils/textUtils';
import { copyToClipboard } from '../utils/copyToClipboard';

const RemoveLineBreaks = () => {
  const [text, setText] = useState('');
  const [output, setOutput] = useState('');

  useEffect(() => {
    setOutput(removeLineBreaks(text));
  }, [text]);

  const handleClear = () => {
    setText('');
    setOutput('');
  };

  const handleCopy = async () => {
    if (output) {
      await copyToClipboard(output);
    }
  };

  const description = (
    <>
      <h2>What is Remove Line Breaks?</h2>
      <p>
        This tool removes all hard line breaks from your text and converts it into 
        a single continuous paragraph. It's useful for cleaning up text that has 
        unwanted line breaks or formatting issues.
      </p>

      <h2>Common Use Cases</h2>
      <ul>
        <li><strong>Text Cleanup:</strong> Remove unwanted line breaks from copied text</li>
        <li><strong>Document Formatting:</strong> Convert multi-line text into single paragraphs</li>
        <li><strong>Email Preparation:</strong> Clean up text before pasting into email clients</li>
        <li><strong>Data Processing:</strong> Prepare text for systems that require single-line input</li>
        <li><strong>Content Migration:</strong> Fix formatting when moving text between platforms</li>
      </ul>

      <h2>Frequently Asked Questions</h2>
      <h3>What happens to my text?</h3>
      <p>
        All line breaks (newlines) are replaced with spaces, creating a single continuous 
        paragraph. The text content itself remains unchanged.
      </p>

      <h3>Will this remove paragraph breaks?</h3>
      <p>
        Yes, this tool removes all line breaks, including those between paragraphs. 
        If you need to preserve paragraph structure, consider using the "Remove Extra Spaces" tool instead.
      </p>

      <h3>Is the processing instant?</h3>
      <p>
        Yes, the output updates automatically as you type, providing instant results.
      </p>
    </>
  );

  const relatedTools = [
    { name: 'Remove Extra Spaces', url: '/remove-extra-spaces' },
    { name: 'Case Converter', url: '/case-converter' },
    { name: 'Word Counter', url: '/word-counter' }
  ];

  return (
    <Layout>
      <ToolContainer
        title="Remove Line Breaks – Convert Text to Single Paragraph"
        playground={
          <>
            <TextArea value={text} onChange={setText} />
            <ButtonGroup>
              <Button onClick={handleClear}>Clear</Button>
            </ButtonGroup>
            <OutputArea label="Text Without Line Breaks" value={output} />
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

export default RemoveLineBreaks;

