"use client";

import Head from "next/head";
import { FormEvent, useState } from "react";


export default function ContactPage() {
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus("sending");
    const form = e.currentTarget;
    const formData = new FormData(form);
    const data = {
      name: formData.get("name"),
      email: formData.get("email"),
      message: formData.get("message"),
    };
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (res.ok) {
        setStatus("sent");
        form.reset();
      } else setStatus("error");
    } catch (err) {
      setStatus("error");
    }
  };

  return (
    <>
      <Head>
        <title>Contact - YourERP</title>
        <meta name="description" content="Get in touch with the YourERP team" />
      </Head>
      <section className="py-24 sm:py-32 bg-gradient-to-b from-white via-primary-50/30 to-white dark:from-gray-900 dark:via-gray-900/50 dark:to-gray-900">
        <div className="max-w-6xl mx-auto px-6 lg:px-8">
          <div className="text-center mb-20">
            <span className="inline-block px-4 py-2 bg-primary-100 dark:bg-primary-900/30 text-primary-700 dark:text-primary-300 text-sm font-semibold rounded-full mb-4 backdrop-blur-sm">
              Get In Touch
            </span>
            <h1 className="text-5xl sm:text-6xl font-bold text-gray-900 dark:text-white mb-6">
              Let's Talk
            </h1>
            <p className="text-xl text-gray-600 dark:text-gray-400 max-w-2xl mx-auto font-light">
              Have questions? Our team is here to help you find the right solution for your school.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Contact Form */}
            <div className="bg-white dark:bg-gray-800 rounded-2xl p-8 shadow-xl border border-gray-100 dark:border-gray-700">
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-8">Send us a Message</h2>
              <form className="space-y-6" onSubmit={handleSubmit}>
                <div>
                  <label htmlFor="name" className="block text-sm font-semibold text-gray-900 dark:text-white mb-2">
                    Full Name
                  </label>
                  <input
                    type="text"
                    name="name"
                    id="name"
                    required
                    placeholder="John Smith"
                    className="w-full px-4 py-3 bg-gray-50 dark:bg-gray-700 border border-gray-200 dark:border-gray-600 rounded-xl text-gray-900 dark:text-white placeholder-gray-400 dark:placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all"
                  />
                </div>
                <div>
                  <label htmlFor="email" className="block text-sm font-semibold text-gray-900 dark:text-white mb-2">
                    Email Address
                  </label>
                  <input
                    type="email"
                    name="email"
                    id="email"
                    required
                    placeholder="john@school.edu"
                    className="w-full px-4 py-3 bg-gray-50 dark:bg-gray-700 border border-gray-200 dark:border-gray-600 rounded-xl text-gray-900 dark:text-white placeholder-gray-400 dark:placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all"
                  />
                </div>
                <div>
                  <label htmlFor="message" className="block text-sm font-semibold text-gray-900 dark:text-white mb-2">
                    Message
                  </label>
                  <textarea
                    name="message"
                    id="message"
                    rows={5}
                    required
                    placeholder="Tell us about your school and what you're looking for..."
                    className="w-full px-4 py-3 bg-gray-50 dark:bg-gray-700 border border-gray-200 dark:border-gray-600 rounded-xl text-gray-900 dark:text-white placeholder-gray-400 dark:placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all resize-none"
                  />
                </div>
                <button
                  type="submit"
                  disabled={status === "sending" || status === "sent"}
                  className="w-full px-6 py-3 bg-gradient-to-r from-primary-600 to-primary-700 text-white font-semibold rounded-xl hover:shadow-lg hover:from-primary-700 hover:to-primary-800 transition-all disabled:opacity-50 disabled:cursor-not-allowed transform active:scale-95"
                >
                  {status === "sent" ? "✓ Message Sent!" : status === "sending" ? "Sending..." : "Send Message"}
                </button>
                {status === "error" && (
                  <p className="text-red-600 dark:text-red-400 text-sm font-medium">Something went wrong. Please try again.</p>
                )}
                {status === "sent" && (
                  <p className="text-green-600 dark:text-green-400 text-sm font-medium">Message sent successfully! We'll get back to you soon.</p>
                )}
              </form>
            </div>

            {/* Contact Information */}
            <div className="space-y-8">
              <div className="bg-gradient-to-br from-primary-50 to-primary-100/50 dark:from-gray-800 dark:to-gray-800/50 rounded-2xl p-8 border border-primary-100 dark:border-gray-700">
                <div className="text-3xl mb-4">📧</div>
                <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">Email</h3>
                <p className="text-gray-600 dark:text-gray-400 mb-3 font-light">Send us an email and we'll get back to you as soon as possible.</p>
                <a href="mailto:support@yourerp.com" className="text-primary-600 dark:text-primary-400 font-semibold hover:underline">
                  support@yourerp.com
                </a>
              </div>

              <div className="bg-gradient-to-br from-accent-50 to-accent-100/50 dark:from-gray-800 dark:to-gray-800/50 rounded-2xl p-8 border border-accent-100 dark:border-gray-700">
                <div className="text-3xl mb-4">📞</div>
                <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">Phone</h3>
                <p className="text-gray-600 dark:text-gray-400 mb-3 font-light">Call us during business hours. We're here to help!</p>
                <a href="tel:+919999999999" className="text-primary-600 dark:text-primary-400 font-semibold hover:underline">
                  +91 9999-999-999
                </a>
              </div>

              <div className="bg-gradient-to-br from-primary-50 to-primary-100/50 dark:from-gray-800 dark:to-gray-800/50 rounded-2xl p-8 border border-primary-100 dark:border-gray-700">
                <div className="text-3xl mb-4">🏢</div>
                <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">Office</h3>
                <p className="text-gray-600 dark:text-gray-400 font-light">
                  123 School Street<br />
                  Education City, EC 12345<br />
                  India
                </p>
              </div>

              <div className="bg-gradient-to-br from-accent-50 to-accent-100/50 dark:from-gray-800 dark:to-gray-800/50 rounded-2xl p-8 border border-accent-100 dark:border-gray-700">
                <div className="text-3xl mb-4">⏰</div>
                <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">Business Hours</h3>
                <p className="text-gray-600 dark:text-gray-400 font-light">
                  Monday - Friday: 9:00 AM - 6:00 PM IST<br />
                  Saturday: 10:00 AM - 4:00 PM IST<br />
                  Sunday: Closed
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
