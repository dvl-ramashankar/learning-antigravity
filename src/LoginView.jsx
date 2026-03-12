import React from 'react';
import { LoginComponent } from './components/Login';

const LoginView = () => {
    const handleLogin = (data) => {
        console.log('Login submitted:', data);
    };

    const handleSocialLogin = (provider) => {
        console.log('Social login with:', provider);
    };

    return (
        <LoginComponent
            onSubmit={handleLogin}
            onSocialLogin={handleSocialLogin}
            footerContent={
                <p>Don't have an account? <span onClick={() => console.log('Navigate to signup')}>Create Account</span></p>
            }
        />
    );
};

export default LoginView;
