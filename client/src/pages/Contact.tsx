import React, { useState, useEffect, useRef } from 'react';
import { COMPANY_INFO, INQUIRY_TYPES } from '../config';

// Custom hook for scroll animations
const useScrollAnimation = () => {
  const ref = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1 }
    );

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => observer.disconnect();
  }, []);

  return { ref, isVisible };
};

const Contact: React.FC = () => {
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    inquiryType: 'General Inquiry',
    message: ''
  });
  const [loading, setLoading] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<{ type: 'success' | 'error' | null; message: string }>({ type: null, message: '' });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const heroAnimation = useScrollAnimation();
  const formAnimation = useScrollAnimation();

  const validateForm = () => {
    const newErrors: Record<string, string> = {};
    
    if (!formData.firstName.trim()) {
      newErrors.firstName = 'First name is required';
    }
    if (!formData.lastName.trim()) {
      newErrors.lastName = 'Last name is required';
    }
    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Please enter a valid email address';
    }
    if (!formData.message.trim()) {
      newErrors.message = 'Message is required';
    } else if (formData.message.trim().length < 10) {
      newErrors.message = 'Message must be at least 10 characters';
    }
    
    return newErrors;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    // Validate form
    const validationErrors = validateForm();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }
    
    setErrors({});
    setLoading(true);
    setSubmitStatus({ type: null, message: '' });

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (response.ok) {
        setSubmitStatus({ type: 'success', message: data.message || 'Thank you for your inquiry!' });
        setFormData({ firstName: '', lastName: '', email: '', inquiryType: 'General Inquiry', message: '' });
      } else {
        setSubmitStatus({ type: 'error', message: data.error || 'Failed to send inquiry. Please try again.' });
      }
    } catch (error) {
      setSubmitStatus({ type: 'error', message: 'Network error. Please check your connection and try again.' });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="pt-20 min-h-screen bg-cream dark:bg-background-dark relative overflow-hidden">
      {/* Decorative elements */}
      <div className="absolute top-40 right-10 w-48 h-48 border border-primary/20 rounded-full animate-float hidden lg:block" />
      <div className="absolute bottom-40 left-10 w-32 h-32 border border-accent/20 rounded-full animate-float-delayed hidden lg:block" />

      <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20 md:py-24">
        {/* Header */}
        <div 
          ref={heroAnimation.ref}
          className={`mb-16 sm:mb-20 text-center md:text-left transition-all duration-1000 ${heroAnimation.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}
        >
          <span className="inline-block px-4 py-2 bg-primary/10 rounded-full text-xs font-medium text-primary uppercase tracking-wider mb-6">
            Get in Touch
          </span>
          <h1 className="font-display text-4xl sm:text-5xl md:text-6xl lg:text-7xl text-charcoal dark:text-cream mb-6 leading-[1.1]">
            Let's Start
            <br />
            <span className="text-primary">Creating</span>
          </h1>
          <p className="font-serif text-lg sm:text-xl text-charcoal/70 dark:text-cream/70 max-w-2xl italic mx-auto md:mx-0">
            Ready to bring your vision to life? Contact our team for consultations or project inquiries.
          </p>
        </div>

        <div 
          ref={formAnimation.ref}
          className={`grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-12 lg:gap-16 items-start transition-all duration-1000 ${formAnimation.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}
        >
          {/* Info Side */}
          <div className="lg:col-span-5 space-y-8">
            <div className="space-y-6">
              {[
                { icon: 'location_on', label: 'Our Studio', value: COMPANY_INFO.location.fullAddress, isLink: false },
                { icon: 'email', label: 'Email Us', value: COMPANY_INFO.contact.email, isLink: true, href: `mailto:${COMPANY_INFO.contact.email}` },
                { icon: 'call', label: 'Call Us', value: COMPANY_INFO.contact.phones.join(' / '), isLink: false },
              ].map((item, idx) => (
                <div 
                  key={idx} 
                  className={`group flex items-start gap-4 p-6 bg-white dark:bg-surface-dark rounded-2xl hover:shadow-lg transition-all duration-300 ${formAnimation.isVisible ? 'animate-fade-in-up' : 'opacity-0'}`}
                  style={{ animationDelay: `${idx * 100}ms` }}
                >
                  <div className="flex-shrink-0 w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center group-hover:bg-primary group-hover:scale-110 transition-all duration-300">
                    <span className="material-icons text-xl text-primary group-hover:text-white transition-colors">{item.icon}</span>
                  </div>
                  <div>
                    <h3 className="text-xs font-medium uppercase tracking-wider text-charcoal/50 dark:text-cream/50 mb-1">{item.label}</h3>
                    {item.isLink ? (
                      <a className="font-medium text-charcoal dark:text-cream hover:text-primary transition-colors break-all" href={item.href}>
                        {item.value}
                      </a>
                    ) : (
                      <p className="font-medium text-charcoal dark:text-cream">{item.value}</p>
                    )}
                  </div>
                </div>
              ))}
            </div>

            {/* Map */}
            <div className="w-full h-64 sm:h-80 rounded-2xl overflow-hidden relative group">
              <iframe 
                className="w-full h-full border-0 grayscale group-hover:grayscale-0 transition-all duration-700"
                src={COMPANY_INFO.mapEmbedUrl}
                allowFullScreen={true} 
                loading="lazy"
                title={`${COMPANY_INFO.name} Location Map`}
              ></iframe>
              <div className="absolute inset-0 pointer-events-none border-2 border-primary/20 rounded-2xl" />
            </div>
          </div>

          {/* Form Side */}
          <div className="lg:col-span-7">
            <div className="bg-white dark:bg-surface-dark p-8 sm:p-10 md:p-12 rounded-3xl shadow-xl">
              <h2 className="font-display text-2xl text-charcoal dark:text-cream mb-8">Send us a message</h2>
              
              {submitStatus.type && (
                <div className={`mb-6 p-4 rounded-xl flex items-center gap-3 ${
                  submitStatus.type === 'success' 
                    ? 'bg-primary/10 text-primary' 
                    : 'bg-red-50 dark:bg-red-900/20 text-red-600 dark:text-red-400'
                }`}>
                  <span className="material-icons">{submitStatus.type === 'success' ? 'check_circle' : 'error'}</span>
                  {submitStatus.message}
                </div>
              )}
              
              <form className="space-y-6" onSubmit={handleSubmit}>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="fname" className="block text-sm font-medium text-charcoal/70 dark:text-cream/70 mb-2">First Name</label>
                    <input 
                      type="text" 
                      id="fname"
                      name="firstName"
                      autoComplete="given-name"
                      value={formData.firstName}
                      onChange={(e) => {
                        setFormData({ ...formData, firstName: e.target.value });
                        if (errors.firstName) setErrors({ ...errors, firstName: '' });
                      }}
                      required
                      className={`w-full px-4 py-3 bg-cream dark:bg-background-dark rounded-xl border-2 ${errors.firstName ? 'border-red-500' : 'border-transparent'} focus:border-primary focus:ring-0 transition-all text-charcoal dark:text-cream`}
                      placeholder="John"
                    />
                    {errors.firstName && <p className="text-red-500 text-xs mt-1">{errors.firstName}</p>}
                  </div>
                  <div>
                    <label htmlFor="lname" className="block text-sm font-medium text-charcoal/70 dark:text-cream/70 mb-2">Last Name</label>
                    <input 
                      type="text" 
                      id="lname"
                      name="lastName"
                      autoComplete="family-name"
                      value={formData.lastName}
                      onChange={(e) => {
                        setFormData({ ...formData, lastName: e.target.value });
                        if (errors.lastName) setErrors({ ...errors, lastName: '' });
                      }}
                      required
                      className={`w-full px-4 py-3 bg-cream dark:bg-background-dark rounded-xl border-2 ${errors.lastName ? 'border-red-500' : 'border-transparent'} focus:border-primary focus:ring-0 transition-all text-charcoal dark:text-cream`}
                      placeholder="Doe"
                    />
                    {errors.lastName && <p className="text-red-500 text-xs mt-1">{errors.lastName}</p>}
                  </div>
                </div>
                
                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-charcoal/70 dark:text-cream/70 mb-2">Email Address</label>
                  <input 
                    type="email" 
                    id="email"
                    name="email"
                    autoComplete="email"
                    value={formData.email}
                    onChange={(e) => {
                      setFormData({ ...formData, email: e.target.value });
                      if (errors.email) setErrors({ ...errors, email: '' });
                    }}
                    required
                    className={`w-full px-4 py-3 bg-cream dark:bg-background-dark rounded-xl border-2 ${errors.email ? 'border-red-500' : 'border-transparent'} focus:border-primary focus:ring-0 transition-all text-charcoal dark:text-cream`}
                    placeholder="john@example.com"
                  />
                  {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email}</p>}
                </div>
                
                <div>
                  <label htmlFor="inquiryType" className="block text-sm font-medium text-charcoal/70 dark:text-cream/70 mb-2">Inquiry Type</label>
                  <select 
                    id="inquiryType"
                    name="inquiryType"
                    value={formData.inquiryType}
                    onChange={(e) => setFormData({ ...formData, inquiryType: e.target.value })}
                    className="w-full px-4 py-3 bg-cream dark:bg-background-dark rounded-xl border-2 border-transparent focus:border-primary focus:ring-0 transition-all text-charcoal dark:text-cream"
                  >
                    {INQUIRY_TYPES.map((type) => (
                      <option key={type} value={type}>{type}</option>
                    ))}
                  </select>
                </div>
                
                <div>
                  <label htmlFor="msg" className="block text-sm font-medium text-charcoal/70 dark:text-cream/70 mb-2">Your Message</label>
                  <textarea 
                    id="msg"
                    name="message"
                    autoComplete="off"
                    rows={5} 
                    value={formData.message}
                    onChange={(e) => {
                      setFormData({ ...formData, message: e.target.value });
                      if (errors.message) setErrors({ ...errors, message: '' });
                    }}
                    required
                    className={`w-full px-4 py-3 bg-cream dark:bg-background-dark rounded-xl border-2 ${errors.message ? 'border-red-500' : 'border-transparent'} focus:border-primary focus:ring-0 transition-all resize-none text-charcoal dark:text-cream`}
                    placeholder="Tell us about your project..."
                  ></textarea>
                  {errors.message && <p className="text-red-500 text-xs mt-1">{errors.message}</p>}
                </div>
                
                <button 
                  type="submit" 
                  disabled={loading}
                  className="w-full py-4 bg-primary text-white font-medium rounded-xl hover:bg-primary-dark hover:shadow-lg hover:shadow-primary/20 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                >
                  {loading ? (
                    <>
                      <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                      Sending...
                    </>
                  ) : (
                    <>
                      Send Inquiry
                      <span className="material-icons text-lg">send</span>
                    </>
                  )}
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
