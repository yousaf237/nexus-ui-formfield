import { useState } from 'react';
import FormField from './components/FormField';

function App() {
  const [formData, setFormData] = useState({
    name: '',
    email: 'test@email.com',
    message: '',
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50 dark:from-gray-950 dark:via-gray-900 dark:to-slate-900 p-4 sm:p-8">
      <div className="max-w-lg mx-auto mt-8 sm:mt-12">
        <div className="bg-white/80 dark:bg-gray-900/80 backdrop-blur-xl rounded-3xl shadow-2xl p-8 sm:p-10 border border-white/20 dark:border-gray-800/50">
          <div className="mb-10 text-center">
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-br from-indigo-500 to-purple-600 mb-4 shadow-lg">
              <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
              </svg>
            </div>
            <h1 className="text-4xl font-bold mb-3 bg-gradient-to-r from-gray-900 to-gray-700 dark:from-white dark:to-gray-300 bg-clip-text text-transparent">
              FormField Component
            </h1>
            <p className="text-gray-600 dark:text-gray-400 text-base">
              Premium floating label inputs with smooth animations
            </p>
          </div>
          
          <form className="space-y-2">
            <FormField 
              label="Full Name" 
              name="name"
              type="text" 
              placeholder="John Doe"
              value={formData.name}
              onChange={handleChange}
              required 
            />
            
            <FormField 
              label="Email Address" 
              name="email"
              type="email" 
              placeholder="john@example.com"
              value={formData.email}
              onChange={handleChange}
            />
            
            <FormField 
              label="Your Message" 
              name="message"
              textarea 
              rows={5} 
              placeholder="Tell us what you're thinking..."
              value={formData.message}
              onChange={handleChange}
              error={formData.message.length === 0 ? "Please enter your message" : undefined}
            />
          </form>
        </div>
      </div>
    </div>
  );
}

export default App;
