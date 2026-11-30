import { FormEvent, useState } from 'react';
import { CheckCircle2, Mail, MapPin, Phone } from 'lucide-react';

export function ContactSection() {
  const [name, setName] = useState('');
  const [role, setRole] = useState('Farmer / FPO');
  const [contactInfo, setContactInfo] = useState('');
  const [district, setDistrict] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !contactInfo.trim() || !message.trim()) {
      setError('Please fill in your name, phone or email, and message.');
      return;
    }
    const isPhoneOrEmail =
      /@/.test(contactInfo) || /^\+?[0-9\s-]{8,15}$/.test(contactInfo.trim());
    if (!isPhoneOrEmail) {
      setError('Please enter a valid 10-digit mobile number or email address.');
      return;
    }
    setError('');
    setSubmitted(true);
  };

  return (
    <section id="contact" className="py-16 lg:py-20 bg-[#f8faf5] border-t border-[#e3ebde]">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-5 space-y-5">
            <div>
              <p className="text-xs font-semibold tracking-wide text-[#2f6f1c] mb-2">
                Mandi Support &amp; Buyer Onboarding
              </p>
              <h2 className="text-2xl sm:text-4xl font-bold tracking-tight text-[#11220e] text-balance">
                Connect With the AgriNyay Desk
              </h2>
              <p className="text-sm sm:text-base text-[#495c44] mt-2 leading-relaxed">
                Need help registering an FPO harvest lot, verifying a wholesale buyer account, or
                requesting a doorstep moisture test? Our regional agri-advisors are ready to assist.
              </p>
            </div>

            <div className="space-y-3 pt-2">
              <div className="flex items-start gap-3">
                <div className="w-9 h-9 rounded-xl bg-[#e9f5e1] text-[#174d1b] flex items-center justify-center shrink-0">
                  <Phone className="w-4 h-4" />
                </div>
                <div>
                  <p className="text-xs font-semibold text-[#11220e]">Toll-Free Kisan Helpline</p>
                  <p className="text-sm font-mono tabular-nums text-[#3b4e37]">
                    1800-419-6929 (Mon–Sat, 7:00 AM – 8:00 PM)
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="w-9 h-9 rounded-xl bg-[#e9f5e1] text-[#174d1b] flex items-center justify-center shrink-0">
                  <Mail className="w-4 h-4" />
                </div>
                <div>
                  <p className="text-xs font-semibold text-[#11220e]">Mandi &amp; Buyer Desk</p>
                  <p className="text-sm text-[#3b4e37]">support@agrinyay.in</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="w-9 h-9 rounded-xl bg-[#e9f5e1] text-[#174d1b] flex items-center justify-center shrink-0">
                  <MapPin className="w-4 h-4" />
                </div>
                <div>
                  <p className="text-xs font-semibold text-[#11220e]">Regional Hub</p>
                  <p className="text-sm text-[#3b4e37]">
                    Krishi Bhavan Tech Park, Sector 14, Karnal &amp; Indore
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 bg-white border border-[#dce5d7] rounded-2xl p-6 sm:p-8 shadow-sm">
            {submitted ? (
              <div className="py-8 text-center space-y-3">
                <div className="w-12 h-12 rounded-full bg-[#e6f4de] text-[#15803d] flex items-center justify-center mx-auto">
                  <CheckCircle2 className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-bold text-[#11220e]">Request Received</h3>
                <p className="text-sm text-[#495c44] max-w-md mx-auto">
                  Thank you, {name}. Our regional mandi coordinator for{' '}
                  {district || 'your district'} will reach out on {contactInfo} within 2 business
                  hours.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSubmitted(false);
                    setMessage('');
                  }}
                  className="mt-2 px-4 py-2 rounded-lg bg-[#174d1b] text-white text-xs font-semibold cursor-pointer"
                >
                  Send Another Inquiry
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <h3 className="text-lg font-bold text-[#11220e]">Request Callback or Onboarding</h3>

                {error && (
                  <p className="text-xs font-semibold text-[#dc2626]" role="alert">
                    {error}
                  </p>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="c-name"
                      className="block text-xs font-semibold text-[#33462f] mb-1"
                    >
                      Full Name
                    </label>
                    <input
                      id="c-name"
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="e.g., Mahendra Verma"
                      className="w-full px-3.5 py-2 text-sm bg-[#f9fbf7] border border-[#d6e0d2] rounded-xl focus:outline-none focus:ring-2 focus:ring-[#529d26]"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="c-role"
                      className="block text-xs font-semibold text-[#33462f] mb-1"
                    >
                      I am a
                    </label>
                    <select
                      id="c-role"
                      value={role}
                      onChange={(e) => setRole(e.target.value)}
                      className="w-full px-3.5 py-2 text-sm bg-[#f9fbf7] border border-[#d6e0d2] rounded-xl focus:outline-none focus:ring-2 focus:ring-[#529d26]"
                    >
                      <option value="Farmer / FPO">Farmer / FPO Representative</option>
                      <option value="Wholesale Buyer / Miller">Wholesale Buyer / Miller</option>
                      <option value="Mandi Assaying Partner">Mandi Assaying Partner</option>
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="c-contact"
                      className="block text-xs font-semibold text-[#33462f] mb-1"
                    >
                      Mobile Number or Email
                    </label>
                    <input
                      id="c-contact"
                      type="text"
                      value={contactInfo}
                      onChange={(e) => setContactInfo(e.target.value)}
                      placeholder="+91 98765 43210 or email"
                      className="w-full px-3.5 py-2 text-sm bg-[#f9fbf7] border border-[#d6e0d2] rounded-xl focus:outline-none focus:ring-2 focus:ring-[#529d26]"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="c-district"
                      className="block text-xs font-semibold text-[#33462f] mb-1"
                    >
                      District &amp; State
                    </label>
                    <input
                      id="c-district"
                      type="text"
                      value={district}
                      onChange={(e) => setDistrict(e.target.value)}
                      placeholder="e.g., Karnal, Haryana"
                      className="w-full px-3.5 py-2 text-sm bg-[#f9fbf7] border border-[#d6e0d2] rounded-xl focus:outline-none focus:ring-2 focus:ring-[#529d26]"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="c-message"
                    className="block text-xs font-semibold text-[#33462f] mb-1"
                  >
                    How can we assist?
                  </label>
                  <textarea
                    id="c-message"
                    rows={3}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Share crop quantity, mandi location, or buyer verification query..."
                    className="w-full px-3.5 py-2 text-sm bg-[#f9fbf7] border border-[#d6e0d2] rounded-xl focus:outline-none focus:ring-2 focus:ring-[#529d26]"
                  />
                </div>

                <button
                  type="submit"
                  className="px-6 py-2.5 rounded-xl bg-[#174d1b] hover:bg-[#1f6224] text-white text-sm font-bold transition-colors cursor-pointer"
                >
                  Submit Inquiry
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
