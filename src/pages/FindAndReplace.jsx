import { useState, useEffect } from 'react';
import { Layout } from '../components/Layout';
import { ToolContainer } from '../components/ToolContainer';
import { TextArea } from '../components/TextArea';
import { InputGroup } from '../components/InputGroup';
import { Button } from '../components/Button';
import { ButtonGroup } from '../components/ButtonGroup';
import { OutputArea } from '../components/OutputArea';
import { findAndReplace } from '../utils/textUtils';
import { copyToClipboard } from '../utils/copyToClipboard';

const FindAndReplace = () => {
  const [text, setText] = useState('');
  const [findText, setFindText] = useState('');
  const [replaceText, setReplaceText] = useState('');
  const [output, setOutput] = useState('');

  useEffect(() => {
    if (findText) {
      setOutput(findAndReplace(text, findText, replaceText, true));
    } else {
      setOutput(text);
    }
  }, [text, findText, replaceText]);

  const handleClear = () => {
    setText('');
    setFindText('');
    setReplaceText('');
    setOutput('');
  };

  const handleCopy = async () => {
    if (output) {
      await copyToClipboard(output);
    }
  };

  const description = (
    <>
      <h2>What is Find and Replace?</h2>
      <p>
        This tool allows you to find specific text strings in your content and replace 
        them with different text. All occurrences are replaced automatically, making it 
        easy to update multiple instances at once.
      </p>

      <h2>Common Use Cases</h2>
      <ul>
        <li><strong>Text Editing:</strong> Replace names, dates, or terms throughout a document</li>
        <li><strong>Content Updates:</strong> Update URLs, email addresses, or contact information</li>
        <li><strong>Formatting Fixes:</strong> Replace formatting characters or symbols</li>
        <li><strong>Data Cleaning:</strong> Standardize terminology or fix typos</li>
        <li><strong>Code Refactoring:</strong> Replace variable names or function calls</li>
      </ul>

      <h2>How It Works</h2>
      <p>
        Enter the text you want to find in the "Find" field and the replacement text 
        in the "Replace" field. The tool automatically replaces all occurrences of 
        the find text with the replace text as you type.
      </p>

      <h2>Frequently Asked Questions</h2>
      <h3>Is the search case-sensitive?</h3>
      <p>
        Yes, the search is case-sensitive. "Hello" and "hello" are treated as different strings.
      </p>

      <h3>What if I want to replace with nothing?</h3>
      <p>
        Simply leave the "Replace" field empty. This will remove all occurrences of 
        the find text from your content.
      </p>

      <h3>Can I replace only the first occurrence?</h3>
      <p>
        Currently, the tool replaces all occurrences. For more control, you can manually 
        edit the text after using the tool.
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
        title="Find and Replace – Replace Text Instantly"
        playground={
          <>
            <TextArea value={text} onChange={setText} />
            <InputGroup
              label="Find"
              value={findText}
              onChange={setFindText}
              placeholder="Text to find..."
            />
            <InputGroup
              label="Replace With"
              value={replaceText}
              onChange={setReplaceText}
              placeholder="Replacement text..."
            />
            <ButtonGroup>
              <Button onClick={handleClear}>Clear</Button>
            </ButtonGroup>
            <OutputArea label="Result" value={output} />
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

export default FindAndReplace;

