import React from 'react';
import { Monitor, Download, Network, Shield, Headphones, GraduationCap, ArrowRight } from 'lucide-react';
import { Button } from '../components/ui/button';
import { services } from '../mockData';

const iconMap = {
  monitor: Monitor,
  download: Download,
  network: Network,
  shield: Shield,
  headphones: Headphones,
  graduationCap: GraduationCap
};

const serviceImages = [
  'https://images.unsplash.com/photo-1614064641938-3bbee52942c7?w=800',
  'https://images.pexels.com/photos/1181354/pexels-photo-1181354.jpeg?w=800',
  'https://images.unsplash.com/photo-1691435828932-911a7801adfb?w=800',
  'https://images.unsplash.com/photo-1614064641938-3bbee52942c7?w=800',
  'https://images.pexels.com/photos/1181354/pexels-photo-1181354.jpeg?w=800',
  'https://images.unsplash.com/photo-1691435828932-911a7801adfb?w=800'
];

const Services = ({ onEnquireClick }) => {
  return (
    <div className="min-h-screen bg-black text-white" style={{ paddingTop: '80px' }}>
      {/* Hero Section */}
      <section className="py-24 px-[7.6923%]">
        <div className="max-w-[1400px] mx-auto">
          <div className="max-w-[900px] mx-auto text-center">
            <h1 className="text-5xl md:text-6xl font-semibold leading-tight mb-6" style={{ letterSpacing: '-0.62px' }}>
              Our Services
            </h1>
            <p className="text-xl text-white/85 leading-relaxed">
              Comprehensive IT and cybersecurity solutions designed to protect, optimize, and scale your business technology infrastructure.
            </p>
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-12 px-[7.6923%]">
        <div className="max-w-[1400px] mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {services.map((service, index) => {
              const IconComponent = iconMap[service.icon];
              return (
                <div
                  key={service.id}
                  className="bg-[#121212] border border-white/25 overflow-hidden transition-all duration-400 hover:-translate-y-2 hover:shadow-lg hover:shadow-cyan-500/20 group"
                  style={{ borderRadius: '0px' }}
                >
                  <div className="relative h-64 overflow-hidden">
                    <img
                      src={serviceImages[index]}
                      alt={service.title}
                      className="w-full h-full object-cover transition-transform duration-400 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent"></div>
                    <div className="absolute bottom-6 left-6">
                      <div className="w-16 h-16 flex items-center justify-center bg-[#00FFD1]">
                        <IconComponent size={32} className="text-black" />
                      </div>
                    </div>
                  </div>
                  <div className="p-8">
                    <h3 className="text-2xl font-semibold mb-4">{service.title}</h3>
                    <p className="text-base text-white/85 leading-relaxed mb-6">{service.description}</p>
                    <Button
                      onClick={onEnquireClick}
                      className="bg-transparent text-[#00FFD1] hover:bg-[#00FFD1] hover:text-black border border-[#00FFD1] font-medium"
                      style={{ borderRadius: '0px', minHeight: '48px' }}
                    >
                      Get Started
                      <ArrowRight className="ml-2" size={18} />
                    </Button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Service Features */}
      <section className="py-24 px-[7.6923%] bg-[#121212]/50">
        <div className="max-w-[1400px] mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-semibold mb-4" style={{ letterSpacing: '-0.02em' }}>
              What's Included
            </h2>
            <p className="text-xl text-white/85">
              Every service package comes with these benefits
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-black/50 border border-white/25 p-8 text-center" style={{ borderRadius: '0px' }}>
              <div className="text-5xl font-bold mb-4" style={{ color: '#00FFD1' }}>24/7</div>
              <h3 className="text-xl font-semibold mb-2">Support Available</h3>
              <p className="text-base text-white/85">Round-the-clock technical assistance whenever you need it</p>
            </div>
            <div className="bg-black/50 border border-white/25 p-8 text-center" style={{ borderRadius: '0px' }}>
              <div className="text-5xl font-bold mb-4" style={{ color: '#00FFD1' }}>15min</div>
              <h3 className="text-xl font-semibold mb-2">Response Time</h3>
              <p className="text-base text-white/85">Fast response to critical issues and emergencies</p>
            </div>
            <div className="bg-black/50 border border-white/25 p-8 text-center" style={{ borderRadius: '0px' }}>
              <div className="text-5xl font-bold mb-4" style={{ color: '#00FFD1' }}>100%</div>
              <h3 className="text-xl font-semibold mb-2">Satisfaction Guarantee</h3>
              <p className="text-base text-white/85">We stand behind our work with full satisfaction guarantee</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 px-[7.6923%]">
        <div className="max-w-[1400px] mx-auto">
          <div className="bg-[#121212] border border-white/25 p-16 text-center" style={{ borderRadius: '0px' }}>
            <h2 className="text-4xl md:text-5xl font-semibold mb-6" style={{ letterSpacing: '-0.02em' }}>
              Ready to Get Started?
            </h2>
            <p className="text-xl text-white/85 mb-8 max-w-[700px] mx-auto">
              Contact us today to discuss how we can help secure and optimize your IT infrastructure.
            </p>
            <Button
              onClick={onEnquireClick}
              className="bg-[#00FFD1] text-black hover:bg-[#00FFD1]/10 hover:text-[#00FFD1] font-medium px-12"
              style={{ borderRadius: '0px', minHeight: '56px', fontSize: '18px' }}
            >
              Request a Consultation
              <ArrowRight className="ml-2" size={20} />
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Services;