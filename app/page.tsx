"use client";

import { motion } from 'motion/react';
import { ArrowRight, CheckCircle2, MessageCircle, Zap, TrendingUp, Clock, ShieldCheck, PlayCircle, Star, ShoppingBag, Scissors, Footprints, Store } from 'lucide-react';
import Link from 'next/link';

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-[#0A0A0A] text-white selection:bg-[#E1306C]/30 font-sans">
      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 border-b border-white/5 bg-[#0A0A0A]/80 backdrop-blur-xl">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-xl bg-gradient-to-tr from-[#FD1D1D] via-[#E1306C] to-[#833AB4] flex items-center justify-center">
              <Zap className="w-5 h-5 text-white" />
            </div>
            <span className="font-extrabold text-xl tracking-tight">InstaAuto</span>
          </div>
          <div className="hidden md:flex items-center gap-8 text-sm font-medium text-slate-400">
            <a href="#how-it-works" className="hover:text-white transition-colors">How it Works</a>
            <a href="#pricing" className="hover:text-white transition-colors">Pricing</a>
            <a href="#testimonials" className="hover:text-white transition-colors">Reviews</a>
          </div>
          <a href="#pricing" className="bg-white text-[#0A0A0A] hover:bg-slate-200 px-6 py-2.5 rounded-full text-sm font-bold transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lg">
            Get Started
          </a>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative pt-40 pb-20 lg:pt-56 lg:pb-32 overflow-hidden">
        {/* Background Glow */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-gradient-to-tr from-[#FD1D1D] via-[#E1306C] to-[#833AB4] blur-[120px] opacity-20 rounded-full pointer-events-none"></div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 text-slate-300 text-sm font-medium mb-8 backdrop-blur-md"
          >
            <span className="flex h-2 w-2 rounded-full bg-[#E1306C] animate-pulse"></span>
            Stop missing out on sales
          </motion.div>
          
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-5xl md:text-7xl lg:text-8xl font-extrabold tracking-tight mb-8 leading-[1.05]"
          >
            Turn your Instagram Account  <br className="hidden md:block" />
            Into <span className="text-transparent bg-clip-text bg-gradient-to-tr from-[#FD1D1D] via-[#E1306C] to-[#833AB4]">a Daily Sales Machine</span>
          </motion.h1>
          
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-lg md:text-xl text-slate-400 max-w-2xl mx-auto mb-12 leading-relaxed"
          >
            Stop losing customers because you reply late. Our smart DM automation replies instantly, answers questions, and closes sales while you sleep.
          </motion.p>
          
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4"
          >
            <a href="#pricing" className="w-full sm:w-auto flex items-center justify-center gap-2 bg-gradient-to-tr from-[#FD1D1D] via-[#E1306C] to-[#833AB4] text-white px-8 py-4 rounded-full text-lg font-bold transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_10px_40px_-10px_rgba(225,48,108,0.5)]">
              Get Started Now <ArrowRight className="w-5 h-5" />
            </a>
            <a href="#demo" className="w-full sm:w-auto flex items-center justify-center gap-2 bg-white/5 hover:bg-white/10 border border-white/10 text-white px-8 py-4 rounded-full text-lg font-bold transition-all duration-300 hover:-translate-y-1 backdrop-blur-md">
              <PlayCircle className="w-5 h-5" /> Watch Live Demo
            </a>
          </motion.div>
        </div>
      </section>

      {/* Problem / Solution */}
      <section className="py-32 relative overflow-hidden border-y border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <motion.div 
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="p-10 rounded-3xl bg-white/5 backdrop-blur-lg border border-white/10 transition-all duration-300 hover:bg-white/[0.07] hover:-translate-y-1"
            >
              <div className="w-14 h-14 rounded-2xl bg-red-500/10 flex items-center justify-center mb-8 border border-red-500/20">
                <Clock className="w-7 h-7 text-red-400" />
              </div>
              <h3 className="text-3xl font-extrabold tracking-tight mb-6">You’re Losing Customers Every Single Day…</h3>
              <ul className="space-y-5 text-slate-400 leading-relaxed">
                <li className="flex items-start gap-4">
                  <span className="text-red-400 mt-1 font-bold">✕</span>
                  <span>Customers expect replies within <strong className="text-white">5 minutes</strong>. If you don&apos;t, they buy from your competitor.</span>
                </li>
                <li className="flex items-start gap-4">
                  <span className="text-red-400 mt-1 font-bold">✕</span>
                  <span>You&apos;re exhausted answering the <strong className="text-white">same questions</strong> (&quot;How much?&quot;, &quot;Do you deliver?&quot;) manually.</span>
                </li>
                <li className="flex items-start gap-4">
                  <span className="text-red-400 mt-1 font-bold">✕</span>
                  <span>You miss out on sales while you sleep or take a break.</span>
                </li>
              </ul>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="p-10 rounded-3xl bg-white/5 backdrop-blur-lg border border-white/10 relative overflow-hidden transition-all duration-300 hover:bg-white/[0.07] hover:-translate-y-1"
            >
              <div className="absolute top-0 right-0 p-8 opacity-5">
                <TrendingUp className="w-40 h-40 text-white" />
              </div>
              <div className="w-14 h-14 rounded-2xl bg-gradient-to-tr from-[#FD1D1D]/20 via-[#E1306C]/20 to-[#833AB4]/20 flex items-center justify-center mb-8 relative z-10 border border-white/10">
                <Zap className="w-7 h-7 text-[#E1306C]" />
              </div>
              <h3 className="text-3xl font-extrabold tracking-tight mb-6 relative z-10">Now Imagine This Instead…</h3>
              <ul className="space-y-5 text-slate-400 leading-relaxed relative z-10">
                <li className="flex items-start gap-4">
                  <CheckCircle2 className="w-6 h-6 text-[#E1306C] shrink-0 mt-0.5" />
                  <span><strong className="text-white">Instant replies 24/7.</strong> Your DMs are handled automatically, even at 3 AM.</span>
                </li>
                <li className="flex items-start gap-4">
                  <CheckCircle2 className="w-6 h-6 text-[#E1306C] shrink-0 mt-0.5" />
                  <span><strong className="text-white">Higher conversion rates.</strong> Fast replies equal fast payments.</span>
                </li>
                <li className="flex items-start gap-4">
                  <CheckCircle2 className="w-6 h-6 text-[#E1306C] shrink-0 mt-0.5" />
                  <span><strong className="text-white">More free time.</strong> Focus on creating content and growing your business, not typing replies.</span>
                </li>
              </ul>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Demo Section */}
      <section id="demo" className="py-32 relative overflow-hidden">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] bg-gradient-to-tr from-[#FD1D1D] via-[#E1306C] to-[#833AB4] blur-[150px] opacity-10 rounded-full pointer-events-none"></div>
        
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <h2 className="text-4xl md:text-5xl font-extrabold tracking-tight mb-6">See It In Action</h2>
          <p className="text-slate-400 text-lg mb-16 max-w-2xl mx-auto leading-relaxed">Watch how our automation instantly replies to a customer and guides them to make a payment.</p>
          
          <div className="aspect-[9/16] md:aspect-video w-full max-w-4xl mx-auto bg-white/5 backdrop-blur-xl rounded-3xl border border-white/10 overflow-hidden relative shadow-2xl flex items-center justify-center group cursor-pointer transition-all duration-500 hover:border-white/20 hover:shadow-[0_20px_80px_-20px_rgba(225,48,108,0.3)]">
            <div className="absolute inset-0 bg-gradient-to-tr from-[#FD1D1D]/5 to-[#833AB4]/5"></div>
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <div className="w-24 h-24 rounded-full bg-white/10 border border-white/20 flex items-center justify-center backdrop-blur-md group-hover:scale-110 group-hover:bg-white/20 transition-all duration-300">
                <PlayCircle className="w-12 h-12 text-white ml-1" />
              </div>
              <p className="mt-6 text-sm font-bold text-slate-300 uppercase tracking-widest">Click to play CapCut Demo</p>
            </div>
          </div>
          
          <div className="mt-16">
            <a href="#pricing" className="inline-flex items-center justify-center gap-2 bg-white text-[#0A0A0A] px-8 py-4 rounded-full text-lg font-bold transition-all duration-300 hover:bg-slate-200 hover:-translate-y-1 hover:shadow-xl">
              I Want This For My Page <ArrowRight className="w-5 h-5" />
            </a>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section id="how-it-works" className="py-32 bg-white/[0.02] border-y border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-20">
            <h2 className="text-4xl md:text-5xl font-extrabold tracking-tight mb-6">How It Works</h2>
            <p className="text-slate-400 text-lg leading-relaxed">Three simple steps to automated sales.</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 relative">
            {/* Connecting line for desktop */}
            <div className="hidden md:block absolute top-12 left-[15%] right-[15%] h-[1px] bg-gradient-to-r from-transparent via-white/20 to-transparent"></div>

            {[
              {
                step: "01",
                title: "Customer Engages",
                desc: "A customer comments on your post, replies to your story, or sends a direct message.",
                icon: <MessageCircle className="w-6 h-6 text-[#E1306C]" />
              },
              {
                step: "02",
                title: "Instant Smart Reply",
                desc: "Our system instantly replies with the exact information they need, 24/7.",
                icon: <Zap className="w-6 h-6 text-[#E1306C]" />
              },
              {
                step: "03",
                title: "Conversion Path",
                desc: "The customer is guided directly to your payment link or website to complete the purchase.",
                icon: <TrendingUp className="w-6 h-6 text-[#E1306C]" />
              }
            ].map((item, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.2 }}
                className="relative bg-white/5 backdrop-blur-lg p-10 rounded-3xl border border-white/10 text-center z-10 transition-all duration-300 hover:bg-white/[0.07] hover:-translate-y-1"
              >
                <div className="w-16 h-16 mx-auto bg-gradient-to-tr from-[#FD1D1D]/10 via-[#E1306C]/10 to-[#833AB4]/10 border border-[#E1306C]/20 rounded-2xl flex items-center justify-center mb-8 shadow-[0_0_20px_rgba(225,48,108,0.1)]">
                  {item.icon}
                </div>
                <div className="absolute -top-6 -right-2 text-7xl font-extrabold text-white/5 select-none pointer-events-none">
                  {item.step}
                </div>
                <h3 className="text-2xl font-bold mb-4">{item.title}</h3>
                <p className="text-slate-400 leading-relaxed">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Who It's For */}
      <section className="py-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-20">
            <h2 className="text-4xl md:text-5xl font-extrabold tracking-tight mb-6">Perfect For Your Business</h2>
            <p className="text-slate-400 text-lg leading-relaxed">If you sell on Instagram, you need this.</p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-8">
            {[
              { name: "Fashion Brands", icon: <ShoppingBag className="w-8 h-8" /> },
              { name: "Wig Sellers", icon: <Scissors className="w-8 h-8" /> },
              { name: "Sneaker Stores", icon: <Footprints className="w-8 h-8" /> },
              { name: "Small Businesses", icon: <Store className="w-8 h-8" /> },
            ].map((niche, i) => (
              <div key={i} className="bg-white/5 backdrop-blur-md border border-white/10 rounded-3xl p-8 flex flex-col items-center justify-center text-center gap-5 hover:bg-white/10 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl">
                <div className="text-[#E1306C]">{niche.icon}</div>
                <h4 className="font-bold text-lg">{niche.name}</h4>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section id="testimonials" className="py-32 bg-white/[0.02] border-y border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-20">
            <h2 className="text-4xl md:text-5xl font-extrabold tracking-tight mb-6">Don&apos;t Just Take Our Word For It</h2>
            <p className="text-slate-400 text-lg leading-relaxed">See what other business owners are saying.</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                quote: "I used to wake up to angry DMs from people who wanted to buy but I was asleep. Now, I wake up to payment receipts. This changed my business.",
                author: "Sarah O.",
                role: "Fashion Vendor"
              },
              {
                quote: "The setup was incredibly fast. Within 24 hours, my DMs were fully automated. My sales have literally doubled because I reply instantly now.",
                author: "Michael T.",
                role: "Sneaker Store Owner"
              },
              {
                quote: "I was skeptical at first, but the Claude AI integration is mind-blowing. It talks to my customers exactly like I would. Worth every penny.",
                author: "Jessica M.",
                role: "Hair & Beauty Brand"
              }
            ].map((testimonial, i) => (
              <div key={i} className="bg-white/5 backdrop-blur-lg p-10 rounded-3xl border border-white/10 relative transition-all duration-300 hover:bg-white/[0.07] hover:-translate-y-1">
                <div className="flex gap-1 mb-8">
                  {[...Array(5)].map((_, j) => (
                    <Star key={j} className="w-5 h-5 fill-yellow-500 text-yellow-500" />
                  ))}
                </div>
                <p className="text-slate-300 mb-10 italic leading-relaxed text-lg">&quot;{testimonial.quote}&quot;</p>
                <div>
                  <p className="font-bold text-white text-lg">{testimonial.author}</p>
                  <p className="text-sm text-slate-500">{testimonial.role}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing - Crucial UI */}
      <section id="pricing" className="py-32 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center mb-20">
            <h2 className="text-4xl md:text-6xl font-extrabold tracking-tight mb-6">Simple, Transparent Pricing</h2>
            <p className="text-slate-400 text-xl max-w-2xl mx-auto leading-relaxed">Choose the automation level that fits your business. One-time setup fee.</p>
          </div>

          <div className="grid lg:grid-cols-3 gap-8 max-w-6xl mx-auto items-center">
            {/* Starter */}
            <div className="bg-white/5 backdrop-blur-lg border border-white/10 p-10 rounded-3xl transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl hover:bg-white/[0.07]">
              <h3 className="text-2xl font-bold mb-2">Starter</h3>
              <p className="text-slate-400 mb-8 leading-relaxed">Perfect for new businesses getting started.</p>
              <div className="mb-10">
                <span className="text-5xl font-extrabold tracking-tight">₦20,000</span>
                <span className="text-slate-500 font-medium"> /setup</span>
              </div>
              <ul className="space-y-5 mb-10">
                <li className="flex items-start gap-3 text-slate-300">
                  <CheckCircle2 className="w-6 h-6 text-[#E1306C] shrink-0" />
                  <span>Basic Auto-Replies</span>
                </li>
                <li className="flex items-start gap-3 text-slate-300">
                  <CheckCircle2 className="w-6 h-6 text-[#E1306C] shrink-0" />
                  <span>Keyword Triggers (Up to 5)</span>
                </li>
                <li className="flex items-start gap-3 text-slate-300">
                  <CheckCircle2 className="w-6 h-6 text-[#E1306C] shrink-0" />
                  <span>Story Mention Replies</span>
                </li>
              </ul>
              <button className="w-full py-4 rounded-2xl bg-white/10 hover:bg-white/20 text-white font-bold transition-all duration-300">
                Choose Starter
              </button>
            </div>

            {/* Pro - Highlighted */}
            <div className="relative p-[1px] rounded-3xl bg-gradient-to-tr from-[#FD1D1D] via-[#E1306C] to-[#833AB4] transition-all duration-300 hover:-translate-y-2 hover:shadow-[0_20px_80px_-20px_rgba(225,48,108,0.4)] lg:-translate-y-4 z-10">
              <div className="absolute -top-5 left-1/2 -translate-x-1/2 bg-gradient-to-tr from-[#FD1D1D] via-[#E1306C] to-[#833AB4] text-white px-6 py-1.5 rounded-full text-sm font-bold tracking-wide uppercase shadow-lg">
                Most Popular
              </div>
              <div className="bg-[#0A0A0A] p-10 rounded-[23px] h-full">
                <h3 className="text-2xl font-bold mb-2">Pro</h3>
                <p className="text-slate-400 mb-8 leading-relaxed">Full automation for growing brands.</p>
                <div className="mb-10">
                  <span className="text-6xl font-extrabold tracking-tight text-transparent bg-clip-text bg-gradient-to-tr from-[#FD1D1D] via-[#E1306C] to-[#833AB4]">₦50,000</span>
                  <span className="text-slate-500 font-medium"> /setup</span>
                </div>
                <ul className="space-y-5 mb-10">
                  <li className="flex items-start gap-3 text-slate-200">
                    <CheckCircle2 className="w-6 h-6 text-[#E1306C] shrink-0" />
                    <span className="font-bold text-white">Full DM Automation</span>
                  </li>
                  <li className="flex items-start gap-3 text-slate-200">
                    <CheckCircle2 className="w-6 h-6 text-[#E1306C] shrink-0" />
                    <span>Unlimited Keyword Triggers</span>
                  </li>
                  <li className="flex items-start gap-3 text-slate-200">
                    <CheckCircle2 className="w-6 h-6 text-[#E1306C] shrink-0" />
                    <span className="font-bold text-white">Automated Follow-ups</span>
                  </li>
                  <li className="flex items-start gap-3 text-slate-200">
                    <CheckCircle2 className="w-6 h-6 text-[#E1306C] shrink-0" />
                    <span>Comment to DM Automation</span>
                  </li>
                </ul>
                <button className="w-full py-4 rounded-2xl bg-gradient-to-tr from-[#FD1D1D] via-[#E1306C] to-[#833AB4] text-white font-bold transition-all duration-300 hover:shadow-[0_10px_40px_-10px_rgba(225,48,108,0.6)] hover:scale-[1.02]">
                  Choose Pro
                </button>
              </div>
            </div>

            {/* Premium */}
            <div className="bg-white/5 backdrop-blur-lg border border-white/10 p-10 rounded-3xl transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl hover:bg-white/[0.07]">
              <h3 className="text-2xl font-bold mb-2">Premium</h3>
              <p className="text-slate-400 mb-8 leading-relaxed">AI-powered sales machine.</p>
              <div className="mb-10">
                <span className="text-5xl font-extrabold tracking-tight">₦100,000</span>
                <span className="text-slate-500 font-medium"> /setup</span>
              </div>
              <ul className="space-y-5 mb-10">
                <li className="flex items-start gap-3 text-slate-300">
                  <CheckCircle2 className="w-6 h-6 text-[#E1306C] shrink-0" />
                  <span>Everything in Pro</span>
                </li>
                <li className="flex items-start gap-3 text-slate-300">
                  <CheckCircle2 className="w-6 h-6 text-[#E1306C] shrink-0" />
                  <span className="font-bold text-white">Claude AI Powered Replies</span>
                </li>
                <li className="flex items-start gap-3 text-slate-300">
                  <CheckCircle2 className="w-6 h-6 text-[#E1306C] shrink-0" />
                  <span>Custom AI Training on your FAQs</span>
                </li>
                <li className="flex items-start gap-3 text-slate-300">
                  <CheckCircle2 className="w-6 h-6 text-[#E1306C] shrink-0" />
                  <span>Priority Support</span>
                </li>
              </ul>
              <button className="w-full py-4 rounded-2xl bg-white/10 hover:bg-white/20 text-white font-bold transition-all duration-300">
                Choose Premium
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Guarantee & Urgency */}
      <section className="py-24 bg-gradient-to-b from-transparent to-red-500/5 border-t border-white/5">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <ShieldCheck className="w-20 h-20 text-[#E1306C] mx-auto mb-8" />
          <h2 className="text-4xl md:text-5xl font-extrabold tracking-tight mb-6">Zero Risk Guarantee</h2>
          <p className="text-xl text-slate-400 mb-10 leading-relaxed">If we don&apos;t set up your automation exactly as promised within 48 hours, you get a full refund. No questions asked.</p>
          
          <div className="inline-flex items-center gap-3 bg-red-500/10 border border-red-500/20 text-red-400 px-6 py-3 rounded-full font-bold">
            <span className="relative flex h-3 w-3">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-3 w-3 bg-red-500"></span>
            </span>
            Limited Setup Slots Available This Week
          </div>
        </div>
      </section>

      {/* Footer / Payment Info */}
      <footer className="py-16 bg-[#0A0A0A] border-t border-white/5 text-center">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h3 className="text-xl font-bold mb-8 text-slate-300">Secure Payments Processed By</h3>
          <div className="flex items-center justify-center gap-10 mb-16 opacity-40 grayscale hover:grayscale-0 transition-all duration-500">
            <span className="text-2xl font-extrabold tracking-tighter">paystack</span>
            <span className="text-2xl font-extrabold tracking-tighter">flutterwave</span>
          </div>
          <p className="text-slate-600 text-sm font-medium">© {new Date().getFullYear()} InstaAuto. All rights reserved.</p>
        </div>
      </footer>

      {/* Sticky WhatsApp Button */}
      <a 
        href="https://wa.me/1234567890" 
        target="_blank" 
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 z-50 bg-[#25D366] hover:bg-[#20bd5a] text-white p-4 rounded-full shadow-[0_10px_30px_rgba(37,211,102,0.3)] hover:shadow-[0_10px_40px_rgba(37,211,102,0.5)] transition-all duration-300 hover:-translate-y-1 flex items-center justify-center group"
      >
        <MessageCircle className="w-6 h-6" />
        <span className="max-w-0 overflow-hidden whitespace-nowrap group-hover:max-w-xs group-hover:ml-3 transition-all duration-300 ease-in-out font-bold">
          Chat on WhatsApp
        </span>
      </a>
    </div>
  );
}
