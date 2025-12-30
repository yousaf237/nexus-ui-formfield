# NexusUI FormField

<div align="center">

![NexusUI FormField](https://img.shields.io/badge/React-19.2.0-blue?logo=react)
![TypeScript](https://img.shields.io/badge/TypeScript-5.9-blue?logo=typescript)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-3.4-38bdf8?logo=tailwind-css)

**A beautiful, modern, and fully customizable form input component with floating labels, error states, and dark mode support.**

[Features](#-features) • [Installation](#-installation) • [Usage](#-usage) • [Props](#-props) • [Examples](#-examples)

</div>

---

## Live Demo

Check out the live demo here: https://nexus-ui-formfield.vercel.app

---

## ✨ Features

- 🎨 **Floating Labels** - Smooth animated labels that float above the input
- 🌙 **Dark Mode** - Built-in dark mode support
- ⚠️ **Error States** - Beautiful error messages with visual indicators
- 📝 **Input & Textarea** - Support for both input fields and textareas
- ♿ **Accessible** - Full keyboard navigation and screen reader support
- 🎯 **TypeScript** - Fully typed with TypeScript
- 🎨 **Tailwind CSS** - Styled with Tailwind CSS (no additional CSS needed)
- 🔧 **Customizable** - Easy to customize with className prop
- ⚡ **Lightweight** - Minimal dependencies, optimized bundle size

## 📦 Installation

```bash
npm install nexus-ui-formfield
```

or

```bash
yarn add nexus-ui-formfield
```

or

```bash
pnpm add nexus-ui-formfield
```

## 🚀 Usage

### Basic Example

```tsx
import FormField from 'nexus-ui-formfield';

function MyForm() {
  return (
    <FormField 
      label="Name" 
      type="text" 
      placeholder="Enter your name"
      required 
    />
  );
}
```

### With State Management

```tsx
import { useState } from 'react';
import FormField from 'nexus-ui-formfield';

function MyForm() {
  const [email, setEmail] = useState('');

  return (
    <FormField 
      label="Email" 
      type="email"
      value={email}
      onChange={(e) => setEmail(e.target.value)}
      placeholder="your@email.com"
    />
  );
}
```

### With Error State

```tsx
<FormField 
  label="Password" 
  type="password"
  error="Password must be at least 8 characters"
  required
/>
```

### Textarea Example

```tsx
<FormField 
  label="Message" 
  textarea
  rows={5}
  placeholder="Write your message..."
  error="This field is required"
/>
```

## 📋 Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `label` | `string` | **required** | Label text for the input field |
| `type` | `string` | `"text"` | Input type (text, email, password, etc.) |
| `textarea` | `boolean` | `false` | Render as textarea instead of input |
| `rows` | `number` | `4` | Number of rows for textarea |
| `error` | `string` | `undefined` | Error message to display |
| `required` | `boolean` | `false` | Show required indicator (*) |
| `className` | `string` | `""` | Additional CSS classes |
| `value` | `string` | `undefined` | Controlled input value |
| `onChange` | `function` | `undefined` | Change handler |
| `placeholder` | `string` | `undefined` | Placeholder text |
| `...props` | `InputHTMLAttributes` | - | All standard input/textarea props |

## 🎨 Examples

### Complete Form Example

```tsx
import { useState } from 'react';
import FormField from 'nexus-ui-formfield';

function ContactForm() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  });

  const handleChange = (e) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };

  return (
    <form className="max-w-md mx-auto p-8">
      <FormField 
        label="Full Name"
        name="name"
        type="text"
        value={formData.name}
        onChange={handleChange}
        required
      />
      
      <FormField 
        label="Email Address"
        name="email"
        type="email"
        value={formData.email}
        onChange={handleChange}
        required
      />
      
      <FormField 
        label="Message"
        name="message"
        textarea
        rows={6}
        value={formData.message}
        onChange={handleChange}
        error={!formData.message ? "Please enter a message" : undefined}
      />
    </form>
  );
}
```

## Buy Now

Get the premium version here: https://yousafiqbal3.gumroad.com/l/xbqgl

## 🎯 Requirements

- React 18+ or React 19+
- Tailwind CSS 3.0+
- TypeScript (optional but recommended)

## 📄 License

MIT

## 🤝 Contributing

Contributions, issues, and feature requests are welcome!

## ⭐ Show Your Support

If you find this component useful, please give it a star!

---

Made with ❤️ by NexusUI
