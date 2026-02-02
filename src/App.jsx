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
                title="TextUtils - Simple Online Tools to Format & Clean Text"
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
                title="Word Counter – Count Words & Characters Online | TextUtils"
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
                title="Case Converter – Convert Text Case Online | TextUtils"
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
                title="Remove Line Breaks – Convert Text to Single Paragraph | TextUtils"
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
                title="Remove Extra Spaces – Clean Up Text Formatting | TextUtils"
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
                title="Sort Lines – Alphabetize Text Lines Online | TextUtils"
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
                title="Text to Slug – Convert Text to URL-Friendly Slug | TextUtils"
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
                title="Find and Replace – Replace Text Instantly | TextUtils"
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
                title="Reverse Text – Reverse Characters, Words & Lines | TextUtils"
                description="Reverse characters, words, or lines in your text. Free online text reversal tool."
              />
              <ReverseText />
            </>
          } 
        />
        <Route 
          path="/privacy-policy" 
          element={
            <>
              <SEO 
                title="Privacy Policy | TextUtils"
                description="Privacy policy for TextUtils. Learn how we protect your privacy and handle your data."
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

