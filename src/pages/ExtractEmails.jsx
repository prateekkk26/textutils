import { useState, useEffect } from 'react';
import { Layout } from '../components/Layout';
import { ToolContainer } from '../components/ToolContainer';
import { TextArea } from '../components/TextArea';
import { Button } from '../components/Button';
import { ButtonGroup } from '../components/ButtonGroup';
import { OutputArea } from '../components/OutputArea';
import { extractEmails } from '../utils/textUtils';
import { copyToClipboard } from '../utils/copyToClipboard';

const ExtractEmails = () => {
  const [text, setText] = useState('');
  const [output, setOutput] = useState('');

  useEffect(() => {
    setOutput(extractEmails(text));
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
      <h2>What is Extract Emails?</h2>
      <p>
        This tool scans your text and extracts all email addresses, displaying them 
        one per line. Duplicate emails are automatically removed, making it easy to 
        build contact lists or extract email addresses from documents.
      </p>

      <h2>Common Use Cases</h2>
      <ul>
        <li><strong>Contact List Building:</strong> Extract emails from documents or web pages</li>
        <li><strong>Email Harvesting:</strong> Collect email addresses from text content</li>
        <li><strong>Data Cleaning:</strong> Extract and organize email addresses from mixed content</li>
        <li><strong>Document Analysis:</strong> Find all email addresses in a document</li>
        <li><strong>List Management:</strong> Create clean email lists from unstructured text</li>
      </ul>

      <h2>How It Works</h2>
      <p>
        The tool uses pattern matching to identify email addresses based on the 
        standard email format (username@domain.com). All found emails are listed 
        one per line, with duplicates automatically removed.
      </p>

      <h2>Frequently Asked Questions</h2>
      <h3>Are duplicate emails removed?</h3>
      <p>
        Yes, duplicate email addresses are automatically removed, so each unique 
        email appears only once in the output.
      </p>

      <h3>What email formats are supported?</h3>
      <p>
        The tool recognizes standard email formats with alphanumeric characters, 
        dots, hyphens, and underscores in the username and domain parts.
      </p>

      <h3>Can I extract emails from HTML?</h3>
      <p>
        Yes, the tool works with any text, including HTML. You may want to use 
        "Remove HTML Tags" first to clean the content.
      </p>
    </>
  );

  const relatedTools = [
    { name: 'Extract URLs', url: '/extract-urls' },
    { name: 'Remove HTML Tags', url: '/remove-html-tags' },
    { name: 'Remove Duplicate Lines', url: '/remove-duplicate-lines' }
  ];

  return (
    <Layout>
      <ToolContainer
        title="Extract Emails – Extract Email Addresses from Text"
        playground={
          <>
            <TextArea value={text} onChange={setText} />
            <ButtonGroup>
              <Button onClick={handleClear}>Clear</Button>
            </ButtonGroup>
            <OutputArea label="Extracted Email Addresses" value={output} />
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

export default ExtractEmails;

