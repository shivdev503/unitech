import React, { Suspense, lazy } from 'react';
import { Monitor, Download, Network, Shield, Headphones, GraduationCap, Clock, Award, Users, Zap, Star, ArrowRight } from 'lucide-react';
import { Button } from '../components/ui/button';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '../components/ui/accordion';
import { services, testimonials, whyChooseUs, faqData } from '../mockData';

const Spline = lazy(() => import('@splinetool/react-spline'));

const iconMap = {
  monitor: Monitor,
  download: Download,
  network: Network,
  shield: Shield,
  headphones: Headphones,
  graduationCap: GraduationCap,
  clock: Clock,
  award: Award,
  users: Users,
  zap: Zap
};

const Home = ({ onEnquireClick }) => {
  return (
    <div className="min-h-screen bg-black text-white">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center" style={{ paddingTop: '80px' }}>
        <div className="absolute inset-0 overflow-hidden">
          <div 
            className="absolute inset-0 bg-cover bg-center opacity-20"
            style={{
              backgroundImage: 'url(https://images.unsplash.com/photo-1550751827-4bd374c3f58b?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTY2Nzh8MHwxfHNlYXJjaHwxfHxjeWJlcnNlY3VyaXR5fGVufDB8fHx8MTc2MTk1OTgxOHww&ixlib=rb-4.1.0&q=85)',
            }}
          ></div>
          <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-black/70 to-black"></div>
        </div>

        <div className="relative z-10 w-full">
          <div className="max-w-[1400px] mx-auto px-[7.6923%]">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div>
                <h1 className="text-5xl md:text-6xl font-semibold leading-tight mb-6" style={{ letterSpacing: '-0.62px' }}>
                  Reliable IT & Cybersecurity Solutions for Modern Businesses
                </h1>
                <p className="text-xl text-white/85 leading-relaxed mb-8">
                  Protecting your digital infrastructure with expert support and advanced technology.
                </p>
                <div className="flex flex-wrap gap-4">
                  <Button
                    onClick={() => document.getElementById('services-preview').scrollIntoView({ behavior: 'smooth' })}
                    className="bg-[#00FFD1] text-black hover:bg-[#00FFD1]/10 hover:text-[#00FFD1] font-medium px-8"
                    style={{ borderRadius: '0px', minHeight: '56px', fontSize: '18px' }}
                  >
                    Explore Services
                    <ArrowRight className="ml-2" size={20} />
                  </Button>
                  <Button
                    onClick={onEnquireClick}
                    className="bg-white/10 text-white hover:bg-white hover:text-black font-medium px-8"
                    style={{ borderRadius: '0px', minHeight: '56px', fontSize: '18px' }}
                  >
                    Enquire Now
                  </Button>
                </div>
              </div>

              <div className="hidden lg:flex justify-center items-center">
                <div style={{ width: '700px', height: '700px', overflow: 'visible', position: 'relative' }}>
                  <Suspense fallback={<div className="w-full h-full flex items-center justify-center text-white/50">Loading 3D...</div>}>
                    <Spline scene="https://prod.spline.design/NbVmy6DPLhY-5Lvg/scene.splinecode" />
                  </Suspense>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Preview */}
      <section id="services-preview" className="py-24 px-[7.6923%]">
        <div className="max-w-[1400px] mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-semibold mb-4" style={{ letterSpacing: '-0.02em' }}>
              Our Services
            </h2>
            <p className="text-xl text-white/85">
              Comprehensive IT and cybersecurity solutions tailored for your business
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service) => {
              const IconComponent = iconMap[service.icon];
              return (
                <div
                  key={service.id}
                  className="bg-[#121212] border border-white/25 p-8 transition-all duration-400 hover:-translate-y-2 hover:shadow-lg hover:shadow-cyan-500/20"
                  style={{ borderRadius: '0px' }}
                >
                  <div className="w-16 h-16 flex items-center justify-center bg-[#00FFD1]/10 mb-6">
                    <IconComponent size={32} style={{ color: '#00FFD1' }} />
                  </div>
                  <h3 className="text-2xl font-semibold mb-4">{service.title}</h3>
                  <p className="text-base text-white/85 leading-relaxed">{service.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-24 px-[7.6923%] bg-[#121212]/50">
        <div className="max-w-[1400px] mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-semibold mb-4" style={{ letterSpacing: '-0.02em' }}>
              Why Choose Us
            </h2>
            <p className="text-xl text-white/85">
              Trusted by businesses nationwide for excellence and reliability
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {whyChooseUs.map((item) => {
              const IconComponent = iconMap[item.icon];
              return (
                <div
                  key={item.id}
                  className="text-center p-8 bg-black/50 border border-white/25 transition-all duration-400 hover:border-[#00FFD1]/50"
                  style={{ borderRadius: '0px' }}
                >
                  <div className="w-20 h-20 flex items-center justify-center bg-[#00FFD1]/10 mx-auto mb-6">
                    <IconComponent size={40} style={{ color: '#00FFD1' }} />
                  </div>
                  <h3 className="text-xl font-semibold mb-2">{item.title}</h3>
                  <p className="text-base text-white/85">{item.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 px-[7.6923%]">
        <div className="max-w-[1400px] mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-semibold mb-4" style={{ letterSpacing: '-0.02em' }}>
              Client Testimonials
            </h2>
            <p className="text-xl text-white/85">
              What our clients say about our services
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testimonial) => (
              <div
                key={testimonial.id}
                className="bg-[#121212] border border-white/25 p-8"
                style={{ borderRadius: '0px' }}
              >
                <div className="flex gap-1 mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} size={20} fill="#00FFD1" style={{ color: '#00FFD1' }} />
                  ))}
                </div>
                <p className="text-base text-white/85 leading-relaxed mb-6">
                  "{testimonial.text}"
                </p>
                <div className="flex items-center gap-4">
                  <img
                    src={testimonial.image}
                    alt={testimonial.name}
                    className="w-12 h-12 object-cover"
                    style={{ borderRadius: '0px' }}
                  />
                  <div>
                    <div className="font-semibold">{testimonial.name}</div>
                    <div className="text-sm text-white/70">{testimonial.role}, {testimonial.company}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-24 px-[7.6923%] bg-[#121212]/50">
        <div className="max-w-[900px] mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-semibold mb-4" style={{ letterSpacing: '-0.02em' }}>
              Frequently Asked Questions
            </h2>
            <p className="text-xl text-white/85">
              Find answers to common questions about our services
            </p>
          </div>

          <Accordion type="single" collapsible className="space-y-4">
            {faqData.map((faq) => (
              <AccordionItem
                key={faq.id}
                value={`item-${faq.id}`}
                className="bg-black/50 border border-white/25 px-6"
                style={{ borderRadius: '0px' }}
              >
                <AccordionTrigger className="text-left text-lg font-medium text-white hover:text-[#00FFD1] transition-colors">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="text-base text-white/85 leading-relaxed pt-2">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 px-[7.6923%]">
        <div className="max-w-[1400px] mx-auto">
          <div className="bg-[#121212] border border-white/25 p-16 text-center" style={{ borderRadius: '0px' }}>
            <h2 className="text-4xl md:text-5xl font-semibold mb-6" style={{ letterSpacing: '-0.02em' }}>
              Need Quick IT Help?
            </h2>
            <p className="text-xl text-white/85 mb-8 max-w-[700px] mx-auto">
              Talk to our experts today and get immediate assistance for all your IT and cybersecurity needs.
            </p>
            <Button
              onClick={onEnquireClick}
              className="bg-[#00FFD1] text-black hover:bg-[#00FFD1]/10 hover:text-[#00FFD1] font-medium px-12"
              style={{ borderRadius: '0px', minHeight: '56px', fontSize: '18px' }}
            >
              Enquire Now
              <ArrowRight className="ml-2" size={20} />
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
