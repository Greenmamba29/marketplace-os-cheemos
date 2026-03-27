import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { 
  Beaker, 
  Search, 
  Shield, 
  TrendingUp, 
  Zap, 
  Globe, 
  FileCheck,
  ArrowRight,
  ChevronRight,
  Activity,
  BarChart3,
  Users,
  Package
} from 'lucide-react';
import { motion } from 'framer-motion';
import CASSearch from '@/components/CASSearch';
import { useMarketOverview } from '@/hooks';

// Animated counter component
function AnimatedCounter({ end, duration = 2, suffix = '' }: { end: number; duration?: number; suffix?: string }) {
  const [count, setCount] = useState(0);
  
  useEffect(() => {
    let startTime: number;
    let animationFrame: number;
    
    const animate = (timestamp: number) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / (duration * 1000), 1);
      setCount(Math.floor(progress * end));
      
      if (progress < 1) {
        animationFrame = requestAnimationFrame(animate);
      }
    };
    
    animationFrame = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(animationFrame);
  }, [end, duration]);
  
  return <span>{count.toLocaleString()}{suffix}</span>;
}

// Live market data ticker
function MarketTicker() {
  const { data: overview } = useMarketOverview();
  
  return (
    <div className="bg-surface-50 border-y border-surface-200 overflow-hidden">
      <div className="flex items-center gap-8 py-3 animate-marquee whitespace-nowrap">
        <span className="flex items-center gap-2 text-sm">
          <Activity className="w-4 h-4 text-primary" />
          <span className="text-surface-400">Chemicals Tracked:</span>
          <span className="font-mono text-white">{overview?.total_chemicals_tracked.toLocaleString() || '12,400+'}</span>
        </span>
        <span className="flex items-center gap-2 text-sm">
          <TrendingUp className="w-4 h-4 text-accent-success" />
          <span className="text-surface-400">24h Avg Change:</span>
          <span className={`font-mono ${(overview?.avg_price_change_24h || 0) >= 0 ? 'text-accent-success' : 'text-accent-error'}`}>
            {(overview?.avg_price_change_24h || 0) >= 0 ? '+' : ''}{overview?.avg_price_change_24h.toFixed(2) || '+0.00'}%
          </span>
        </span>
        <span className="flex items-center gap-2 text-sm">
          <Package className="w-4 h-4 text-primary" />
          <span className="text-surface-400">Active RFQs:</span>
          <span className="font-mono text-white">{overview?.active_rfqs.toLocaleString() || '0'}</span>
        </span>
        <span className="flex items-center gap-2 text-sm">
          <BarChart3 className="w-4 h-4 text-primary" />
          <span className="text-surface-400">Market Sentiment:</span>
          <span className={`font-mono capitalize ${
            overview?.market_sentiment === 'bullish' ? 'text-accent-success' : 
            overview?.market_sentiment === 'bearish' ? 'text-accent-error' : 'text-accent-info'
          }`}>
            {overview?.market_sentiment || 'Neutral'}
          </span>
        </span>
      </div>
    </div>
  );
}

// Feature card component
function FeatureCard({ icon: Icon, title, description, href }: { icon: typeof Beaker; title: string; description: string; href: string }) {
  return (
    <Link 
      to={href}
      className="group p-6 bg-surface-50 border border-surface-200 rounded-xl hover:border-primary/50 transition-all duration-300 card-hover"
    >
      <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
        <Icon className="w-6 h-6 text-primary" />
      </div>
      <h3 className="text-lg font-medium text-white mb-2 group-hover:text-primary transition-colors">{title}</h3>
      <p className="text-sm text-surface-400 mb-4">{description}</p>
      <span className="inline-flex items-center gap-1 text-sm text-primary group-hover:gap-2 transition-all">
        Learn more <ChevronRight className="w-4 h-4" />
      </span>
    </Link>
  );
}

// Stats section
function StatsSection() {
  const stats = [
    { value: 12400, suffix: '+', label: 'CAS Numbers', icon: Beaker },
    { value: 850, suffix: '+', label: 'Verified Suppliers', icon: Users },
    { value: 45000, suffix: '+', label: 'Monthly RFQs', icon: Package },
    { value: 99.9, suffix: '%', label: 'Compliance Accuracy', icon: Shield },
  ];
  
  return (
    <section className="py-20 bg-surface">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {stats.map((stat, i) => {
            const Icon = stat.icon;
            return (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="text-center"
              >
                <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center mx-auto mb-4">
                  <Icon className="w-6 h-6 text-primary" />
                </div>
                <p className="text-3xl md:text-4xl font-display font-bold text-white mb-1">
                  <AnimatedCounter end={stat.value} suffix={stat.suffix} />
                </p>
                <p className="text-sm text-surface-400">{stat.label}</p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default function Landing() {
  return (
    <div className="min-h-screen bg-surface">
      {/* Hero Section */}
      <section className="relative pt-20 pb-32 overflow-hidden">
        {/* Background gradient */}
        <div className="absolute inset-0 bg-gradient-to-b from-primary/5 to-transparent pointer-events-none" />
        
        {/* Animated background elements */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/5 rounded-full blur-3xl animate-pulse-slow" />
          <div className="absolute bottom-1/4 right-1/4 w-64 h-64 bg-primary/3 rounded-full blur-3xl animate-pulse-slow" style={{ animationDelay: '1s' }} />
        </div>
        
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto">
            {/* Badge */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="inline-flex items-center gap-2 px-4 py-2 bg-primary/10 border border-primary/30 rounded-full mb-8"
            >
              <Zap className="w-4 h-4 text-primary" />
              <span className="text-sm text-primary font-medium">Now with ACCIO Work™ Autonomous Sourcing</span>
            </motion.div>
            
            {/* Headline */}
            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="text-4xl md:text-6xl font-display font-bold text-white mb-6 leading-tight"
            >
              Source Specialty Chemicals
              <span className="text-primary"> with Confidence</span>
            </motion.h1>
            
            {/* Subheadline */}
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="text-lg md:text-xl text-surface-400 mb-10"
            >
              The world's largest CAS directory with AI-powered compliance verification, 
              live market intelligence, and automated RFQ management.
            </motion.p>
            
            {/* Search */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="max-w-2xl mx-auto mb-10"
            >
              <CASSearch autoFocus />
            </motion.div>
            
            {/* CTA Buttons */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="flex flex-col sm:flex-row items-center justify-center gap-4"
            >
              <Link 
                to="/cas"
                className="w-full sm:w-auto px-8 py-4 bg-primary text-white font-medium rounded-xl hover:bg-primary-600 transition-colors flex items-center justify-center gap-2"
              >
                <Search className="w-5 h-5" />
                Browse CAS Directory
              </Link>
              <Link 
                to="/register"
                className="w-full sm:w-auto px-8 py-4 bg-surface-100 text-white font-medium rounded-xl hover:bg-surface-200 border border-surface-200 transition-colors flex items-center justify-center gap-2"
              >
                <ArrowRight className="w-5 h-5" />
                Start Sourcing
              </Link>
            </motion.div>
          </div>
        </div>
      </section>
      
      {/* Market Ticker */}
      <MarketTicker />
      
      {/* Stats Section */}
      <StatsSection />
      
      {/* Features Section */}
      <section className="py-20 bg-surface">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-display font-bold text-white mb-4">
              Everything You Need to Source Chemicals
            </h2>
            <p className="text-lg text-surface-400 max-w-2xl mx-auto">
              From CAS lookup to compliance verification, we've built the complete toolkit for chemical procurement.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <FeatureCard 
              icon={Search}
              title="CAS Directory"
              description="Search 12,400+ chemicals by CAS number, name, or application. Complete with molecular data and specifications."
              href="/cas"
            />
            <FeatureCard 
              icon={Shield}
              title="Compliance Verification"
              description="Instant REACH, TSCA, and EPA status checks. AI-generated compliance reports for any chemical."
              href="/compliance"
            />
            <FeatureCard 
              icon={TrendingUp}
              title="Market Intelligence"
              description="Live price indices, supply chain analysis, and market forecasts powered by AI."
              href="/market-intel"
            />
            <FeatureCard 
              icon={Zap}
              title="ACCIO Work™"
              description="Describe what you need in plain English. Our AI finds matching chemicals and sources quotes."
              href="/rfq"
            />
            <FeatureCard 
              icon={FileCheck}
              title="RFQ Management"
              description="Submit once, receive quotes from multiple suppliers. Compare and manage all in one place."
              href="/dashboard"
            />
            <FeatureCard 
              icon={Globe}
              title="Global Supplier Network"
              description="Access verified suppliers from 45+ countries with transparent pricing and lead times."
              href="/cas"
            />
          </div>
        </div>
      </section>
      
      {/* How It Works */}
      <section className="py-20 bg-surface-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-display font-bold text-white mb-4">
              Source Chemicals in 4 Simple Steps
            </h2>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {[
              { step: '01', title: 'Search', description: 'Find chemicals by CAS, name, or describe your application' },
              { step: '02', title: 'Verify', description: 'Check compliance status and download safety documents' },
              { step: '03', title: 'Request', description: 'Submit an RFQ with your quantity and grade requirements' },
              { step: '04', title: 'Compare', description: 'Receive quotes and choose the best supplier' },
            ].map((item, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="relative"
              >
                <div className="text-6xl font-display font-bold text-primary/20 mb-4">{item.step}</div>
                <h3 className="text-xl font-medium text-white mb-2">{item.title}</h3>
                <p className="text-surface-400">{item.description}</p>
                {i < 3 && (
                  <div className="hidden md:block absolute top-8 right-0 w-full h-0.5 bg-gradient-to-r from-primary/30 to-transparent" />
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </section>
      
      {/* CTA Section */}
      <section className="py-20 bg-surface">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-display font-bold text-white mb-6">
            Ready to Transform Your Chemical Sourcing?
          </h2>
          <p className="text-lg text-surface-400 mb-10">
            Join thousands of procurement professionals who trust ChemOS for their specialty chemical needs.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link 
              to="/register"
              className="w-full sm:w-auto px-8 py-4 bg-primary text-white font-medium rounded-xl hover:bg-primary-600 transition-colors"
            >
              Create Free Account
            </Link>
            <Link 
              to="/cas"
              className="w-full sm:w-auto px-8 py-4 text-white font-medium hover:text-primary transition-colors"
            >
              Browse Directory →
            </Link>
          </div>
        </div>
      </section>
      
      {/* Footer */}
      <footer className="bg-surface-50 border-t border-surface-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
                  <Beaker className="w-5 h-5 text-white" />
                </div>
                <span className="font-display font-bold text-xl text-white">ChemOS</span>
              </div>
              <p className="text-sm text-surface-400">
                Global specialty chemicals marketplace with AI-powered compliance and market intelligence.
              </p>
            </div>
            <div>
              <h4 className="font-medium text-white mb-4">Platform</h4>
              <ul className="space-y-2 text-sm text-surface-400">
                <li><Link to="/cas" className="hover:text-primary">CAS Directory</Link></li>
                <li><Link to="/market-intel" className="hover:text-primary">Market Intelligence</Link></li>
                <li><Link to="/rfq" className="hover:text-primary">Submit RFQ</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="font-medium text-white mb-4">Resources</h4>
              <ul className="space-y-2 text-sm text-surface-400">
                <li><Link to="/compliance" className="hover:text-primary">Compliance Reports</Link></li>
                <li><a href="#" className="hover:text-primary">API Documentation</a></li>
                <li><a href="#" className="hover:text-primary">Help Center</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-medium text-white mb-4">Legal</h4>
              <ul className="space-y-2 text-sm text-surface-400">
                <li><a href="#" className="hover:text-primary">Privacy Policy</a></li>
                <li><a href="#" className="hover:text-primary">Terms of Service</a></li>
                <li><a href="#" className="hover:text-primary">Cookie Policy</a></li>
              </ul>
            </div>
          </div>
          <div className="mt-8 pt-8 border-t border-surface-200 text-center text-sm text-surface-400">
            © {new Date().getFullYear()} ChemOS. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  );
}
