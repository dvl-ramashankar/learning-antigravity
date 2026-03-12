import React from 'react';
import { motion } from 'framer-motion';
import LoginForm from './LoginForm';
import SocialLogin from './SocialLogin';
import './Login.css';

const LoginComponent = ({
    title = "Welcome Back",
    subtitle = "Sign in to continue your journey",
    onSubmit,
    onSocialLogin,
    showSocial = true,
    socialProviders,
    footerContent
}) => {
    return (
        <div className="login-wrapper">
            <div className="background-blur">
                <div className="glow-1" />
                <div className="glow-2" />
            </div>

            <motion.div
                className="login-container"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, ease: "easeOut" }}
            >
                <div className="header">
                    <h1>{title}</h1>
                    <p>{subtitle}</p>
                </div>

                <LoginForm onSubmit={onSubmit} />

                {showSocial && (
                    <SocialLogin
                        onSocialLogin={onSocialLogin}
                        providers={socialProviders}
                    />
                )}

                {footerContent && (
                    <div className="footer-text">
                        {footerContent}
                    </div>
                )}
            </motion.div>
        </div>
    );
};

export default LoginComponent;
