import { useState, useEffect } from 'react';
import { Layout } from '../components/Layout';
import { ToolContainer } from '../components/ToolContainer';
import { TextArea } from '../components/TextArea';
import { Button } from '../components/Button';
import { ButtonGroup } from '../components/ButtonGroup';
import { OutputArea } from '../components/OutputArea';
import { removeSpecialCharacters } from '../utils/textUtils';
import { copyToClipboard } from '../utils/copyToClipboard';

const RemoveSpecialCharacters = () => {
  const [text, setText] = useState('');
  const [keepOnlyAlphanumeric, setKeepOnlyAlphanumeric] = useState(false);
  const [output, setOutput] = useState('');

  useEffect(() => {
    setOutput(removeSpecialCharacters(text, keepOnlyAlphanumeric));
  }, [text, keepOnlyAlphanumeric]);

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
      <h2>What is Remove Special Characters?</h2>
      <p>
        This tool removes special characters from your text. You can choose to keep 
        only alphanumeric characters and spaces, or remove only certain special 
        characters while preserving others like hyphens and underscores.
      </p>

      <h2>Common Use Cases</h2>
      <ul>
        <li><strong>Data Cleaning:</strong> Clean text data by removing unwanted special characters</li>
        <li><strong>Filename Preparation:</strong> Remove invalid characters for filenames</li>
        <li><strong>Text Normalization:</strong> Standardize text by removing special characters</li>
        <li><strong>Content Processing:</strong> Clean text before processing or analysis</li>
        <li><strong>Formatting Cleanup:</strong> Remove punctuation or symbols from text</li>
      </ul>

      <h2>Removal Options</h2>
      <ul>
        <li><strong>Standard Mode:</strong> Removes special characters but keeps letters, numbers, spaces, hyphens, and underscores</li>
        <li><strong>Alphanumeric Only:</strong> Keeps only letters, numbers, and spaces (removes everything else)</li>
      </ul>

      <h2>Frequently Asked Questions</h2>
      <h3>What's the difference between the two modes?</h3>
      <p>
        Standard mode keeps hyphens and underscores, which is useful for preserving 
        words with hyphens or identifiers. Alphanumeric only mode removes everything 
        except letters, numbers, and spaces.
      </p>

      <h3>Are spaces preserved?</h3>
      <p>
        Yes, spaces are always preserved in both modes.
      </p>

      <h3>What about accented characters?</h3>
      <p>
        Accented characters (like é, ñ, ü) are treated as special characters and 
        will be removed. Only standard ASCII letters and numbers are kept.
      </p>
    </>
  );

  const relatedTools = [
    { name: 'Text to Slug', url: '/text-to-slug' },
    { name: 'Remove HTML Tags', url: '/remove-html-tags' },
    { name: 'Case Converter', url: '/case-converter' }
  ];

  return (
    <Layout>
      <ToolContainer
        title="Remove Special Characters – Clean Text Online"
        playground={
          <>
            <TextArea value={text} onChange={setText} />
            <div style={{ marginTop: '1rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <input
                type="checkbox"
                id="alphanumeric"
                checked={keepOnlyAlphanumeric}
                onChange={(e) => setKeepOnlyAlphanumeric(e.target.checked)}
              />
              <label htmlFor="alphanumeric" style={{ fontSize: '0.9rem', color: '#666' }}>
                Keep only alphanumeric characters and spaces
              </label>
            </div>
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

export default RemoveSpecialCharacters;

