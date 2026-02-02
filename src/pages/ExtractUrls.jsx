import { useState, useEffect } from 'react';
import { Layout } from '../components/Layout';
import { ToolContainer } from '../components/ToolContainer';
import { TextArea } from '../components/TextArea';
import { Button } from '../components/Button';
import { ButtonGroup } from '../components/ButtonGroup';
import { OutputArea } from '../components/OutputArea';
import { extractUrls } from '../utils/textUtils';
import { copyToClipboard } from '../utils/copyToClipboard';

const ExtractUrls = () => {
  const [text, setText] = useState('');
  const [output, setOutput] = useState('');

  useEffect(() => {
    setOutput(extractUrls(text));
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
      <h2>What is Extract URLs?</h2>
      <p>
        This tool scans your text and extracts all URLs and web links, displaying 
        them one per line. It finds both full URLs (http://, https://) and www links, 
        making it easy to collect links from documents or web content.
      </p>

      <h2>Common Use Cases</h2>
      <ul>
        <li><strong>Link Collection:</strong> Extract all URLs from documents or web pages</li>
        <li><strong>Content Analysis:</strong> Find all links referenced in text content</li>
        <li><strong>Data Extraction:</strong> Collect URLs from mixed content or HTML</li>
        <li><strong>Reference Building:</strong> Extract links for bibliography or reference lists</li>
        <li><strong>Link Verification:</strong> Extract URLs to check or validate links</li>
      </ul>

      <h2>How It Works</h2>
      <p>
        The tool uses pattern matching to identify URLs starting with http://, https://, 
        or www. All found URLs are listed one per line, with duplicates automatically removed.
      </p>

      <h2>Frequently Asked Questions</h2>
      <h3>Are duplicate URLs removed?</h3>
      <p>
        Yes, duplicate URLs are automatically removed, so each unique URL appears 
        only once in the output.
      </p>

      <h3>What URL formats are detected?</h3>
      <p>
        The tool detects URLs starting with http://, https://, or www. It captures 
        the full URL including the domain and path.
      </p>

      <h3>Can I extract URLs from HTML?</h3>
      <p>
        Yes, the tool works with any text, including HTML. You may want to use 
        "Remove HTML Tags" first if you only want the URLs without HTML markup.
      </p>
    </>
  );

  const relatedTools = [
    { name: 'Extract Emails', url: '/extract-emails' },
    { name: 'Remove HTML Tags', url: '/remove-html-tags' },
    { name: 'Remove Duplicate Lines', url: '/remove-duplicate-lines' }
  ];

  return (
    <Layout>
      <ToolContainer
        title="Extract URLs – Extract Links from Text Online"
        playground={
          <>
            <TextArea value={text} onChange={setText} />
            <ButtonGroup>
              <Button onClick={handleClear}>Clear</Button>
            </ButtonGroup>
            <OutputArea label="Extracted URLs" value={output} />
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

export default ExtractUrls;

