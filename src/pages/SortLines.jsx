import { useState } from 'react';
import { Layout } from '../components/Layout';
import { ToolContainer } from '../components/ToolContainer';
import { TextArea } from '../components/TextArea';
import { Button } from '../components/Button';
import { ButtonGroup } from '../components/ButtonGroup';
import { OutputArea } from '../components/OutputArea';
import { sortLines } from '../utils/textUtils';
import { copyToClipboard } from '../utils/copyToClipboard';

const SortLines = () => {
  const [text, setText] = useState('');
  const [output, setOutput] = useState('');

  const handleClear = () => {
    setText('');
    setOutput('');
  };

  const handleSort = (ascending = true) => {
    setOutput(sortLines(text, ascending));
  };

  const handleCopy = async () => {
    if (output) {
      await copyToClipboard(output);
    }
  };

  const description = (
    <>
      <h2>What is Sort Lines?</h2>
      <p>
        This tool sorts the lines of your text alphabetically. You can sort in 
        ascending order (A-Z) or descending order (Z-A). Empty lines are automatically 
        filtered out before sorting.
      </p>

      <h2>Common Use Cases</h2>
      <ul>
        <li><strong>List Organization:</strong> Alphabetize lists of names, items, or terms</li>
        <li><strong>Data Sorting:</strong> Organize lines of data in text files</li>
        <li><strong>Content Management:</strong> Sort entries in lists and directories</li>
        <li><strong>Code Organization:</strong> Sort import statements or configuration entries</li>
        <li><strong>Reference Lists:</strong> Alphabetize bibliographies and reference lists</li>
      </ul>

      <h2>How It Works</h2>
      <p>
        The tool splits your text by line breaks, removes empty lines, and sorts 
        the remaining lines alphabetically. The sorting is case-sensitive, with 
        uppercase letters typically coming before lowercase letters in standard sorting.
      </p>

      <h2>Frequently Asked Questions</h2>
      <h3>Is the sorting case-sensitive?</h3>
      <p>
        Yes, the sorting is case-sensitive. Uppercase letters are sorted separately 
        from lowercase letters. For case-insensitive sorting, consider converting 
        your text to lowercase first using the Case Converter tool.
      </p>

      <h3>What happens to empty lines?</h3>
      <p>
        Empty lines are automatically removed before sorting, so they won't appear 
        in the output.
      </p>

      <h3>Can I sort numbers?</h3>
      <p>
        Yes, numbers are sorted alphabetically (as strings), not numerically. 
        For example, "10" comes before "2" in alphabetical sorting.
      </p>
    </>
  );

  const relatedTools = [
    { name: 'Remove Extra Spaces', url: '/remove-extra-spaces' },
    { name: 'Case Converter', url: '/case-converter' },
    { name: 'Remove Line Breaks', url: '/remove-line-breaks' }
  ];

  return (
    <Layout>
      <ToolContainer
        title="Sort Lines – Alphabetize Text Lines Online"
        playground={
          <>
            <TextArea value={text} onChange={setText} />
            <ButtonGroup>
              <Button onClick={handleClear}>Clear</Button>
              <Button onClick={() => handleSort(true)} variant="primary">Sort A-Z</Button>
              <Button onClick={() => handleSort(false)} variant="primary">Sort Z-A</Button>
            </ButtonGroup>
            <OutputArea label="Sorted Lines" value={output} />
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

export default SortLines;

