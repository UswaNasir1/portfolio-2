import React, { useState } from "react";
import { Mail, Phone, MapPin, Send, Github, Linkedin, Twitter } from "lucide-react";
import { profile } from "../mock";
import { toast } from "sonner";

const Contact = () => {
  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" });
  const [sending, setSending] = useState(false);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.message) {
      toast.error("Please fill in your name, email, and message.");
      return;
    }
    setSending(true);
    // Mock submission — store in localStorage to simulate persistence
    setTimeout(() => {
      const existing = JSON.parse(localStorage.getItem("contact_submissions") || "[]");
      existing.push({ ...form, at: new Date().toISOString() });
      localStorage.setItem("contact_submissions", JSON.stringify(existing));
      setSending(false);
      setForm({ name: "", email: "", subject: "", message: "" });
      toast.success("Message sent. I'll get back to you within 24 hours.");
    }, 900);
  };

  return (
    <section id="contact" className="section-padding bg-[#161616] text-[#f8f6f1] relative grain">
      <div className="container-x relative">
        <div className="grid grid-cols-12 gap-y-14 md:gap-x-12">
          <div className="col-span-12 md:col-span-5">
            <p className="font-mono text-xs uppercase tracking-[0.3em] text-[#d4583a] mb-6">
              — 04 / Contact
            </p>
            <h2 className="font-display text-4xl md:text-6xl font-semibold leading-[0.95] tracking-tight">
              Have a project?<br />
              <span className="italic font-light">Let's make it real.</span>
            </h2>
            <p className="mt-6 text-[#f8f6f1]/70 text-base leading-relaxed max-w-md">
              Whether it's a new product, a stuck migration, or a code review you've been putting off — I'd love to hear about it.
            </p>

            <div className="mt-10 space-y-5">
              <a href={`mailto:${profile.email}`} className="flex items-center gap-4 group">
                <span className="w-10 h-10 rounded-full bg-[#f8f6f1]/8 flex items-center justify-center group-hover:bg-[#d4583a] transition-colors">
                  <Mail size={16} />
                </span>
                <div>
                  <div className="font-mono text-[10px] uppercase tracking-widest text-[#f8f6f1]/45">Email</div>
                  <div className="text-sm font-medium">{profile.email}</div>
                </div>
              </a>
              <a href={`tel:${profile.phone}`} className="flex items-center gap-4 group">
                <span className="w-10 h-10 rounded-full bg-[#f8f6f1]/8 flex items-center justify-center group-hover:bg-[#d4583a] transition-colors">
                  <Phone size={16} />
                </span>
                <div>
                  <div className="font-mono text-[10px] uppercase tracking-widest text-[#f8f6f1]/45">Phone</div>
                  <div className="text-sm font-medium">{profile.phone}</div>
                </div>
              </a>
              <div className="flex items-center gap-4">
                <span className="w-10 h-10 rounded-full bg-[#f8f6f1]/8 flex items-center justify-center">
                  <MapPin size={16} />
                </span>
                <div>
                  <div className="font-mono text-[10px] uppercase tracking-widest text-[#f8f6f1]/45">Based</div>
                  <div className="text-sm font-medium">{profile.location}</div>
                </div>
              </div>
            </div>

            <div className="mt-10 flex gap-4">
              <a href={profile.socials.github} aria-label="GitHub" className="w-10 h-10 rounded-full border border-[#f8f6f1]/15 flex items-center justify-center hover:bg-[#d4583a] hover:border-[#d4583a] transition-colors">
                <Github size={16} />
              </a>
              <a href={profile.socials.linkedin} aria-label="LinkedIn" className="w-10 h-10 rounded-full border border-[#f8f6f1]/15 flex items-center justify-center hover:bg-[#d4583a] hover:border-[#d4583a] transition-colors">
                <Linkedin size={16} />
              </a>
              <a href={profile.socials.twitter} aria-label="Twitter" className="w-10 h-10 rounded-full border border-[#f8f6f1]/15 flex items-center justify-center hover:bg-[#d4583a] hover:border-[#d4583a] transition-colors">
                <Twitter size={16} />
              </a>
            </div>
          </div>

          <div className="col-span-12 md:col-span-7">
            <form onSubmit={handleSubmit} className="bg-[#1f1f1f] border border-[#f8f6f1]/10 rounded-2xl p-7 md:p-10">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <div>
                  <label htmlFor="name" className="block font-mono text-[10px] uppercase tracking-widest text-[#f8f6f1]/55 mb-2">
                    Your name
                  </label>
                  <input
                    id="name"
                    name="name"
                    value={form.name}
                    onChange={handleChange}
                    placeholder="Jane Doe"
                    className="w-full bg-transparent border-b border-[#f8f6f1]/20 py-3 text-[#f8f6f1] placeholder:text-[#f8f6f1]/30 focus:outline-none focus:border-[#d4583a] transition-colors"
                  />
                </div>
                <div>
                  <label htmlFor="email" className="block font-mono text-[10px] uppercase tracking-widest text-[#f8f6f1]/55 mb-2">
                    Email
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    value={form.email}
                    onChange={handleChange}
                    placeholder="jane@studio.com"
                    className="w-full bg-transparent border-b border-[#f8f6f1]/20 py-3 text-[#f8f6f1] placeholder:text-[#f8f6f1]/30 focus:outline-none focus:border-[#d4583a] transition-colors"
                  />
                </div>
              </div>
              <div className="mt-5">
                <label htmlFor="subject" className="block font-mono text-[10px] uppercase tracking-widest text-[#f8f6f1]/55 mb-2">
                  Subject
                </label>
                <input
                  id="subject"
                  name="subject"
                  value={form.subject}
                  onChange={handleChange}
                  placeholder="A new product idea"
                  className="w-full bg-transparent border-b border-[#f8f6f1]/20 py-3 text-[#f8f6f1] placeholder:text-[#f8f6f1]/30 focus:outline-none focus:border-[#d4583a] transition-colors"
                />
              </div>
              <div className="mt-5">
                <label htmlFor="message" className="block font-mono text-[10px] uppercase tracking-widest text-[#f8f6f1]/55 mb-2">
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  value={form.message}
                  onChange={handleChange}
                  rows={5}
                  placeholder="Tell me a bit about timelines, scope, and what success looks like."
                  className="w-full bg-transparent border-b border-[#f8f6f1]/20 py-3 text-[#f8f6f1] placeholder:text-[#f8f6f1]/30 focus:outline-none focus:border-[#d4583a] transition-colors resize-none"
                />
              </div>

              <div className="mt-8 flex items-center justify-between gap-4 flex-wrap">
                <span className="font-mono text-[10px] uppercase tracking-widest text-[#f8f6f1]/40">
                  I reply within 24 hours
                </span>
                <button
                  type="submit"
                  disabled={sending}
                  className="btn-accent inline-flex items-center gap-2 px-7 py-3.5 rounded-full text-sm font-medium disabled:opacity-60"
                >
                  {sending ? "Sending…" : "Send message"}
                  <Send size={15} />
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
