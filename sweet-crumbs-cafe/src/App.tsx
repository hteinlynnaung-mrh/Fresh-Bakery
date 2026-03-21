/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from "motion/react";
import { Coffee, Croissant, Cake, MapPin, Clock, Phone, Instagram, Facebook, Menu as MenuIcon, X } from "lucide-react";
import { useState } from "react";

const fadeIn = {
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.8 }
};

const menuItems = {
  coffee: [
    { name: "Signature Latte", price: "$4.50", desc: "Smooth espresso with steamed milk and a hint of vanilla." },
    { name: "Cold Brew", price: "$4.00", desc: "12-hour steeped coffee served over ice." },
    { name: "Cappuccino", price: "$4.25", desc: "Classic espresso with equal parts steamed milk and foam." }
  ],
  bread: [
    { name: "Artisan Sourdough", price: "$7.00", desc: "Naturally leavened with a crisp crust and airy center." },
    { name: "Butter Croissant", price: "$3.50", desc: "Flaky, buttery layers baked to golden perfection." },
    { name: "Olive Focaccia", price: "$5.50", desc: "Soft Italian bread topped with sea salt and kalamata olives." }
  ],
  desserts: [
    { name: "Berry Tart", price: "$6.00", desc: "Shortbread crust filled with pastry cream and fresh berries." },
    { name: "Chocolate Ganache Cake", price: "$6.50", desc: "Rich, dark chocolate cake with a silky smooth finish." },
    { name: "Lemon Meringue", price: "$5.75", desc: "Zesty lemon curd topped with toasted fluffy meringue." }
  ]
};

export default function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const navLinks = [
    { name: "Home", href: "#home" },
    { name: "Menu", href: "#menu" },
    { name: "About", href: "#about" },
    { name: "Gallery", href: "#gallery" },
    { name: "Contact", href: "#contact" }
  ];

  return (
    <div className="min-h-screen selection:bg-olive/20">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-cream/80 backdrop-blur-md border-b border-stone-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            <div className="flex-shrink-0">
              <a href="#home" className="font-serif text-2xl font-bold text-olive tracking-tight">
                Sweet Crumbs <span className="italic font-normal">Café</span>
              </a>
            </div>
            
            {/* Desktop Nav */}
            <div className="hidden md:flex space-x-8">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  className="text-stone-600 hover:text-olive transition-colors font-medium text-sm uppercase tracking-widest"
                >
                  {link.name}
                </a>
              ))}
            </div>

            {/* Mobile Nav Toggle */}
            <div className="md:hidden">
              <button
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                className="text-stone-600 p-2"
              >
                {isMenuOpen ? <X /> : <MenuIcon />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="md:hidden bg-cream border-b border-stone-200 px-4 pt-2 pb-6 space-y-1"
          >
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setIsMenuOpen(false)}
                className="block px-3 py-2 text-stone-600 font-medium uppercase tracking-widest text-sm"
              >
                {link.name}
              </a>
            ))}
          </motion.div>
        )}
      </nav>

      {/* Hero Section */}
      <section id="home" className="relative h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&q=100&w=3000"
            alt="Bakery background"
            className="w-full h-full object-cover"
            style={{ imageRendering: "-webkit-optimize-contrast" }}
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-black/20" />
        </div>
        <div className="relative z-10 text-center px-4">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1 }}
          >
            <h1 className="text-5xl md:text-8xl text-white mb-6 leading-tight">
              Freshly baked <br />
              <span className="italic font-light">happiness</span> every day
            </h1>
            <p className="text-cream/90 text-lg md:text-xl max-w-2xl mx-auto mb-10 font-light tracking-wide">
              Experience the warmth of handmade artisan breads and specialty coffee in our cozy corner.
            </p>
            <a
              href="#menu"
              className="inline-block bg-olive text-white px-10 py-4 rounded-full text-sm uppercase tracking-[0.2em] font-semibold hover:bg-stone-700 transition-all hover:scale-105"
            >
              View Menu
            </a>
          </motion.div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-24 px-4 bg-white">
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-16 items-center">
          <motion.div {...fadeIn}>
            <span className="text-olive uppercase tracking-[0.3em] text-xs font-bold mb-4 block">Our Story</span>
            <h2 className="text-4xl md:text-5xl mb-8 leading-tight">
              Crafting moments of <br />
              <span className="italic">pure delight</span>
            </h2>
            <p className="text-stone-600 leading-relaxed mb-6 text-lg">
              At Sweet Crumbs Café, we believe that the best things in life are simple: a warm loaf of bread, a perfectly brewed cup of coffee, and a cozy place to share them.
            </p>
            <p className="text-stone-600 leading-relaxed text-lg">
              Every morning, our bakers arrive before dawn to hand-knead our signature sourdough and prepare delicate pastries using only the finest organic ingredients. We partner with local roasters to bring you specialty beans that tell a story in every sip.
            </p>
          </motion.div>
          <motion.div 
            {...fadeIn}
            className="relative"
          >
            <div className="aspect-[4/5] rounded-3xl overflow-hidden shadow-2xl">
              <img
                src="https://images.unsplash.com/photo-1555507036-ab1f4038808a?auto=format&fit=crop&q=80&w=1000"
                alt="Baker at work"
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="absolute -bottom-8 -left-8 bg-cream p-8 rounded-2xl shadow-xl hidden lg:block max-w-xs">
              <p className="italic text-stone-700 font-serif">"The smell of fresh bread is the best perfume in the world."</p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Menu Section */}
      <section id="menu" className="py-24 px-4 bg-cream">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-20">
            <motion.div {...fadeIn}>
              <span className="text-olive uppercase tracking-[0.3em] text-xs font-bold mb-4 block">The Menu</span>
              <h2 className="text-4xl md:text-5xl italic">Curated Selection</h2>
            </motion.div>
          </div>

          <div className="grid md:grid-cols-3 gap-12">
            {/* Coffee */}
            <motion.div {...fadeIn} transition={{ delay: 0.1 }}>
              <div className="flex items-center gap-4 mb-8">
                <div className="p-3 bg-white rounded-full text-olive shadow-sm">
                  <Coffee size={24} />
                </div>
                <h3 className="text-2xl italic">Coffee</h3>
              </div>
              <div className="space-y-8">
                {menuItems.coffee.map((item) => (
                  <div key={item.name} className="group cursor-default">
                    <div className="flex justify-between items-baseline mb-2">
                      <h4 className="text-lg font-semibold group-hover:text-olive transition-colors">{item.name}</h4>
                      <span className="text-stone-400 font-mono text-sm">{item.price}</span>
                    </div>
                    <p className="text-stone-500 text-sm leading-relaxed">{item.desc}</p>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Bread */}
            <motion.div {...fadeIn} transition={{ delay: 0.2 }}>
              <div className="flex items-center gap-4 mb-8">
                <div className="p-3 bg-white rounded-full text-olive shadow-sm">
                  <Croissant size={24} />
                </div>
                <h3 className="text-2xl italic">Bread</h3>
              </div>
              <div className="space-y-8">
                {menuItems.bread.map((item) => (
                  <div key={item.name} className="group cursor-default">
                    <div className="flex justify-between items-baseline mb-2">
                      <h4 className="text-lg font-semibold group-hover:text-olive transition-colors">{item.name}</h4>
                      <span className="text-stone-400 font-mono text-sm">{item.price}</span>
                    </div>
                    <p className="text-stone-500 text-sm leading-relaxed">{item.desc}</p>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Desserts */}
            <motion.div {...fadeIn} transition={{ delay: 0.3 }}>
              <div className="flex items-center gap-4 mb-8">
                <div className="p-3 bg-white rounded-full text-olive shadow-sm">
                  <Cake size={24} />
                </div>
                <h3 className="text-2xl italic">Desserts</h3>
              </div>
              <div className="space-y-8">
                {menuItems.desserts.map((item) => (
                  <div key={item.name} className="group cursor-default">
                    <div className="flex justify-between items-baseline mb-2">
                      <h4 className="text-lg font-semibold group-hover:text-olive transition-colors">{item.name}</h4>
                      <span className="text-stone-400 font-mono text-sm">{item.price}</span>
                    </div>
                    <p className="text-stone-500 text-sm leading-relaxed">{item.desc}</p>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Gallery Section */}
      <section id="gallery" className="py-24 px-4 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <motion.div {...fadeIn}>
              <span className="text-olive uppercase tracking-[0.3em] text-xs font-bold mb-4 block">Visuals</span>
              <h2 className="text-4xl italic">Café Vibes</h2>
            </motion.div>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-8">
            {[
              "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&q=80&w=600",
              "https://images.unsplash.com/photo-1517433367423-c7e5b0f35086?auto=format&fit=crop&q=80&w=600",
              "https://images.unsplash.com/photo-1442512595331-e89e73853f31?auto=format&fit=crop&q=80&w=600",
              "https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&q=80&w=600",
              "https://images.unsplash.com/photo-1550617931-e17a7b70dce2?auto=format&fit=crop&q=80&w=600",
              "https://images.unsplash.com/photo-1511920170033-f8396924c348?auto=format&fit=crop&q=80&w=600"
            ].map((src, i) => (
              <motion.div
                key={i}
                {...fadeIn}
                transition={{ delay: i * 0.1 }}
                className="aspect-square rounded-2xl overflow-hidden group"
              >
                <img
                  src={src}
                  alt={`Gallery ${i}`}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  referrerPolicy="no-referrer"
                />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-24 px-4 bg-stone-900 text-cream">
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-16">
          <motion.div {...fadeIn}>
            <h2 className="text-4xl md:text-5xl mb-12 italic">Visit Us</h2>
            <div className="space-y-8">
              <div className="flex items-start gap-6">
                <div className="p-3 bg-white/10 rounded-full">
                  <MapPin size={20} />
                </div>
                <div>
                  <h4 className="text-sm uppercase tracking-widest font-bold mb-2 text-olive">Location</h4>
                  <p className="text-stone-400">123 Artisan Way, Flour District<br />Crumble City, CC 54321</p>
                </div>
              </div>
              <div className="flex items-start gap-6">
                <div className="p-3 bg-white/10 rounded-full">
                  <Clock size={20} />
                </div>
                <div>
                  <h4 className="text-sm uppercase tracking-widest font-bold mb-2 text-olive">Hours</h4>
                  <p className="text-stone-400">Mon - Fri: 7:00 AM - 6:00 PM<br />Sat - Sun: 8:00 AM - 4:00 PM</p>
                </div>
              </div>
              <div className="flex items-start gap-6">
                <div className="p-3 bg-white/10 rounded-full">
                  <Phone size={20} />
                </div>
                <div>
                  <h4 className="text-sm uppercase tracking-widest font-bold mb-2 text-olive">Contact</h4>
                  <p className="text-stone-400">(555) 123-4567<br />hello@sweetcrumbs.cafe</p>
                </div>
              </div>
            </div>
            <div className="mt-12 flex gap-6">
              <a href="#" className="p-3 bg-white/5 rounded-full hover:bg-olive transition-colors">
                <Instagram size={20} />
              </a>
              <a href="#" className="p-3 bg-white/5 rounded-full hover:bg-olive transition-colors">
                <Facebook size={20} />
              </a>
            </div>
          </motion.div>

          <motion.div {...fadeIn} className="h-[400px] rounded-3xl overflow-hidden grayscale opacity-80 hover:grayscale-0 hover:opacity-100 transition-all duration-700">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3151.835434509364!2d144.95373531531615!3d-37.81627977975124!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x6ad642af0f11fd81%3A0x5045675218ce6e0!2sMelbourne%20VIC%2C%20Australia!5e0!3m2!1sen!2sus!4v1611554567890!5m2!1sen!2sus"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
            ></iframe>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 px-4 bg-stone-950 text-stone-500 text-center text-sm border-t border-white/5">
        <p>© 2026 Sweet Crumbs Café. All rights reserved.</p>
        <p className="mt-2 font-serif italic">Made with love and flour.</p>
      </footer>
    </div>
  );
}
