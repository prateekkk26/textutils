import { Link } from 'react-router-dom';
import styled from 'styled-components';

const Container = styled.div`
  min-height: 100vh;
  background: #ffffff;
  color: #1a1a1a;
`;

const Header = styled.header`
  border-bottom: 1px solid #e5e5e5;
  padding: 1.5rem 2rem;
  background: #ffffff;
`;

const Nav = styled.nav`
  max-width: 1200px;
  margin: 0 auto;
  display: flex;
  align-items: center;
  justify-content: space-between;
`;

const Logo = styled(Link)`
  font-size: 1.5rem;
  font-weight: 600;
  color: #1a1a1a;
  text-decoration: none;
  &:hover {
    color: #2563eb;
  }
`;

const Main = styled.main`
  max-width: 1200px;
  margin: 0 auto;
  padding: 2rem;
`;

const Footer = styled.footer`
  border-top: 1px solid #e5e5e5;
  padding: 2rem;
  text-align: center;
  color: #666;
  font-size: 0.9rem;
  margin-top: 4rem;
`;

const FooterLinks = styled.div`
  display: flex;
  justify-content: center;
  gap: 1.5rem;
  margin-top: 1rem;
  flex-wrap: wrap;
`;

const FooterLink = styled(Link)`
  color: #666;
  text-decoration: none;
  &:hover {
    color: #2563eb;
  }
`;

export const Layout = ({ children }) => {
  return (
    <Container>
      <Header>
        <Nav>
          <Logo to="/">TexxtUtils</Logo>
        </Nav>
      </Header>
      <Main>{children}</Main>
      <Footer>
        <div>© {new Date().getFullYear()} TexxtUtils. All processing happens locally in your browser.</div>
        <FooterLinks>
          <FooterLink to="/privacy-policy">Privacy Policy</FooterLink>
        </FooterLinks>
      </Footer>
    </Container>
  );
};

