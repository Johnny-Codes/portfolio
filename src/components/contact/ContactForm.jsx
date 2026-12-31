import { useState } from "react";
import { SiGithub, SiLinkedin } from "react-icons/si";
import { FaYoutube, FaPhoneAlt, FaEnvelope, FaMapMarkerAlt } from "react-icons/fa";
import { HONEYPOT_FIELD } from "../../forms/schemas";
import { readForm, submitNetlifyForm } from "../../forms/netlify";

const inputClass =
  "w-full px-4 py-2.5 rounded-lg border border-professional-midgrey bg-professional-grey/80 text-white focus:border-professional-yellow focus:outline-none placeholder:text-professional-silver transition-colors";

const ContactForm = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });
  const [submitting, setSubmitting] = useState(false);
  const [showModal, setShowModal] = useState(false);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    setSubmitting(true);
    submitNetlifyForm("contact", readForm(event.currentTarget))
      .then(() => {
        setShowModal(true);
        setFormData({ name: "", email: "", phone: "", message: "" });
      })
      .catch((error) => {
        console.error(error);
        alert("Sorry, something went wrong sending your message. Please email or call me directly.");
      })
      .finally(() => setSubmitting(false));
  };

  return (
    <section aria-labelledby="contact-me" className="py-10">
      <div className="text-center mb-8">
        <h2
          id="contact-me"
          className="scroll-mt-24 text-3xl sm:text-4xl font-bold text-white border-b-4 border-professional-yellow inline-block pb-2"
        >
          Get a Free Consultation
        </h2>
        <p className="text-lg text-professional-silver mt-3 max-w-2xl mx-auto">
          Tell me about a repetitive task, customer workflow, or website project you want to tackle. Serving
          Arab, Huntsville, Birmingham &amp; North Alabama.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-start">
        <div className="md:col-span-2 rounded-2xl bg-professional-darkgrey/90 border border-professional-midgrey/80 p-6 sm:p-8 shadow-xl">
          <form
            name="contact"
            method="POST"
            data-netlify="true"
            data-netlify-honeypot={HONEYPOT_FIELD}
            onSubmit={handleSubmit}
            className="space-y-4"
          >
            <input type="hidden" name="form-name" value="contact" />
            <p className="hidden" aria-hidden="true">
              <label>
                Leave this empty: <input name={HONEYPOT_FIELD} tabIndex={-1} autoComplete="off" />
              </label>
            </p>

            <div>
              <label htmlFor="contact-name" className="block mb-1.5 text-sm font-medium text-professional-offwhite">
                Your Name <span className="text-professional-yellow">*</span>
              </label>
              <input
                id="contact-name"
                type="text"
                name="name"
                autoComplete="name"
                placeholder="Jane Smith"
                value={formData.name}
                onChange={handleChange}
                required
                className={inputClass}
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="contact-email" className="block mb-1.5 text-sm font-medium text-professional-offwhite">
                  Email
                </label>
                <input
                  id="contact-email"
                  type="email"
                  name="email"
                  autoComplete="email"
                  placeholder="you@company.com"
                  value={formData.email}
                  onChange={handleChange}
                  className={inputClass}
                />
              </div>

              <div>
                <label htmlFor="contact-phone" className="block mb-1.5 text-sm font-medium text-professional-offwhite">
                  Phone Number
                </label>
                <input
                  id="contact-phone"
                  type="tel"
                  name="phone"
                  autoComplete="tel"
                  placeholder="(256) 555-0199"
                  value={formData.phone}
                  onChange={handleChange}
                  className={inputClass}
                />
              </div>
            </div>

            <div>
              <label htmlFor="contact-message" className="block mb-1.5 text-sm font-medium text-professional-offwhite">
                How can I help? <span className="text-professional-yellow">*</span>
              </label>
              <textarea
                id="contact-message"
                placeholder="What would you like to improve with AI, automation, or a new website?"
                name="message"
                rows={6}
                value={formData.message}
                onChange={handleChange}
                required
                className={inputClass}
              />
            </div>

            <div className="pt-2">
              <button
                type="submit"
                disabled={submitting}
                className="w-full sm:w-auto px-8 py-3 rounded-lg bg-professional-yellow text-black font-bold text-base hover:bg-professional-darkyellow transition-colors disabled:opacity-60 disabled:cursor-wait"
              >
                {submitting ? "Sending…" : "Discuss an AI or Web Project"}
              </button>
            </div>
          </form>
        </div>

        <aside className="rounded-2xl bg-professional-darkgrey/90 border border-professional-midgrey/80 p-6 space-y-6 shadow-xl">
          <div>
            <h3 className="text-xl font-bold text-professional-yellow mb-4">Direct Contact</h3>
            <address className="not-italic space-y-3 text-base">
              <p className="flex items-center gap-3">
                <FaPhoneAlt className="text-professional-yellow shrink-0" aria-hidden="true" />
                <a href="tel:+12562997002" className="hover:text-professional-yellow transition-colors font-medium">
                  (256) 299-7002
                </a>
              </p>
              <p className="flex items-center gap-3">
                <FaEnvelope className="text-professional-yellow shrink-0" aria-hidden="true" />
                <a
                  href="mailto:johnspaulm@gmail.com"
                  className="hover:text-professional-yellow transition-colors break-all"
                >
                  johnspaulm@gmail.com
                </a>
              </p>
              <p className="flex items-start gap-3 text-professional-silver">
                <FaMapMarkerAlt className="text-professional-yellow shrink-0 mt-1" aria-hidden="true" />
                <span>
                  Arab, AL 35016
                  <br />
                  Marshall County, Huntsville, Cullman &amp; Birmingham
                </span>
              </p>
            </address>
          </div>

          <div className="pt-4 border-t border-professional-midgrey/60">
            <h3 className="text-sm font-semibold uppercase tracking-wider text-professional-silver mb-3">
              Profiles
            </h3>
            <ul className="space-y-2.5 text-base font-medium">
              <li>
                <a
                  href="https://www.linkedin.com/in/pmjohns/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 hover:text-professional-yellow transition-colors"
                >
                  <SiLinkedin className="text-professional-yellow" aria-hidden="true" />
                  LinkedIn
                </a>
              </li>
              <li>
                <a
                  href="https://github.com/johnny-codes"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 hover:text-professional-yellow transition-colors"
                >
                  <SiGithub className="text-professional-yellow" aria-hidden="true" />
                  GitHub
                </a>
              </li>
              <li>
                <a
                  href="https://www.youtube.com/@johnnysmakerspace"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 hover:text-professional-yellow transition-colors"
                >
                  <FaYoutube className="text-professional-yellow" aria-hidden="true" />
                  YouTube
                </a>
              </li>
            </ul>
          </div>
        </aside>
      </div>

      {showModal && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="contact-success-title"
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
        >
          <div className="fixed inset-0 bg-black/80 backdrop-blur-sm" onClick={() => setShowModal(false)} />
          <div className="relative bg-professional-darkgrey rounded-2xl p-8 max-w-md w-full border border-professional-yellow/50 shadow-2xl text-center">
            <h3 id="contact-success-title" className="text-2xl font-bold text-professional-yellow">
              Message Received
            </h3>
            <p className="mt-3 text-base text-professional-offwhite">
              Thank you for reaching out! I&apos;ll get back to you within one business day.
            </p>
            <button
              type="button"
              onClick={() => setShowModal(false)}
              className="mt-6 px-6 py-2.5 rounded-lg bg-professional-yellow text-black font-bold hover:bg-professional-darkyellow transition-colors"
            >
              Close
            </button>
          </div>
        </div>
      )}
    </section>
  );
};

export default ContactForm;
