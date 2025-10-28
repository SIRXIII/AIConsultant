import React, { useState } from 'react';
import {
  Sparkles,
  Video,
  Image,
  Phone,
  TrendingUp,
  CheckCircle,
  Menu,
  X,
  ArrowRight,
  Zap,
  Users,
  DollarSign,
  Star,
  ShieldCheck,
  Calendar,
} from 'lucide-react';

export default function AIConsultancy() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    business: '',
    industry: '',
    message: ''
  });
  const [formSubmitted, setFormSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setFormSubmitted(true);
    setTimeout(() => setFormSubmitted(false), 3000);
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white">
      {/* Navigation */}
      <nav className="bg-white shadow-sm fixed w-full z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-2">
              <Sparkles className="w-8 h-8 text-purple-600" />
              <span className="text-2xl font-bold bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">
                AI Business Solutions
              </span>
            </div>
            
            <div className="hidden md:flex space-x-8">
              <a href="#services" className="text-gray-700 hover:text-purple-600 transition">Services</a>
              <a href="#how-it-works" className="text-gray-700 hover:text-purple-600 transition">How It Works</a>
              <a href="#industries" className="text-gray-700 hover:text-purple-600 transition">Industries</a>
              <a href="#pricing" className="text-gray-700 hover:text-purple-600 transition">Pricing</a>
              <a href="#contact" className="text-gray-700 hover:text-purple-600 transition">Contact</a>
            </div>

            <a href="#contact" className="hidden md:block bg-gradient-to-r from-purple-600 to-blue-600 text-white px-6 py-2 rounded-lg hover:shadow-lg transition">
              Book Consultation
            </a>

            <button 
              className="md:hidden"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? <X /> : <Menu />}
            </button>
          </div>
        </div>

        {mobileMenuOpen && (
          <div className="md:hidden bg-white border-t">
            <div className="px-4 py-4 space-y-3">
              <a href="#services" className="block text-gray-700 hover:text-purple-600">Services</a>
              <a href="#how-it-works" className="block text-gray-700 hover:text-purple-600">How It Works</a>
              <a href="#industries" className="block text-gray-700 hover:text-purple-600">Industries</a>
              <a href="#pricing" className="block text-gray-700 hover:text-purple-600">Pricing</a>
              <a href="#contact" className="block text-gray-700 hover:text-purple-600">Contact</a>
              <a href="#contact" className="w-full inline-flex items-center justify-center bg-gradient-to-r from-purple-600 to-blue-600 text-white px-6 py-2 rounded-lg">
                Book Consultation
              </a>
            </div>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-4">
        <div className="max-w-7xl mx-auto text-center">
          <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6">
            Transform Your Local Business with
            <span className="block bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">
              Cutting-Edge AI Solutions
            </span>
          </h1>
          <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto">
            Stay ahead of your competition with AI-powered marketing, automated customer service, and industry-specific strategies tailored to your business.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a href="#contact" className="bg-gradient-to-r from-purple-600 to-blue-600 text-white px-8 py-4 rounded-lg text-lg font-semibold hover:shadow-xl transition flex items-center justify-center">
              Get Started <ArrowRight className="ml-2" />
            </a>
            <a href="#case-studies" className="border-2 border-purple-600 text-purple-600 px-8 py-4 rounded-lg text-lg font-semibold hover:bg-purple-50 transition">
              Watch Demo
            </a>
            <a href="#services" className="border-2 border-transparent text-purple-700 px-8 py-4 rounded-lg text-lg font-semibold hover:bg-purple-50 transition">
              Learn More
            </a>
          </div>
        </div>
      </section>

      {/* Trust Indicators */}
      <section className="py-8 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="text-center text-gray-500 text-sm mb-6">Trusted by local businesses</div>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 items-center opacity-80">
            <div className="bg-white border border-gray-100 rounded-lg py-4 px-6 text-center text-gray-600 font-semibold">Cafe Aurora</div>
            <div className="bg-white border border-gray-100 rounded-lg py-4 px-6 text-center text-gray-600 font-semibold">UrbanFit Gym</div>
            <div className="bg-white border border-gray-100 rounded-lg py-4 px-6 text-center text-gray-600 font-semibold">Bloom Dental</div>
            <div className="bg-white border border-gray-100 rounded-lg py-4 px-6 text-center text-gray-600 font-semibold">ShopLocal</div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-12 bg-gradient-to-r from-purple-600 to-blue-600">
        <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-3 gap-8 text-center text-white">
          <div>
            <div className="text-4xl font-bold mb-2">10x</div>
            <div className="text-purple-100">Faster Content Creation</div>
          </div>
          <div>
            <div className="text-4xl font-bold mb-2">24/7</div>
            <div className="text-purple-100">AI Phone Support</div>
          </div>
          <div>
            <div className="text-4xl font-bold mb-2">100+</div>
            <div className="text-purple-100">Businesses Transformed</div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl font-bold text-center mb-4">Our AI-Powered Services</h2>
          <p className="text-gray-600 text-center mb-12 max-w-2xl mx-auto">
            Comprehensive AI solutions designed to boost your revenue, save time, and keep you ahead of the competition.
          </p>

          <div className="grid md:grid-cols-2 gap-8">
            {/* Video Marketing */}
            <div className="bg-white p-8 rounded-xl shadow-lg hover:shadow-2xl transition border border-gray-100">
              <div className="bg-gradient-to-br from-purple-100 to-blue-100 w-16 h-16 rounded-lg flex items-center justify-center mb-6">
                <Video className="w-8 h-8 text-purple-600" />
              </div>
              <h3 className="text-2xl font-bold mb-4">AI Video Marketing</h3>
              <p className="text-gray-600 mb-4">
                Create stunning, engaging marketing videos using OpenAI's Sora and Google's Veo 3. Transform your social media presence with professional-quality videos without the expensive production costs.
              </p>
              <ul className="space-y-2">
                <li className="flex items-start">
                  <CheckCircle className="w-5 h-5 text-green-500 mr-2 mt-0.5 flex-shrink-0" />
                  <span className="text-gray-700">Product demos and promotional content</span>
                </li>
                <li className="flex items-start">
                  <CheckCircle className="w-5 h-5 text-green-500 mr-2 mt-0.5 flex-shrink-0" />
                  <span className="text-gray-700">Social media video campaigns</span>
                </li>
                <li className="flex items-start">
                  <CheckCircle className="w-5 h-5 text-green-500 mr-2 mt-0.5 flex-shrink-0" />
                  <span className="text-gray-700">Unlimited iterations and concepts</span>
                </li>
              </ul>
            </div>

            {/* AI Branding */}
            <div className="bg-white p-8 rounded-xl shadow-lg hover:shadow-2xl transition border border-gray-100">
              <div className="bg-gradient-to-br from-pink-100 to-purple-100 w-16 h-16 rounded-lg flex items-center justify-center mb-6">
                <Image className="w-8 h-8 text-pink-600" />
              </div>
              <h3 className="text-2xl font-bold mb-4">AI-Powered Branding</h3>
              <p className="text-gray-600 mb-4">
                Design professional logos and brand imagery using advanced AI generators. Get unlimited creative concepts and maintain consistent visuals across all your marketing channels.
              </p>
              <ul className="space-y-2">
                <li className="flex items-start">
                  <CheckCircle className="w-5 h-5 text-green-500 mr-2 mt-0.5 flex-shrink-0" />
                  <span className="text-gray-700">Custom logo design and variations</span>
                </li>
                <li className="flex items-start">
                  <CheckCircle className="w-5 h-5 text-green-500 mr-2 mt-0.5 flex-shrink-0" />
                  <span className="text-gray-700">Marketing materials and graphics</span>
                </li>
                <li className="flex items-start">
                  <CheckCircle className="w-5 h-5 text-green-500 mr-2 mt-0.5 flex-shrink-0" />
                  <span className="text-gray-700">Brand consistency across platforms</span>
                </li>
              </ul>
            </div>

            {/* AI Phone Assistant */}
            <div className="bg-white p-8 rounded-xl shadow-lg hover:shadow-2xl transition border border-gray-100">
              <div className="bg-gradient-to-br from-blue-100 to-cyan-100 w-16 h-16 rounded-lg flex items-center justify-center mb-6">
                <Phone className="w-8 h-8 text-blue-600" />
              </div>
              <h3 className="text-2xl font-bold mb-4">AI Phone Assistant (Retell AI)</h3>
              <p className="text-gray-600 mb-4">
                Never miss a call again with our 24/7 AI phone assistant. Boost your revenue by capturing every lead, scheduling appointments, and providing instant customer support with natural conversations.
              </p>
              <ul className="space-y-2">
                <li className="flex items-start">
                  <CheckCircle className="w-5 h-5 text-green-500 mr-2 mt-0.5 flex-shrink-0" />
                  <span className="text-gray-700">24/7 automated customer service</span>
                </li>
                <li className="flex items-start">
                  <CheckCircle className="w-5 h-5 text-green-500 mr-2 mt-0.5 flex-shrink-0" />
                  <span className="text-gray-700">Lead qualification and appointment booking</span>
                </li>
                <li className="flex items-start">
                  <CheckCircle className="w-5 h-5 text-green-500 mr-2 mt-0.5 flex-shrink-0" />
                  <span className="text-gray-700">Natural conversation capabilities</span>
                </li>
              </ul>
            </div>

            {/* Industry Strategy */}
            <div className="bg-white p-8 rounded-xl shadow-lg hover:shadow-2xl transition border border-gray-100">
              <div className="bg-gradient-to-br from-green-100 to-emerald-100 w-16 h-16 rounded-lg flex items-center justify-center mb-6">
                <TrendingUp className="w-8 h-8 text-green-600" />
              </div>
              <h3 className="text-2xl font-bold mb-4">Industry-Specific AI Strategy</h3>
              <p className="text-gray-600 mb-4">
                Stay ahead of your competitors with customized AI strategies for your industry. Get ongoing updates on relevant AI trends and competitive intelligence to maintain your market edge.
              </p>
              <ul className="space-y-2">
                <li className="flex items-start">
                  <CheckCircle className="w-5 h-5 text-green-500 mr-2 mt-0.5 flex-shrink-0" />
                  <span className="text-gray-700">Customized AI solutions for your sector</span>
                </li>
                <li className="flex items-start">
                  <CheckCircle className="w-5 h-5 text-green-500 mr-2 mt-0.5 flex-shrink-0" />
                  <span className="text-gray-700">Competitive intelligence and analysis</span>
                </li>
                <li className="flex items-start">
                  <CheckCircle className="w-5 h-5 text-green-500 mr-2 mt-0.5 flex-shrink-0" />
                  <span className="text-gray-700">Monthly AI trend updates</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section id="how-it-works" className="py-20 px-4 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl font-bold text-center mb-4">How It Works</h2>
          <p className="text-gray-600 text-center mb-12 max-w-2xl mx-auto">
            Getting started with AI is simple. We guide you through every step of the transformation.
          </p>

          <div className="grid md:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="bg-gradient-to-br from-purple-600 to-blue-600 text-white w-16 h-16 rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-4">
                1
              </div>
              <h3 className="text-xl font-bold mb-2">Discovery Call</h3>
              <p className="text-gray-600">
                We learn about your business, challenges, and goals in a free consultation.
              </p>
            </div>

            <div className="text-center">
              <div className="bg-gradient-to-br from-purple-600 to-blue-600 text-white w-16 h-16 rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-4">
                2
              </div>
              <h3 className="text-xl font-bold mb-2">Custom Strategy</h3>
              <p className="text-gray-600">
                We develop a tailored AI implementation plan specific to your industry.
              </p>
            </div>

            <div className="text-center">
              <div className="bg-gradient-to-br from-purple-600 to-blue-600 text-white w-16 h-16 rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-4">
                3
              </div>
              <h3 className="text-xl font-bold mb-2">Implementation</h3>
              <p className="text-gray-600">
                We integrate AI solutions seamlessly into your existing operations.
              </p>
            </div>

            <div className="text-center">
              <div className="bg-gradient-to-br from-purple-600 to-blue-600 text-white w-16 h-16 rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-4">
                4
              </div>
              <h3 className="text-xl font-bold mb-2">Ongoing Support</h3>
              <p className="text-gray-600">
                Continuous optimization and updates to keep you ahead of the curve.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Industries */}
      <section id="industries" className="py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl font-bold text-center mb-4">Industries We Serve</h2>
          <p className="text-gray-600 text-center mb-12 max-w-2xl mx-auto">
            AI solutions tailored to the unique needs of your industry.
          </p>

          <div className="grid md:grid-cols-3 gap-6">
            {[
              { name: 'Restaurants & Hospitality', icon: '🍽️', desc: 'Automate reservations, create menu videos, and engage customers' },
              { name: 'Retail & E-commerce', icon: '🛍️', desc: 'Product videos, customer support, and personalized marketing' },
              { name: 'Professional Services', icon: '💼', desc: 'Lead generation, appointment booking, and brand building' },
              { name: 'Real Estate', icon: '🏠', desc: 'Property videos, virtual tours, and 24/7 client communication' },
              { name: 'Healthcare', icon: '⚕️', desc: 'Appointment scheduling, patient support, and educational content' },
              { name: 'Fitness & Wellness', icon: '💪', desc: 'Class promotions, member engagement, and automated bookings' }
            ].map((industry, idx) => (
              <div key={idx} className="bg-white p-6 rounded-xl shadow-md hover:shadow-xl transition border border-gray-100">
                <div className="text-4xl mb-4">{industry.icon}</div>
                <h3 className="text-xl font-bold mb-2">{industry.name}</h3>
                <p className="text-gray-600">{industry.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section className="py-20 px-4 bg-gradient-to-br from-purple-50 to-blue-50">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl font-bold text-center mb-12">Why Choose AI Solutions?</h2>
          
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="bg-white w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4 shadow-lg">
                <DollarSign className="w-10 h-10 text-green-600" />
              </div>
              <h3 className="text-xl font-bold mb-2">Increase Revenue</h3>
              <p className="text-gray-600">
                Never miss a lead with 24/7 availability and engage more customers with compelling content.
              </p>
            </div>

            <div className="text-center">
              <div className="bg-white w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4 shadow-lg">
                <Zap className="w-10 h-10 text-yellow-600" />
              </div>
              <h3 className="text-xl font-bold mb-2">Save Time</h3>
              <p className="text-gray-600">
                Automate repetitive tasks and create content 10x faster than traditional methods.
              </p>
            </div>

            <div className="text-center">
              <div className="bg-white w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4 shadow-lg">
                <Users className="w-10 h-10 text-blue-600" />
              </div>
              <h3 className="text-xl font-bold mb-2">Stay Competitive</h3>
              <p className="text-gray-600">
                Keep ahead of competitors with cutting-edge AI tools and industry insights.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Case Studies */}
      <section id="case-studies" className="py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl font-bold text-center mb-4">Proven Results</h2>
          <p className="text-gray-600 text-center mb-12 max-w-2xl mx-auto">
            Real outcomes from local businesses using our AI implementations.
          </p>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-white p-8 rounded-xl shadow-lg border border-gray-100">
              <div className="flex items-center gap-3 mb-4">
                <ShieldCheck className="w-6 h-6 text-emerald-600" />
                <h3 className="text-xl font-bold">UrbanFit Gym</h3>
              </div>
              <p className="text-gray-600 mb-4">AI Phone Assistant captured missed calls and booked classes automatically.</p>
              <div className="grid grid-cols-2 gap-4 text-center">
                <div>
                  <div className="text-3xl font-extrabold text-gray-900">+38%</div>
                  <div className="text-xs text-gray-500">Membership sign-ups</div>
                </div>
                <div>
                  <div className="text-3xl font-extrabold text-gray-900">24/7</div>
                  <div className="text-xs text-gray-500">Phone coverage</div>
                </div>
              </div>
            </div>
            <div className="bg-white p-8 rounded-xl shadow-lg border border-gray-100">
              <div className="flex items-center gap-3 mb-4">
                <Video className="w-6 h-6 text-purple-600" />
                <h3 className="text-xl font-bold">Bloom Dental</h3>
              </div>
              <p className="text-gray-600 mb-4">Sora/Veo video ads increased bookings and brand awareness.</p>
              <div className="grid grid-cols-2 gap-4 text-center">
                <div>
                  <div className="text-3xl font-extrabold text-gray-900">+4.5x</div>
                  <div className="text-xs text-gray-500">Ad ROAS</div>
                </div>
                <div>
                  <div className="text-3xl font-extrabold text-gray-900">-62%</div>
                  <div className="text-xs text-gray-500">Production cost</div>
                </div>
              </div>
            </div>
            <div className="bg-white p-8 rounded-xl shadow-lg border border-gray-100">
              <div className="flex items-center gap-3 mb-4">
                <TrendingUp className="w-6 h-6 text-blue-600" />
                <h3 className="text-xl font-bold">Cafe Aurora</h3>
              </div>
              <p className="text-gray-600 mb-4">Industry strategy improved retention and upsells.</p>
              <div className="grid grid-cols-2 gap-4 text-center">
                <div>
                  <div className="text-3xl font-extrabold text-gray-900">+22%</div>
                  <div className="text-xs text-gray-500">Repeat visits</div>
                </div>
                <div>
                  <div className="text-3xl font-extrabold text-gray-900">+31%</div>
                  <div className="text-xs text-gray-500">Avg. order value</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section id="testimonials" className="py-20 px-4 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl font-bold text-center mb-4">What Clients Say</h2>
          <p className="text-gray-600 text-center mb-12 max-w-2xl mx-auto">
            We focus on ROI and practical outcomes, not hype.
          </p>
          <div className="grid md:grid-cols-3 gap-8">
            {[{
              name: 'Amelia R.', role: 'Owner, Cafe Aurora', quote: 'Our AI phone assistant books reservations while we sleep. Revenue is up and missed calls are gone.'
            }, {
              name: 'Marcus P.', role: 'Director, UrbanFit Gym', quote: 'The video campaigns look studio-grade. Sign-ups jumped almost overnight.'
            }, {
              name: 'Dr. Bloom', role: 'Founder, Bloom Dental', quote: 'They made AI simple. Clear strategy, fast delivery, measurable results.'
            }].map((t, i) => (
              <div key={i} className="bg-white p-8 rounded-xl shadow-md border border-gray-100">
                <div className="flex text-yellow-500 mb-4" aria-label="rating">
                  {[0,1,2,3,4].map((s) => (<Star key={s} className="w-5 h-5 fill-current" />))}
                </div>
                <p className="text-gray-700 mb-6">“{t.quote}”</p>
                <div className="text-sm text-gray-600 font-semibold">{t.name}</div>
                <div className="text-xs text-gray-500">{t.role}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section id="pricing" className="py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl font-bold text-center mb-4">Simple, Transparent Pricing</h2>
          <p className="text-gray-600 text-center mb-12 max-w-2xl mx-auto">
            Start with a free consultation. We’ll tailor packages to your goals and budget.
          </p>
          <div className="grid md:grid-cols-3 gap-8">
            {/* Starter */}
            <div className="bg-white rounded-2xl border border-gray-200 p-8 shadow-sm">
              <div className="text-sm font-semibold text-purple-600 mb-2">Starter</div>
              <div className="text-4xl font-extrabold mb-1">$1,499</div>
              <div className="text-sm text-gray-500 mb-6">one-time setup</div>
              <ul className="space-y-3 mb-8 text-gray-700">
                <li className="flex items-start"><CheckCircle className="w-5 h-5 text-green-500 mr-2 mt-0.5" />AI phone assistant setup (Retell AI)</li>
                <li className="flex items-start"><CheckCircle className="w-5 h-5 text-green-500 mr-2 mt-0.5" />2 promo videos (Sora/Veo)</li>
                <li className="flex items-start"><CheckCircle className="w-5 h-5 text-green-500 mr-2 mt-0.5" />Basic branding kit</li>
              </ul>
              <a href="#contact" className="w-full inline-flex items-center justify-center bg-gradient-to-r from-purple-600 to-blue-600 text-white px-6 py-3 rounded-lg font-semibold">
                Get Started
              </a>
            </div>
            {/* Growth */}
            <div className="bg-gradient-to-b from-purple-600 to-blue-600 text-white rounded-2xl p-8 shadow-xl border border-transparent relative overflow-hidden">
              <div className="absolute top-4 right-4 text-xs bg-white/20 rounded-full px-3 py-1 font-semibold">Most Popular</div>
              <div className="text-sm font-semibold text-white/90 mb-2">Growth</div>
              <div className="text-4xl font-extrabold mb-1">$2,999</div>
              <div className="text-sm text-white/80 mb-6">setup + first month</div>
              <ul className="space-y-3 mb-8">
                <li className="flex items-start"><CheckCircle className="w-5 h-5 text-white mr-2 mt-0.5" />AI phone assistant + CRM integration</li>
                <li className="flex items-start"><CheckCircle className="w-5 h-5 text-white mr-2 mt-0.5" />4 studio-grade videos (Sora/Veo)</li>
                <li className="flex items-start"><CheckCircle className="w-5 h-5 text-white mr-2 mt-0.5" />Advanced branding system</li>
                <li className="flex items-start"><CheckCircle className="w-5 h-5 text-white mr-2 mt-0.5" />Monthly strategy session</li>
              </ul>
              <a href="#contact" className="w-full inline-flex items-center justify-center bg-white text-purple-700 px-6 py-3 rounded-lg font-semibold">
                Book Consultation
              </a>
            </div>
            {/* Pro */}
            <div className="bg-white rounded-2xl border border-gray-200 p-8 shadow-sm">
              <div className="text-sm font-semibold text-purple-600 mb-2">Pro</div>
              <div className="text-4xl font-extrabold mb-1">Custom</div>
              <div className="text-sm text-gray-500 mb-6">bespoke engagement</div>
              <ul className="space-y-3 mb-8 text-gray-700">
                <li className="flex items-start"><CheckCircle className="w-5 h-5 text-green-500 mr-2 mt-0.5" />End-to-end AI transformation</li>
                <li className="flex items-start"><CheckCircle className="w-5 h-5 text-green-500 mr-2 mt-0.5" />Dedicated strategist & support</li>
                <li className="flex items-start"><CheckCircle className="w-5 h-5 text-green-500 mr-2 mt-0.5" />On-site team training</li>
              </ul>
              <a href="#contact" className="w-full inline-flex items-center justify-center bg-gradient-to-r from-purple-600 to-blue-600 text-white px-6 py-3 rounded-lg font-semibold">
                Talk to an Expert
              </a>
            </div>
          </div>
          <div className="text-center text-gray-500 mt-6 flex items-center justify-center gap-2">
            <Calendar className="w-4 h-4" /> Schedule your free discovery call today.
          </div>
        </div>
      </section>

      {/* Contact Form */}
      <section id="contact" className="py-20 px-4">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-4xl font-bold text-center mb-4">Ready to Transform Your Business?</h2>
          <p className="text-gray-600 text-center mb-12">
            Schedule a free consultation to discover how AI can revolutionize your operations.
          </p>

          <div className="bg-white p-8 rounded-xl shadow-xl border border-gray-100">
            {formSubmitted ? (
              <div className="text-center py-8">
                <CheckCircle className="w-16 h-16 text-green-500 mx-auto mb-4" />
                <h3 className="text-2xl font-bold text-gray-900 mb-2">Thank You!</h3>
                <p className="text-gray-600">We'll be in touch within 24 hours to schedule your consultation.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit}>
                <div className="grid md:grid-cols-2 gap-6 mb-6">
                  <div>
                    <label className="block text-gray-700 font-semibold mb-2">Name *</label>
                    <input
                      type="text"
                      name="name"
                      required
                      value={formData.name}
                      onChange={handleChange}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-600 focus:border-transparent"
                      placeholder="John Doe"
                    />
                  </div>
                  <div>
                    <label className="block text-gray-700 font-semibold mb-2">Email *</label>
                    <input
                      type="email"
                      name="email"
                      required
                      value={formData.email}
                      onChange={handleChange}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-600 focus:border-transparent"
                      placeholder="john@example.com"
                    />
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-6 mb-6">
                  <div>
                    <label className="block text-gray-700 font-semibold mb-2">Business Name *</label>
                    <input
                      type="text"
                      name="business"
                      required
                      value={formData.business}
                      onChange={handleChange}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-600 focus:border-transparent"
                      placeholder="Your Business"
                    />
                  </div>
                  <div>
                    <label className="block text-gray-700 font-semibold mb-2">Industry *</label>
                    <select
                      name="industry"
                      required
                      value={formData.industry}
                      onChange={handleChange}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-600 focus:border-transparent"
                    >
                      <option value="">Select Industry</option>
                      <option value="restaurant">Restaurant & Hospitality</option>
                      <option value="retail">Retail & E-commerce</option>
                      <option value="professional">Professional Services</option>
                      <option value="realestate">Real Estate</option>
                      <option value="healthcare">Healthcare</option>
                      <option value="fitness">Fitness & Wellness</option>
                      <option value="other">Other</option>
                    </select>
                  </div>
                </div>

                <div className="mb-6">
                  <label className="block text-gray-700 font-semibold mb-2">Tell us about your needs</label>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    rows="4"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-600 focus:border-transparent"
                    placeholder="What challenges are you facing? What are your goals?"
                  ></textarea>
                </div>

                <button
                  type="submit"
                  className="w-full bg-gradient-to-r from-purple-600 to-blue-600 text-white py-4 rounded-lg text-lg font-semibold hover:shadow-xl transition"
                >
                  Book Free Consultation
                </button>
              </form>
            )}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div>
              <div className="flex items-center space-x-2 mb-4">
                <Sparkles className="w-8 h-8 text-purple-400" />
                <span className="text-xl font-bold">AI Business Solutions</span>
              </div>
              <p className="text-gray-400">
                Transforming local businesses with cutting-edge AI technology.
              </p>
            </div>

            <div>
              <h4 className="font-bold mb-4">Services</h4>
              <ul className="space-y-2 text-gray-400">
                <li>AI Video Marketing</li>
                <li>AI Branding</li>
                <li>Phone Assistants</li>
                <li>Industry Strategy</li>
              </ul>
            </div>

            <div>
              <h4 className="font-bold mb-4">Industries</h4>
              <ul className="space-y-2 text-gray-400">
                <li>Restaurants</li>
                <li>Retail</li>
                <li>Professional Services</li>
                <li>Real Estate</li>
              </ul>
            </div>

            <div>
              <h4 className="font-bold mb-4">Contact</h4>
              <ul className="space-y-2 text-gray-400">
                <li>info@aibusinesssolutions.com</li>
                <li>(555) 123-4567</li>
                <li>
                  <a href="#contact" className="text-purple-400 hover:text-purple-300">
                    Book a Consultation
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="flex items-center justify-center gap-6 text-gray-400 mb-6">
            <a href="#" className="hover:text-white">LinkedIn</a>
            <a href="#" className="hover:text-white">YouTube</a>
            <a href="#" className="hover:text-white">X (Twitter)</a>
          </div>

          <div className="border-t border-gray-800 pt-8 text-center text-gray-400">
            <p>&copy; 2025 AI Business Solutions. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}