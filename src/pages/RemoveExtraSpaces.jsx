import { useState, useEffect } from 'react';
import { Layout } from '../components/Layout';
import { ToolContainer } from '../components/ToolContainer';
import { TextArea } from '../components/TextArea';
import { Button } from '../components/Button';
import { ButtonGroup } from '../components/ButtonGroup';
import { OutputArea } from '../components/OutputArea';
import { removeExtraSpaces } from '../utils/textUtils';
import { copyToClipboard } from '../utils/copyToClipboard';

const RemoveExtraSpaces = () => {
  const [text, setText] = useState('');
  const [output, setOutput] = useState('');

  useEffect(() => {
    setOutput(removeExtraSpaces(text));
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
      <h2>What is Remove Extra Spaces?</h2>
      <p>
        This tool cleans up your text by removing extra spaces, tabs, and empty lines. 
        It converts multiple consecutive spaces into single spaces, removes tabs, and 
        eliminates unnecessary blank lines while preserving the overall structure of your text.
      </p>

      <h2>Common Use Cases</h2>
      <ul>
        <li><strong>Text Cleanup:</strong> Remove formatting inconsistencies from copied text</li>
        <li><strong>Document Preparation:</strong> Clean up text before formatting or publishing</li>
        <li><strong>Data Cleaning:</strong> Standardize spacing in datasets and text files</li>
        <li><strong>Email Formatting:</strong> Fix spacing issues in email content</li>
        <li><strong>Code Documentation:</strong> Clean up spacing in comments and documentation</li>
      </ul>

      <h2>What Gets Removed?</h2>
      <ul>
        <li>Multiple consecutive spaces (replaced with single space)</li>
        <li>Tabs (converted to spaces)</li>
        <li>Empty lines (blank lines between paragraphs)</li>
        <li>Leading and trailing spaces</li>
      </ul>

      <h2>Frequently Asked Questions</h2>
      <h3>Will this change my paragraph structure?</h3>
      <p>
        The tool removes empty lines but preserves the basic paragraph structure. 
        Single line breaks are maintained, but multiple consecutive empty lines are removed.
      </p>

      <h3>What about indentation?</h3>
      <p>
        Tabs are converted to spaces, and extra spaces are removed. If you need to 
        preserve specific indentation, you may need to adjust the text after processing.
      </p>
    </>
  );

  const relatedTools = [
    { name: 'Remove Line Breaks', url: '/remove-line-breaks' },
    { name: 'Sort Lines', url: '/sort-lines' },
    { name: 'Case Converter', url: '/case-converter' }
  ];

  return (
    <Layout>
      <ToolContainer
        title="Remove Extra Spaces – Clean Up Text Formatting"
        playground={
          <>
            <TextArea value={text} onChange={setText} />
            <ButtonGroup>
              <Button onClick={handleClear}>Clear</Button>
            </ButtonGroup>
            <OutputArea label="Cleaned Text" value={output} />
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

export default RemoveExtraSpaces;

