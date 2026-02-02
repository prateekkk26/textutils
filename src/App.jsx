import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Home } from './pages/Home';
import WordCounter from './pages/WordCounter';
import CaseConverter from './pages/CaseConverter';
import RemoveLineBreaks from './pages/RemoveLineBreaks';
import RemoveExtraSpaces from './pages/RemoveExtraSpaces';
import SortLines from './pages/SortLines';
import TextToSlug from './pages/TextToSlug';
import FindAndReplace from './pages/FindAndReplace';
import ReverseText from './pages/ReverseText';
import RemoveDuplicateLines from './pages/RemoveDuplicateLines';
import AddLineNumbers from './pages/AddLineNumbers';
import RemoveHtmlTags from './pages/RemoveHtmlTags';
import ExtractEmails from './pages/ExtractEmails';
import ExtractUrls from './pages/ExtractUrls';
import RemoveSpecialCharacters from './pages/RemoveSpecialCharacters';
import AddPrefixSuffix from './pages/AddPrefixSuffix';
import TextSplitter from './pages/TextSplitter';
import TextJoiner from './pages/TextJoiner';
import CountOccurrences from './pages/CountOccurrences';
import PrivacyPolicy from './pages/PrivacyPolicy';
import { SEO } from './components/SEO';

function App() {
  return (
    <Router>
      <Routes>
        <Route 
          path="/" 
          element={
            <>
              <SEO 
                title="TexxtUtils - Simple Online Tools to Format & Clean Text"
                description="Free text utilities that run instantly in your browser. No login, no data storage. Word counter, case converter, and more."
              />
              <Home />
            </>
          } 
        />
        <Route 
          path="/word-counter" 
          element={
            <>
              <SEO 
                title="Word Counter – Count Words & Characters Online | TexxtUtils"
                description="Free online word counter. Count words, characters (with and without spaces), sentences, and paragraphs instantly. No login required."
              />
              <WordCounter />
            </>
          } 
        />
        <Route 
          path="/case-converter" 
          element={
            <>
              <SEO 
                title="Case Converter – Convert Text Case Online | TexxtUtils"
                description="Convert text to uppercase, lowercase, title case, or sentence case instantly. Free online case converter tool."
              />
              <CaseConverter />
            </>
          } 
        />
        <Route 
          path="/remove-line-breaks" 
          element={
            <>
              <SEO 
                title="Remove Line Breaks – Convert Text to Single Paragraph | TexxtUtils"
                description="Remove hard line breaks from text and convert it into a single paragraph. Free online text formatting tool."
              />
              <RemoveLineBreaks />
            </>
          } 
        />
        <Route 
          path="/remove-extra-spaces" 
          element={
            <>
              <SEO 
                title="Remove Extra Spaces – Clean Up Text Formatting | TexxtUtils"
                description="Remove extra spaces, tabs, and empty lines from your text. Free online text cleanup tool."
              />
              <RemoveExtraSpaces />
            </>
          } 
        />
        <Route 
          path="/sort-lines" 
          element={
            <>
              <SEO 
                title="Sort Lines – Alphabetize Text Lines Online | TexxtUtils"
                description="Sort lines alphabetically in ascending or descending order. Free online line sorting tool."
              />
              <SortLines />
            </>
          } 
        />
        <Route 
          path="/text-to-slug" 
          element={
            <>
              <SEO 
                title="Text to Slug – Convert Text to URL-Friendly Slug | TexxtUtils"
                description="Convert text to URL-friendly slugs. Lowercase, replace spaces with hyphens, remove special characters."
              />
              <TextToSlug />
            </>
          } 
        />
        <Route 
          path="/find-and-replace" 
          element={
            <>
              <SEO 
                title="Find and Replace – Replace Text Instantly | TexxtUtils"
                description="Find and replace text strings with instant results. Replace all occurrences in your text."
              />
              <FindAndReplace />
            </>
          } 
        />
        <Route 
          path="/reverse-text" 
          element={
            <>
              <SEO 
                title="Reverse Text – Reverse Characters, Words & Lines | TexxtUtils"
                description="Reverse characters, words, or lines in your text. Free online text reversal tool."
              />
              <ReverseText />
            </>
          } 
        />
        <Route 
          path="/remove-duplicate-lines" 
          element={
            <>
              <SEO 
                title="Remove Duplicate Lines – Deduplicate Text Online | TexxtUtils"
                description="Remove duplicate lines from text while preserving order. Free online text deduplication tool."
              />
              <RemoveDuplicateLines />
            </>
          } 
        />
        <Route 
          path="/add-line-numbers" 
          element={
            <>
              <SEO 
                title="Add Line Numbers – Number Text Lines Online | TexxtUtils"
                description="Add line numbers to text. Number each line with customizable starting number."
              />
              <AddLineNumbers />
            </>
          } 
        />
        <Route 
          path="/remove-html-tags" 
          element={
            <>
              <SEO 
                title="Remove HTML Tags – Strip HTML from Text Online | TexxtUtils"
                description="Remove all HTML tags from text, leaving only plain text content."
              />
              <RemoveHtmlTags />
            </>
          } 
        />
        <Route 
          path="/extract-emails" 
          element={
            <>
              <SEO 
                title="Extract Emails – Extract Email Addresses from Text | TexxtUtils"
                description="Extract all email addresses from text. Free online email extraction tool."
              />
              <ExtractEmails />
            </>
          } 
        />
        <Route 
          path="/extract-urls" 
          element={
            <>
              <SEO 
                title="Extract URLs – Extract Links from Text Online | TexxtUtils"
                description="Extract all URLs and web links from text. Free online URL extraction tool."
              />
              <ExtractUrls />
            </>
          } 
        />
        <Route 
          path="/remove-special-characters" 
          element={
            <>
              <SEO 
                title="Remove Special Characters – Clean Text Online | TexxtUtils"
                description="Remove special characters from text. Keep only alphanumeric characters or remove specific characters."
              />
              <RemoveSpecialCharacters />
            </>
          } 
        />
        <Route 
          path="/add-prefix-suffix" 
          element={
            <>
              <SEO 
                title="Add Prefix/Suffix to Lines – Format Text Lines Online | TexxtUtils"
                description="Add prefix or suffix to each line of text. Format lists and text lines easily."
              />
              <AddPrefixSuffix />
            </>
          } 
        />
        <Route 
          path="/text-splitter" 
          element={
            <>
              <SEO 
                title="Text Splitter – Split Text by Delimiter Online | TexxtUtils"
                description="Split text by delimiter. Convert comma-separated or delimited text to line-separated format."
              />
              <TextSplitter />
            </>
          } 
        />
        <Route 
          path="/text-joiner" 
          element={
            <>
              <SEO 
                title="Text Joiner – Join Lines with Delimiter Online | TexxtUtils"
                description="Join multiple lines of text with a delimiter. Convert line-separated text to delimited format."
              />
              <TextJoiner />
            </>
          } 
        />
        <Route 
          path="/count-occurrences" 
          element={
            <>
              <SEO 
                title="Count Occurrences – Count Word/Phrase Frequency Online | TexxtUtils"
                description="Count how many times a word or phrase appears in text. Case-sensitive or case-insensitive search."
              />
              <CountOccurrences />
            </>
          } 
        />
        <Route 
          path="/privacy-policy" 
          element={
            <>
              <SEO 
                title="Privacy Policy | TexxtUtils"
                description="Privacy policy for TexxtUtils. Learn how we protect your privacy and handle your data."
              />
              <PrivacyPolicy />
            </>
          } 
        />
      </Routes>
    </Router>
  );
}

export default App;

