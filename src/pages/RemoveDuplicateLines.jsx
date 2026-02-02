import { useState, useEffect } from 'react';
import { Layout } from '../components/Layout';
import { ToolContainer } from '../components/ToolContainer';
import { TextArea } from '../components/TextArea';
import { Button } from '../components/Button';
import { ButtonGroup } from '../components/ButtonGroup';
import { OutputArea } from '../components/OutputArea';
import { removeDuplicateLines } from '../utils/textUtils';
import { copyToClipboard } from '../utils/copyToClipboard';

const RemoveDuplicateLines = () => {
  const [text, setText] = useState('');
  const [output, setOutput] = useState('');

  useEffect(() => {
    setOutput(removeDuplicateLines(text));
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
      <h2>What is Remove Duplicate Lines?</h2>
      <p>
        This tool removes duplicate lines from your text while preserving the order 
        of the first occurrence of each unique line. It's useful for cleaning up lists, 
        data files, and text documents that contain repeated entries.
      </p>

      <h2>Common Use Cases</h2>
      <ul>
        <li><strong>Data Cleaning:</strong> Remove duplicate entries from lists and datasets</li>
        <li><strong>Log Analysis:</strong> Clean up log files by removing duplicate log entries</li>
        <li><strong>List Management:</strong> Deduplicate lists of names, emails, or items</li>
        <li><strong>Code Cleanup:</strong> Remove duplicate lines from code or configuration files</li>
        <li><strong>Content Deduplication:</strong> Clean up content that has been accidentally duplicated</li>
      </ul>

      <h2>How It Works</h2>
      <p>
        The tool processes your text line by line, keeping only the first occurrence 
        of each unique line. Lines are compared exactly as they appear, including 
        whitespace and capitalization.
      </p>

      <h2>Frequently Asked Questions</h2>
      <h3>Is the comparison case-sensitive?</h3>
      <p>
        Yes, the comparison is case-sensitive. "Hello" and "hello" are treated as 
        different lines.
      </p>

      <h3>What about whitespace?</h3>
      <p>
        Whitespace is preserved. Lines with different amounts of whitespace are 
        considered different.
      </p>

      <h3>Does it preserve the order?</h3>
      <p>
        Yes, the tool preserves the order of the first occurrence of each unique line.
      </p>
    </>
  );

  const relatedTools = [
    { name: 'Sort Lines', url: '/sort-lines' },
    { name: 'Remove Extra Spaces', url: '/remove-extra-spaces' },
    { name: 'Add Line Numbers', url: '/add-line-numbers' }
  ];

  return (
    <Layout>
      <ToolContainer
        title="Remove Duplicate Lines – Deduplicate Text Online"
        playground={
          <>
            <TextArea value={text} onChange={setText} />
            <ButtonGroup>
              <Button onClick={handleClear}>Clear</Button>
            </ButtonGroup>
            <OutputArea label="Text Without Duplicates" value={output} />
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

export default RemoveDuplicateLines;

