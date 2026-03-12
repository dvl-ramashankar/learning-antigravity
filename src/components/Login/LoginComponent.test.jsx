import { render, screen } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import LoginComponent from './LoginComponent';

describe('LoginComponent', () => {
    it('renders with custom title and subtitle', () => {
        render(
            <LoginComponent
                title="Custom Title"
                subtitle="Custom Subtitle"
            />
        );
        expect(screen.getByText('Custom Title')).toBeInTheDocument();
        expect(screen.getByText('Custom Subtitle')).toBeInTheDocument();
    });

    it('hides social login when showSocial is false', () => {
        const { container } = render(<LoginComponent showSocial={false} />);
        expect(container.querySelector('.social-login')).not.toBeInTheDocument();
    });

    it('renders footer content when provided', () => {
        render(<LoginComponent footerContent={<span>Test Footer</span>} />);
        expect(screen.getByText('Test Footer')).toBeInTheDocument();
    });
});
