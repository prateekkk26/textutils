import { useState, useEffect } from 'react';
import { Layout } from '../components/Layout';
import { ToolContainer } from '../components/ToolContainer';
import { TextArea } from '../components/TextArea';
import { InputGroup } from '../components/InputGroup';
import { Button } from '../components/Button';
import { ButtonGroup } from '../components/ButtonGroup';
import { OutputArea } from '../components/OutputArea';
import { addPrefixToLines, addSuffixToLines } from '../utils/textUtils';
import { copyToClipboard } from '../utils/copyToClipboard';

const AddPrefixSuffix = () => {
  const [text, setText] = useState('');
  const [prefix, setPrefix] = useState('');
  const [suffix, setSuffix] = useState('');
  const [output, setOutput] = useState('');

  useEffect(() => {
    let result = text;
    if (prefix) {
      result = addPrefixToLines(result, prefix);
    }
    if (suffix) {
      result = addSuffixToLines(result, suffix);
    }
    setOutput(result);
  }, [text, prefix, suffix]);

  const handleClear = () => {
    setText('');
    setPrefix('');
    setSuffix('');
    setOutput('');
  };

  const handleCopy = async () => {
    if (output) {
      await copyToClipboard(output);
    }
  };

  const description = (
    <>
      <h2>What is Add Prefix/Suffix to Lines?</h2>
      <p>
        This tool adds a prefix (text at the start) and/or suffix (text at the end) 
        to each line of your text. It's useful for formatting lists, adding markers, 
        or preparing text for specific formats.
      </p>

      <h2>Common Use Cases</h2>
      <ul>
        <li><strong>List Formatting:</strong> Add bullets, numbers, or markers to list items</li>
        <li><strong>Code Generation:</strong> Add prefixes like variable names or function calls</li>
        <li><strong>Data Formatting:</strong> Add delimiters or formatting to each line</li>
        <li><strong>Content Marking:</strong> Add tags or labels to lines of text</li>
        <li><strong>Text Processing:</strong> Prepare text for import into other systems</li>
      </ul>

      <h2>How It Works</h2>
      <p>
        You can add a prefix, suffix, or both to each line. The prefix is added at 
        the beginning of each line, and the suffix is added at the end. Both can 
        be used together.
      </p>

      <h2>Frequently Asked Questions</h2>
      <h3>Can I use both prefix and suffix together?</h3>
      <p>
        Yes, you can add both a prefix and suffix to each line. They will be applied 
        in that order.
      </p>

      <h3>What if a line is empty?</h3>
      <p>
        Empty lines will still receive the prefix and/or suffix, so they won't be 
        completely empty in the output.
      </p>

      <h3>Can I add spaces or special characters?</h3>
      <p>
        Yes, you can add any text including spaces, special characters, or symbols 
        as prefix or suffix.
      </p>
    </>
  );

  const relatedTools = [
    { name: 'Add Line Numbers', url: '/add-line-numbers' },
    { name: 'Text Splitter', url: '/text-splitter' },
    { name: 'Text Joiner', url: '/text-joiner' }
  ];

  return (
    <Layout>
      <ToolContainer
        title="Add Prefix/Suffix to Lines – Format Text Lines Online"
        playground={
          <>
            <TextArea value={text} onChange={setText} />
            <InputGroup
              label="Prefix (added to start of each line)"
              value={prefix}
              onChange={setPrefix}
              placeholder="e.g., • or 1. "
            />
            <InputGroup
              label="Suffix (added to end of each line)"
              value={suffix}
              onChange={setSuffix}
              placeholder="e.g., ; or ,"
            />
            <ButtonGroup>
              <Button onClick={handleClear}>Clear</Button>
            </ButtonGroup>
            <OutputArea label="Formatted Text" value={output} />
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

export default AddPrefixSuffix;

