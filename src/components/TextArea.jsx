import styled from 'styled-components';

const StyledTextArea = styled.textarea`
  width: 100%;
  min-height: 300px;
  padding: 1rem;
  font-size: 1rem;
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Roboto', 'Oxygen',
    'Ubuntu', 'Cantarell', 'Fira Sans', 'Droid Sans', 'Helvetica Neue',
    sans-serif;
  line-height: 1.6;
  border: 2px solid #e5e5e5;
  border-radius: 4px;
  resize: vertical;
  color: #1a1a1a;
  background: #ffffff;

  &:focus {
    outline: none;
    border-color: #2563eb;
  }

  &::placeholder {
    color: #999;
  }

  @media (min-width: 768px) {
    min-height: 400px;
    font-size: 1.05rem;
  }
`;

export const TextArea = ({ value, onChange, placeholder = 'Paste or type your text here...' }) => {
  return (
    <StyledTextArea
      value={value}
      onChange={(e) => onChange(e.target.value)}
      placeholder={placeholder}
    />
  );
};

