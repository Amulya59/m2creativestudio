import React, { useState } from 'react';
import { CheckCircle2, Clock, ShieldCheck, Sparkles, Send, MessageCircle, AlertCircle } from 'lucide-react';

export default function LeadForm() {
  const [step, setStep] = useState(1);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [sameAsPhone, setSameAsPhone] = useState(true);

  const [formData, setFormData] = useState({
    brideName: '',
    groomName: '',
    phone: '',
    whatsapp: '',
    email: '',
    weddingDate: '',
    city: 'Bangalore',
    venue: '',
    weddingType: 'Hindu Traditional',
    budgetRange: '₹3.5L–₹5L',
    events: ['Wedding Day', 'Reception'],
    notes: '',
  });

  const [errors, setErrors] = useState({});

  const cityOptions = [
    'Bangalore',
    'Mysore',
    'Nandi Hills',
    'Devanahalli',
    'Bangalore Rural',
    'Coorg',
    'Mangalore',
    'Udupi',
    'Hassan',
    'Chikkaballapur',
    'Destination / Outside Karnataka',
  ];

  const weddingTypes = [
    'Hindu Traditional',
    'Temple Wedding',
    'Christian Wedding',
    'Muslim Nikah',
    'Destination Wedding',
    'Luxury/Palace Wedding',
    'Pre-Wedding Only',
  ];

  const budgetRanges = [
    '₹1L–₹2L',
    '₹2L–₹3.5L',
    '₹3.5L–₹5L',
    '₹5L–₹8L',
    '₹8L+',
    'Not decided yet',
  ];

  const availableEvents = [
    'Engagement',
    'Haldi',
    'Mehendi',
    'Sangeet',
    'Wedding Day',
    'Reception',
    'Pre-Wedding Shoot',
  ];

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const handleEventToggle = (eventItem) => {
    setFormData((prev) => {
      const exists = prev.events.includes(eventItem);
      const newEvents = exists
        ? prev.events.filter((e) => e !== eventItem)
        : [...prev.events, eventItem];
      return { ...prev, events: newEvents };
    });
  };

  const validateStep1 = () => {
    const newErrors = {};
    if (!formData.brideName.trim()) newErrors.brideName = "Please enter bride's name";
    if (!formData.groomName.trim()) newErrors.groomName = "Please enter groom's name";
    if (!formData.phone.trim() || formData.phone.length < 10)
      newErrors.phone = "Please enter a valid 10-digit phone number";
    if (!formData.email.trim() || !formData.email.includes('@'))
      newErrors.email = "Please enter a valid email address";

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const validateStep2 = () => {
    const newErrors = {};
    if (!formData.weddingDate) newErrors.weddingDate = "Please select your wedding date";
    if (!formData.city) newErrors.city = "Please select your service area/city";
    if (formData.events.length === 0) newErrors.events = "Please select at least one event to cover";

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleNext = () => {
    if (step === 1 && validateStep1()) {
      setStep(2);
      window.scrollTo({ top: document.getElementById('enquire').offsetTop - 80, behavior: 'smooth' });
    }
  };

  const handleBack = () => {
    if (step === 2) setStep(1);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validateStep2()) return;

    console.log('M2 Creative Studio Lead Submitted:', {
      ...formData,
      whatsappNumber: sameAsPhone ? formData.phone : formData.whatsapp,
      submittedAt: new Date().toISOString(),
    });

    setIsSubmitted(true);
  };

  return (
    <section id="enquire" className="py-24 bg-brand-card/90 border-t border-brand-border relative scroll-mt-20">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-10">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-brand-bg border border-brand-gold/30 text-brand-gold text-xs uppercase tracking-widest mb-4">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Limited Availability • 18 Weddings / Year</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-normal text-brand-cream mb-4">
            Check My <span className="italic text-gold-gradient font-light">Wedding Date</span>
          </h2>
          <p className="text-brand-muted text-sm sm:text-base font-light">
            Fill out your celebration details below. We reply within 15 minutes with date status & custom proposal options.
          </p>
        </div>

        <div className="bg-brand-bg border border-brand-gold/30 rounded-lg p-6 sm:p-10 shadow-2xl relative">
          {!isSubmitted ? (
            <>
              <div className="mb-8">
                <div className="flex items-center justify-between text-xs uppercase tracking-wider font-semibold mb-2">
                  <span className={step === 1 ? 'text-brand-gold' : 'text-brand-muted'}>
                    Step 1: Contact Details
                  </span>
                  <span className={step === 2 ? 'text-brand-gold' : 'text-brand-muted'}>
                    Step 2: Celebration Details
                  </span>
                </div>
                <div className="h-1.5 w-full bg-brand-card rounded-full overflow-hidden">
                  <div
                    className="h-full bg-gold-gradient transition-all duration-500"
                    style={{ width: step === 1 ? '50%' : '100%' }}
                  />
                </div>
              </div>

              <form onSubmit={handleSubmit} noValidate>
                {step === 1 && (
                  <div className="space-y-6 animate-fade-in">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                      <div>
                        <label htmlFor="brideName" className="block text-xs uppercase tracking-wider text-brand-cream/90 font-medium mb-2">
                          Bride's Name *
                        </label>
                        <input
                          type="text"
                          id="brideName"
                          name="brideName"
                          value={formData.brideName}
                          onChange={handleChange}
                          placeholder="e.g. Ananya Rao"
                          className="w-full px-4 py-3 bg-brand-card border border-brand-border focus:border-brand-gold focus:ring-1 focus:ring-brand-gold rounded text-sm text-brand-cream placeholder-brand-muted/50 transition-colors"
                        />
                        {errors.brideName && (
                          <p className="text-rose-400 text-[11px] mt-1 flex items-center gap-1">
                            <AlertCircle className="w-3 h-3" /> {errors.brideName}
                          </p>
                        )}
                      </div>

                      <div>
                        <label htmlFor="groomName" className="block text-xs uppercase tracking-wider text-brand-cream/90 font-medium mb-2">
                          Groom's Name *
                        </label>
                        <input
                          type="text"
                          id="groomName"
                          name="groomName"
                          value={formData.groomName}
                          onChange={handleChange}
                          placeholder="e.g. Vikram Hegde"
                          className="w-full px-4 py-3 bg-brand-card border border-brand-border focus:border-brand-gold focus:ring-1 focus:ring-brand-gold rounded text-sm text-brand-cream placeholder-brand-muted/50 transition-colors"
                        />
                        {errors.groomName && (
                          <p className="text-rose-400 text-[11px] mt-1 flex items-center gap-1">
                            <AlertCircle className="w-3 h-3" /> {errors.groomName}
                          </p>
                        )}
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                      <div>
                        <label htmlFor="phone" className="block text-xs uppercase tracking-wider text-brand-cream/90 font-medium mb-2">
                          Phone Number *
                        </label>
                        <input
                          type="tel"
                          id="phone"
                          name="phone"
                          value={formData.phone}
                          onChange={handleChange}
                          placeholder="+91 98765 43210"
                          className="w-full px-4 py-3 bg-brand-card border border-brand-border focus:border-brand-gold focus:ring-1 focus:ring-brand-gold rounded text-sm text-brand-cream placeholder-brand-muted/50 transition-colors"
                        />
                        {errors.phone && (
                          <p className="text-rose-400 text-[11px] mt-1 flex items-center gap-1">
                            <AlertCircle className="w-3 h-3" /> {errors.phone}
                          </p>
                        )}
                      </div>

                      <div>
                        <label htmlFor="email" className="block text-xs uppercase tracking-wider text-brand-cream/90 font-medium mb-2">
                          Email Address *
                        </label>
                        <input
                          type="email"
                          id="email"
                          name="email"
                          value={formData.email}
                          onChange={handleChange}
                          placeholder="ananya@example.com"
                          className="w-full px-4 py-3 bg-brand-card border border-brand-border focus:border-brand-gold focus:ring-1 focus:ring-brand-gold rounded text-sm text-brand-cream placeholder-brand-muted/50 transition-colors"
                        />
                        {errors.email && (
                          <p className="text-rose-400 text-[11px] mt-1 flex items-center gap-1">
                            <AlertCircle className="w-3 h-3" /> {errors.email}
                          </p>
                        )}
                      </div>
                    </div>

                    <div className="pt-2">
                      <label className="flex items-center gap-3 cursor-pointer text-xs text-brand-muted">
                        <input
                          type="checkbox"
                          checked={sameAsPhone}
                          onChange={(e) => setSameAsPhone(e.target.checked)}
                          className="w-4 h-4 rounded border-brand-border bg-brand-card text-brand-gold focus:ring-brand-gold"
                        />
                        <span>WhatsApp number is the same as phone number</span>
                      </label>

                      {!sameAsPhone && (
                        <div className="mt-3">
                          <label htmlFor="whatsapp" className="block text-xs uppercase tracking-wider text-brand-cream/90 font-medium mb-2">
                            WhatsApp Number
                          </label>
                          <input
                            type="tel"
                            id="whatsapp"
                            name="whatsapp"
                            value={formData.whatsapp}
                            onChange={handleChange}
                            placeholder="+91 98765 43210"
                            className="w-full px-4 py-3 bg-brand-card border border-brand-border focus:border-brand-gold focus:ring-1 focus:ring-brand-gold rounded text-sm text-brand-cream placeholder-brand-muted/50"
                          />
                        </div>
                      )}
                    </div>

                    <div className="pt-4">
                      <button
                        type="button"
                        onClick={handleNext}
                        className="w-full py-4 bg-gold-gradient text-brand-bg text-xs font-semibold uppercase tracking-widest rounded hover:brightness-110 transition-all shadow-gold-glow flex items-center justify-center gap-2"
                      >
                        <span>Continue to Celebration Details →</span>
                      </button>
                    </div>
                  </div>
                )}

                {step === 2 && (
                  <div className="space-y-6 animate-fade-in">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                      <div>
                        <label htmlFor="weddingDate" className="block text-xs uppercase tracking-wider text-brand-cream/90 font-medium mb-2">
                          Wedding Date *
                        </label>
                        <input
                          type="date"
                          id="weddingDate"
                          name="weddingDate"
                          value={formData.weddingDate}
                          onChange={handleChange}
                          className="w-full px-4 py-3 bg-brand-card border border-brand-border focus:border-brand-gold focus:ring-1 focus:ring-brand-gold rounded text-sm text-brand-cream transition-colors"
                        />
                        {errors.weddingDate && (
                          <p className="text-rose-400 text-[11px] mt-1 flex items-center gap-1">
                            <AlertCircle className="w-3 h-3" /> {errors.weddingDate}
                          </p>
                        )}
                      </div>

                      <div>
                        <label htmlFor="city" className="block text-xs uppercase tracking-wider text-brand-cream/90 font-medium mb-2">
                          City / Service Area *
                        </label>
                        <select
                          id="city"
                          name="city"
                          value={formData.city}
                          onChange={handleChange}
                          className="w-full px-4 py-3 bg-brand-card border border-brand-border focus:border-brand-gold focus:ring-1 focus:ring-brand-gold rounded text-sm text-brand-cream transition-colors"
                        >
                          {cityOptions.map((opt) => (
                            <option key={opt} value={opt} className="bg-brand-card text-brand-cream">
                              {opt}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                      <div>
                        <label htmlFor="weddingType" className="block text-xs uppercase tracking-wider text-brand-cream/90 font-medium mb-2">
                          Wedding Type *
                        </label>
                        <select
                          id="weddingType"
                          name="weddingType"
                          value={formData.weddingType}
                          onChange={handleChange}
                          className="w-full px-4 py-3 bg-brand-card border border-brand-border focus:border-brand-gold focus:ring-1 focus:ring-brand-gold rounded text-sm text-brand-cream"
                        >
                          {weddingTypes.map((t) => (
                            <option key={t} value={t} className="bg-brand-card text-brand-cream">
                              {t}
                            </option>
                          ))}
                        </select>
                      </div>

                      <div>
                        <label htmlFor="budgetRange" className="block text-xs uppercase tracking-wider text-brand-cream/90 font-medium mb-2">
                          Budget Range *
                        </label>
                        <select
                          id="budgetRange"
                          name="budgetRange"
                          value={formData.budgetRange}
                          onChange={handleChange}
                          className="w-full px-4 py-3 bg-brand-card border border-brand-border focus:border-brand-gold focus:ring-1 focus:ring-brand-gold rounded text-sm text-brand-cream"
                        >
                          {budgetRanges.map((b) => (
                            <option key={b} value={b} className="bg-brand-card text-brand-cream">
                              {b}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>

                    <div>
                      <label htmlFor="venue" className="block text-xs uppercase tracking-wider text-brand-cream/90 font-medium mb-2">
                        Venue / Resort Name (Optional)
                      </label>
                      <input
                        type="text"
                        id="venue"
                        name="venue"
                        value={formData.venue}
                        onChange={handleChange}
                        placeholder="e.g. Taj West End / Lalitha Mahal Palace / Private Estate"
                        className="w-full px-4 py-3 bg-brand-card border border-brand-border focus:border-brand-gold focus:ring-1 focus:ring-brand-gold rounded text-sm text-brand-cream placeholder-brand-muted/50"
                      />
                    </div>

                    <div>
                      <label className="block text-xs uppercase tracking-wider text-brand-cream/90 font-medium mb-2">
                        Events to Cover *
                      </label>
                      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                        {availableEvents.map((ev) => {
                          const isChecked = formData.events.includes(ev);
                          return (
                            <button
                              type="button"
                              key={ev}
                              onClick={() => handleEventToggle(ev)}
                              className={`px-3 py-2 text-xs rounded border text-left transition-all ${
                                isChecked
                                  ? 'bg-brand-gold/20 border-brand-gold text-brand-gold font-medium'
                                  : 'bg-brand-card border-brand-border text-brand-muted hover:border-brand-gold/40'
                              }`}
                            >
                              {isChecked ? '✓ ' : '+ '} {ev}
                            </button>
                          );
                        })}
                      </div>
                      {errors.events && (
                        <p className="text-rose-400 text-[11px] mt-1 flex items-center gap-1">
                          <AlertCircle className="w-3 h-3" /> {errors.events}
                        </p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="notes" className="block text-xs uppercase tracking-wider text-brand-cream/90 font-medium mb-2">
                        Anything else about your wedding (Optional)
                      </label>
                      <textarea
                        id="notes"
                        name="notes"
                        rows="3"
                        value={formData.notes}
                        onChange={handleChange}
                        placeholder="Share any special rituals, story context, or custom requirements..."
                        className="w-full px-4 py-3 bg-brand-card border border-brand-border focus:border-brand-gold focus:ring-1 focus:ring-brand-gold rounded text-sm text-brand-cream placeholder-brand-muted/50"
                      />
                    </div>

                    <div className="flex flex-col sm:flex-row items-center gap-4 pt-4">
                      <button
                        type="button"
                        onClick={handleBack}
                        className="w-full sm:w-auto px-6 py-4 border border-brand-border text-brand-muted hover:text-brand-cream text-xs font-semibold uppercase tracking-wider rounded"
                      >
                        ← Back
                      </button>

                      <button
                        type="submit"
                        className="w-full sm:flex-1 py-4 bg-gold-gradient text-brand-bg text-xs font-semibold uppercase tracking-widest rounded hover:brightness-110 transition-all shadow-gold-glow flex items-center justify-center gap-2"
                      >
                        <Send className="w-4 h-4" />
                        <span>Check My Wedding Date</span>
                      </button>
                    </div>
                  </div>
                )}
              </form>

              <div className="mt-8 pt-6 border-t border-brand-border/40 grid grid-cols-1 sm:grid-cols-3 gap-4 text-center sm:text-left">
                <div className="flex items-center justify-center sm:justify-start gap-2 text-xs text-brand-muted">
                  <Clock className="w-4 h-4 text-brand-gold shrink-0" />
                  <span>Replies within 15 mins</span>
                </div>
                <div className="flex items-center justify-center sm:justify-start gap-2 text-xs text-brand-muted">
                  <ShieldCheck className="w-4 h-4 text-brand-gold shrink-0" />
                  <span>Strict Privacy Guarantee</span>
                </div>
                <div className="flex items-center justify-center sm:justify-start gap-2 text-xs text-brand-muted">
                  <CheckCircle2 className="w-4 h-4 text-brand-gold shrink-0" />
                  <span>Zero Spam Promise</span>
                </div>
              </div>
            </>
          ) : (
            <div className="py-12 text-center animate-fade-in">
              <div className="w-16 h-16 rounded-full bg-gold-gradient flex items-center justify-center mx-auto mb-6 shadow-gold-glow">
                <CheckCircle2 className="w-8 h-8 text-brand-bg" />
              </div>

              <span className="text-xs uppercase tracking-widest text-brand-gold font-semibold block mb-2">
                Inquiry Received
              </span>

              <h3 className="font-serif text-3xl sm:text-4xl text-brand-cream mb-4">
                Thank You, {formData.brideName} & {formData.groomName}!
              </h3>

              <p className="text-brand-muted text-sm max-w-md mx-auto leading-relaxed mb-8 font-light">
                We have logged your request for <strong className="text-brand-cream">{formData.weddingDate}</strong> in <strong className="text-brand-cream">{formData.city}</strong>. Our founder will review your date availability and send a personalized proposal to <strong className="text-brand-cream">{formData.email}</strong> within 15 minutes.
              </p>

              <div className="p-6 bg-brand-card border border-emerald-500/40 rounded-md max-w-lg mx-auto mb-8 text-left">
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-full bg-emerald-950 border border-emerald-500/50 flex items-center justify-center shrink-0">
                    <MessageCircle className="w-5 h-5 text-emerald-400" />
                  </div>
                  <div>
                    <h4 className="text-sm font-serif text-brand-cream font-semibold mb-1">
                      Want to skip the wait?
                    </h4>
                    <p className="text-xs text-brand-muted mb-3 font-light">
                      Connect directly with our studio founder on WhatsApp right now with your inquiry ID.
                    </p>
                    <a
                      href={`https://wa.me/919876543210?text=Hi%20M2%20Studio,%20I%20just%20submitted%20a%20date%20check%20for%20${encodeURIComponent(
                        formData.brideName
                      )}%20%26%20${encodeURIComponent(formData.groomName)}%20on%20${formData.weddingDate}.`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-5 py-2.5 text-xs uppercase tracking-wider font-semibold rounded bg-emerald-600 text-white hover:bg-emerald-500 transition-colors"
                    >
                      <MessageCircle className="w-4 h-4" />
                      <span>Chat Immediately on WhatsApp</span>
                    </a>
                  </div>
                </div>
              </div>

              <button
                onClick={() => {
                  setIsSubmitted(false);
                  setStep(1);
                }}
                className="text-xs text-brand-muted hover:text-brand-cream underline decoration-brand-border underline-offset-4"
              >
                Submit another inquiry
              </button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
