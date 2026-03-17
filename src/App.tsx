/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Coffee, 
  Utensils, 
  Clock, 
  MapPin, 
  Phone, 
  Mail, 
  Instagram, 
  Facebook, 
  Twitter,
  Menu as MenuIcon,
  X,
  ChevronRight,
  Heart,
  Leaf,
  Users
} from 'lucide-react';

// --- Types ---
type Page = 'home' | 'about' | 'menu' | 'contact';

interface MenuItem {
  name: string;
  price: string;
  description?: string;
}

interface MenuCategory {
  title: string;
  items: MenuItem[];
}

// --- Data ---
const menuData: MenuCategory[] = [
  {
    title: "Breakfast",
    items: [
      { name: "Pancakes", price: "$12.00", description: "Fluffy buttermilk pancakes with maple syrup and berries." },
      { name: "Omelette and Toast", price: "$10.50", description: "Three-egg omelette with cheese and fresh herbs." },
      { name: "Croissants", price: "$4.50", description: "Buttery, flaky French pastry baked fresh daily." },
      { name: "Breakfast Sandwich", price: "$9.00", description: "Egg, bacon, and cheddar on a toasted brioche bun." },
    ]
  },
  {
    title: "Lunch",
    items: [
      { name: "Chicken Sandwich", price: "$14.00", description: "Grilled chicken, avocado, and pesto mayo." },
      { name: "Grilled Cheese Sandwich", price: "$11.00", description: "Three-cheese blend on sourdough with tomato soup." },
      { name: "Caesar Salad", price: "$12.50", description: "Romaine, parmesan, croutons, and house-made dressing." },
      { name: "Pasta", price: "$15.00", description: "Penne with roasted vegetables and garlic olive oil." },
    ]
  },
  {
    title: "Drinks",
    items: [
      { name: "Espresso", price: "$3.50" },
      { name: "Cappuccino", price: "$4.50" },
      { name: "Latte", price: "$4.75" },
      { name: "Fresh Juice", price: "$5.50" },
      { name: "Smoothies", price: "$7.00" },
    ]
  },
  {
    title: "Desserts",
    items: [
      { name: "Chocolate Cake", price: "$8.00" },
      { name: "Cheesecake", price: "$7.50" },
      { name: "Muffins", price: "$4.00" },
      { name: "Cookies", price: "$3.00" },
    ]
  }
];

const popularItems = [
  { name: "Signature Latte", category: "Drinks", image: "https://scontent.facc9-1.fna.fbcdn.net/v/t51.75761-15/481207158_17890066422195435_7507990535308113358_n.jpg?_nc_cat=101&ccb=1-7&_nc_sid=13d280&_nc_ohc=bsacD8RxOykQ7kNvwGM3KgH&_nc_oc=Adk5p9Rq4_kwz5wAI6mLxHxdMqNnW4AzBaDm1vCMPUIAqDDlcneJ4IQXNKB0x1ZxDrA&_nc_zt=23&_nc_ht=scontent.facc9-1.fna&_nc_gid=_T6c-SABZFXEwPe5qFW2CQ&_nc_ss=8&oh=00_AfynwyE2qC5YaO6YOx4LLws19wsJ-ejODHgDRBnm6KQ2KA&oe=69BF8847" },
  { name: "Fresh Croissants", category: "Pastries", image: "https://www.theflavorbender.com/wp-content/uploads/2020/05/French-Croissants-SM-2363.jpg" },
  { name: "Avocado Toast", category: "Breakfast", image: "https://cookieandkate.com/images/2012/04/avocado-toast-variations.jpg" },
];

// --- Components ---

const Navbar = ({ currentPage, setCurrentPage }: { currentPage: Page, setCurrentPage: (p: Page) => void }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks: { name: string, id: Page }[] = [
    { name: 'Home', id: 'home' },
    { name: 'About', id: 'about' },
    { name: 'Menu', id: 'menu' },
    { name: 'Contact', id: 'contact' },
  ];

  return (
    <nav className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${scrolled ? 'glass-nav py-3 shadow-sm' : 'bg-transparent py-6'}`}>
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
        <div 
          className="flex items-center gap-2 cursor-pointer group"
          onClick={() => setCurrentPage('home')}
        >
          <div className="w-10 h-10 bg-cafe-brown rounded-full flex items-center justify-center text-cafe-cream group-hover:rotate-12 transition-transform">
            <Coffee size={20} />
          </div>
          <span className="text-2xl font-serif font-bold tracking-tight">Simple Café</span>
        </div>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <button
              key={link.id}
              onClick={() => setCurrentPage(link.id)}
              className={`text-sm font-medium transition-colors hover:text-cafe-sage ${currentPage === link.id ? 'text-cafe-sage' : 'text-cafe-brown'}`}
            >
              {link.name}
            </button>
          ))}
          <button 
            onClick={() => setCurrentPage('menu')}
            className="btn-primary py-2 px-5 text-sm"
          >
            Order Now
          </button>
        </div>

        {/* Mobile Toggle */}
        <button className="md:hidden text-cafe-brown" onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <X size={28} /> : <MenuIcon size={28} />}
        </button>
      </div>

      {/* Mobile Nav */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-full left-0 w-full bg-cafe-cream border-b border-cafe-brown/10 p-6 md:hidden shadow-xl"
          >
            <div className="flex flex-col gap-4">
              {navLinks.map((link) => (
                <button
                  key={link.id}
                  onClick={() => {
                    setCurrentPage(link.id);
                    setIsOpen(false);
                  }}
                  className={`text-lg font-medium text-left ${currentPage === link.id ? 'text-cafe-sage' : 'text-cafe-brown'}`}
                >
                  {link.name}
                </button>
              ))}
              <button 
                onClick={() => {
                  setCurrentPage('menu');
                  setIsOpen(false);
                }}
                className="btn-primary w-full mt-2"
              >
                Order Now
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const HomePage = ({ onNavigate }: { onNavigate: (p: Page) => void }) => (
  <div className="pt-20">
    {/* Hero Section */}
    <section className="relative h-[85vh] flex items-center overflow-hidden">
      <div className="absolute inset-0 z-0">
        <img 
          src="https://picsum.photos/seed/cafe-hero/1920/1080" 
          alt="Cozy Café Interior" 
          className="w-full h-full object-cover brightness-75"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-cafe-brown/60 to-transparent"></div>
      </div>
      
      <div className="relative z-10 max-w-7xl mx-auto px-6 w-full">
        <motion.div 
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="max-w-2xl text-cafe-cream"
        >
          <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight">
            Welcome to <br />
            <span className="text-cafe-tan">Simple Café</span>
          </h1>
          <p className="text-xl md:text-2xl mb-10 text-cafe-cream/90 font-light leading-relaxed">
            Fresh coffee, delicious food, and a cozy place to relax. Your neighborhood spot for moments that matter.
          </p>
          <div className="flex flex-wrap gap-4">
            <button onClick={() => onNavigate('menu')} className="btn-primary bg-cafe-tan hover:bg-cafe-tan/90 text-cafe-brown px-8 py-4 text-lg">
              View Menu
            </button>
            <button onClick={() => onNavigate('contact')} className="btn-secondary border-cafe-cream text-cafe-cream hover:bg-cafe-cream hover:text-cafe-brown px-8 py-4 text-lg">
              Contact Us
            </button>
          </div>
        </motion.div>
      </div>
    </section>

    {/* Popular Section */}
    <section className="py-24 bg-cafe-cream">
      <div className="max-w-7xl mx-auto px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h2 className="text-4xl font-bold mb-4">Popular Favorites</h2>
          <p className="text-cafe-brown/60 max-w-xl mx-auto mb-16">
            Hand-crafted with love and the finest ingredients. See what our community loves most.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {popularItems.map((item, index) => (
            <motion.div
              key={item.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.2 }}
              className="group cursor-pointer"
            >
              <div className="relative overflow-hidden rounded-3xl aspect-[4/3] mb-6">
                <img 
                  src={item.image} 
                  alt={item.name} 
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider">
                  {item.category}
                </div>
              </div>
              <h3 className="text-xl font-bold mb-2 group-hover:text-cafe-sage transition-colors">{item.name}</h3>
              <div className="flex items-center justify-center gap-1 text-cafe-sage">
                <Heart size={16} fill="currentColor" />
                <span className="text-sm font-medium">Customer Favorite</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>

    {/* Features */}
    <section className="py-24 bg-cafe-brown text-cafe-cream">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 text-center">
          <div className="flex flex-col items-center">
            <div className="w-16 h-16 bg-cafe-tan/20 rounded-2xl flex items-center justify-center mb-6 text-cafe-tan">
              <Leaf size={32} />
            </div>
            <h4 className="text-xl font-bold mb-3">Fresh Ingredients</h4>
            <p className="text-cafe-cream/60 text-sm">Sourced locally from farmers who care about quality as much as we do.</p>
          </div>
          <div className="flex flex-col items-center">
            <div className="w-16 h-16 bg-cafe-tan/20 rounded-2xl flex items-center justify-center mb-6 text-cafe-tan">
              <Users size={32} />
            </div>
            <h4 className="text-xl font-bold mb-3">Friendly Service</h4>
            <p className="text-cafe-cream/60 text-sm">Our baristas aren't just experts; they're your neighbors and friends.</p>
          </div>
          <div className="flex flex-col items-center">
            <div className="w-16 h-16 bg-cafe-tan/20 rounded-2xl flex items-center justify-center mb-6 text-cafe-tan">
              <Coffee size={32} />
            </div>
            <h4 className="text-xl font-bold mb-3">Cozy Atmosphere</h4>
            <p className="text-cafe-cream/60 text-sm">Designed for comfort, whether you're working or catching up with family.</p>
          </div>
          <div className="flex flex-col items-center">
            <div className="w-16 h-16 bg-cafe-tan/20 rounded-2xl flex items-center justify-center mb-6 text-cafe-tan">
              <Heart size={32} />
            </div>
            <h4 className="text-xl font-bold mb-3">Community First</h4>
            <p className="text-cafe-cream/60 text-sm">A space where everyone is welcome and connections are made daily.</p>
          </div>
        </div>
      </div>
    </section>
  </div>
);

const AboutPage = () => (
  <div className="pt-32 pb-24">
    <div className="max-w-7xl mx-auto px-6">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mb-24">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
        >
          <span className="text-cafe-sage font-bold tracking-widest uppercase text-sm mb-4 block">Our Story</span>
          <h2 className="text-4xl md:text-5xl font-bold mb-8 leading-tight">Born from a passion for <span className="italic">simple</span> moments.</h2>
          <div className="space-y-6 text-cafe-brown/70 leading-relaxed text-lg">
            <p>
              Simple Café started in 2015 with a single goal: to create a space where the coffee is exceptional, the food is honest, and the atmosphere feels like home.
            </p>
            <p>
              What began as a small corner shop has grown into a beloved neighborhood gathering spot. We believe that life is busy enough, and your café experience should be a peaceful pause in your day.
            </p>
            <p>
              Every bean we roast and every pastry we bake is a testament to our commitment to quality. We don't do fancy for the sake of fancy—we do simple, done perfectly.
            </p>
          </div>
        </motion.div>
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="relative"
        >
          <div className="aspect-[4/5] rounded-[40px] overflow-hidden shadow-2xl">
            <img 
              src="https://tse1.mm.bing.net/th/id/OIP.SxvSJEo0G8vfDzBiH-vmZwHaFj?rs=1&pid=ImgDetMain&o=7&rm=3" 
              alt="Café Interior" 
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
          </div>
          <div className="absolute -bottom-8 -left-8 bg-cafe-sage text-cafe-cream p-8 rounded-3xl shadow-xl hidden md:block max-w-xs">
            <p className="text-2xl font-serif italic mb-2">"The best coffee in town, and the warmest smiles."</p>
            <p className="text-sm font-bold uppercase tracking-wider">— Local Foodie</p>
          </div>
        </motion.div>
      </div>

      <div className="bg-cafe-brown/5 rounded-[40px] p-12 md:p-20">
        <div className="text-center mb-16">
          <h3 className="text-3xl font-bold mb-4">Our Core Values</h3>
          <p className="text-cafe-brown/60 max-w-2xl mx-auto">These principles guide everything we do, from the farmers we partner with to the way we greet you at the door.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {[
            { title: "Fresh Ingredients", desc: "We source only the highest quality, seasonal ingredients from local suppliers." },
            { title: "Friendly Service", desc: "Every guest is treated like family. We're here to make your day better." },
            { title: "Comfortable Space", desc: "A cozy, welcoming environment designed for relaxation and connection." },
            { title: "Community", desc: "We actively support local events and initiatives to give back to our neighborhood." }
          ].map((value, i) => (
            <div key={i} className="bg-white p-8 rounded-3xl shadow-sm border border-cafe-brown/5">
              <h4 className="text-xl font-bold mb-4 text-cafe-sage">{value.title}</h4>
              <p className="text-cafe-brown/70 text-sm leading-relaxed">{value.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  </div>
);

const MenuPage = () => (
  <div className="pt-32 pb-24 bg-cafe-cream">
    <div className="max-w-7xl mx-auto px-6">
      <div className="text-center mb-20">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <h2 className="text-5xl font-bold mb-6">Our Menu</h2>
          <p className="text-cafe-brown/60 max-w-2xl mx-auto text-lg">
            A curated selection of seasonal flavors, crafted with care.
          </p>
        </motion.div>
      </div>

      <div className="space-y-20">
        {menuData.map((category, catIdx) => (
          <div key={category.title}>
            <div className="flex items-center gap-4 mb-10">
              <h3 className="text-3xl font-bold text-cafe-brown">{category.title}</h3>
              <div className="h-[1px] flex-grow bg-cafe-brown/10"></div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {category.items.map((item, itemIdx) => (
                <motion.div
                  key={item.name}
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: itemIdx * 0.1 }}
                  className="menu-card flex justify-between items-start gap-4"
                >
                  <div className="flex-grow">
                    <h4 className="text-lg font-bold mb-1">{item.name}</h4>
                    {item.description && (
                      <p className="text-sm text-cafe-brown/60 leading-relaxed">{item.description}</p>
                    )}
                  </div>
                  <span className="font-serif font-bold text-cafe-sage text-lg">{item.price}</span>
                </motion.div>
              ))}
            </div>
          </div>
        ))}
      </div>

      <div className="mt-24 p-12 bg-cafe-brown rounded-[40px] text-cafe-cream text-center">
        <h3 className="text-2xl font-bold mb-4">Dietary Requirements?</h3>
        <p className="text-cafe-cream/70 mb-8 max-w-xl mx-auto">
          We offer gluten-free, vegan, and dairy-free options for many of our dishes. Please speak to our staff about any allergies or preferences.
        </p>
        <button className="btn-primary bg-cafe-tan text-cafe-brown border-none">Ask Our Barista</button>
      </div>
    </div>
  </div>
);

const ContactPage = () => {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 5000);
  };

  return (
    <div className="pt-32 pb-24">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          {/* Info Side */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-8">Get in Touch</h2>
            <p className="text-cafe-brown/60 text-lg mb-12 leading-relaxed">
              Have a question, feedback, or just want to say hello? We'd love to hear from you. Stop by or drop us a message.
            </p>

            <div className="space-y-8">
              <div className="flex items-start gap-6">
                <div className="w-12 h-12 bg-cafe-sage/10 rounded-2xl flex items-center justify-center text-cafe-sage shrink-0">
                  <MapPin size={24} />
                </div>
                <div>
                  <h4 className="font-bold text-lg mb-1">Our Location</h4>
                  <p className="text-cafe-brown/60">Ghana, Accra, West Hills City</p>
                </div>
              </div>

              <div className="flex items-start gap-6">
                <div className="w-12 h-12 bg-cafe-sage/10 rounded-2xl flex items-center justify-center text-cafe-sage shrink-0">
                  <Phone size={24} />
                </div>
                <div>
                  <h4 className="font-bold text-lg mb-1">Phone Number</h4>
                  <p className="text-cafe-brown/60">+233 55 932 9955</p>
                </div>
              </div>

              <div className="flex items-start gap-6">
                <div className="w-12 h-12 bg-cafe-sage/10 rounded-2xl flex items-center justify-center text-cafe-sage shrink-0">
                  <Mail size={24} />
                </div>
                <div>
                  <h4 className="font-bold text-lg mb-1">Email Address</h4>
                  <p className="text-cafe-brown/60">ermills577@gmail.com</p>
                </div>
              </div>

              <div className="flex items-start gap-6">
                <div className="w-12 h-12 bg-cafe-sage/10 rounded-2xl flex items-center justify-center text-cafe-sage shrink-0">
                  <Clock size={24} />
                </div>
                <div>
                  <h4 className="font-bold text-lg mb-1">Opening Hours</h4>
                  <p className="text-cafe-brown/60">Mon - Fri: 7am - 6pm</p>
                  <p className="text-cafe-brown/60">Sat - Sun: 8am - 5pm</p>
                </div>
              </div>
            </div>

            <div className="mt-12">
              <h4 className="font-bold mb-4">Follow Us</h4>
              <div className="flex gap-4">
                {[Instagram, Facebook, Twitter].map((Icon, i) => (
                  <a key={i} href="#" className="w-10 h-10 bg-cafe-brown text-cafe-cream rounded-full flex items-center justify-center hover:bg-cafe-sage transition-colors">
                    <Icon size={18} />
                  </a>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Form Side */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            className="bg-white p-8 md:p-12 rounded-[40px] shadow-xl border border-cafe-brown/5"
          >
            {submitted ? (
              <div className="h-full flex flex-col items-center justify-center text-center py-12">
                <div className="w-20 h-20 bg-cafe-sage/20 text-cafe-sage rounded-full flex items-center justify-center mb-6">
                  <ChevronRight size={40} className="rotate-[-90deg]" />
                </div>
                <h3 className="text-2xl font-bold mb-2">Message Sent!</h3>
                <p className="text-cafe-brown/60">Thank you for reaching out. We'll get back to you as soon as possible.</p>
                <button onClick={() => setSubmitted(false)} className="mt-8 text-cafe-sage font-bold hover:underline">Send another message</button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label className="block text-sm font-bold mb-2 uppercase tracking-wider text-cafe-brown/60">Your Name</label>
                  <input 
                    type="text" 
                    required 
                    className="w-full bg-cafe-cream border border-cafe-brown/10 rounded-2xl px-6 py-4 focus:outline-none focus:border-cafe-sage transition-colors"
                    placeholder="John Doe"
                  />
                </div>
                <div>
                  <label className="block text-sm font-bold mb-2 uppercase tracking-wider text-cafe-brown/60">Email Address</label>
                  <input 
                    type="email" 
                    required 
                    className="w-full bg-cafe-cream border border-cafe-brown/10 rounded-2xl px-6 py-4 focus:outline-none focus:border-cafe-sage transition-colors"
                    placeholder="john@example.com"
                  />
                </div>
                <div>
                  <label className="block text-sm font-bold mb-2 uppercase tracking-wider text-cafe-brown/60">Message</label>
                  <textarea 
                    required 
                    rows={5}
                    className="w-full bg-cafe-cream border border-cafe-brown/10 rounded-2xl px-6 py-4 focus:outline-none focus:border-cafe-sage transition-colors resize-none"
                    placeholder="How can we help you?"
                  ></textarea>
                </div>
                <button type="submit" className="btn-primary w-full py-4 text-lg">
                  Send Message
                </button>
              </form>
            )}
          </motion.div>
        </div>

        {/* Map Placeholder */}
        <div className="mt-24 rounded-[40px] overflow-hidden h-[400px] relative shadow-lg">
          <img 
            src="https://th.bing.com/th/id/R.47bf87df12832d6bf78e0305867e8ea2?rik=ult2LcHMJXIXtQ&riu=http%3a%2f%2fwww.atterbury.co.za%2fwp-content%2fuploads%2f2015%2f06%2fWesthills-541-Edit.jpg&ehk=XkQRf%2bFGWJoxQSn9pcnZgr0MnPFEXn4ooKjLPYR2gZk%3d&risl=&pid=ImgRaw&r=0" 
            alt="Map Location" 
            className="w-full h-full object-cover grayscale"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="bg-white p-6 rounded-3xl shadow-2xl flex items-center gap-4">
              <div className="w-12 h-12 bg-cafe-brown text-cafe-cream rounded-full flex items-center justify-center">
                <MapPin size={24} />
              </div>
              <div>
                <h4 className="font-bold">Simple Café</h4>
                <p className="text-sm text-cafe-brown/60">Ghana, Accra, West Hills City</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

const Footer = ({ onNavigate }: { onNavigate: (p: Page) => void }) => (
  <footer className="bg-cafe-brown text-cafe-cream pt-20 pb-10">
    <div className="max-w-7xl mx-auto px-6">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
        <div>
          <div className="flex items-center gap-2 mb-6">
            <div className="w-8 h-8 bg-cafe-tan rounded-full flex items-center justify-center text-cafe-brown">
              <Coffee size={16} />
            </div>
            <span className="text-xl font-serif font-bold">Simple Café</span>
          </div>
          <p className="text-cafe-cream/60 leading-relaxed mb-6">
            Creating cozy moments and exceptional coffee since 2015. Your neighborhood home away from home.
          </p>
          <div className="flex gap-4">
            {[Instagram, Facebook, Twitter].map((Icon, i) => (
              <a key={i} href="#" className="text-cafe-cream/60 hover:text-cafe-tan transition-colors">
                <Icon size={20} />
              </a>
            ))}
          </div>
        </div>

        <div>
          <h4 className="font-bold mb-6 uppercase tracking-widest text-sm text-cafe-tan">Quick Links</h4>
          <ul className="space-y-4">
            {['Home', 'About', 'Menu', 'Contact'].map((link) => (
              <li key={link}>
                <button 
                  onClick={() => onNavigate(link.toLowerCase() as Page)}
                  className="text-cafe-cream/60 hover:text-cafe-tan transition-colors"
                >
                  {link}
                </button>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="font-bold mb-6 uppercase tracking-widest text-sm text-cafe-tan">Contact</h4>
          <ul className="space-y-4 text-cafe-cream/60">
            <li className="flex items-center gap-3">
              <Phone size={16} className="text-cafe-tan" />
              <span>+233 55 932 9955</span>
            </li>
            <li className="flex items-center gap-3">
              <Mail size={16} className="text-cafe-tan" />
              <span>ermills577@gmail.com</span>
            </li>
            <li className="flex items-start gap-3">
              <MapPin size={16} className="text-cafe-tan mt-1" />
              <span>Ghana, Accra, West Hills City</span>
            </li>
          </ul>
        </div>

        <div>
          <h4 className="font-bold mb-6 uppercase tracking-widest text-sm text-cafe-tan">Newsletter</h4>
          <p className="text-cafe-cream/60 text-sm mb-4">Join our community for news and special offers.</p>
          <div className="flex">
            <input 
              type="email" 
              placeholder="Your email" 
              className="bg-cafe-cream/10 border-none rounded-l-xl px-4 py-2 w-full focus:outline-none focus:ring-1 focus:ring-cafe-tan"
            />
            <button className="bg-cafe-tan text-cafe-brown px-4 py-2 rounded-r-xl font-bold hover:bg-cafe-tan/90 transition-colors">
              Join
            </button>
          </div>
        </div>
      </div>

      <div className="pt-10 border-t border-cafe-cream/10 text-center text-cafe-cream/40 text-sm">
        <p>&copy; {new Date().getFullYear()} Simple Café. All rights reserved. Designed with love.</p>
      </div>
    </div>
  </footer>
);

// --- Main App ---

export default function App() {
  const [currentPage, setCurrentPage] = useState<Page>('home');

  // Scroll to top on page change
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [currentPage]);

  return (
    <div className="min-h-screen flex flex-col selection:bg-cafe-sage/30">
      <Navbar currentPage={currentPage} setCurrentPage={setCurrentPage} />
      
      <main className="flex-grow">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentPage}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.3 }}
          >
            {currentPage === 'home' && <HomePage onNavigate={setCurrentPage} />}
            {currentPage === 'about' && <AboutPage />}
            {currentPage === 'menu' && <MenuPage />}
            {currentPage === 'contact' && <ContactPage />}
          </motion.div>
        </AnimatePresence>
      </main>

      <Footer onNavigate={setCurrentPage} />
    </div>
  );
}
