import { FormEvent, useEffect, useState } from 'react';
import { CheckCircle2 } from 'lucide-react';
import { DEVELOPMENT_PROJECTS } from '../data/developments';

interface InquirySectionProps {
  preselectedSubject?: string;
}

interface FormState {
  fullName: string;
  email: string;
  phone: string;
  inquiryType: 'Private Residence Buyer' | 'Institutional / Family Office' | 'Representing Broker';
  projectInterest: string;
  notes: string;
}

interface FormErrors {
  fullName?: string;
  email?: string;
  phone?: string;
}

export function InquirySection({ preselectedSubject }: InquirySectionProps) {
  const [form, setForm] = useState<FormState>({
    fullName: '',
    email: '',
    phone: '',
    inquiryType: 'Private Residence Buyer',
    projectInterest: DEVELOPMENT_PROJECTS[0].name,
    notes: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);

  useEffect(() => {
    if (preselectedSubject) {
      setSubmittedRef(null);
      setForm((prev) => ({
        ...prev,
        projectInterest: preselectedSubject,
      }));
    }
  }, [preselectedSubject]);

  const validate = (): FormErrors => {
    const nextErrors: FormErrors = {};
    if (form.fullName.trim().length < 2) {
      nextErrors.fullName = 'Please enter your full name.';
    }
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(form.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    const phoneDigits = form.phone.replace(/\D/g, '');
    if (phoneDigits.length < 10) {
      nextErrors.phone = 'Please enter a 10-digit telephone number.';
    }
    return nextErrors;
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }
    setErrors({});
    const code = `AS-${Math.floor(100000 + Math.random() * 900000)}`;
    setSubmittedRef(code);
  };

  const handleReset = () => {
    setSubmittedRef(null);
    setForm({
      fullName: '',
      email: '',
      phone: '',
      inquiryType: 'Private Residence Buyer',
      projectInterest: DEVELOPMENT_PROJECTS[0].name,
      notes: '',
    });
    setErrors({});
  };

  return (
    <section id="inquire" className="py-16 lg:py-24 bg-[#F8F9F8]">
      <div className="max-w-[1280px] mx-auto px-6 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-5 flex flex-col justify-between">
            <div>
              <p className="text-xs font-medium text-zinc-500 mb-2">
                Private Acquisition &amp; Gallery Appointments
              </p>
              <h2
                className="font-serif font-medium text-[#141716] tracking-tight mb-4"
                style={{ fontSize: 'clamp(1.75rem, 3vw, 2.5rem)' }}
              >
                Schedule a private site tour or request offering documents
              </h2>
              <p className="text-sm sm:text-base text-zinc-600 leading-relaxed mb-8 max-w-[44ch]">
                Our Seattle waterfront presentation gallery is open Tuesday through Sunday by private appointment. Institutional investment memoranda and full architectural plans are distributed upon registration.
              </p>
            </div>

            <div className="space-y-6 pt-6 border-t border-zinc-200 text-sm">
              <div>
                <p className="font-semibold text-[#141716]">Seattle Waterfront Gallery</p>
                <p className="text-zinc-600">1120 Western Avenue, Suite 400 · Seattle, WA 98101</p>
                <p className="font-mono text-xs text-zinc-500 mt-1">+1 (206) 555-0148 · seattle@alderandstone.com</p>
              </div>
              <div>
                <p className="font-semibold text-[#141716]">Vancouver Development Office</p>
                <p className="text-zinc-600">845 West Pender Street, Floor 9 · Vancouver, BC V6C 1K6</p>
                <p className="font-mono text-xs text-zinc-500 mt-1">+1 (604) 555-0192 · vancouver@alderandstone.com</p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="bg-white border border-zinc-200 p-6 sm:p-8 lg:p-10">
              {submittedRef ? (
                <div className="py-8 space-y-5">
                  <div className="flex items-center gap-3 text-[#1B4332]">
                    <CheckCircle2 className="w-6 h-6 shrink-0" />
                    <h3 className="font-serif text-2xl font-medium text-[#141716]">
                      Private Inquiry Registered
                    </h3>
                  </div>

                  <p className="text-sm text-zinc-600 leading-relaxed max-w-[54ch]">
                    Thank you, <span className="font-medium text-[#141716]">{form.fullName}</span>. Your request regarding{' '}
                    <span className="font-medium text-[#141716]">{form.projectInterest}</span> has been assigned to a senior development director.
                  </p>

                  <div className="p-4 bg-[#F8F9F8] border border-zinc-200 grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs">
                    <div>
                      <p className="text-zinc-500 mb-0.5">Reference ID</p>
                      <p className="font-mono font-medium text-[#141716] tabular-nums">
                        {submittedRef}
                      </p>
                    </div>
                    <div>
                      <p className="text-zinc-500 mb-0.5">Inquiry Track</p>
                      <p className="font-medium text-[#141716]">{form.inquiryType}</p>
                    </div>
                    <div>
                      <p className="text-zinc-500 mb-0.5">Response Window</p>
                      <p className="font-medium text-[#141716]">Within 1 Business Day</p>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={handleReset}
                    className="px-5 py-2.5 text-sm font-medium border border-zinc-300 text-[#141716] hover:border-zinc-500 transition-colors cursor-pointer"
                  >
                    Submit Another Inquiry
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label
                        htmlFor="inquiry-name"
                        className="block text-xs font-medium text-zinc-700 mb-1.5"
                      >
                        Full Name *
                      </label>
                      <input
                        id="inquiry-name"
                        type="text"
                        value={form.fullName}
                        onChange={(e) =>
                          setForm((prev) => ({ ...prev, fullName: e.target.value }))
                        }
                        placeholder="Clara Hendriks"
                        className={`w-full px-3.5 py-2.5 text-sm bg-white border text-[#141716] placeholder:text-zinc-400 focus:outline-none focus:border-[#1B4332] ${
                          errors.fullName ? 'border-red-600' : 'border-zinc-300'
                        }`}
                      />
                      {errors.fullName && (
                        <p className="mt-1 text-xs text-red-700">{errors.fullName}</p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="inquiry-email"
                        className="block text-xs font-medium text-zinc-700 mb-1.5"
                      >
                        Email Address *
                      </label>
                      <input
                        id="inquiry-email"
                        type="email"
                        value={form.email}
                        onChange={(e) =>
                          setForm((prev) => ({ ...prev, email: e.target.value }))
                        }
                        placeholder="clara@hendriks-capital.com"
                        className={`w-full px-3.5 py-2.5 text-sm bg-white border text-[#141716] placeholder:text-zinc-400 focus:outline-none focus:border-[#1B4332] ${
                          errors.email ? 'border-red-600' : 'border-zinc-300'
                        }`}
                      />
                      {errors.email && (
                        <p className="mt-1 text-xs text-red-700">{errors.email}</p>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label
                        htmlFor="inquiry-phone"
                        className="block text-xs font-medium text-zinc-700 mb-1.5"
                      >
                        Telephone *
                      </label>
                      <input
                        id="inquiry-phone"
                        type="tel"
                        value={form.phone}
                        onChange={(e) =>
                          setForm((prev) => ({ ...prev, phone: e.target.value }))
                        }
                        placeholder="(206) 555-0174"
                        className={`w-full px-3.5 py-2.5 text-sm bg-white border text-[#141716] placeholder:text-zinc-400 focus:outline-none focus:border-[#1B4332] ${
                          errors.phone ? 'border-red-600' : 'border-zinc-300'
                        }`}
                      />
                      {errors.phone && (
                        <p className="mt-1 text-xs text-red-700">{errors.phone}</p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="inquiry-type"
                        className="block text-xs font-medium text-zinc-700 mb-1.5"
                      >
                        Inquiry Track
                      </label>
                      <select
                        id="inquiry-type"
                        value={form.inquiryType}
                        onChange={(e) =>
                          setForm((prev) => ({
                            ...prev,
                            inquiryType: e.target.value as FormState['inquiryType'],
                          }))
                        }
                        className="w-full px-3.5 py-2.5 text-sm bg-white border border-zinc-300 text-[#141716] focus:outline-none focus:border-[#1B4332]"
                      >
                        <option value="Private Residence Buyer">Private Residence Buyer</option>
                        <option value="Institutional / Family Office">
                          Institutional / Family Office
                        </option>
                        <option value="Representing Broker">Representing Broker</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="inquiry-project"
                      className="block text-xs font-medium text-zinc-700 mb-1.5"
                    >
                      Development or Residence of Interest
                    </label>
                    <input
                      id="inquiry-project"
                      type="text"
                      value={form.projectInterest}
                      onChange={(e) =>
                        setForm((prev) => ({ ...prev, projectInterest: e.target.value }))
                      }
                      className="w-full px-3.5 py-2.5 text-sm bg-white border border-zinc-300 text-[#141716] focus:outline-none focus:border-[#1B4332]"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="inquiry-notes"
                      className="block text-xs font-medium text-zinc-700 mb-1.5"
                    >
                      Viewing Preferences or Questions (Optional)
                    </label>
                    <textarea
                      id="inquiry-notes"
                      rows={3}
                      value={form.notes}
                      onChange={(e) =>
                        setForm((prev) => ({ ...prev, notes: e.target.value }))
                      }
                      placeholder="Preferred dates for gallery appointment, unit floorplate requirements, or co-investment dossier request."
                      className="w-full px-3.5 py-2.5 text-sm bg-white border border-zinc-300 text-[#141716] placeholder:text-zinc-400 focus:outline-none focus:border-[#1B4332]"
                    />
                  </div>

                  <div className="pt-2 flex flex-wrap items-center justify-between gap-4">
                    <p className="text-xs text-zinc-500">
                      Direct inquiries are reviewed confidentially by our Seattle &amp; Vancouver teams.
                    </p>
                    <button
                      type="submit"
                      className="px-6 py-3 text-sm font-medium text-white bg-[#1B4332] hover:bg-[#143326] transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1B4332]"
                    >
                      Submit Private Inquiry
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
