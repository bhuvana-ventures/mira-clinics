"use client";

import React, { useState } from 'react';

const problems = ["Piles", "Fistula", "Hernia", "Constipation", "Anal Pain", "Other"];

const AppointmentForm: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    problem: '',
    otherReason: '',
    date: '',
  });

  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState('');
  const [validationErrors, setValidationErrors] = useState<Record<string, string>>({});

  const validate = () => {
    const errors: Record<string, string> = {};
    
    // Name validation: only allow characters and spaces
    if (!formData.name.trim()) {
      errors.name = "Name is required";
    } else if (!/^[A-Za-z\s]+$/.test(formData.name)) {
      errors.name = "Name should only contain letters and spaces";
    }

    // Email validation: basic format + block specific domains
    const blockedDomains = ["example.com", "dummy.com"];
    if (!formData.email.trim()) {
      errors.email = "Email is required";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      errors.email = "Invalid email format";
    } else {
      const domain = formData.email.split('@')[1];
      if (blockedDomains.includes(domain?.toLowerCase())) {
        errors.email = `Emails from ${domain} are not allowed`;
      }
    }

    if (!formData.problem) {
      errors.problem = "Please select a cause";
    } else if (formData.problem === "Other" && !formData.otherReason.trim()) {
      errors.otherReason = "Please specify the reason";
    }

    if (!formData.date) errors.date = "Preferred date is required";
    
    setValidationErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    
    // Restriction for 'otherReason': only allow characters, numbers, /, ?, -
    if (name === 'otherReason') {
      const restrictedValue = value.replace(/[^A-Za-z0-9\/\?\- ]/g, '');
      setFormData((prev) => ({ ...prev, [name]: restrictedValue }));
    } else {
      setFormData((prev) => ({ ...prev, [name]: value }));
    }

    // Clear validation error when user starts typing
    if (validationErrors[name]) {
      setValidationErrors((prev) => {
        const newErrors = { ...prev };
        delete newErrors[name];
        return newErrors;
      });
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setStatus('loading');
    setErrorMessage('');

    // Prepare data: merge problem and otherReason if applicable
    const submissionData = {
      ...formData,
      problem: formData.problem === 'Other' ? `Other: ${formData.otherReason}` : formData.problem
    };

    try {
      const response = await fetch('/api/appointment', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(submissionData),
      });

      const result = await response.json();

      if (response.ok && result.success) {
        setStatus('success');
        setFormData({ name: '', email: '', problem: '', otherReason: '', date: '' });
      } else {
        throw new Error(result.message || 'Something went wrong');
      }
    } catch (err: any) {
      setStatus('error');
      setErrorMessage(err.message || 'Failed to submit form. Please try again.');
    }
  };

  if (status === 'success') {
    return (
      <div className="max-w-md mx-auto p-8 bg-green-50 rounded-3xl border border-green-100 text-center animate-in fade-in zoom-in duration-300">
        <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center text-green-600 text-3xl mx-auto mb-4">
          ✓
        </div>
        <h3 className="text-2xl font-bold text-green-900 mb-2">Thank You!</h3>
        <p className="text-green-700 mb-6">Your appointment request has been submitted successfully. We will contact you soon.</p>
        <button
          onClick={() => setStatus('idle')}
          className="text-green-700 font-semibold hover:underline"
        >
          Book another appointment
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-md mx-auto p-8 bg-white rounded-3xl shadow-xl border border-blue-50">
      <h2 className="text-2xl font-bold text-blue-900 mb-6 text-center">Book an Appointment</h2>
      
      <form onSubmit={handleSubmit} className="space-y-5">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Full Name *</label>
          <input
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
            placeholder="Enter your name"
            className={`w-full px-4 py-3 border ${validationErrors.name ? 'border-red-500' : 'border-gray-300'} rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all text-gray-900 placeholder-gray-400`}
          />
          {validationErrors.name && <p className="mt-1 text-xs text-red-500">{validationErrors.name}</p>}
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Email Address *</label>
          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            placeholder="your@email.com"
            className={`w-full px-4 py-3 border ${validationErrors.email ? 'border-red-500' : 'border-gray-300'} rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all text-gray-900 placeholder-gray-400`}
          />
          {validationErrors.email && <p className="mt-1 text-xs text-red-500">{validationErrors.email}</p>}
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Reason for Consultation *</label>
          <select
            name="problem"
            value={formData.problem}
            onChange={handleChange}
            className={`w-full px-4 py-3 border ${validationErrors.problem ? 'border-red-500' : 'border-gray-300'} rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all bg-white text-gray-900`}
          >
            <option value="">Select a Causes</option>
            {problems.map((p) => (
              <option key={p} value={p}>{p}</option>
            ))}
          </select>
          {validationErrors.problem && <p className="mt-1 text-xs text-red-500">{validationErrors.problem}</p>}
        </div>

        {formData.problem === 'Other' && (
          <div className="animate-in slide-in-from-top-2 duration-300">
            <label className="block text-sm font-medium text-gray-700 mb-1">Specify Reason *</label>
            <input
              type="text"
              name="otherReason"
              value={formData.otherReason}
              onChange={handleChange}
              placeholder="Type your concern..."
              className={`w-full px-4 py-3 border ${validationErrors.otherReason ? 'border-red-500' : 'border-gray-300'} rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all text-gray-900 placeholder-gray-400`}
            />
            <p className="mt-1 text-[10px] text-gray-500">Allowed: characters, numbers, /, ?, -</p>
            {validationErrors.otherReason && <p className="mt-1 text-xs text-red-500">{validationErrors.otherReason}</p>}
          </div>
        )}

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Preferred Date *</label>
          <input
            type="date"
            name="date"
            value={formData.date}
            onChange={handleChange}
            className={`w-full px-4 py-3 border ${validationErrors.date ? 'border-red-500' : 'border-gray-300'} rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all text-gray-900`}
          />
          {validationErrors.date && <p className="mt-1 text-xs text-red-500">{validationErrors.date}</p>}
        </div>

        {status === 'error' && (
          <div className="p-3 bg-red-50 text-red-700 text-sm rounded-lg border border-red-100">
            {errorMessage}
          </div>
        )}

        <button
          type="submit"
          disabled={status === 'loading'}
          className={`w-full py-4 bg-blue-600 text-white font-bold rounded-xl hover:bg-blue-700 active:scale-95 transition-all duration-300 shadow-lg hover:shadow-xl disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center`}
        >
          {status === 'loading' ? (
            <>
              <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
              </svg>
              Processing...
            </>
          ) : 'Book Appointment Now'}
        </button>
      </form>
    </div>
  );
};

export default AppointmentForm;
