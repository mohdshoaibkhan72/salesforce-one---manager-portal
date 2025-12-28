import React, { useState, useEffect } from 'react';
import { UserPlus, CheckCircle, Wand2, Briefcase, MapPin, Smartphone, Mail, FileText, Hash, Loader2, ShieldCheck } from 'lucide-react';
import { generateWelcomeMessage } from '../services/geminiService';

const PartnerOnboarding: React.FC = () => {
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
      const code = formData.name.substring(0, 3).toUpperCase() + Math.floor(1000 + Math.random() * 9000);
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
            ? "APEX FINANCIAL SERVICES PVT LTD" 
            : "VIKRAM SINGH VERMA";
          
          setFormData(prev => ({ ...prev, legalName: mockLegalName }));
          setVerifyingPan(false);
        }, 1500);
        return () => clearTimeout(timer);
      }
    } else {
      // Clear legal name if PAN is modified/invalid length
      if (formData.legalName && formData.pan.length < 10) {
        setFormData(prev => ({ ...prev, legalName: '' }));
      }
    }
  }, [formData.pan]);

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
    }, 800);
  };

  const handleGenerateWelcome = async () => {
    setLoadingAi(true);
    const script = await generateWelcomeMessage(formData.name, formData.type);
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
          <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <CheckCircle className="w-8 h-8 text-green-600" />
          </div>
          <h2 className="text-2xl font-bold text-slate-900">Partner Onboarded Successfully!</h2>
          <p className="text-slate-500 mt-2">
            {formData.legalName || formData.name} has been added to the system as a {formData.type}.
          </p>
          <div className="mt-4 flex justify-center">
             <span className="px-3 py-1 bg-blue-100 text-blue-700 font-mono text-sm rounded-lg border border-blue-200">
               Code: {formData.referralCode}
             </span>
          </div>
          
          <div className="mt-8 bg-slate-50 p-6 rounded-lg text-left">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-semibold text-slate-800 flex items-center gap-2">
                <Wand2 className="w-4 h-4 text-purple-600" />
                AI Welcome Kit
              </h3>
            </div>
            
            {!welcomeScript ? (
              <button 
                onClick={handleGenerateWelcome}
                disabled={loadingAi}
                className="w-full py-3 bg-white border border-purple-200 text-purple-700 font-medium rounded-lg hover:bg-purple-50 transition-colors flex items-center justify-center gap-2"
              >
                {loadingAi ? 'Generating...' : 'Draft Welcome WhatsApp'}
              </button>
            ) : (
              <div className="space-y-3">
                <textarea 
                  readOnly 
                  value={welcomeScript}
                  className="w-full p-3 text-sm bg-white border border-slate-200 rounded-lg focus:outline-none"
                  rows={4}
                />
                <div className="flex gap-2">
                  <button 
                    onClick={() => navigator.clipboard.writeText(welcomeScript)}
                    className="flex-1 py-2 bg-purple-600 text-white text-sm font-medium rounded-lg hover:bg-purple-700"
                  >
                    Copy to Clipboard
                  </button>
                  <button 
                    onClick={() => setWelcomeScript('')}
                    className="px-4 py-2 border border-slate-200 text-slate-600 text-sm font-medium rounded-lg hover:bg-slate-50"
                  >
                    Discard
                  </button>
                </div>
              </div>
            )}
          </div>

          <div className="mt-8">
            <button 
              onClick={resetForm}
              className="text-blue-600 font-medium hover:underline"
            >
              Onboard Another Partner
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6 animate-fade-in">
      <div>
        <h2 className="text-2xl font-bold text-slate-900">Partner Onboarding</h2>
        <p className="text-slate-500">Register new Referral Partners, DSAs, or Influencers.</p>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
        <div className="border-b border-slate-100 bg-slate-50/50 px-6 py-4">
          <h3 className="font-semibold text-slate-800 flex items-center gap-2">
            <UserPlus className="w-5 h-5 text-blue-500" />
            New Partner Registration
          </h3>
        </div>
        
        <form onSubmit={handleSubmit} className="p-6 md:p-8 space-y-8">
          {/* Section 1 */}
          <div className="space-y-4">
            <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider">Basic Information</h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-1">
                <label className="text-sm font-medium text-slate-700">Display Name / Business Name</label>
                <div className="relative">
                  <Briefcase className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                  <input 
                    type="text" 
                    name="name"
                    required
                    value={formData.name}
                    onChange={handleChange}
                    className="w-full pl-10 pr-4 py-2 bg-white border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    placeholder="e.g. Acme Financial Services"
                  />
                </div>
              </div>

              <div className="space-y-1">
                <label className="text-sm font-medium text-slate-700">Partner Type</label>
                <select 
                  name="type"
                  value={formData.type}
                  onChange={handleChange}
                  className="w-full px-4 py-2 bg-white border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <option value="Referral Partner">Referral Partner</option>
                  <option value="DSA">DSA (Direct Selling Agent)</option>
                  <option value="Connector">Connector</option>
                  <option value="Influencer">Influencer</option>
                  <option value="Chartered Accountant">Chartered Accountant</option>
                </select>
              </div>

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

              <div className="space-y-1">
                <label className="text-sm font-medium text-slate-700">Legal Name (as per PAN)</label>
                <div className="relative">
                  <input 
                    type="text" 
                    name="legalName"
                    readOnly
                    value={verifyingPan ? 'Fetching from NSDL...' : formData.legalName}
                    className={`w-full px-4 py-2 border border-slate-200 rounded-lg focus:outline-none bg-slate-50 font-medium ${verifyingPan ? 'text-slate-400 italic' : 'text-slate-900'}`}
                    placeholder="Auto-fetched upon PAN entry"
                  />
                </div>
              </div>

               <div className="space-y-1">
                <label className="text-sm font-medium text-slate-700">Generated Referral Code</label>
                <div className="relative">
                  <Hash className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                  <input 
                    type="text" 
                    name="referralCode"
                    readOnly
                    value={formData.referralCode}
                    className="w-full pl-10 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-lg text-slate-500 cursor-not-allowed font-mono"
                    placeholder="Auto-generated"
                  />
                </div>
              </div>
            </div>
          </div>

          <hr className="border-slate-100" />

          {/* Section 2 */}
          <div className="space-y-4">
            <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider">Contact Details</h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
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
                    placeholder="partner@example.com"
                  />
                </div>
              </div>

              <div className="space-y-1">
                <label className="text-sm font-medium text-slate-700">City / Region</label>
                <div className="relative">
                  <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                  <input 
                    type="text" 
                    name="city"
                    required
                    value={formData.city}
                    onChange={handleChange}
                    className="w-full pl-10 pr-4 py-2 bg-white border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    placeholder="Mumbai"
                  />
                </div>
              </div>
            </div>
          </div>

          <div className="pt-4">
            <button 
              type="submit"
              className="w-full md:w-auto px-8 py-3 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-lg shadow-sm transition-colors flex items-center justify-center gap-2"
            >
              <UserPlus className="w-5 h-5" />
              Register Partner
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default PartnerOnboarding;