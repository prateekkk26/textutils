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

          <h2>Data Collection</h2>
          <p>
            <strong>We do not collect, store, or transmit any of your text data.</strong> 
            All text processing happens entirely in your web browser on your device. 
            Your text never leaves your computer or mobile device.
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
          <p>
            TexxtUtils does not use any third-party services that would have access to 
            your text data. The website is designed to function completely independently 
            without external data processing services.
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

          <h2>Analytics</h2>
          <p>
            If we implement analytics in the future, it will only track anonymous usage 
            statistics (such as page views) and will never include any text content 
            or personal information.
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

