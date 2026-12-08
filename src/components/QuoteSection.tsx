import { FormEvent, useEffect, useState } from 'react';
import { CheckCircle2, RotateCcw } from 'lucide-react';
import { QuoteCategory } from '../data/catalog';

export interface QuotePrefill {
  category: QuoteCategory;
  details: string;
  productLabel?: string;
}

interface QuoteSectionProps {
  prefill: QuotePrefill | null;
}

interface FormErrors {
  fullName?: string;
  companyName?: string;
  email?: string;
  phone?: string;
}

export function QuoteSection({ prefill }: QuoteSectionProps) {
  const [fullName, setFullName] = useState('');
  const [companyName, setCompanyName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [interest, setInterest] = useState<QuoteCategory>('Kraft Paper Bags');
  const [details, setDetails] = useState('');
  const [errors, setErrors] = useState<FormErrors>({});
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);
  const [submittedSummary, setSubmittedSummary] = useState<{
    fullName: string;
    companyName: string;
    email: string;
    interest: string;
  } | null>(null);

  useEffect(() => {
    if (prefill) {
      setInterest(prefill.category);
      setDetails(prefill.details);
      setSubmittedRef(null);
      setSubmittedSummary(null);
    }
  }, [prefill]);

  const validate = (): boolean => {
    const nextErrors: FormErrors = {};
    if (!fullName.trim() || fullName.trim().length < 2) {
      nextErrors.fullName = 'Please enter your full name.';
    }
    if (!companyName.trim()) {
      nextErrors.companyName = 'Please enter your company or brand name.';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    const digitCount = phone.replace(/\D/g, '').length;
    if (digitCount < 7) {
      nextErrors.phone = 'Please enter a valid phone or WhatsApp number.';
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!validate()) return;

    const refId = `SAE-${Math.floor(100000 + Math.random() * 900000)}`;
    setSubmittedSummary({
      fullName: fullName.trim(),
      companyName: companyName.trim(),
      email: email.trim(),
      interest,
    });
    setSubmittedRef(refId);
  };

  const handleReset = () => {
    setFullName('');
    setCompanyName('');
    setEmail('');
    setPhone('');
    setDetails('');
    setErrors({});
    setSubmittedRef(null);
    setSubmittedSummary(null);
  };

  return (
    <section
      className="py-16 lg:py-20 border-t border-[#1B2620]/10"
      data-purpose="consultant-inquiry"
      id="quote"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-10">
          <h2 className="text-3xl sm:text-4xl lg:text-[42px] font-bold text-[#1B2620] tracking-tight text-balance">
            Speak With a <span className="font-serif italic font-normal">Packaging Consultant</span>
          </h2>
          <p className="mt-3 text-base sm:text-lg text-[#4A5951] font-normal">
            Tell us about your business and packaging needs, and our team will reach out.
          </p>
        </div>

        <div className="max-w-3xl mx-auto bg-white rounded-[32px] p-8 sm:p-12 border border-[#1B2620]/5 shadow-sm">
          {submittedRef && submittedSummary ? (
            <div className="text-center py-6 space-y-5">
              <div className="w-14 h-14 rounded-full bg-[#C2E7C9] text-[#1B2620] mx-auto flex items-center justify-center">
                <CheckCircle2 className="w-7 h-7" />
              </div>
              <div className="space-y-2">
                <p className="text-xs font-semibold uppercase tracking-widest text-[#4A5951]">
                  Reference #{submittedRef}
                </p>
                <h3 className="text-2xl font-bold text-[#1B2620]">
                  Consultation Request Received
                </h3>
                <p className="text-sm sm:text-base text-[#4A5951] max-w-md mx-auto">
                  Thank you, <span className="font-semibold text-[#1B2620]">{submittedSummary.fullName}</span>. Our packaging team will review your inquiry for{' '}
                  <span className="font-semibold text-[#1B2620]">{submittedSummary.companyName}</span> ({submittedSummary.interest}) and send pricing options to{' '}
                  <span className="font-semibold text-[#1B2620]">{submittedSummary.email}</span> within one business day.
                </p>
              </div>
              <div className="pt-2">
                <button
                  type="button"
                  onClick={handleReset}
                  className="inline-flex items-center gap-2 px-7 py-3 rounded-full bg-[#1B2620] hover:bg-[#2C3E34] text-white text-xs font-semibold uppercase tracking-widest transition-colors cursor-pointer"
                >
                  <RotateCcw className="w-4 h-4" />
                  Submit Another Inquiry
                </button>
              </div>
            </div>
          ) : (
            <form className="space-y-6" noValidate onSubmit={handleSubmit}>
              {prefill?.productLabel && (
                <div className="rounded-2xl bg-[#C2E7C9]/40 border border-[#1B2620]/10 px-4 py-3 text-xs sm:text-sm text-[#1B2620] flex items-center justify-between gap-4">
                  <span>
                    Selected Product: <strong className="font-semibold">{prefill.productLabel}</strong>
                  </span>
                  <span className="text-[#4A5951] text-xs whitespace-nowrap">Pre-filled below</span>
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label
                    className="block text-xs font-semibold uppercase tracking-wider text-[#1B2620] mb-2"
                    htmlFor="full-name"
                  >
                    Full Name
                  </label>
                  <input
                    className="w-full rounded-2xl border border-[#1B2620]/15 bg-[#F4F6F5] px-4 py-3 text-sm text-[#1B2620] placeholder:text-[#4A5951]/60 focus:border-[#1B2620] focus:outline-none focus:ring-1 focus:ring-[#1B2620]"
                    id="full-name"
                    name="full_name"
                    placeholder="e.g. Rahul Sharma"
                    required
                    type="text"
                    value={fullName}
                    onChange={(e) => {
                      setFullName(e.target.value);
                      if (errors.fullName) setErrors((prev) => ({ ...prev, fullName: undefined }));
                    }}
                  />
                  {errors.fullName && (
                    <p className="mt-1.5 text-xs text-red-700 font-medium">{errors.fullName}</p>
                  )}
                </div>

                <div>
                  <label
                    className="block text-xs font-semibold uppercase tracking-wider text-[#1B2620] mb-2"
                    htmlFor="company-name"
                  >
                    Company / Brand Name
                  </label>
                  <input
                    className="w-full rounded-2xl border border-[#1B2620]/15 bg-[#F4F6F5] px-4 py-3 text-sm text-[#1B2620] placeholder:text-[#4A5951]/60 focus:border-[#1B2620] focus:outline-none focus:ring-1 focus:ring-[#1B2620]"
                    id="company-name"
                    name="company_name"
                    placeholder="e.g. The Daily Crumb"
                    required
                    type="text"
                    value={companyName}
                    onChange={(e) => {
                      setCompanyName(e.target.value);
                      if (errors.companyName) {
                        setErrors((prev) => ({ ...prev, companyName: undefined }));
                      }
                    }}
                  />
                  {errors.companyName && (
                    <p className="mt-1.5 text-xs text-red-700 font-medium">{errors.companyName}</p>
                  )}
                </div>

                <div>
                  <label
                    className="block text-xs font-semibold uppercase tracking-wider text-[#1B2620] mb-2"
                    htmlFor="email-address"
                  >
                    Email Address
                  </label>
                  <input
                    className="w-full rounded-2xl border border-[#1B2620]/15 bg-[#F4F6F5] px-4 py-3 text-sm text-[#1B2620] placeholder:text-[#4A5951]/60 focus:border-[#1B2620] focus:outline-none focus:ring-1 focus:ring-[#1B2620]"
                    id="email-address"
                    name="email"
                    placeholder="you@company.com"
                    required
                    type="email"
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      if (errors.email) setErrors((prev) => ({ ...prev, email: undefined }));
                    }}
                  />
                  {errors.email && (
                    <p className="mt-1.5 text-xs text-red-700 font-medium">{errors.email}</p>
                  )}
                </div>

                <div>
                  <label
                    className="block text-xs font-semibold uppercase tracking-wider text-[#1B2620] mb-2"
                    htmlFor="phone-number"
                  >
                    Phone / WhatsApp Number
                  </label>
                  <input
                    className="w-full rounded-2xl border border-[#1B2620]/15 bg-[#F4F6F5] px-4 py-3 text-sm text-[#1B2620] placeholder:text-[#4A5951]/60 focus:border-[#1B2620] focus:outline-none focus:ring-1 focus:ring-[#1B2620]"
                    id="phone-number"
                    name="phone"
                    placeholder="+91 98765 43210"
                    required
                    type="tel"
                    value={phone}
                    onChange={(e) => {
                      setPhone(e.target.value);
                      if (errors.phone) setErrors((prev) => ({ ...prev, phone: undefined }));
                    }}
                  />
                  {errors.phone && (
                    <p className="mt-1.5 text-xs text-red-700 font-medium">{errors.phone}</p>
                  )}
                </div>
              </div>

              <div>
                <label
                  className="block text-xs font-semibold uppercase tracking-wider text-[#1B2620] mb-2"
                  htmlFor="interested-in"
                >
                  Interested In
                </label>
                <select
                  className="w-full rounded-2xl border border-[#1B2620]/15 bg-[#F4F6F5] px-4 py-3 text-sm text-[#1B2620] focus:border-[#1B2620] focus:outline-none focus:ring-1 focus:ring-[#1B2620]"
                  id="interested-in"
                  name="interest"
                  value={interest}
                  onChange={(e) => setInterest(e.target.value as QuoteCategory)}
                >
                  <option value="Kraft Paper Bags">Kraft Paper Bags</option>
                  <option value="Custom Printed Food & Bakery Bags">
                    Custom Printed Food &amp; Bakery Bags
                  </option>
                  <option value="Luxury Boutique & Retail Bags">
                    Luxury Boutique &amp; Retail Bags
                  </option>
                  <option value="Custom Bulk Order">Custom Bulk Order</option>
                </select>
              </div>

              <div>
                <label
                  className="block text-xs font-semibold uppercase tracking-wider text-[#1B2620] mb-2"
                  htmlFor="project-details"
                >
                  Project Details / Message
                </label>
                <textarea
                  className="w-full rounded-2xl border border-[#1B2620]/15 bg-[#F4F6F5] px-4 py-3 text-sm text-[#1B2620] placeholder:text-[#4A5951]/60 focus:border-[#1B2620] focus:outline-none focus:ring-1 focus:ring-[#1B2620]"
                  id="project-details"
                  name="message"
                  placeholder="Share your preferred bag sizes, estimated quantity, or printing requirements..."
                  rows={4}
                  value={details}
                  onChange={(e) => setDetails(e.target.value)}
                />
              </div>

              <div className="pt-2">
                <button
                  className="w-full sm:w-auto inline-flex items-center justify-center px-8 py-3.5 rounded-full bg-[#1B2620] hover:bg-[#2C3E34] text-white text-xs sm:text-sm font-semibold uppercase tracking-widest shadow-md transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1B2620] focus-visible:ring-offset-2"
                  type="submit"
                >
                  Request Consultation
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
