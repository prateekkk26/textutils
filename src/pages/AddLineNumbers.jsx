import { useState, useEffect } from 'react';
import { Layout } from '../components/Layout';
import { ToolContainer } from '../components/ToolContainer';
import { TextArea } from '../components/TextArea';
import { InputGroup } from '../components/InputGroup';
import { Button } from '../components/Button';
import { ButtonGroup } from '../components/ButtonGroup';
import { OutputArea } from '../components/OutputArea';
import { addLineNumbers } from '../utils/textUtils';
import { copyToClipboard } from '../utils/copyToClipboard';

const AddLineNumbers = () => {
  const [text, setText] = useState('');
  const [startFrom, setStartFrom] = useState('1');
  const [output, setOutput] = useState('');

  useEffect(() => {
    const startNum = parseInt(startFrom) || 1;
    setOutput(addLineNumbers(text, startNum));
  }, [text, startFrom]);

  const handleClear = () => {
    setText('');
    setStartFrom('1');
    setOutput('');
  };

  const handleCopy = async () => {
    if (output) {
      await copyToClipboard(output);
    }
  };

  const description = (
    <>
      <h2>What is Add Line Numbers?</h2>
      <p>
        This tool adds line numbers to each line of your text. You can specify 
        the starting number, making it useful for referencing specific lines in 
        code, documents, or any multi-line text.
      </p>

      <h2>Common Use Cases</h2>
      <ul>
        <li><strong>Code Documentation:</strong> Add line numbers to code snippets for reference</li>
        <li><strong>Text Analysis:</strong> Number lines for easier discussion and referencing</li>
        <li><strong>Educational Materials:</strong> Add line numbers to poems, scripts, or literature</li>
        <li><strong>Error Reporting:</strong> Number lines to help identify issues in text files</li>
        <li><strong>Content Review:</strong> Make it easier to reference specific lines during review</li>
      </ul>

      <h2>How It Works</h2>
      <p>
        The tool processes your text line by line and prepends a number to each line. 
        You can specify the starting number, and the tool will increment from there.
      </p>

      <h2>Frequently Asked Questions</h2>
      <h3>Can I start from a number other than 1?</h3>
      <p>
        Yes, you can specify any starting number. Enter the number you want to 
        start from in the "Start From" field.
      </p>

      <h3>What format are the line numbers?</h3>
      <p>
        Line numbers are formatted as "number. " (number followed by a period and space) 
        before each line.
      </p>

      <h3>Are empty lines numbered?</h3>
      <p>
        Yes, all lines including empty lines are numbered.
      </p>
    </>
  );

  const relatedTools = [
    { name: 'Remove Duplicate Lines', url: '/remove-duplicate-lines' },
    { name: 'Sort Lines', url: '/sort-lines' },
    { name: 'Text Splitter', url: '/text-splitter' }
  ];

  return (
    <Layout>
      <ToolContainer
        title="Add Line Numbers – Number Text Lines Online"
        playground={
          <>
            <TextArea value={text} onChange={setText} />
            <InputGroup
              label="Start From"
              value={startFrom}
              onChange={setStartFrom}
              placeholder="1"
              type="number"
            />
            <ButtonGroup>
              <Button onClick={handleClear}>Clear</Button>
            </ButtonGroup>
            <OutputArea label="Numbered Text" value={output} />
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

export default AddLineNumbers;

