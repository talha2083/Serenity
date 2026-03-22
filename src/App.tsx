/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Menu, 
  X, 
  Heart, 
  Leaf, 
  Sparkles, 
  Calendar, 
  Mail, 
  Instagram, 
  Twitter, 
  Facebook,
  ChevronRight,
  ArrowRight,
  MessageCircle,
  Quote
} from 'lucide-react';

// --- Types ---
type Page = 'home' | 'about' | 'services' | 'blog' | 'contact';

// --- Components ---

const Navbar = ({ activePage, setPage }: { activePage: Page, setPage: (p: Page) => void }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems: { label: string, id: Page }[] = [
    { label: 'Home', id: 'home' },
    { label: 'About', id: 'about' },
    { label: 'Services', id: 'services' },
    { label: 'Blog', id: 'blog' },
    { label: 'Contact', id: 'contact' },
  ];

  return (
    <nav className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ${scrolled ? 'bg-cream/80 backdrop-blur-lg py-4 shadow-sm' : 'bg-transparent py-6'}`}>
      <div className="max-w-7xl mx-auto px-6 md:px-12 flex justify-between items-center">
        <button 
          onClick={() => setPage('home')}
          className="text-2xl font-serif font-semibold tracking-tight text-sage flex items-center gap-2"
        >
          <Leaf className="w-6 h-6" />
          <span>Serenity</span>
        </button>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => setPage(item.id)}
              className={`nav-link text-sm uppercase tracking-widest font-medium ${activePage === item.id ? 'text-sage after:w-full' : 'text-neutral-500'}`}
            >
              {item.label}
            </button>
          ))}
          <button 
            onClick={() => setPage('contact')}
            className="bg-sage text-white px-6 py-2 rounded-full text-sm uppercase tracking-widest font-medium hover:bg-sage/90 transition-all"
          >
            Book Now
          </button>
        </div>

        {/* Mobile Toggle */}
        <button className="md:hidden text-sage" onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-full left-0 w-full bg-cream shadow-xl md:hidden py-8 px-6 flex flex-col gap-6 items-center"
          >
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => {
                  setPage(item.id);
                  setIsOpen(false);
                }}
                className={`text-lg font-serif ${activePage === item.id ? 'text-sage' : 'text-neutral-500'}`}
              >
                {item.label}
              </button>
            ))}
            <button 
              onClick={() => {
                setPage('contact');
                setIsOpen(false);
              }}
              className="w-full bg-sage text-white py-3 rounded-full text-sm uppercase tracking-widest font-medium"
            >
              Book Now
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const Hero = ({ setPage }: { setPage: (p: Page) => void }) => (
  <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
    <div className="absolute inset-0 z-0">
      <img 
        src="https://images.unsplash.com/photo-1506126613408-eca07ce68773?auto=format&fit=crop&q=80&w=2000" 
        alt="Peaceful landscape" 
        className="w-full h-full object-cover opacity-20"
        referrerPolicy="no-referrer"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-cream/0 via-cream/50 to-cream" />
    </div>

    <div className="relative z-10 max-w-4xl mx-auto px-6 text-center">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >
        <span className="inline-block text-sage uppercase tracking-[0.3em] text-xs font-semibold mb-6">
          Mindfulness • Healing • Balance
        </span>
        <h1 className="text-5xl md:text-7xl lg:text-8xl font-serif text-neutral-900 leading-[1.1] mb-8">
          Find Your Path to <br />
          <span className="italic text-sage">Inner Peace</span>
        </h1>
        <p className="text-lg md:text-xl text-neutral-600 max-w-2xl mx-auto mb-12 font-light leading-relaxed">
          A holistic approach to mental health and spiritual well-being. 
          Discover a sanctuary for your mind, body, and soul.
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
          <button 
            onClick={() => setPage('services')}
            className="group bg-sage text-white px-10 py-4 rounded-full text-sm uppercase tracking-widest font-semibold flex items-center gap-2 hover:bg-sage/90 transition-all"
          >
            Explore Services
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </button>
          <button 
            onClick={() => setPage('about')}
            className="text-neutral-800 px-10 py-4 rounded-full text-sm uppercase tracking-widest font-semibold border border-neutral-200 hover:bg-sand/30 transition-all"
          >
            Our Story
          </button>
        </div>
      </motion.div>
    </div>

    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ delay: 1, duration: 1 }}
      className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
    >
      <span className="text-[10px] uppercase tracking-[0.2em] text-neutral-400">Scroll</span>
      <div className="w-px h-12 bg-neutral-200" />
    </motion.div>
  </section>
);

const About = () => (
  <section className="section-padding bg-white">
    <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-16 items-center">
      <motion.div
        initial={{ opacity: 0, x: -50 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="relative"
      >
        <div className="aspect-[4/5] rounded-t-[200px] rounded-b-3xl overflow-hidden shadow-2xl">
          <img 
            src="https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?auto=format&fit=crop&q=80&w=1000" 
            alt="Therapist" 
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
        </div>
        <div className="absolute -bottom-8 -right-8 glass-card p-8 rounded-2xl max-w-[240px] hidden lg:block">
          <Quote className="text-sage w-8 h-8 mb-4 opacity-30" />
          <p className="text-sm italic text-neutral-600 leading-relaxed">
            "Healing is not just about fixing what is broken, but discovering the wholeness that was always there."
          </p>
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, x: 50 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
      >
        <span className="text-sage uppercase tracking-widest text-xs font-bold mb-4 block">About Serenity</span>
        <h2 className="text-4xl md:text-5xl font-serif mb-8 leading-tight">
          Nurturing Your Soul Through <br />
          <span className="italic">Compassionate Care</span>
        </h2>
        <div className="space-y-6 text-neutral-600 leading-relaxed">
          <p>
            At Serenity, we believe that true wellness encompasses the mind, body, and spirit. 
            Our platform was founded on the principle that everyone deserves a safe space to 
            explore their inner landscape and heal from life's challenges.
          </p>
          <p>
            With over 15 years of experience in clinical therapy and spiritual guidance, 
            our approach integrates modern psychological techniques with ancient mindfulness 
            practices to provide a truly holistic healing experience.
          </p>
          <div className="grid grid-cols-2 gap-8 pt-6">
            <div>
              <h4 className="text-sage font-serif text-3xl mb-1">15+</h4>
              <p className="text-xs uppercase tracking-widest text-neutral-400">Years Experience</p>
            </div>
            <div>
              <h4 className="text-sage font-serif text-3xl mb-1">2k+</h4>
              <p className="text-xs uppercase tracking-widest text-neutral-400">Lives Touched</p>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  </section>
);

const Services = () => {
  const services = [
    {
      icon: <Heart className="w-6 h-6" />,
      title: "Individual Therapy",
      desc: "One-on-one sessions focused on emotional healing, anxiety, and personal growth.",
      price: "From $120/session"
    },
    {
      icon: <Leaf className="w-6 h-6" />,
      title: "Mindfulness Coaching",
      desc: "Practical techniques to stay present, reduce stress, and find daily balance.",
      price: "From $80/session"
    },
    {
      icon: <Sparkles className="w-6 h-6" />,
      title: "Spiritual Guidance",
      desc: "Exploring your life's purpose and connecting with your higher self.",
      price: "From $100/session"
    },
    {
      icon: <MessageCircle className="w-6 h-6" />,
      title: "Group Workshops",
      desc: "Community healing sessions focused on shared experiences and collective growth.",
      price: "From $40/session"
    }
  ];

  return (
    <section className="section-padding bg-cream">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <span className="text-sage uppercase tracking-widest text-xs font-bold mb-4 block">Our Services</span>
          <h2 className="text-4xl md:text-5xl font-serif mb-6">Holistic Healing Modalities</h2>
          <p className="text-neutral-500 max-w-2xl mx-auto">
            We offer a variety of services tailored to your unique journey. 
            Each session is a step towards a more balanced and fulfilling life.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((s, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="bg-white p-10 rounded-3xl shadow-sm hover:shadow-xl transition-all group"
            >
              <div className="w-14 h-14 bg-sand/30 rounded-2xl flex items-center justify-center text-sage mb-8 group-hover:bg-sage group-hover:text-white transition-colors">
                {s.icon}
              </div>
              <h3 className="text-xl font-serif mb-4">{s.title}</h3>
              <p className="text-sm text-neutral-500 mb-6 leading-relaxed">
                {s.desc}
              </p>
              <span className="text-xs font-semibold text-sage uppercase tracking-widest">
                {s.price}
              </span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Blog = () => {
  const posts = [
    {
      img: "https://images.unsplash.com/photo-1518241353330-0f7941c2d9b5?auto=format&fit=crop&q=80&w=800",
      tag: "Mindfulness",
      title: "5 Daily Rituals for Inner Calm",
      date: "March 15, 2024"
    },
    {
      img: "https://images.unsplash.com/photo-1508672019048-805c876b67e2?auto=format&fit=crop&q=80&w=800",
      tag: "Healing",
      title: "The Power of Breath in Emotional Release",
      date: "March 10, 2024"
    },
    {
      img: "https://images.unsplash.com/photo-1499209974431-9dac3adaf471?auto=format&fit=crop&q=80&w=800",
      tag: "Spirituality",
      title: "Connecting with Your Intuition",
      date: "March 05, 2024"
    }
  ];

  return (
    <section className="section-padding bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
          <div>
            <span className="text-sage uppercase tracking-widest text-xs font-bold mb-4 block">Resources</span>
            <h2 className="text-4xl md:text-5xl font-serif">Wisdom for the Soul</h2>
          </div>
          <button className="text-sage font-semibold uppercase tracking-widest text-sm flex items-center gap-2 border-b border-sage pb-1">
            View All Articles <ChevronRight className="w-4 h-4" />
          </button>
        </div>

        <div className="grid md:grid-cols-3 gap-10">
          {posts.map((p, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="group cursor-pointer"
            >
              <div className="aspect-[16/10] rounded-2xl overflow-hidden mb-6">
                <img 
                  src={p.img} 
                  alt={p.title} 
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  referrerPolicy="no-referrer"
                />
              </div>
              <span className="text-xs font-bold text-sage uppercase tracking-widest mb-3 block">
                {p.tag}
              </span>
              <h3 className="text-2xl font-serif mb-3 group-hover:text-sage transition-colors">
                {p.title}
              </h3>
              <p className="text-xs text-neutral-400 uppercase tracking-widest">
                {p.date}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Contact = () => {
  const [formState, setFormState] = useState({ name: '', email: '', message: '' });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 3000);
  };

  return (
    <section className="section-padding bg-sand/20">
      <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-20">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <span className="text-sage uppercase tracking-widest text-xs font-bold mb-4 block">Get in Touch</span>
          <h2 className="text-4xl md:text-5xl font-serif mb-8">Start Your Journey Today</h2>
          <p className="text-neutral-600 mb-12 leading-relaxed">
            Whether you have a question about our services or are ready to book your first session, 
            we are here to support you. Reach out and let's begin the conversation.
          </p>

          <div className="space-y-8">
            <div className="flex items-start gap-6">
              <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center text-sage shadow-sm shrink-0">
                <Mail className="w-5 h-5" />
              </div>
              <div>
                <h4 className="font-serif text-lg mb-1">Email Us</h4>
                <p className="text-neutral-500">hello@serenitywellness.com</p>
              </div>
            </div>
            <div className="flex items-start gap-6">
              <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center text-sage shadow-sm shrink-0">
                <Calendar className="w-5 h-5" />
              </div>
              <div>
                <h4 className="font-serif text-lg mb-1">Visit Us</h4>
                <p className="text-neutral-500">123 Healing Way, Mindfulness Valley, CA</p>
              </div>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="bg-white p-10 md:p-14 rounded-[40px] shadow-xl"
        >
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-xs uppercase tracking-widest font-bold text-neutral-400">Full Name</label>
                <input 
                  type="text" 
                  required
                  className="w-full bg-cream border-none rounded-xl p-4 focus:ring-2 focus:ring-sage transition-all outline-none"
                  placeholder="Jane Doe"
                  value={formState.name}
                  onChange={(e) => setFormState({...formState, name: e.target.value})}
                />
              </div>
              <div className="space-y-2">
                <label className="text-xs uppercase tracking-widest font-bold text-neutral-400">Email Address</label>
                <input 
                  type="email" 
                  required
                  className="w-full bg-cream border-none rounded-xl p-4 focus:ring-2 focus:ring-sage transition-all outline-none"
                  placeholder="jane@example.com"
                  value={formState.email}
                  onChange={(e) => setFormState({...formState, email: e.target.value})}
                />
              </div>
            </div>
            <div className="space-y-2">
              <label className="text-xs uppercase tracking-widest font-bold text-neutral-400">Your Message</label>
              <textarea 
                rows={4}
                required
                className="w-full bg-cream border-none rounded-xl p-4 focus:ring-2 focus:ring-sage transition-all outline-none resize-none"
                placeholder="How can we help you?"
                value={formState.message}
                onChange={(e) => setFormState({...formState, message: e.target.value})}
              />
            </div>
            <button 
              type="submit"
              disabled={submitted}
              className={`w-full py-4 rounded-xl text-sm uppercase tracking-widest font-bold transition-all ${submitted ? 'bg-emerald-500 text-white' : 'bg-sage text-white hover:bg-sage/90'}`}
            >
              {submitted ? 'Message Sent!' : 'Send Message'}
            </button>
          </form>
        </motion.div>
      </div>
    </section>
  );
};

const Footer = () => (
  <footer className="bg-sage text-white pt-20 pb-10">
    <div className="max-w-7xl mx-auto px-6 md:px-12">
      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-16 mb-20">
        <div className="space-y-6">
          <div className="text-2xl font-serif font-semibold tracking-tight flex items-center gap-2">
            <Leaf className="w-6 h-6" />
            <span>Serenity</span>
          </div>
          <p className="text-white/60 text-sm leading-relaxed">
            Providing a sanctuary for holistic healing and spiritual growth. 
            Join our community of mindfulness seekers.
          </p>
          <div className="flex gap-4">
            <a href="#" className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center hover:bg-white hover:text-sage transition-all">
              <Instagram className="w-4 h-4" />
            </a>
            <a href="#" className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center hover:bg-white hover:text-sage transition-all">
              <Twitter className="w-4 h-4" />
            </a>
            <a href="#" className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center hover:bg-white hover:text-sage transition-all">
              <Facebook className="w-4 h-4" />
            </a>
          </div>
        </div>

        <div>
          <h4 className="font-serif text-xl mb-6">Quick Links</h4>
          <ul className="space-y-4 text-sm text-white/60">
            <li><a href="#" className="hover:text-white transition-colors">Home</a></li>
            <li><a href="#" className="hover:text-white transition-colors">About Us</a></li>
            <li><a href="#" className="hover:text-white transition-colors">Services</a></li>
            <li><a href="#" className="hover:text-white transition-colors">Blog</a></li>
            <li><a href="#" className="hover:text-white transition-colors">Contact</a></li>
          </ul>
        </div>

        <div>
          <h4 className="font-serif text-xl mb-6">Services</h4>
          <ul className="space-y-4 text-sm text-white/60">
            <li><a href="#" className="hover:text-white transition-colors">Individual Therapy</a></li>
            <li><a href="#" className="hover:text-white transition-colors">Mindfulness Coaching</a></li>
            <li><a href="#" className="hover:text-white transition-colors">Spiritual Guidance</a></li>
            <li><a href="#" className="hover:text-white transition-colors">Group Workshops</a></li>
          </ul>
        </div>

        <div>
          <h4 className="font-serif text-xl mb-6">Newsletter</h4>
          <p className="text-sm text-white/60 mb-6">Subscribe for weekly mindfulness tips and updates.</p>
          <form className="relative">
            <input 
              type="email" 
              placeholder="Your email" 
              className="w-full bg-white/10 border border-white/20 rounded-full py-3 px-6 text-sm outline-none focus:bg-white/20 transition-all"
            />
            <button className="absolute right-2 top-1/2 -translate-y-1/2 bg-white text-sage w-8 h-8 rounded-full flex items-center justify-center hover:scale-110 transition-transform">
              <ArrowRight className="w-4 h-4" />
            </button>
          </form>
        </div>
      </div>

      <div className="pt-10 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-6 text-[10px] uppercase tracking-widest text-white/40 font-bold">
        <p>© 2024 Serenity Wellness Platform. All rights reserved.</p>
        <div className="flex gap-8">
          <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
          <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
        </div>
      </div>
    </div>
  </footer>
);

// --- Main App ---

export default function App() {
  const [page, setPage] = useState<Page>('home');

  // Smooth scroll to top when page changes
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [page]);

  return (
    <div className="min-h-screen bg-cream">
      <Navbar activePage={page} setPage={setPage} />
      
      <main>
        <AnimatePresence mode="wait">
          {page === 'home' && (
            <motion.div
              key="home"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.5 }}
            >
              <Hero setPage={setPage} />
              <About />
              <Services />
              <Blog />
              <Contact />
            </motion.div>
          )}

          {page === 'about' && (
            <motion.div
              key="about"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.5 }}
              className="pt-32"
            >
              <About />
              <section className="section-padding bg-sand/10">
                <div className="max-w-4xl mx-auto text-center">
                  <h3 className="text-3xl font-serif mb-8 italic">"Our mission is to guide you back to yourself."</h3>
                  <p className="text-neutral-600 leading-relaxed">
                    We provide a holistic framework for growth, combining evidence-based therapy with 
                    spiritual practices that honor your unique journey. Our team is dedicated to 
                    creating a world where mental and spiritual wellness is accessible to all.
                  </p>
                </div>
              </section>
            </motion.div>
          )}

          {page === 'services' && (
            <motion.div
              key="services"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.5 }}
              className="pt-32"
            >
              <Services />
              <section className="section-padding bg-white">
                <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-16 items-center">
                  <div>
                    <h2 className="text-4xl font-serif mb-6">Ready to Begin?</h2>
                    <p className="text-neutral-600 mb-8">
                      We offer a free 15-minute consultation to help you find the right path and practitioner for your needs.
                    </p>
                    <button 
                      onClick={() => setPage('contact')}
                      className="bg-sage text-white px-8 py-3 rounded-full text-sm uppercase tracking-widest font-bold"
                    >
                      Schedule Consultation
                    </button>
                  </div>
                  <div className="rounded-3xl overflow-hidden aspect-video">
                    <img 
                      src="https://images.unsplash.com/photo-1515377905703-c4788e51af15?auto=format&fit=crop&q=80&w=1000" 
                      alt="Meditation" 
                      className="w-full h-full object-cover"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                </div>
              </section>
            </motion.div>
          )}

          {page === 'blog' && (
            <motion.div
              key="blog"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.5 }}
              className="pt-32"
            >
              <Blog />
              <section className="section-padding bg-cream">
                <div className="max-w-3xl mx-auto text-center">
                  <h3 className="text-3xl font-serif mb-6">Join Our Community</h3>
                  <p className="text-neutral-500 mb-8">Get the latest insights on mindfulness and healing delivered to your inbox.</p>
                  <div className="flex flex-col sm:flex-row gap-4">
                    <input 
                      type="email" 
                      placeholder="Email address" 
                      className="flex-1 bg-white border-none rounded-full px-8 py-4 outline-none focus:ring-2 focus:ring-sage"
                    />
                    <button className="bg-sage text-white px-10 py-4 rounded-full text-sm uppercase tracking-widest font-bold">
                      Subscribe
                    </button>
                  </div>
                </div>
              </section>
            </motion.div>
          )}

          {page === 'contact' && (
            <motion.div
              key="contact"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.5 }}
              className="pt-32"
            >
              <Contact />
              <section className="section-padding bg-white">
                <div className="max-w-7xl mx-auto text-center">
                  <h3 className="text-3xl font-serif mb-12">Frequently Asked Questions</h3>
                  <div className="grid md:grid-cols-2 gap-8 text-left max-w-4xl mx-auto">
                    {[
                      { q: "How do I book a session?", a: "You can book directly through our contact form or by calling our office." },
                      { q: "Do you accept insurance?", a: "We accept most major insurance providers for therapy sessions." },
                      { q: "Is spiritual guidance religious?", a: "No, our spiritual guidance is non-denominational and focuses on personal meaning." },
                      { q: "Can I cancel my appointment?", a: "Yes, we have a 24-hour cancellation policy for all sessions." }
                    ].map((faq, i) => (
                      <div key={i} className="p-6 rounded-2xl bg-sand/10">
                        <h4 className="font-serif text-lg mb-2">{faq.q}</h4>
                        <p className="text-sm text-neutral-500">{faq.a}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </section>
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      <Footer />
    </div>
  );
}
