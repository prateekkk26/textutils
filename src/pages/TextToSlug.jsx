import { useState, useEffect } from 'react';
import { Layout } from '../components/Layout';
import { ToolContainer } from '../components/ToolContainer';
import { TextArea } from '../components/TextArea';
import { Button } from '../components/Button';
import { ButtonGroup } from '../components/ButtonGroup';
import { OutputArea } from '../components/OutputArea';
import { textToSlug } from '../utils/textUtils';
import { copyToClipboard } from '../utils/copyToClipboard';

const TextToSlug = () => {
  const [text, setText] = useState('');
  const [output, setOutput] = useState('');

  useEffect(() => {
    setOutput(textToSlug(text));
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
      <h2>What is Text to Slug?</h2>
      <p>
        This tool converts your text into a URL-friendly slug. A slug is a simplified 
        version of text that can be used in URLs, filenames, and identifiers. It converts 
        text to lowercase, replaces spaces with hyphens, and removes special characters.
      </p>

      <h2>Common Use Cases</h2>
      <ul>
        <li><strong>URL Creation:</strong> Generate clean URLs for blog posts and web pages</li>
        <li><strong>Filename Generation:</strong> Create valid filenames from text titles</li>
        <li><strong>SEO Optimization:</strong> Create search-engine-friendly URL slugs</li>
        <li><strong>Database Identifiers:</strong> Generate unique identifiers from text</li>
        <li><strong>Content Management:</strong> Create slugs for articles, products, and pages</li>
      </ul>

      <h2>How It Works</h2>
      <p>
        The tool converts your text by: converting to lowercase, replacing spaces and 
        underscores with hyphens, removing special characters, and trimming leading 
        and trailing hyphens. The result is a clean, URL-friendly string.
      </p>

      <h2>Frequently Asked Questions</h2>
      <h3>What characters are removed?</h3>
      <p>
        Special characters (anything that's not a letter, number, space, or hyphen) 
        are removed. Only alphanumeric characters and hyphens remain in the final slug.
      </p>

      <h3>Are accented characters handled?</h3>
      <p>
        Accented characters are preserved as-is. For best results with international 
        characters, you may want to normalize them first.
      </p>

      <h3>Can I use this for filenames?</h3>
      <p>
        Yes, the generated slugs are safe to use as filenames on most operating systems, 
        as they only contain lowercase letters, numbers, and hyphens.
      </p>
    </>
  );

  const relatedTools = [
    { name: 'Case Converter', url: '/case-converter' },
    { name: 'Remove Extra Spaces', url: '/remove-extra-spaces' },
    { name: 'Word Counter', url: '/word-counter' }
  ];

  return (
    <Layout>
      <ToolContainer
        title="Text to Slug – Convert Text to URL-Friendly Slug"
        playground={
          <>
            <TextArea value={text} onChange={setText} />
            <ButtonGroup>
              <Button onClick={handleClear}>Clear</Button>
            </ButtonGroup>
            <OutputArea label="URL Slug" value={output} />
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

export default TextToSlug;

