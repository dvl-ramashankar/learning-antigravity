import { render, screen, fireEvent } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import SocialLogin from './SocialLogin';

describe('SocialLogin', () => {
    it('renders correct provider buttons', () => {
        const providers = ['google', 'github'];
        render(<SocialLogin providers={providers} />);

        // Check if correct number of social buttons rendered
        const buttons = document.querySelectorAll('.social-btn');
        expect(buttons).toHaveLength(2);
    });

    it('triggers onSocialLogin when a button is clicked', () => {
        const mockSocialLogin = vi.fn();
        const providers = ['google'];
        render(<SocialLogin onSocialLogin={mockSocialLogin} providers={providers} />);

        const googleBtn = document.querySelector('.social-btn');
        fireEvent.click(googleBtn);

        expect(mockSocialLogin).toHaveBeenCalledWith('google');
    });
});
