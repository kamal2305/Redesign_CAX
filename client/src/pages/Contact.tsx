import React, { useState } from 'react';
import { COMPANY_INFO, INQUIRY_TYPES } from '../config';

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
    <div className="pt-24 min-h-screen relative">
      <div className="absolute inset-0 z-0 pointer-events-none">
        <img 
          alt="Abstract Architecture" 
          className="w-full h-full object-cover opacity-10 dark:opacity-5" 
          src="https://picsum.photos/seed/contact/1920/1080" 
        />
        <div className="absolute inset-0 bg-gradient-to-br from-background-light/95 via-background-light/80 to-background-light/95 dark:from-background-dark/95 dark:via-background-dark/80 dark:to-background-dark/95"></div>
      </div>

      <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-8 sm:mt-12 py-12 sm:py-16 md:py-20">
        <div className="mb-12 sm:mb-16 md:mb-24 text-center md:text-left">
          <h1 className="font-body font-light text-2xl sm:text-3xl md:text-4xl lg:text-6xl text-background-dark dark:text-white tracking-[0.1em] sm:tracking-[0.15em] md:tracking-[0.2em] uppercase mb-4 sm:mb-6">
            LET'S START <br/> <span className="text-primary">CREATING</span>
          </h1>
          <p className="font-serif text-base sm:text-lg md:text-xl lg:text-2xl text-gray-600 dark:text-gray-400 max-w-2xl italic mx-auto md:mx-0">
            Ready to bring your vision to life? Contact our team for consultations or project inquiries.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-12 lg:gap-16 xl:gap-24 items-start">
          {/* Info Side */}
          <div className="lg:col-span-5 space-y-8 sm:space-y-10 md:space-y-12">
            <div className="space-y-6 sm:space-y-8 md:space-y-10">
              <div className="flex group">
                <div className="flex-shrink-0 mr-4 sm:mr-6 md:mr-8 w-12 h-12 sm:w-14 sm:h-14 md:w-16 md:h-16 flex items-center justify-center rounded-full border border-primary/20 text-primary group-hover:bg-primary group-hover:text-background-dark transition-all duration-300">
                  <span className="material-icons text-xl sm:text-2xl md:text-3xl">location_on</span>
                </div>
                <div>
                  <h3 className="text-[10px] sm:text-xs font-bold uppercase tracking-widest text-gray-500 dark:text-gray-400 mb-1 sm:mb-2">Our Studio</h3>
                  <p className="font-display text-base sm:text-lg md:text-xl lg:text-2xl text-gray-800 dark:text-gray-200">
                    {COMPANY_INFO.location.fullAddress}
                  </p>
                </div>
              </div>
              <div className="flex group">
                <div className="flex-shrink-0 mr-4 sm:mr-6 md:mr-8 w-12 h-12 sm:w-14 sm:h-14 md:w-16 md:h-16 flex items-center justify-center rounded-full border border-primary/20 text-primary group-hover:bg-primary group-hover:text-background-dark transition-all duration-300">
                  <span className="material-icons text-xl sm:text-2xl md:text-3xl">email</span>
                </div>
                <div>
                  <h3 className="text-[10px] sm:text-xs font-bold uppercase tracking-widest text-gray-500 dark:text-gray-400 mb-1 sm:mb-2">Email Us</h3>
                  <a className="font-display text-base sm:text-lg md:text-xl lg:text-2xl text-gray-800 dark:text-gray-200 hover:text-primary transition-colors break-all" href={`mailto:${COMPANY_INFO.contact.email}`}>
                    {COMPANY_INFO.contact.email}
                  </a>
                </div>
              </div>
              <div className="flex group">
                <div className="flex-shrink-0 mr-4 sm:mr-6 md:mr-8 w-12 h-12 sm:w-14 sm:h-14 md:w-16 md:h-16 flex items-center justify-center rounded-full border border-primary/20 text-primary group-hover:bg-primary group-hover:text-background-dark transition-all duration-300">
                  <span className="material-icons text-xl sm:text-2xl md:text-3xl">call</span>
                </div>
                <div>
                  <h3 className="text-[10px] sm:text-xs font-bold uppercase tracking-widest text-gray-500 dark:text-gray-400 mb-1 sm:mb-2">Call Us</h3>
                  <p className="font-display text-base sm:text-lg md:text-xl text-gray-800 dark:text-gray-200">
                    {COMPANY_INFO.contact.phones.map((phone, idx) => (
                      <React.Fragment key={phone}>
                        {phone}
                        {idx < COMPANY_INFO.contact.phones.length - 1 && <><br/></>}
                      </React.Fragment>
                    ))}
                  </p>
                </div>
              </div>
            </div>

            {/* Map Placeholder */}
            <div className="w-full h-48 sm:h-64 md:h-80 rounded-xl sm:rounded-2xl overflow-hidden border border-gray-200 dark:border-white/10 relative grayscale hover:grayscale-0 transition-all duration-1000">
              <iframe 
                className="w-full h-full border-0"
                src={COMPANY_INFO.mapEmbedUrl}
                allowFullScreen={true} 
                loading="lazy"
                title={`${COMPANY_INFO.name} Location Map`}
              ></iframe>
            </div>
          </div>

          {/* Form Side */}
          <div className="lg:col-span-7">
            <div className="bg-white dark:bg-surface-dark border border-gray-100 dark:border-white/5 p-6 sm:p-8 md:p-12 lg:p-16 rounded-xl sm:rounded-2xl md:rounded-3xl shadow-xl sm:shadow-2xl">
              {submitStatus.type && (
                <div className={`mb-6 p-4 rounded-lg ${
                  submitStatus.type === 'success' 
                    ? 'bg-green-50 dark:bg-green-900/20 text-green-800 dark:text-green-300 border border-green-200 dark:border-green-800' 
                    : 'bg-red-50 dark:bg-red-900/20 text-red-800 dark:text-red-300 border border-red-200 dark:border-red-800'
                }`}>
                  {submitStatus.message}
                </div>
              )}
              <form className="space-y-10" onSubmit={handleSubmit}>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                  <div className="relative group">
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
                      className={`peer w-full bg-transparent border-0 border-b-2 ${errors.firstName ? 'border-red-500' : 'border-gray-200 dark:border-gray-700'} focus:border-primary dark:focus:border-primary focus:ring-0 transition-all p-3 pt-6 text-lg text-gray-800 dark:text-white`}
                      placeholder=" " 
                    />
                    <label htmlFor="fname" className={`absolute left-3 -top-2 text-xs ${errors.firstName ? 'text-red-500' : 'text-primary'} uppercase tracking-widest font-bold transition-all peer-placeholder-shown:text-lg peer-placeholder-shown:top-4 peer-placeholder-shown:text-gray-400 peer-focus:-top-2 peer-focus:text-primary peer-focus:text-xs`}>First Name</label>
                    {errors.firstName && <p className="text-red-500 text-xs mt-1">{errors.firstName}</p>}
                  </div>
                  <div className="relative group">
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
                      className={`peer w-full bg-transparent border-0 border-b-2 ${errors.lastName ? 'border-red-500' : 'border-gray-200 dark:border-gray-700'} focus:border-primary dark:focus:border-primary focus:ring-0 transition-all p-3 pt-6 text-lg text-gray-800 dark:text-white`}
                      placeholder=" " 
                    />
                    <label htmlFor="lname" className={`absolute left-3 -top-2 text-xs ${errors.lastName ? 'text-red-500' : 'text-primary'} uppercase tracking-widest font-bold transition-all peer-placeholder-shown:text-lg peer-placeholder-shown:top-4 peer-placeholder-shown:text-gray-400 peer-focus:-top-2 peer-focus:text-primary peer-focus:text-xs`}>Last Name</label>
                    {errors.lastName && <p className="text-red-500 text-xs mt-1">{errors.lastName}</p>}
                  </div>
                </div>
                <div className="relative group">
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
                    className={`peer w-full bg-transparent border-0 border-b-2 ${errors.email ? 'border-red-500' : 'border-gray-200 dark:border-gray-700'} focus:border-primary dark:focus:border-primary focus:ring-0 transition-all p-3 pt-6 text-lg text-gray-800 dark:text-white`}
                    placeholder=" " 
                  />
                  <label htmlFor="email" className={`absolute left-3 -top-2 text-xs ${errors.email ? 'text-red-500' : 'text-primary'} uppercase tracking-widest font-bold transition-all peer-placeholder-shown:text-lg peer-placeholder-shown:top-4 peer-placeholder-shown:text-gray-400 peer-focus:-top-2 peer-focus:text-primary peer-focus:text-xs`}>Email Address</label>
                  {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email}</p>}
                </div>
                <div className="relative group">
                  <select 
                    id="inquiryType"
                    name="inquiryType"
                    value={formData.inquiryType}
                    onChange={(e) => setFormData({ ...formData, inquiryType: e.target.value })}
                    className="w-full bg-transparent border-0 border-b-2 border-gray-200 dark:border-gray-700 focus:border-primary dark:focus:border-primary focus:ring-0 transition-all p-3 text-lg text-gray-500 dark:text-gray-300"
                  >
                    {INQUIRY_TYPES.map((type) => (
                      <option key={type} value={type}>{type}</option>
                    ))}
                  </select>
                </div>
                <div className="relative group">
                  <textarea 
                    id="msg"
                    name="message"
                    autoComplete="off"
                    rows={4} 
                    value={formData.message}
                    onChange={(e) => {
                      setFormData({ ...formData, message: e.target.value });
                      if (errors.message) setErrors({ ...errors, message: '' });
                    }}
                    required
                    className={`peer w-full bg-transparent border-0 border-b-2 ${errors.message ? 'border-red-500' : 'border-gray-200 dark:border-gray-700'} focus:border-primary dark:focus:border-primary focus:ring-0 transition-all p-3 pt-6 text-lg resize-none text-gray-800 dark:text-white`}
                    placeholder=" "
                  ></textarea>
                  <label htmlFor="msg" className={`absolute left-3 -top-2 text-xs ${errors.message ? 'text-red-500' : 'text-primary'} uppercase tracking-widest font-bold transition-all peer-placeholder-shown:text-lg peer-placeholder-shown:top-4 peer-placeholder-shown:text-gray-400 peer-focus:-top-2 peer-focus:text-primary peer-focus:text-xs`}>Your Message</label>
                  {errors.message && <p className="text-red-500 text-xs mt-1">{errors.message}</p>}
                </div>
                <button 
                  type="submit" 
                  disabled={loading}
                  className="w-full py-5 bg-background-dark dark:bg-primary text-white dark:text-background-dark font-bold uppercase tracking-widest text-sm hover:bg-gray-800 dark:hover:bg-white transition-all shadow-xl disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {loading ? 'Sending...' : 'Send Inquiry'}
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
