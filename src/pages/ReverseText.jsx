import { useState } from 'react';
import { Layout } from '../components/Layout';
import { ToolContainer } from '../components/ToolContainer';
import { TextArea } from '../components/TextArea';
import { Button } from '../components/Button';
import { ButtonGroup } from '../components/ButtonGroup';
import { OutputArea } from '../components/OutputArea';
import { reverseCharacters, reverseWords, reverseLines } from '../utils/textUtils';
import { copyToClipboard } from '../utils/copyToClipboard';

const ReverseText = () => {
  const [text, setText] = useState('');
  const [output, setOutput] = useState('');

  const handleClear = () => {
    setText('');
    setOutput('');
  };

  const handleReverse = (reverser) => {
    setOutput(reverser(text));
  };

  const handleCopy = async () => {
    if (output) {
      await copyToClipboard(output);
    }
  };

  const description = (
    <>
      <h2>What is Reverse Text?</h2>
      <p>
        This tool reverses your text in different ways. You can reverse individual 
        characters, reverse the order of words, or reverse the order of lines. 
        This is useful for various creative and practical purposes.
      </p>

      <h2>Common Use Cases</h2>
      <ul>
        <li><strong>Creative Writing:</strong> Create palindromes or reverse text effects</li>
        <li><strong>Data Analysis:</strong> Reverse data for processing or analysis</li>
        <li><strong>Testing:</strong> Test how systems handle reversed text</li>
        <li><strong>Puzzles:</strong> Create or solve text-based puzzles</li>
        <li><strong>Content Formatting:</strong> Reverse lists or ordered content</li>
      </ul>

      <h2>Reversal Types</h2>
      <ul>
        <li><strong>Reverse Characters:</strong> Reverses the order of all characters in the text</li>
        <li><strong>Reverse Words:</strong> Reverses the order of words while keeping characters within words unchanged</li>
        <li><strong>Reverse Lines:</strong> Reverses the order of lines while keeping each line's content unchanged</li>
      </ul>

      <h2>Frequently Asked Questions</h2>
      <h3>What's the difference between reversing characters and words?</h3>
      <p>
        Reversing characters flips every character in the entire text. Reversing words 
        only changes the order of words, so "Hello World" becomes "World Hello" but 
        each word's characters stay in their original order.
      </p>

      <h3>Can I reverse multiple paragraphs?</h3>
      <p>
        Yes, all reversal types work with multiple paragraphs. When reversing lines, 
        each paragraph break is treated as a line break.
      </p>

      <h3>Is the reversal permanent?</h3>
      <p>
        No, the original text remains unchanged. The reversed version appears in the 
        output area, and you can copy it or continue editing the original text.
      </p>
    </>
  );

  const relatedTools = [
    { name: 'Sort Lines', url: '/sort-lines' },
    { name: 'Case Converter', url: '/case-converter' },
    { name: 'Remove Line Breaks', url: '/remove-line-breaks' }
  ];

  return (
    <Layout>
      <ToolContainer
        title="Reverse Text – Reverse Characters, Words & Lines"
        playground={
          <>
            <TextArea value={text} onChange={setText} />
            <ButtonGroup>
              <Button onClick={handleClear}>Clear</Button>
              <Button onClick={() => handleReverse(reverseCharacters)} variant="primary">Reverse Characters</Button>
              <Button onClick={() => handleReverse(reverseWords)} variant="primary">Reverse Words</Button>
              <Button onClick={() => handleReverse(reverseLines)} variant="primary">Reverse Lines</Button>
            </ButtonGroup>
            <OutputArea label="Reversed Text" value={output} />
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

export default ReverseText;

