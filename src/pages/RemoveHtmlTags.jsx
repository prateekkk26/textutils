import { useState, useEffect } from 'react';
import { Layout } from '../components/Layout';
import { ToolContainer } from '../components/ToolContainer';
import { TextArea } from '../components/TextArea';
import { Button } from '../components/Button';
import { ButtonGroup } from '../components/ButtonGroup';
import { OutputArea } from '../components/OutputArea';
import { removeHtmlTags } from '../utils/textUtils';
import { copyToClipboard } from '../utils/copyToClipboard';

const RemoveHtmlTags = () => {
  const [text, setText] = useState('');
  const [output, setOutput] = useState('');

  useEffect(() => {
    setOutput(removeHtmlTags(text));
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
      <h2>What is Remove HTML Tags?</h2>
      <p>
        This tool strips all HTML tags from your text, leaving only the plain text 
        content. It's useful for extracting readable text from HTML documents, 
        emails, or web content.
      </p>

      <h2>Common Use Cases</h2>
      <ul>
        <li><strong>Content Extraction:</strong> Extract plain text from HTML documents</li>
        <li><strong>Email Processing:</strong> Remove HTML formatting from email content</li>
        <li><strong>Web Scraping:</strong> Clean HTML content to get readable text</li>
        <li><strong>Document Conversion:</strong> Convert HTML to plain text format</li>
        <li><strong>Content Migration:</strong> Strip HTML when moving content between systems</li>
      </ul>

      <h2>How It Works</h2>
      <p>
        The tool uses pattern matching to identify and remove all HTML tags (anything 
        between &lt; and &gt; brackets) from your text, preserving the text content 
        between tags.
      </p>

      <h2>Frequently Asked Questions</h2>
      <h3>What happens to the text inside HTML tags?</h3>
      <p>
        The text content inside HTML tags is preserved. Only the tags themselves 
        (like &lt;div&gt;, &lt;p&gt;, etc.) are removed.
      </p>

      <h3>Are HTML entities decoded?</h3>
      <p>
        No, HTML entities (like &amp;nbsp; or &amp;lt;) are not automatically decoded. 
        They remain as-is in the output.
      </p>

      <h3>Does it handle nested tags?</h3>
      <p>
        Yes, the tool removes all HTML tags regardless of nesting structure.
      </p>
    </>
  );

  const relatedTools = [
    { name: 'Remove Special Characters', url: '/remove-special-characters' },
    { name: 'Extract URLs', url: '/extract-urls' },
    { name: 'Case Converter', url: '/case-converter' }
  ];

  return (
    <Layout>
      <ToolContainer
        title="Remove HTML Tags – Strip HTML from Text Online"
        playground={
          <>
            <TextArea value={text} onChange={setText} />
            <ButtonGroup>
              <Button onClick={handleClear}>Clear</Button>
            </ButtonGroup>
            <OutputArea label="Plain Text (HTML Tags Removed)" value={output} />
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

export default RemoveHtmlTags;

