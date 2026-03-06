import React, { useState } from 'react';
import { Search, Scale, Shield, Users, FileText, MessageSquare, BadgeCheck, Heart, ChevronRight, Star, CheckCircle, MapPin, Briefcase, Clock, Award, Menu, X, ArrowRight, TrendingUp, Lock, Zap, BarChart3, Globe } from 'lucide-react';

const LexBridgeApp = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [selectedCaseType, setSelectedCaseType] = useState('');
  const [selectedLocation, setSelectedLocation] = useState('');
  const [searchQuery, setSearchQuery] = useState('');

  const caseTypes = [
    { id: 'criminal', name: 'Criminal Defense', icon: Shield, color: 'from-red-500 to-red-600', count: '450+' },
    { id: 'civil', name: 'Civil Litigation', icon: Scale, color: 'from-blue-500 to-blue-600', count: '680+' },
    { id: 'family', name: 'Family Law', icon: Heart, color: 'from-pink-500 to-pink-600', count: '320+' },
    { id: 'corporate', name: 'Corporate Law', icon: Briefcase, color: 'from-purple-500 to-purple-600', count: '890+' },
    { id: 'land', name: 'Property & Land', icon: FileText, color: 'from-green-500 to-green-600', count: '540+' },
    { id: 'immigration', name: 'Immigration', icon: Globe, color: 'from-cyan-500 to-cyan-600', count: '270+' },
  ];

  const featuredLawyers = [
    {
      id: 1,
      name: 'Adebayo Okonkwo',
      title: 'SAN',
      specialization: 'Criminal Defense & Constitutional Law',
      experience: 15,
      rating: 4.9,
      reviews: 127,
      location: 'Lagos',
      state: 'Nigeria',
      responseTime: '< 2 hours',
      consultationFee: 25000,
      verified: true,
      cases: 340,
      successRate: 94,
      languages: ['English', 'Yoruba', 'Igbo'],
      availability: 'Available',
      image: '👨🏿‍⚖️'
    },
    {
      id: 2,
      name: 'Chioma Nwankwo',
      title: 'LLB, BL',
      specialization: 'Family Law & Child Custody',
      experience: 12,
      rating: 4.8,
      reviews: 89,
      location: 'Abuja',
      state: 'FCT',
      responseTime: '< 3 hours',
      consultationFee: 20000,
      verified: true,
      cases: 256,
      successRate: 91,
      languages: ['English', 'Igbo'],
      availability: 'Available',
      image: '👩🏿‍⚖️'
    },
    {
      id: 3,
      name: 'Ibrahim Yusuf',
      title: 'SAN',
      specialization: 'Corporate & Commercial Law',
      experience: 18,
      rating: 5.0,
      reviews: 203,
      location: 'Lagos',
      state: 'Nigeria',
      responseTime: '< 1 hour',
      consultationFee: 50000,
      verified: true,
      cases: 487,
      successRate: 97,
      languages: ['English', 'Hausa'],
      availability: 'Busy',
      image: '👨🏿‍💼'
    },
  ];

  const stats = [
    { label: 'Verified Lawyers', value: '2,500+', icon: BadgeCheck, change: '+12%', trend: 'up' },
    { label: 'Cases Resolved', value: '45,000+', icon: Scale, change: '+28%', trend: 'up' },
    { label: 'Client Satisfaction', value: '98%', icon: Star, change: '+3%', trend: 'up' },
    { label: 'Avg Response Time', value: '< 2hrs', icon: Clock, change: '-15%', trend: 'down' },
  ];

  const trustIndicators = [
    { icon: BadgeCheck, title: 'NBA Verified', description: 'All lawyers verified by Nigerian Bar Association' },
    { icon: Lock, title: 'Secure Escrow', description: 'Your funds protected until case milestones are met' },
    { icon: Shield, title: 'Confidential', description: 'End-to-end encrypted communication and documents' },
    { icon: BarChart3, title: 'Transparent Pricing', description: 'Clear fee structure with no hidden charges' },
  ];

  const HomePage = () => (
    <div className="space-y-20">
      {/* Hero Section - More Professional */}
      <section className="relative bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-white rounded-2xl overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-blue-600/10 to-purple-600/10"></div>
        <div className="absolute inset-0" style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.03'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
        }}></div>
        
        <div className="relative z-10 px-6 sm:px-12 lg:px-16 py-16 lg:py-24">
          <div className="max-w-4xl">
            <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm border border-white/20 rounded-full px-4 py-2 mb-6">
              <BadgeCheck className="w-4 h-4 text-blue-300" />
              <span className="text-sm text-blue-100">Trusted by 100,000+ Nigerians</span>
            </div>
            
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-6 leading-tight">
              Nigeria's Digital Gateway<br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-cyan-400 to-blue-300">
                to Legal Excellence
              </span>
            </h1>
            
            <p className="text-lg sm:text-xl text-slate-300 mb-10 max-w-2xl leading-relaxed">
              Connect with verified legal professionals. Secure, transparent, and affordable representation across Nigeria.
            </p>

            {/* Enhanced Search Bar */}
            <div className="bg-white rounded-2xl p-2 shadow-2xl">
              <div className="flex flex-col lg:flex-row gap-2">
                <div className="flex-1 flex items-center gap-3 px-5 py-4 bg-slate-50 rounded-xl border border-slate-200 focus-within:border-blue-500 focus-within:ring-2 focus-within:ring-blue-500/20 transition-all">
                  <Search className="w-5 h-5 text-slate-400 flex-shrink-0" />
                  <input 
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Describe your legal issue..."
                    className="flex-1 bg-transparent outline-none text-slate-900 placeholder-slate-500 text-base"
                  />
                </div>
                
                <select 
                  value={selectedLocation}
                  onChange={(e) => setSelectedLocation(e.target.value)}
                  className="px-5 py-4 bg-slate-50 rounded-xl text-slate-700 border border-slate-200 outline-none cursor-pointer hover:border-slate-300 transition-colors font-medium"
                >
                  <option value="">All Locations</option>
                  <option value="lagos">Lagos</option>
                  <option value="abuja">Abuja</option>
                  <option value="ph">Port Harcourt</option>
                  <option value="kano">Kano</option>
                  <option value="ibadan">Ibadan</option>
                  <option value="benin">Benin City</option>
                </select>
                
                <button className="bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white px-8 py-4 rounded-xl font-semibold transition-all hover:shadow-xl hover:scale-[1.02] flex items-center gap-2 justify-center">
                  Find Legal Help
                  <ArrowRight className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* Quick Links */}
            <div className="mt-6 flex flex-wrap gap-3">
              <span className="text-sm text-slate-400">Popular searches:</span>
              {['Divorce', 'Land Dispute', 'Criminal Defense', 'Business Registration'].map((term) => (
                <button key={term} className="text-sm text-blue-300 hover:text-blue-200 underline underline-offset-4 transition-colors">
                  {term}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Stats - More Professional Layout */}
      <section className="grid grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6">
        {stats.map((stat, idx) => {
          const Icon = stat.icon;
          return (
            <div key={idx} className="bg-white rounded-xl p-6 border border-slate-200 hover:border-blue-300 hover:shadow-lg transition-all group">
              <div className="flex items-start justify-between mb-4">
                <div className="w-12 h-12 bg-gradient-to-br from-blue-50 to-blue-100 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform">
                  <Icon className="w-6 h-6 text-blue-600" />
                </div>
                {stat.change && (
                  <div className={`flex items-center gap-1 text-xs font-medium px-2 py-1 rounded-full ${
                    stat.trend === 'up' ? 'bg-green-50 text-green-700' : 'bg-blue-50 text-blue-700'
                  }`}>
                    <TrendingUp className="w-3 h-3" />
                    {stat.change}
                  </div>
                )}
              </div>
              <div className="text-3xl font-bold text-slate-900 mb-1">{stat.value}</div>
              <div className="text-sm text-slate-600 font-medium">{stat.label}</div>
            </div>
          );
        })}
      </section>

      {/* Trust Indicators - New Section */}
      <section className="bg-gradient-to-br from-slate-50 to-blue-50/30 rounded-2xl p-8 lg:p-12 border border-slate-200">
        <div className="text-center mb-10">
          <h2 className="text-3xl font-bold text-slate-900 mb-3">Why Choose LexBridge</h2>
          <p className="text-slate-600 max-w-2xl mx-auto">Built on trust, security, and transparency</p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {trustIndicators.map((indicator, idx) => {
            const Icon = indicator.icon;
            return (
              <div key={idx} className="bg-white rounded-xl p-6 border border-slate-200 hover:shadow-md transition-all">
                <div className="w-12 h-12 bg-blue-600 rounded-xl flex items-center justify-center mb-4">
                  <Icon className="w-6 h-6 text-white" />
                </div>
                <h3 className="font-bold text-slate-900 mb-2">{indicator.title}</h3>
                <p className="text-sm text-slate-600 leading-relaxed">{indicator.description}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Practice Areas - Enhanced */}
      <section>
        <div className="text-center mb-10">
          <h2 className="text-3xl font-bold text-slate-900 mb-3">Legal Practice Areas</h2>
          <p className="text-slate-600">Expert representation across all major legal disciplines</p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {caseTypes.map((type) => {
            const Icon = type.icon;
            return (
              <button
                key={type.id}
                onClick={() => setSelectedCaseType(type.id)}
                className={`p-6 rounded-xl border-2 transition-all text-left hover:shadow-lg group ${
                  selectedCaseType === type.id
                    ? 'border-blue-500 bg-blue-50 shadow-md'
                    : 'border-slate-200 bg-white hover:border-blue-300'
                }`}
              >
                <div className="flex items-start justify-between mb-4">
                  <div className={`w-14 h-14 rounded-xl flex items-center justify-center bg-gradient-to-br ${type.color} group-hover:scale-110 transition-transform`}>
                    <Icon className="w-7 h-7 text-white" />
                  </div>
                  <div className="text-xs font-semibold text-slate-500 bg-slate-100 px-3 py-1 rounded-full">
                    {type.count}
                  </div>
                </div>
                <h3 className="font-bold text-slate-900 mb-1 text-lg">{type.name}</h3>
                <p className="text-sm text-slate-600 flex items-center gap-1">
                  Find specialists
                  <ArrowRight className="w-4 h-4" />
                </p>
              </button>
            );
          })}
        </div>
      </section>

      {/* Featured Lawyers - Enhanced Cards */}
      <section>
        <div className="flex items-end justify-between mb-8">
          <div>
            <h2 className="text-3xl font-bold text-slate-900 mb-2">Top Rated Lawyers</h2>
            <p className="text-slate-600">Verified professionals with proven track records</p>
          </div>
          <button className="text-blue-600 font-semibold hover:text-blue-700 flex items-center gap-2 group">
            View All Lawyers
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {featuredLawyers.map((lawyer) => (
            <div key={lawyer.id} className="bg-white rounded-xl border border-slate-200 overflow-hidden hover:shadow-xl hover:border-blue-300 transition-all group">
              <div className="p-6">
                {/* Header */}
                <div className="flex items-start justify-between mb-5">
                  <div className="flex items-start gap-3">
                    <div className="text-5xl">{lawyer.image}</div>
                    <div>
                      <h3 className="text-xl font-bold text-slate-900 mb-0.5">{lawyer.name}</h3>
                      <p className="text-sm text-blue-600 font-semibold">{lawyer.title}</p>
                    </div>
                  </div>
                  {lawyer.verified && (
                    <div className="flex items-center gap-1 bg-green-50 px-2.5 py-1 rounded-lg border border-green-200">
                      <CheckCircle className="w-4 h-4 text-green-600" />
                      <span className="text-xs font-semibold text-green-700">NBA Verified</span>
                    </div>
                  )}
                </div>

                {/* Specialization */}
                <div className="mb-4">
                  <p className="text-sm text-slate-700 font-medium leading-relaxed">{lawyer.specialization}</p>
                </div>

                {/* Rating & Stats */}
                <div className="flex items-center gap-4 mb-5 pb-5 border-b border-slate-100">
                  <div className="flex items-center gap-1.5">
                    <Star className="w-4 h-4 text-yellow-400 fill-yellow-400" />
                    <span className="font-bold text-slate-900">{lawyer.rating}</span>
                    <span className="text-sm text-slate-600">({lawyer.reviews})</span>
                  </div>
                  <div className="h-4 w-px bg-slate-200"></div>
                  <div className="flex items-center gap-1.5 text-sm">
                    <Award className="w-4 h-4 text-slate-400" />
                    <span className="text-slate-600">{lawyer.cases} cases</span>
                  </div>
                  <div className="h-4 w-px bg-slate-200"></div>
                  <div className="flex items-center gap-1.5 text-sm">
                    <TrendingUp className="w-4 h-4 text-green-500" />
                    <span className="text-slate-600 font-semibold">{lawyer.successRate}%</span>
                  </div>
                </div>

                {/* Details */}
                <div className="space-y-3 mb-5">
                  <div className="flex items-center gap-2.5 text-sm">
                    <MapPin className="w-4 h-4 text-slate-400 flex-shrink-0" />
                    <span className="text-slate-700">{lawyer.location}, {lawyer.state}</span>
                  </div>
                  <div className="flex items-center gap-2.5 text-sm">
                    <Clock className="w-4 h-4 text-slate-400 flex-shrink-0" />
                    <span className="text-slate-700">Responds {lawyer.responseTime}</span>
                    <span className={`ml-auto text-xs font-semibold px-2 py-1 rounded-full ${
                      lawyer.availability === 'Available' 
                        ? 'bg-green-50 text-green-700' 
                        : 'bg-orange-50 text-orange-700'
                    }`}>
                      {lawyer.availability}
                    </span>
                  </div>
                  <div className="flex items-center gap-2.5 text-sm">
                    <Briefcase className="w-4 h-4 text-slate-400 flex-shrink-0" />
                    <span className="text-slate-700">{lawyer.experience} years experience</span>
                  </div>
                </div>

                {/* Languages */}
                <div className="flex flex-wrap gap-2 mb-5">
                  {lawyer.languages.map((lang) => (
                    <span key={lang} className="text-xs bg-slate-100 text-slate-700 px-2.5 py-1 rounded-md font-medium">
                      {lang}
                    </span>
                  ))}
                </div>

                {/* Footer */}
                <div className="pt-5 border-t border-slate-100 flex items-center justify-between">
                  <div>
                    <div className="text-xs text-slate-500 mb-1 font-medium">Consultation Fee</div>
                    <div className="text-2xl font-bold text-slate-900">₦{lawyer.consultationFee.toLocaleString()}</div>
                  </div>
                  <button className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg font-semibold transition-all group-hover:shadow-lg flex items-center gap-2">
                    Book Consultation
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* How It Works - More Professional */}
      <section className="bg-white rounded-2xl p-10 lg:p-14 border border-slate-200">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-slate-900 mb-3">How LexBridge Works</h2>
          <p className="text-slate-600 max-w-2xl mx-auto">Professional legal services in three simple steps</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {[
            {
              num: '01',
              icon: Search,
              title: 'Find & Match',
              description: 'Search by practice area, location, and budget. Our AI matches you with the most suitable verified lawyers.',
              color: 'from-blue-500 to-blue-600'
            },
            {
              num: '02',
              icon: MessageSquare,
              title: 'Consult Securely',
              description: 'Book consultations, share documents, and communicate through our encrypted platform with escrow protection.',
              color: 'from-purple-500 to-purple-600'
            },
            {
              num: '03',
              icon: Shield,
              title: 'Track Progress',
              description: 'Monitor case milestones, manage payments through escrow, and rate your experience upon completion.',
              color: 'from-green-500 to-green-600'
            }
          ].map((step, idx) => {
            const Icon = step.icon;
            return (
              <div key={idx} className="relative">
                {idx < 2 && (
                  <div className="hidden md:block absolute top-16 left-full w-full h-0.5 bg-gradient-to-r from-slate-200 to-transparent -z-10"></div>
                )}
                <div className="text-center">
                  <div className={`w-20 h-20 bg-gradient-to-br ${step.color} rounded-2xl flex items-center justify-center mx-auto mb-5 shadow-lg`}>
                    <Icon className="w-10 h-10 text-white" />
                  </div>
                  <div className="text-sm font-bold text-blue-600 mb-3 tracking-wider">STEP {step.num}</div>
                  <h3 className="text-xl font-bold text-slate-900 mb-3">{step.title}</h3>
                  <p className="text-slate-600 leading-relaxed">{step.description}</p>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* CTA - More Professional */}
      <section className="relative bg-gradient-to-br from-blue-600 via-blue-700 to-blue-800 rounded-2xl overflow-hidden">
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGRlZnM+PHBhdHRlcm4gaWQ9ImdyaWQiIHdpZHRoPSI2MCIgaGVpZ2h0PSI2MCIgcGF0dGVyblVuaXRzPSJ1c2VyU3BhY2VPblVzZSI+PHBhdGggZD0iTSAxMCAwIEwgMCAwIDAgMTAiIGZpbGw9Im5vbmUiIHN0cm9rZT0icmdiYSgyNTUsMjU1LDI1NSwwLjA1KSIgc3Ryb2tlLXdpZHRoPSIxIi8+PC9wYXR0ZXJuPjwvZGVmcz48cmVjdCB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiBmaWxsPSJ1cmwoI2dyaWQpIi8+PC9zdmc+')] opacity-30"></div>
        
        <div className="relative z-10 px-8 py-14 lg:py-20 text-center text-white">
          <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm border border-white/20 rounded-full px-4 py-2 mb-6">
            <Zap className="w-4 h-4 text-yellow-300" />
            <span className="text-sm text-white">Get started in under 5 minutes</span>
          </div>
          
          <h2 className="text-3xl lg:text-4xl font-bold mb-4">Ready to Connect with a Lawyer?</h2>
          <p className="text-xl text-blue-100 mb-10 max-w-2xl mx-auto leading-relaxed">
            Join thousands of Nigerians who have found trusted legal representation through LexBridge
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="bg-white text-blue-600 px-8 py-4 rounded-xl font-semibold hover:bg-blue-50 transition-all flex items-center gap-2 justify-center shadow-xl hover:shadow-2xl hover:scale-105">
              <Search className="w-5 h-5" />
              Find a Lawyer Now
            </button>
            <button className="border-2 border-white text-white px-8 py-4 rounded-xl font-semibold hover:bg-white/10 transition-all backdrop-blur-sm">
              Learn More About Us
            </button>
          </div>
          
          <div className="mt-10 flex items-center justify-center gap-8 text-sm text-blue-100">
            <div className="flex items-center gap-2">
              <CheckCircle className="w-5 h-5" />
              <span>No Hidden Fees</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle className="w-5 h-5" />
              <span>Escrow Protected</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle className="w-5 h-5" />
              <span>24/7 Support</span>
            </div>
          </div>
        </div>
      </section>
    </div>
  );

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Header - More Professional */}
      <header className="bg-white border-b border-slate-200 sticky top-0 z-50 backdrop-blur-lg bg-white/95">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            {/* Logo */}
            <div className="flex items-center gap-3">
              <div className="w-11 h-11 bg-gradient-to-br from-blue-600 to-blue-700 rounded-xl flex items-center justify-center shadow-lg">
                <Scale className="w-6 h-6 text-white" />
              </div>
              <div>
                <span className="text-2xl font-bold text-slate-900">LexBridge</span>
                <div className="text-xs text-slate-500 font-medium -mt-1">Legal Infrastructure</div>
              </div>
            </div>

            {/* Desktop Navigation */}
            <nav className="hidden lg:flex items-center gap-8">
              <button className="text-slate-700 hover:text-blue-600 font-medium transition-colors">
                Find Lawyers
              </button>
              <button className="text-slate-700 hover:text-blue-600 font-medium transition-colors">
                Practice Areas
              </button>
              <button className="text-slate-700 hover:text-blue-600 font-medium transition-colors">
                Legal Aid
              </button>
              <button className="text-slate-700 hover:text-blue-600 font-medium transition-colors">
                For Lawyers
              </button>
              <button className="text-slate-700 hover:text-blue-600 font-medium transition-colors">
                Resources
              </button>
            </nav>

            {/* Actions */}
            <div className="hidden lg:flex items-center gap-4">
              <button className="text-slate-700 hover:text-blue-600 font-semibold transition-colors px-4 py-2">
                Sign In
              </button>
              <button className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2.5 rounded-xl font-semibold transition-all shadow-lg hover:shadow-xl hover:scale-105">
                Get Started
              </button>
            </div>

            {/* Mobile Menu Button */}
            <button 
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-2 hover:bg-slate-100 rounded-lg transition-colors"
            >
              {mobileMenuOpen ? (
                <X className="w-6 h-6 text-slate-700" />
              ) : (
                <Menu className="w-6 h-6 text-slate-700" />
              )}
            </button>
          </div>

          {/* Mobile Menu */}
          {mobileMenuOpen && (
            <div className="lg:hidden py-6 border-t border-slate-200 animate-in slide-in-from-top">
              <nav className="flex flex-col gap-1">
                <button className="text-left text-slate-700 hover:text-blue-600 hover:bg-slate-50 font-medium py-3 px-4 rounded-lg transition-colors">
                  Find Lawyers
                </button>
                <button className="text-left text-slate-700 hover:text-blue-600 hover:bg-slate-50 font-medium py-3 px-4 rounded-lg transition-colors">
                  Practice Areas
                </button>
                <button className="text-left text-slate-700 hover:text-blue-600 hover:bg-slate-50 font-medium py-3 px-4 rounded-lg transition-colors">
                  Legal Aid
                </button>
                <button className="text-left text-slate-700 hover:text-blue-600 hover:bg-slate-50 font-medium py-3 px-4 rounded-lg transition-colors">
                  For Lawyers
                </button>
                <button className="text-left text-slate-700 hover:text-blue-600 hover:bg-slate-50 font-medium py-3 px-4 rounded-lg transition-colors">
                  Resources
                </button>
                <div className="pt-4 mt-4 border-t border-slate-200 flex flex-col gap-3">
                  <button className="text-slate-700 font-semibold py-3 px-4 text-left hover:bg-slate-50 rounded-lg transition-colors">
                    Sign In
                  </button>
                  <button className="bg-blue-600 text-white px-6 py-3 rounded-xl font-semibold hover:bg-blue-700 transition-all shadow-lg">
                    Get Started
                  </button>
                </div>
              </nav>
            </div>
          )}
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <HomePage />
      </main>

      {/* Footer - More Professional */}
      <footer className="bg-slate-900 text-white mt-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 mb-12">
            {/* Brand Column */}
            <div className="lg:col-span-2">
              <div className="flex items-center gap-3 mb-5">
                <div className="w-11 h-11 bg-blue-600 rounded-xl flex items-center justify-center">
                  <Scale className="w-6 h-6 text-white" />
                </div>
                <div>
                  <span className="text-xl font-bold">LexBridge</span>
                  <div className="text-xs text-slate-400 -mt-0.5">Legal Infrastructure</div>
                </div>
              </div>
              <p className="text-slate-400 text-sm leading-relaxed mb-6 max-w-sm">
                Nigeria's premier digital gateway to legal excellence. Connecting clients with verified legal professionals since 2024.
              </p>
              <div className="flex items-center gap-3">
                <a href="#" className="w-10 h-10 bg-slate-800 hover:bg-blue-600 rounded-lg flex items-center justify-center transition-colors">
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/></svg>
                </a>
                <a href="#" className="w-10 h-10 bg-slate-800 hover:bg-blue-600 rounded-lg flex items-center justify-center transition-colors">
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z"/></svg>
                </a>
                <a href="#" className="w-10 h-10 bg-slate-800 hover:bg-blue-600 rounded-lg flex items-center justify-center transition-colors">
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg>
                </a>
                <a href="#" className="w-10 h-10 bg-slate-800 hover:bg-blue-600 rounded-lg flex items-center justify-center transition-colors">
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0112 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z"/></svg>
                </a>
              </div>
            </div>

            {/* Platform Links */}
            <div>
              <h4 className="font-bold text-white mb-4">Platform</h4>
              <div className="space-y-3 text-sm">
                <a href="#" className="block text-slate-400 hover:text-white transition-colors">Find Lawyers</a>
                <a href="#" className="block text-slate-400 hover:text-white transition-colors">Practice Areas</a>
                <a href="#" className="block text-slate-400 hover:text-white transition-colors">How It Works</a>
                <a href="#" className="block text-slate-400 hover:text-white transition-colors">Legal Aid</a>
                <a href="#" className="block text-slate-400 hover:text-white transition-colors">Pricing</a>
              </div>
            </div>

            {/* For Lawyers */}
            <div>
              <h4 className="font-bold text-white mb-4">For Lawyers</h4>
              <div className="space-y-3 text-sm">
                <a href="#" className="block text-slate-400 hover:text-white transition-colors">Join LexBridge</a>
                <a href="#" className="block text-slate-400 hover:text-white transition-colors">Verification Process</a>
                <a href="#" className="block text-slate-400 hover:text-white transition-colors">Resources</a>
                <a href="#" className="block text-slate-400 hover:text-white transition-colors">Success Stories</a>
                <a href="#" className="block text-slate-400 hover:text-white transition-colors">Support</a>
              </div>
            </div>

            {/* Company */}
            <div>
              <h4 className="font-bold text-white mb-4">Company</h4>
              <div className="space-y-3 text-sm">
                <a href="#" className="block text-slate-400 hover:text-white transition-colors">About Us</a>
                <a href="#" className="block text-slate-400 hover:text-white transition-colors">Contact</a>
                <a href="#" className="block text-slate-400 hover:text-white transition-colors">Careers</a>
                <a href="#" className="block text-slate-400 hover:text-white transition-colors">Blog</a>
                <a href="#" className="block text-slate-400 hover:text-white transition-colors">Press Kit</a>
              </div>
            </div>
          </div>

          {/* Bottom Bar */}
          <div className="border-t border-slate-800 pt-8">
            <div className="flex flex-col md:flex-row items-center justify-between gap-4">
              <div className="text-sm text-slate-400">
                © 2024 LexBridge. All rights reserved.
              </div>
              <div className="flex items-center gap-6 text-sm">
                <a href="#" className="text-slate-400 hover:text-white transition-colors">Privacy Policy</a>
                <a href="#" className="text-slate-400 hover:text-white transition-colors">Terms of Service</a>
                <a href="#" className="text-slate-400 hover:text-white transition-colors">Cookie Policy</a>
              </div>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default LexBridgeApp;