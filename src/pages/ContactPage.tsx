import { FormEvent, useState } from 'react';
import { motion } from 'framer-motion';
import { FaWhatsapp } from 'react-icons/fa';
import { Button, Container, SectionHeading } from '../components/common';
import { EASE_ARCHITECTURAL } from '../utils/motion';

export function ContactPage() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="py-14 lg:py-20">
      <Container>
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, ease: EASE_ARCHITECTURAL }}
            className="lg:col-span-5"
          >
            <SectionHeading
              kicker="Private Consultation"
              title="Schedule a Property Visit"
              subtitle="Speak directly with an advisory specialist in Dhaka, Chattogram, Sylhet, Rajshahi, or Cox's Bazar."
              animateOnMount
            />
            <div className="mt-8 space-y-5 text-sm text-[#52605A]">
              <div>
                <p className="font-medium text-[#17211D]">Dhaka Headquarters</p>
                <p>Plot 48, Gulshan Avenue, Gulshan 2, Dhaka 1212</p>
              </div>
              <div>
                <p className="font-medium text-[#17211D]">Advisory Line</p>
                <p className="tabular-nums">+880 1700-000000</p>
              </div>
              <div>
                <p className="font-medium text-[#17211D]">Direct Messaging</p>
                <motion.a
                  whileHover={{ y: -2 }}
                  whileTap={{ scale: 0.98 }}
                  transition={{ duration: 0.2, ease: EASE_ARCHITECTURAL }}
                  href="https://wa.me/8801700000000?text=Hello%20RAFSAN%20Real%20Estate%2C%20I%20would%20like%20to%20book%20a%20site%20visit."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-2 inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-[#E2E8E5] bg-white px-4 py-2 text-sm font-medium text-[#174C3C] transition-colors hover:bg-[#DCEBE3]/60"
                >
                  <FaWhatsapp className="h-4 w-4" aria-hidden="true" />
                  Chat via WhatsApp
                </motion.a>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.12, ease: EASE_ARCHITECTURAL }}
            className="lg:col-span-7"
          >
            <div className="rounded-xl border border-[#E2E8E5] bg-white p-6 sm:p-8">
              {submitted ? (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.45, ease: EASE_ARCHITECTURAL }}
                  className="py-8 text-center"
                >
                  <h3 className="font-display text-xl font-semibold text-[#174C3C]">
                    Request Received
                  </h3>
                  <p className="mt-2 text-sm text-[#52605A]">
                    A RAFSAN property advisor will contact you within one business day.
                  </p>
                  <div className="mt-6">
                    <Button variant="outline" onClick={() => setSubmitted(false)}>
                      Send Another Inquiry
                    </Button>
                  </div>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div>
                    <label htmlFor="contact-name" className="block text-sm font-medium text-[#17211D]">
                      Full Name
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      required
                      placeholder="Tariqul Islam"
                      className="mt-1.5 min-h-[44px] w-full rounded-lg border border-[#E2E8E5] bg-[#F5F7F6] px-4 py-2.5 text-sm text-[#17211D] focus:border-[#174C3C] focus:bg-white focus:outline-none"
                    />
                  </div>
                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label htmlFor="contact-phone" className="block text-sm font-medium text-[#17211D]">
                        Phone Number
                      </label>
                      <input
                        id="contact-phone"
                        type="tel"
                        required
                        placeholder="+880 17XX-XXXXXX"
                        className="mt-1.5 min-h-[44px] w-full rounded-lg border border-[#E2E8E5] bg-[#F5F7F6] px-4 py-2.5 text-sm text-[#17211D] focus:border-[#174C3C] focus:bg-white focus:outline-none"
                      />
                    </div>
                    <div>
                      <label htmlFor="contact-email" className="block text-sm font-medium text-[#17211D]">
                        Email Address
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        required
                        placeholder="name@example.com"
                        className="mt-1.5 min-h-[44px] w-full rounded-lg border border-[#E2E8E5] bg-[#F5F7F6] px-4 py-2.5 text-sm text-[#17211D] focus:border-[#174C3C] focus:bg-white focus:outline-none"
                      />
                    </div>
                  </div>
                  <div>
                    <label htmlFor="contact-message" className="block text-sm font-medium text-[#17211D]">
                      Preferred Area or Property
                    </label>
                    <textarea
                      id="contact-message"
                      rows={4}
                      required
                      placeholder="Tell us your preferred city, neighborhood, size, or budget..."
                      className="mt-1.5 w-full rounded-lg border border-[#E2E8E5] bg-[#F5F7F6] px-4 py-2.5 text-sm text-[#17211D] focus:border-[#174C3C] focus:bg-white focus:outline-none"
                    />
                  </div>
                  <motion.div
                    whileHover={{ y: -2 }}
                    whileTap={{ scale: 0.98 }}
                    transition={{ duration: 0.2, ease: EASE_ARCHITECTURAL }}
                    className="inline-block"
                  >
                    <Button type="submit" variant="primary" size="lg">
                      Request Consultation
                    </Button>
                  </motion.div>
                </form>
              )}
            </div>
          </motion.div>
        </div>
      </Container>
    </div>
  );
}
