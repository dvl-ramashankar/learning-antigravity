import React from 'react';
import { motion } from 'framer-motion';
import { Github, Twitter, Chrome } from 'lucide-react';

const SocialLogin = ({ onSocialLogin, providers = ['google', 'github', 'twitter'] }) => {
    const handleSocialClick = (provider) => {
        if (onSocialLogin) {
            onSocialLogin(provider);
        }
    };

    const icons = {
        google: <Chrome size={20} />,
        github: <Github size={20} />,
        twitter: <Twitter size={20} />
    };

    return (
        <div className="social-login">
            <div className="divider">Or continue with</div>
            <div className="social-buttons">
                {providers.map((provider) => (
                    <motion.div
                        key={provider}
                        className="social-btn"
                        whileHover={{ y: -4 }}
                        onClick={() => handleSocialClick(provider)}
                    >
                        {icons[provider]}
                    </motion.div>
                ))}
            </div>
        </div>
    );
};

export default SocialLogin;
