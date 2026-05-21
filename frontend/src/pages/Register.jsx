import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import Input from '../components/common/Input';
import Button from '../components/common/Button';
import { AlertCircle, CheckCircle2, Lock } from 'lucide-react';

const Register = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    role: 'site_manager',
    password: '',
    confirmPassword: '',
  });
  const [error, setError] = useState('');
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [passwordStrength, setPasswordStrength] = useState(0);
  
  const { signup } = useAuth();
  const navigate = useNavigate();

  const calculatePasswordStrength = (pwd) => {
    let strength = 0;
    if (pwd.length >= 8) strength++;
    if (/[A-Z]/.test(pwd)) strength++;
    if (/[a-z]/.test(pwd)) strength++;
    if (/[0-9]/.test(pwd)) strength++;
    if (/[@$!%*?&]/.test(pwd)) strength++;
    return strength;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    
    // Clear error for this field
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }

    // Calculate password strength
    if (name === 'password') {
      setPasswordStrength(calculatePasswordStrength(value));
    }
  };

  const validateForm = () => {
    const newErrors = {};
    
    if (!formData.name.trim()) newErrors.name = 'Name is required';
    else if (formData.name.trim().length < 2) newErrors.name = 'Name must be at least 2 characters';

    if (!formData.email) newErrors.email = 'Email is required';
    else if (!/\S+@\S+\.\S+/.test(formData.email)) newErrors.email = 'Email is invalid';

    if (!formData.password) newErrors.password = 'Password is required';
    else if (formData.password.length < 8) newErrors.password = 'Password must be at least 8 characters';
    else if (!/[A-Z]/.test(formData.password)) newErrors.password = 'Password must contain uppercase letter';
    else if (!/[a-z]/.test(formData.password)) newErrors.password = 'Password must contain lowercase letter';
    else if (!/[0-9]/.test(formData.password)) newErrors.password = 'Password must contain number';
    else if (!/[@$!%*?&]/.test(formData.password)) newErrors.password = 'Password must contain special character';

    if (!formData.confirmPassword) newErrors.confirmPassword = 'Please confirm your password';
    else if (formData.password !== formData.confirmPassword) newErrors.confirmPassword = 'Passwords do not match';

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
      await signup(formData.email, formData.password);
      navigate('/');
    } catch (err) {
      setError(err.message || 'Failed to create an account');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const getPasswordStrengthColor = (strength) => {
    if (strength <= 1) return 'bg-error';
    if (strength <= 2) return 'bg-warning';
    if (strength <= 3) return 'bg-info';
    return 'bg-success';
  };

  const getPasswordStrengthText = (strength) => {
    if (strength <= 1) return 'Weak';
    if (strength <= 2) return 'Fair';
    if (strength <= 3) return 'Good';
    return 'Strong';
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-corp-blue-50 via-white to-corp-blue-100 dark:from-dark-bg dark:via-dark-surface dark:to-dark-bg p-4">
      {/* Background decorative */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-corp-accent-blue/10 rounded-full blur-3xl -z-10"></div>
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-corp-accent-teal/10 rounded-full blur-3xl -z-10"></div>

      <div className="w-full max-w-md">
        {/* Card */}
        <div className="bg-white dark:bg-dark-surface rounded-2xl shadow-xl dark:shadow-2xl p-8 border border-corp-blue-100 dark:border-dark-border animate-fade-scale">
          {/* Logo Section */}
          <div className="text-center mb-8 flex flex-col items-center">
            <div className="w-16 h-16 rounded-xl bg-gradient-to-br from-corp-accent-blue to-corp-accent-teal flex items-center justify-center font-bold text-white text-3xl mb-4 shadow-lg">
              MW
            </div>
            <h2 className="text-3xl font-bold text-corp-blue-900 dark:text-white">Join MyWorkPlace</h2>
            <p className="text-gray-600 dark:text-gray-400 mt-2 font-medium">Start managing projects today</p>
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
            {/* Name */}
            <Input 
              label="Full Name" 
              type="text"
              name="name"
              placeholder="John Doe" 
              value={formData.name}
              onChange={handleChange}
              error={errors.name}
              required
            />

            {/* Email */}
            <Input 
              label="Email Address" 
              type="email" 
              name="email"
              placeholder="your@email.com" 
              value={formData.email}
              onChange={handleChange}
              error={errors.email}
              required
            />

            {/* Role Selection */}
            <div className="flex flex-col mb-4">
              <label className="mb-2 text-sm font-semibold text-corp-blue-900 dark:text-gray-200">
                Role <span className="text-error">*</span>
              </label>
              <select
                name="role"
                value={formData.role}
                onChange={handleChange}
                className="input-field dark:input-field-dark"
              >
                <option value="site_manager">Site Manager</option>
                <option value="engineer">Engineer</option>
              </select>
            </div>

            {/* Password */}
            <Input 
              label="Password" 
              type="password" 
              name="password"
              placeholder="••••••••" 
              value={formData.password}
              onChange={handleChange}
              error={errors.password}
              helperText="Min 8 chars: uppercase, lowercase, number, special character"
              required
            />

            {/* Password Strength Indicator */}
            {formData.password && (
              <div className="space-y-2 -mt-2 mb-4">
                <div className="flex gap-1">
                  {[...Array(5)].map((_, i) => (
                    <div
                      key={i}
                      className={`flex-1 h-1.5 rounded-full transition-all ${
                        i < passwordStrength ? getPasswordStrengthColor(passwordStrength) : 'bg-gray-200 dark:bg-dark-border'
                      }`}
                    ></div>
                  ))}
                </div>
                <p className="text-xs font-medium text-secondary">
                  Password Strength: <span className="font-bold">{getPasswordStrengthText(passwordStrength)}</span>
                </p>
              </div>
            )}

            {/* Confirm Password */}
            <Input 
              label="Confirm Password" 
              type="password" 
              name="confirmPassword"
              placeholder="••••••••" 
              value={formData.confirmPassword}
              onChange={handleChange}
              error={errors.confirmPassword}
              required
            />

            {/* Submit Button */}
            <Button 
              type="submit" 
              className="w-full mt-6 py-3 text-lg font-semibold gap-2"
              loading={loading}
            >
              <Lock size={20} />
              Create Account
            </Button>
          </form>

          {/* Divider */}
          <div className="flex items-center gap-3 my-6">
            <div className="flex-1 h-px bg-gray-200 dark:bg-dark-border"></div>
            <span className="text-xs text-gray-500 dark:text-gray-400 font-medium">OR</span>
            <div className="flex-1 h-px bg-gray-200 dark:bg-dark-border"></div>
          </div>

          {/* Login Link */}
          <p className="text-center text-gray-600 dark:text-gray-400">
            Already have an account? 
            <Link to="/login" className="text-corp-accent-blue font-semibold hover:underline ml-1">
              Sign in
            </Link>
          </p>
        </div>

        {/* Footer */}
        <p className="text-center text-xs text-gray-500 dark:text-gray-500 mt-6">
          By registering, you agree to our Terms of Service and Privacy Policy
        </p>
      </div>
    </div>
  );
};

export default Register;

