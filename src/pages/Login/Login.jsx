import React, { useState } from 'react';
import './Login.css';
import { useNavigate } from 'react-router-dom';

const Login = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const navigate = useNavigate();

    const handleLogin = (e) => {
        e.preventDefault();
        // Mock login
        navigate('/');
    };

    return (
        <div className="login-screen">
            <div className="login-background">
                <img
                    className="login-logo"
                    src="https://upload.wikimedia.org/wikipedia/commons/7/7a/Logonetflix.png"
                    alt="Netflix Logo"
                />
                <button className="login-button" onClick={() => navigate('/login')}>
                    Sign In
                </button>
                <div className="login-gradient" />
            </div>

            <div className="login-body">
                <form className="login-form" onSubmit={handleLogin}>
                    <h1>Sign In</h1>
                    <input
                        type="email"
                        placeholder="Email or phone number"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                    />
                    <input
                        type="password"
                        placeholder="Password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                    />
                    <button type="submit" className="login-submit-btn">
                        Sign In
                    </button>
                    <div className="login-help">
                        <div className="remember-me">
                            <input type="checkbox" id="remember" />
                            <label htmlFor="remember">Remember me</label>
                        </div>
                        <span>Need help?</span>
                    </div>
                    <div className="login-footer">
                        <span className="signup-gray">New to Netflix? </span>
                        <span className="signup-link">Sign up now.</span>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default Login;
