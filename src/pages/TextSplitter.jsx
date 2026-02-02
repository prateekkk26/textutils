import { useState, useEffect } from 'react';
import { Layout } from '../components/Layout';
import { ToolContainer } from '../components/ToolContainer';
import { TextArea } from '../components/TextArea';
import { InputGroup } from '../components/InputGroup';
import { Button } from '../components/Button';
import { ButtonGroup } from '../components/ButtonGroup';
import { OutputArea } from '../components/OutputArea';
import { splitText } from '../utils/textUtils';
import { copyToClipboard } from '../utils/copyToClipboard';

const TextSplitter = () => {
  const [text, setText] = useState('');
  const [delimiter, setDelimiter] = useState(',');
  const [output, setOutput] = useState('');

  useEffect(() => {
    setOutput(splitText(text, delimiter));
  }, [text, delimiter]);

  const handleClear = () => {
    setText('');
    setDelimiter(',');
    setOutput('');
  };

  const handleCopy = async () => {
    if (output) {
      await copyToClipboard(output);
    }
  };

  const description = (
    <>
      <h2>What is Text Splitter?</h2>
      <p>
        This tool splits your text by a specified delimiter (separator) and displays 
        each part on a new line. It's useful for converting comma-separated values, 
        splitting text by any character, or breaking up delimited data.
      </p>

      <h2>Common Use Cases</h2>
      <ul>
        <li><strong>CSV Processing:</strong> Split comma-separated values into separate lines</li>
        <li><strong>Data Conversion:</strong> Convert delimited data to line-separated format</li>
        <li><strong>List Formatting:</strong> Split lists separated by commas, semicolons, or other delimiters</li>
        <li><strong>Text Parsing:</strong> Break up text by specific characters or strings</li>
        <li><strong>Data Preparation:</strong> Prepare data for import into systems that require line-separated values</li>
      </ul>

      <h2>How It Works</h2>
      <p>
        Enter your text and specify a delimiter (the character or string that separates 
        the parts). The tool will split the text at each occurrence of the delimiter 
        and display each part on a new line.
      </p>

      <h2>Frequently Asked Questions</h2>
      <h3>What delimiters can I use?</h3>
      <p>
        You can use any character or string as a delimiter, including commas, semicolons, 
        spaces, tabs, or custom strings.
      </p>

      <h3>What happens to empty parts?</h3>
      <p>
        Empty parts (resulting from consecutive delimiters) will appear as empty lines 
        in the output.
      </p>

      <h3>Can I use multiple characters as a delimiter?</h3>
      <p>
        Yes, you can use any string as a delimiter, including multi-character strings 
        like " | " or " - ".
      </p>
    </>
  );

  const relatedTools = [
    { name: 'Text Joiner', url: '/text-joiner' },
    { name: 'Add Prefix/Suffix to Lines', url: '/add-prefix-suffix' },
    { name: 'Sort Lines', url: '/sort-lines' }
  ];

  return (
    <Layout>
      <ToolContainer
        title="Text Splitter – Split Text by Delimiter Online"
        playground={
          <>
            <TextArea value={text} onChange={setText} />
            <InputGroup
              label="Delimiter (separator)"
              value={delimiter}
              onChange={setDelimiter}
              placeholder="e.g., , or ; or |"
            />
            <ButtonGroup>
              <Button onClick={handleClear}>Clear</Button>
            </ButtonGroup>
            <OutputArea label="Split Text (one item per line)" value={output} />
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

export default TextSplitter;

