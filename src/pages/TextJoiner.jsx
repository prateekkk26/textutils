import { useState, useEffect } from 'react';
import { Layout } from '../components/Layout';
import { ToolContainer } from '../components/ToolContainer';
import { TextArea } from '../components/TextArea';
import { InputGroup } from '../components/InputGroup';
import { Button } from '../components/Button';
import { ButtonGroup } from '../components/ButtonGroup';
import { OutputArea } from '../components/OutputArea';
import { joinText } from '../utils/textUtils';
import { copyToClipboard } from '../utils/copyToClipboard';

const TextJoiner = () => {
  const [text, setText] = useState('');
  const [delimiter, setDelimiter] = useState(',');
  const [output, setOutput] = useState('');

  useEffect(() => {
    setOutput(joinText(text, delimiter));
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
      <h2>What is Text Joiner?</h2>
      <p>
        This tool joins multiple lines of text into a single line, separated by a 
        delimiter of your choice. It's the opposite of Text Splitter, converting 
        line-separated values into delimited format.
      </p>

      <h2>Common Use Cases</h2>
      <ul>
        <li><strong>CSV Creation:</strong> Convert line-separated values to comma-separated format</li>
        <li><strong>List Formatting:</strong> Join list items with commas, semicolons, or other separators</li>
        <li><strong>Data Conversion:</strong> Convert line-separated data to delimited format</li>
        <li><strong>Text Formatting:</strong> Join lines with specific separators for formatting</li>
        <li><strong>Data Export:</strong> Prepare data for systems that require delimited input</li>
      </ul>

      <h2>How It Works</h2>
      <p>
        Enter your text with each item on a separate line. Specify a delimiter 
        (the character or string that will separate the items). The tool will join 
        all non-empty lines with the delimiter.
      </p>

      <h2>Frequently Asked Questions</h2>
      <h3>What delimiters can I use?</h3>
      <p>
        You can use any character or string as a delimiter, including commas, semicolons, 
        spaces, tabs, or custom strings.
      </p>

      <h3>Are empty lines included?</h3>
      <p>
        No, empty lines are automatically filtered out before joining. Only lines 
        with content are included in the output.
      </p>

      <h3>Can I use multiple characters as a delimiter?</h3>
      <p>
        Yes, you can use any string as a delimiter, including multi-character strings 
        like " | " or " - ".
      </p>
    </>
  );

  const relatedTools = [
    { name: 'Text Splitter', url: '/text-splitter' },
    { name: 'Add Prefix/Suffix to Lines', url: '/add-prefix-suffix' },
    { name: 'Remove Line Breaks', url: '/remove-line-breaks' }
  ];

  return (
    <Layout>
      <ToolContainer
        title="Text Joiner – Join Lines with Delimiter Online"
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
            <OutputArea label="Joined Text" value={output} />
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

export default TextJoiner;

