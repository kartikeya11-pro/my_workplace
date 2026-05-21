import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import Input from '../components/common/Input';
import Button from '../components/common/Button';
import { Mail, Lock, AlertCircle } from 'lucide-react';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState({});
  
  const { login } = useAuth();
  const navigate = useNavigate();

  const validateForm = () => {
    const newErrors = {};
    if (!email) newErrors.email = 'Email is required';
    else if (!/\S+@\S+\.\S+/.test(email)) newErrors.email = 'Email is invalid';
    if (!password) newErrors.password = 'Password is required';
    return newErrors;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const formErrors = validateForm();
    
    if (Object.keys(formErrors).length > 0) {
      setErrors(formErrors);
      return;
    }

    try {
      setError('');
      setErrors({});
      setLoading(true);
      await login(email, password);
      navigate('/');
    } catch (err) {
      setError('Failed to sign in. Please check your credentials.');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-corp-blue-50 via-white to-corp-blue-100 dark:from-dark-bg dark:via-dark-surface dark:to-dark-bg p-4">
      {/* Background decorative elements */}
      <div className="absolute top-0 left-0 w-96 h-96 bg-corp-accent-blue/10 rounded-full blur-3xl -z-10"></div>
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-corp-accent-teal/10 rounded-full blur-3xl -z-10"></div>

      <div className="w-full max-w-md">
        {/* Card */}
        <div className="bg-white dark:bg-dark-surface rounded-2xl shadow-xl dark:shadow-2xl p-8 border border-corp-blue-100 dark:border-dark-border animate-fade-scale">
          {/* Logo Section */}
          <div className="text-center mb-8 flex flex-col items-center">
            <div className="w-16 h-16 rounded-xl bg-gradient-to-br from-corp-accent-blue to-corp-accent-teal flex items-center justify-center font-bold text-white text-3xl mb-4 shadow-lg">
              MW
            </div>
            <h2 className="text-3xl font-bold text-corp-blue-900 dark:text-white">Welcome Back</h2>
            <p className="text-gray-600 dark:text-gray-400 mt-2 font-medium">Sign in to manage your projects</p>
          </div>
          
          {/* Error Alert */}
          {error && (
            <div className="bg-error/10 text-error border border-error/20 p-4 rounded-lg mb-6 flex items-center gap-3 animate-slide-up">
              <AlertCircle size={20} className="flex-shrink-0" />
              <p className="text-sm font-medium">{error}</p>
            </div>
          )}
          
          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-4">
            <Input 
              label="Email Address" 
              type="email" 
              placeholder="your@email.com" 
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                if (errors.email) {
                  setErrors({...errors, email: ''});
                }
              }}
              error={errors.email}
              required
            />
            <Input 
              label="Password" 
              type="password" 
              placeholder="••••••••" 
              value={password}
              onChange={(e) => {
                setPassword(e.target.value);
                if (errors.password) {
                  setErrors({...errors, password: ''});
                }
              }}
              error={errors.password}
              required
            />
            
            {/* Remember & Forgot */}
            <div className="flex justify-between items-center mb-2">
              <label className="flex items-center gap-2 cursor-pointer">
                <input type="checkbox" className="w-4 h-4 rounded border-corp-blue-200" />
                <span className="text-sm text-gray-600 dark:text-gray-400">Remember me</span>
              </label>
              <Link to="#" className="text-sm text-corp-accent-blue hover:underline font-medium">
                Forgot password?
              </Link>
            </div>

            <Button 
              type="submit" 
              className="w-full mt-6 py-3 text-lg font-semibold" 
              loading={loading}
            >
              Sign In
            </Button>
          </form>

          {/* Divider */}
          <div className="flex items-center gap-3 my-6">
            <div className="flex-1 h-px bg-gray-200 dark:bg-dark-border"></div>
            <span className="text-xs text-gray-500 dark:text-gray-400 font-medium">OR</span>
            <div className="flex-1 h-px bg-gray-200 dark:bg-dark-border"></div>
          </div>

          {/* Register Link */}
          <p className="text-center text-gray-600 dark:text-gray-400">
            Don't have an account? 
            <Link to="/register" className="text-corp-accent-blue font-semibold hover:underline ml-1">
              Create one
            </Link>
          </p>
        </div>

        {/* Footer */}
        <p className="text-center text-xs text-gray-500 dark:text-gray-500 mt-6">
          MyWorkPlace © 2024 | Construction Project Management
        </p>
      </div>
    </div>
  );
};

export default Login;

