import React, { useState, useEffect } from 'react';
import { Share2, CheckCircle, Wand2, User, MapPin, Smartphone, Mail, FileText, Hash, Loader2, ShieldCheck, Copy } from 'lucide-react';
import { generateWelcomeMessage } from '../services/geminiService';

const NewReferralPartner: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    legalName: '',
    mobile: '',
    email: '',
    city: '',
    type: 'Referral Partner',
    pan: '',
    referralCode: ''
  });
  const [submitted, setSubmitted] = useState(false);
  const [welcomeScript, setWelcomeScript] = useState('');
  const [loadingAi, setLoadingAi] = useState(false);
  const [verifyingPan, setVerifyingPan] = useState(false);

  // Auto-generate referral code when name changes
  useEffect(() => {
    if (formData.name) {
      const code = "REF-" + formData.name.substring(0, 3).toUpperCase() + Math.floor(1000 + Math.random() * 9000);
      setFormData(prev => ({ ...prev, referralCode: code }));
    }
  }, [formData.name]);

  // Mock PAN verification logic
  useEffect(() => {
    const panRegex = /^[A-Z]{5}[0-9]{4}[A-Z]{1}$/;
    if (formData.pan.length === 10) {
      if (panRegex.test(formData.pan)) {
        setVerifyingPan(true);
        // Simulate API call to fetch Legal Name
        const timer = setTimeout(() => {
          const isCompany = formData.pan.charAt(3) === 'C';
          const mockLegalName = isCompany 
            ? "ACME TRADERS PVT LTD" 
            : formData.name.toUpperCase();
          
          setFormData(prev => ({ ...prev, legalName: mockLegalName }));
          setVerifyingPan(false);
        }, 1200);
        return () => clearTimeout(timer);
      }
    } else {
      if (formData.legalName && formData.pan.length < 10) {
        setFormData(prev => ({ ...prev, legalName: '' }));
      }
    }
  }, [formData.pan, formData.name]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    if (name === 'pan') {
       setFormData({ ...formData, [name]: value.toUpperCase() });
    } else {
       setFormData({ ...formData, [name]: value });
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Mock submission logic
    setTimeout(() => {
      setSubmitted(true);
      handleGenerateWelcome(); // Auto generate welcome script on submit
    }, 800);
  };

  const handleGenerateWelcome = async () => {
    setLoadingAi(true);
    // Passing a slightly different context for pure referral partners
    const script = await generateWelcomeMessage(formData.name, "Referral Partner");
    setWelcomeScript(script);
    setLoadingAi(false);
  };

  const resetForm = () => {
    setFormData({ name: '', legalName: '', mobile: '', email: '', city: '', type: 'Referral Partner', pan: '', referralCode: '' });
    setSubmitted(false);
    setWelcomeScript('');
  };

  if (submitted) {
    return (
      <div className="max-w-2xl mx-auto space-y-6 animate-fade-in">
        <div className="bg-white p-8 rounded-xl shadow-sm border border-slate-200 text-center">
          <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <Share2 className="w-8 h-8 text-blue-600" />
          </div>
          <h2 className="text-2xl font-bold text-slate-900">Referral Partner Created!</h2>
          <p className="text-slate-500 mt-2">
            <span className="font-semibold text-slate-900">{formData.name}</span> is now active and can start referring leads.
          </p>
          
          <div className="mt-6 flex flex-col items-center justify-center gap-2 bg-blue-50 p-4 rounded-lg border border-blue-100 max-w-sm mx-auto">
             <span className="text-xs text-blue-600 font-medium uppercase tracking-wider">Referral Code</span>
             <div className="flex items-center gap-3">
                <span className="text-2xl font-mono font-bold text-blue-800">{formData.referralCode}</span>
                <button 
                  onClick={() => navigator.clipboard.writeText(formData.referralCode)}
                  className="p-1 hover:bg-blue-200 rounded text-blue-600"
                  title="Copy"
                >
                  <Copy className="w-4 h-4" />
                </button>
             </div>
          </div>
          
          <div className="mt-8 bg-slate-50 p-6 rounded-lg text-left">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-semibold text-slate-800 flex items-center gap-2">
                <Wand2 className="w-4 h-4 text-purple-600" />
                AI Onboarding Message
              </h3>
              {loadingAi && <span className="text-xs text-purple-500 animate-pulse">Generating...</span>}
            </div>
            
            <div className="space-y-3">
                <textarea 
                  readOnly 
                  value={welcomeScript || "Generating welcome message..."}
                  className="w-full p-3 text-sm bg-white border border-slate-200 rounded-lg focus:outline-none min-h-[100px]"
                />
                <div className="flex gap-2">
                  <button 
                    onClick={() => navigator.clipboard.writeText(welcomeScript)}
                    disabled={!welcomeScript}
                    className="flex-1 py-2 bg-purple-600 text-white text-sm font-medium rounded-lg hover:bg-purple-700 disabled:opacity-50 transition-colors"
                  >
                    Copy Message
                  </button>
                  <button 
                    onClick={resetForm}
                    className="px-6 py-2 border border-slate-200 text-slate-600 text-sm font-medium rounded-lg hover:bg-slate-50 transition-colors"
                  >
                    Done
                  </button>
                </div>
              </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6 animate-fade-in">
      <div>
        <h2 className="text-2xl font-bold text-slate-900">New Referral Partner Creation</h2>
        <p className="text-slate-500">Quickly onboard individual referral partners to the network.</p>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden max-w-4xl">
        <div className="border-b border-slate-100 bg-slate-50/50 px-6 py-4 flex items-center justify-between">
          <h3 className="font-semibold text-slate-800 flex items-center gap-2">
            <User className="w-5 h-5 text-blue-500" />
            Partner Details
          </h3>
          <span className="text-xs font-medium px-2 py-1 bg-blue-100 text-blue-700 rounded border border-blue-200">
            Type: Referral Partner
          </span>
        </div>
        
        <form onSubmit={handleSubmit} className="p-6 md:p-8 space-y-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              
              {/* Full Name */}
              <div className="space-y-1">
                <label className="text-sm font-medium text-slate-700">Full Name</label>
                <input 
                    type="text" 
                    name="name"
                    required
                    value={formData.name}
                    onChange={handleChange}
                    className="w-full px-4 py-2 bg-white border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    placeholder="e.g. Rahul Verma"
                />
              </div>

              {/* Mobile */}
              <div className="space-y-1">
                <label className="text-sm font-medium text-slate-700">Mobile Number</label>
                <div className="relative">
                  <Smartphone className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                  <input 
                    type="tel" 
                    name="mobile"
                    required
                    value={formData.mobile}
                    onChange={handleChange}
                    className="w-full pl-10 pr-4 py-2 bg-white border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    placeholder="+91 98765 43210"
                  />
                </div>
              </div>

              {/* Email */}
              <div className="space-y-1">
                <label className="text-sm font-medium text-slate-700">Email Address</label>
                <div className="relative">
                  <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                  <input 
                    type="email" 
                    name="email"
                    required
                    value={formData.email}
                    onChange={handleChange}
                    className="w-full pl-10 pr-4 py-2 bg-white border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    placeholder="rahul@example.com"
                  />
                </div>
              </div>

              {/* City */}
              <div className="space-y-1">
                <label className="text-sm font-medium text-slate-700">City</label>
                <div className="relative">
                  <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                  <input 
                    type="text" 
                    name="city"
                    required
                    value={formData.city}
                    onChange={handleChange}
                    className="w-full pl-10 pr-4 py-2 bg-white border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    placeholder="e.g. Delhi"
                  />
                </div>
              </div>

              {/* PAN Number */}
              <div className="space-y-1">
                <label className="text-sm font-medium text-slate-700">PAN Number</label>
                <div className="relative">
                  <FileText className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                  <input 
                    type="text" 
                    name="pan"
                    required
                    value={formData.pan}
                    onChange={handleChange}
                    className="w-full pl-10 pr-4 py-2 bg-white border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 uppercase font-mono tracking-wide"
                    placeholder="ABCDE1234F"
                    maxLength={10}
                  />
                  {verifyingPan && (
                    <div className="absolute right-3 top-1/2 -translate-y-1/2">
                      <Loader2 className="w-4 h-4 text-blue-600 animate-spin" />
                    </div>
                  )}
                  {!verifyingPan && formData.legalName && (
                    <div className="absolute right-3 top-1/2 -translate-y-1/2">
                      <ShieldCheck className="w-4 h-4 text-green-600" />
                    </div>
                  )}
                </div>
              </div>

              {/* Legal Name (Read Only) */}
              <div className="space-y-1">
                <label className="text-sm font-medium text-slate-700">Legal Name (Fetched from PAN)</label>
                <input 
                    type="text" 
                    name="legalName"
                    readOnly
                    value={verifyingPan ? 'Verifying...' : formData.legalName}
                    className={`w-full px-4 py-2 border border-slate-200 rounded-lg focus:outline-none bg-slate-50 font-medium ${verifyingPan ? 'text-slate-400 italic' : 'text-slate-900'}`}
                    placeholder="Auto-fetched"
                />
              </div>

              {/* Referral Code (Auto) */}
              <div className="space-y-1 md:col-span-2">
                <label className="text-sm font-medium text-slate-700">Auto-generated Referral Code</label>
                <div className="relative">
                  <Hash className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                  <input 
                    type="text" 
                    readOnly
                    value={formData.referralCode}
                    className="w-full pl-10 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-lg text-slate-500 font-mono"
                    placeholder="Will generate automatically"
                  />
                </div>
              </div>

          </div>

          <div className="pt-4 flex justify-end">
            <button 
              type="submit"
              className="px-8 py-3 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-lg shadow-sm transition-colors flex items-center justify-center gap-2"
            >
              <Share2 className="w-5 h-5" />
              Create Referral Partner
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default NewReferralPartner;