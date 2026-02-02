import styled from 'styled-components';

const StyledButton = styled.button`
  padding: 0.75rem 1.5rem;
  font-size: 1rem;
  font-weight: 500;
  border: 2px solid ${props => props.variant === 'primary' ? '#2563eb' : '#e5e5e5'};
  border-radius: 4px;
  background: ${props => props.variant === 'primary' ? '#2563eb' : '#ffffff'};
  color: ${props => props.variant === 'primary' ? '#ffffff' : '#1a1a1a'};
  cursor: pointer;
  transition: all 0.2s;

  &:hover {
    background: ${props => props.variant === 'primary' ? '#1d4ed8' : '#f5f5f5'};
    border-color: ${props => props.variant === 'primary' ? '#1d4ed8' : '#d4d4d4'};
  }

  &:active {
    transform: scale(0.98);
  }

  &:disabled {
    opacity: 0.5;
    cursor: not-allowed;
  }
`;

export const Button = ({ children, onClick, variant = 'default', disabled, ...props }) => {
  return (
    <StyledButton onClick={onClick} variant={variant} disabled={disabled} {...props}>
      {children}
    </StyledButton>
  );
};

