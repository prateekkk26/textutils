import { Layout } from '../components/Layout';
import styled from 'styled-components';

const Container = styled.div`
  max-width: 800px;
  margin: 0 auto;
`;

const Title = styled.h1`
  font-size: 2.5rem;
  font-weight: 600;
  margin-bottom: 2rem;
  color: #1a1a1a;
`;

const Content = styled.div`
  font-size: 1rem;
  line-height: 1.8;
  color: #4a4a4a;

  h2 {
    font-size: 1.5rem;
    font-weight: 600;
    margin-top: 2.5rem;
    margin-bottom: 1rem;
    color: #1a1a1a;
  }

  p {
    margin-bottom: 1.5rem;
  }

  ul {
    margin-left: 2rem;
    margin-bottom: 1.5rem;
  }

  li {
    margin-bottom: 0.75rem;
  }
`;

const PrivacyPolicy = () => {
  return (
    <Layout>
      <Container>
        <Title>Privacy Policy</Title>
        <Content>
          <p><strong>Last Updated:</strong> {new Date().toLocaleDateString()}</p>

          <h2>Overview</h2>
          <p>
            TexxtUtils is committed to protecting your privacy. This privacy policy 
            explains how we handle your data when you use our text utility tools.
          </p>

          <h2>Data Collection and Storage</h2>
          <p>
            <strong>We do not collect, store, or transmit any of your text data.</strong> 
            All text processing happens entirely in your web browser on your device. 
            Your text never leaves your computer or mobile device.
          </p>
          <p>
            <strong>No data storage:</strong> TexxtUtils does not store any of your text 
            content in databases, servers, or any storage systems. Your text is processed 
            locally in your browser and is never saved or transmitted to our servers.
          </p>

          <h2>How It Works</h2>
          <p>
            TexxtUtils is a frontend-only application. When you paste or type text into 
            any of our tools:
          </p>
          <ul>
            <li>All processing occurs locally in your browser using JavaScript</li>
            <li>No data is sent to any server</li>
            <li>No data is stored in databases</li>
            <li>No cookies are used to track your text</li>
            <li>No analytics track the content of your text</li>
          </ul>

          <h2>Third-Party Services</h2>
          
          <h3>Google Analytics</h3>
          <p>
            TexxtUtils uses Google Analytics to collect anonymous usage statistics such 
            as page views, time spent on pages, and general traffic patterns. Google Analytics 
            does not have access to your text content. The analytics data collected includes:
          </p>
          <ul>
            <li>Page views and navigation patterns</li>
            <li>General geographic location (country/city level)</li>
            <li>Device and browser information</li>
            <li>Referral sources</li>
          </ul>
          <p>
            <strong>Important:</strong> Google Analytics does not track, collect, or have 
            access to any text content you enter into our tools. Your text processing remains 
            completely private and local to your device.
          </p>
          <p>
            Google Analytics uses cookies to track user behavior. You can opt out of Google 
            Analytics tracking by installing the <a href="https://tools.google.com/dlpage/gaoptout" target="_blank" rel="noopener noreferrer">Google Analytics Opt-out Browser Add-on</a>.
          </p>

          <h3>Google AdSense</h3>
          <p>
            TexxtUtils may display advertisements through Google AdSense. Google AdSense uses 
            cookies to serve ads based on your browsing history and interests. AdSense does 
            not have access to your text content entered into our tools.
          </p>
          <p>
            <strong>Important:</strong> Google AdSense does not track, collect, or have 
            access to any text content you enter into our tools. Advertisements are served 
            based on general browsing patterns, not on the content of your text.
          </p>
          <p>
            You can opt out of personalized advertising by visiting <a href="https://www.google.com/settings/ads" target="_blank" rel="noopener noreferrer">Google's Ad Settings</a> 
            or by using the <a href="https://www.google.com/ads/preferences" target="_blank" rel="noopener noreferrer">Ads Preferences Manager</a>.
          </p>

          <h2>Browser Storage</h2>
          <p>
            TexxtUtils does not use localStorage, sessionStorage, or any other browser 
            storage mechanisms to save your text. When you refresh the page or close 
            the browser, your text is cleared.
          </p>

          <h2>Cookies</h2>
          <p>
            TexxtUtils does not use cookies to track users or store any information 
            about your usage or text content.
          </p>


          <h2>Changes to This Policy</h2>
          <p>
            We may update this privacy policy from time to time. Any changes will be 
            posted on this page with an updated "Last Updated" date.
          </p>

          <h2>Contact</h2>
          <p>
            If you have any questions about this privacy policy, please contact us 
            through the website.
          </p>

          <h2>Your Rights</h2>
          <p>
            Since we don't collect or store any of your data, there's no data to 
            access, modify, or delete. Your privacy is protected by design.
          </p>
        </Content>
      </Container>
    </Layout>
  );
};

export default PrivacyPolicy;

