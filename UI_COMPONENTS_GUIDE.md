# 🎨 MyWorkPlace UI Components & Styling Guide

## Quick Reference for Developers

### Dark Mode

#### Enable globally in your pages:
```jsx
import { useTheme } from '../context/ThemeContext';

export default function MyComponent() {
  const { isDark, toggleTheme } = useTheme();
  
  return (
    <button onClick={toggleTheme}>
      {isDark ? 'Light Mode' : 'Dark Mode'}
    </button>
  );
}
```

#### Styling for dark mode:
```jsx
// Tailwind dark: variant
<div className="bg-white dark:bg-dark-surface text-gray-900 dark:text-white">
  Content that adapts to dark mode
</div>
```

---

## Components

### Button Component
```jsx
import Button from '../components/common/Button';

// Variants
<Button variant="primary">Primary</Button>
<Button variant="secondary">Secondary</Button>
<Button variant="outline">Outline</Button>
<Button variant="danger">Danger</Button>
<Button variant="ghost">Ghost</Button>

// With Loading
<Button loading={isLoading}>Submit</Button>

// Disabled
<Button disabled>Disabled</Button>

// Custom styling
<Button className="gap-2">
  <Icon size={20} />
  With Icon
</Button>
```

### Input Component
```jsx
import Input from '../components/common/Input';

// Basic
<Input 
  label="Username" 
  placeholder="Enter username"
  required
/>

// With validation error
<Input 
  label="Email"
  type="email"
  error="Invalid email format"
/>

// With helper text
<Input 
  label="Password"
  type="password"
  helperText="Min 8 characters"
/>
```

---

## Color Palette

### Corporate Colors
```css
/* Primary - Use for main content & text */
--color-corp-blue-900: #0a1628;  /* Darkest - headings */
--color-corp-blue-700: #142d41;  /* Dark text */
--color-corp-blue-600: #1e3a52;  /* Sidebar background */
--color-corp-blue-500: #2c5aa0;  /* Medium - cards */
--color-corp-blue-200: #c5d3e0;  /* Light accent */
--color-corp-blue-100: #e1e8f0;  /* Very light */
--color-corp-blue-50:  #f5f7fa;  /* Page background */

/* Accent Colors */
--color-corp-accent-blue: #0066cc;    /* Interactive elements */
--color-corp-accent-teal: #00a8a8;    /* Secondary highlights */
--color-corp-accent-orange: #ff6b35;  /* Alerts & warnings */

/* Semantic */
--color-success: #10b981;   /* Green for success */
--color-warning: #f59e0b;   /* Amber for warnings */
--color-error: #ef4444;     /* Red for errors */
--color-info: #3b82f6;      /* Blue for info */

/* Dark Mode */
--color-dark-bg: #0f1419;        /* Main background */
--color-dark-surface: #1a1f2e;   /* Cards, inputs */
--color-dark-border: #2d3748;    /* Borders */
```

### In Tailwind:
```jsx
<div className="bg-corp-blue-50 text-corp-blue-900 dark:bg-dark-bg dark:text-white">
  Responsive to light/dark mode
</div>

<button className="bg-corp-accent-blue hover:bg-blue-700">
  Blue button
</button>
```

---

## Cards

### Basic Card
```jsx
<div className="card dark:card-dark">
  <h3 className="font-bold text-primary">Title</h3>
  <p className="text-secondary">Subtitle</p>
</div>
```

### Styled Card with hover
```jsx
<div className="card dark:card-dark hover:shadow-lg transition-shadow duration-200 cursor-pointer">
  Interactive card
</div>
```

---

## Badges

```jsx
// Status badges
<span className="badge-success">Active</span>
<span className="badge-warning">Pending</span>
<span className="badge-error">Failed</span>
<span className="badge-info">Info</span>
```

---

## Animations

### Available animations:
```jsx
// Slide in from bottom
<div className="animate-slide-up">Content</div>

// Slide in from left
<div className="animate-slide-left">Content</div>

// Fade with scale
<div className="animate-fade-scale">Content</div>

// Soft pulse
<div className="animate-pulse-soft">Content</div>
```

### Custom delay example (staggered list):
```jsx
{items.map((item, idx) => (
  <div 
    key={item.id}
    className="animate-slide-up"
    style={{ animationDelay: `${idx * 50}ms` }}
  >
    {item.name}
  </div>
))}
```

---

## Form Validation Example

```jsx
import { useState } from 'react';
import Input from '../components/common/Input';
import Button from '../components/common/Button';

export default function FormExample() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
  });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    
    // Clear error when user starts typing
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const validate = () => {
    const newErrors = {};
    if (!formData.name) newErrors.name = 'Name is required';
    if (!formData.email) newErrors.email = 'Email is required';
    else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Email is invalid';
    }
    return newErrors;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const formErrors = validate();
    
    if (Object.keys(formErrors).length > 0) {
      setErrors(formErrors);
      return;
    }

    try {
      setLoading(true);
      // API call here
      console.log('Form submitted:', formData);
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <Input
        label="Full Name"
        type="text"
        name="name"
        value={formData.name}
        onChange={handleChange}
        error={errors.name}
        required
      />
      <Input
        label="Email"
        type="email"
        name="email"
        value={formData.email}
        onChange={handleChange}
        error={errors.email}
        required
      />
      <Button
        type="submit"
        className="w-full"
        loading={loading}
      >
        Submit
      </Button>
    </form>
  );
}
```

---

## Text Colors

### Use semantic color classes:
```jsx
{/* Primary text - headings, important content */}
<h1 className="text-primary">Heading</h1>

{/* Secondary text - descriptions, metadata */}
<p className="text-secondary">Description</p>

{/* Success text */}
<span className="text-success">Success message</span>

{/* Error text */}
<span className="text-error">Error message</span>

{/* Warning text */}
<span className="text-warning">Warning message</span>

{/* Info text */}
<span className="text-info">Info message</span>
```

---

## Responsive Design

### Mobile-first approach:
```jsx
<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
  {/* 1 column on mobile, 2 on tablet, 3 on desktop */}
  <Card />
</div>

<div className="hidden md:block">
  {/* Hidden on mobile, visible on tablet+ */}
</div>

<div className="px-4 md:px-8">
  {/* Smaller padding on mobile */}
</div>
```

---

## Icons (Lucide React)

```jsx
import { 
  LayoutDashboard, 
  LogOut, 
  Moon, 
  Sun,
  AlertCircle,
  CheckCircle2,
  Loader2
} from 'lucide-react';

<LayoutDashboard size={24} />
<LogOut size={20} className="text-red-500" />
<Moon size={20} />
<Sun size={20} />
<AlertCircle size={20} className="text-error" />
<CheckCircle2 size={24} className="text-success" />
<Loader2 size={24} className="animate-spin" />
```

---

## Best Practices

1. **Always use `text-primary` and `text-secondary`** for text colors (they adapt to dark mode)
2. **Use `card dark:card-dark`** for card containers
3. **Use `badge-*`** classes for status indicators
4. **Use `input-field dark:input-field-dark`** for inputs
5. **Add error handling** with the `error` prop on inputs
6. **Show loading states** with `loading` prop on buttons
7. **Use animations** for better UX (stagger lists, etc.)
8. **Test in dark mode** - toggle in sidebar
9. **Mobile-first** - design for mobile first, enhance for desktop
10. **Animations are subtle** - 300-400ms duration for professional feel

---

## Troubleshooting

### Dark mode not working?
- Make sure `ThemeProvider` wraps your app
- Check that you're using `dark:` Tailwind variants
- Clear browser cache and reload

### Colors look wrong?
- Check that you're using color variable names (not hex codes)
- Verify you're using semantic classes (`text-primary` not `text-gray-900`)
- Test both light and dark modes

### Animations not showing?
- Ensure you added the animation class
- Check animation-delay syntax for staggered effects
- Verify in browser DevTools that styles are applied

---

**For more examples, check the Login, Register, and Dashboard pages!**
