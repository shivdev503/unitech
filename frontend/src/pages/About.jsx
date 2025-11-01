import React from 'react';
import { CheckCircle } from 'lucide-react';
import { teamMembers } from '../mockData';

const About = () => {
  const approachSteps = [
    {
      step: 1,
      title: 'Assessment',
      description: 'We analyze your current IT infrastructure and identify vulnerabilities and opportunities for improvement.'
    },
    {
      step: 2,
      title: 'Implementation',
      description: 'Our certified experts deploy customized solutions tailored to your specific business needs.'
    },
    {
      step: 3,
      title: 'Support',
      description: 'We provide ongoing 24/7 monitoring and support to ensure optimal performance and security.'
    },
    {
      step: 4,
      title: 'Growth',
      description: 'We help scale your IT infrastructure as your business grows, ensuring seamless expansion.'
    }
  ];

  return (
    <div className="min-h-screen bg-black text-white" style={{ paddingTop: '80px' }}>
      {/* Hero Section */}
      <section className="py-24 px-[7.6923%]">
        <div className="max-w-[1400px] mx-auto">
          <div className="max-w-[900px] mx-auto text-center">
            <h1 className="text-5xl md:text-6xl font-semibold leading-tight mb-6" style={{ letterSpacing: '-0.62px' }}>
              About SecureTech
            </h1>
            <p className="text-xl text-white/85 leading-relaxed">
              We are a team of dedicated IT professionals and cybersecurity experts committed to protecting businesses from digital threats while optimizing their technology infrastructure.
            </p>
          </div>
        </div>
      </section>

      {/* Company Story */}
      <section className="py-24 px-[7.6923%] bg-[#121212]/50">
        <div className="max-w-[1400px] mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-4xl font-semibold mb-6" style={{ letterSpacing: '-0.02em' }}>
                Our Story
              </h2>
              <div className="space-y-4 text-lg text-white/85 leading-relaxed">
                <p>
                  Founded in 2015, SecureTech emerged from a vision to provide businesses with enterprise-grade IT security and support without the enterprise price tag. We recognized that small and medium-sized businesses faced the same cyber threats as large corporations but lacked the resources to defend themselves effectively.
                </p>
                <p>
                  Today, we serve over 500 businesses nationwide, providing comprehensive IT solutions that range from basic hardware maintenance to advanced cybersecurity consulting. Our team of certified professionals brings decades of combined experience in network security, cloud infrastructure, and IT operations.
                </p>
                <p>
                  We believe that every business deserves access to reliable, professional IT support that helps them focus on growth rather than technical challenges.
                </p>
              </div>
            </div>
            <div>
              <img
                src="https://images.unsplash.com/photo-1568992687947-868a62a9f521?w=800"
                alt="Team collaboration"
                className="w-full h-[500px] object-cover"
                style={{ borderRadius: '0px' }}
              />
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-24 px-[7.6923%]">
        <div className="max-w-[1400px] mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            <div className="bg-[#121212] border border-white/25 p-12" style={{ borderRadius: '0px' }}>
              <div className="w-16 h-16 flex items-center justify-center bg-[#00FFD1]/10 mb-6">
                <CheckCircle size={40} style={{ color: '#00FFD1' }} />
              </div>
              <h3 className="text-3xl font-semibold mb-4">Our Mission</h3>
              <p className="text-lg text-white/85 leading-relaxed">
                To empower businesses with secure, reliable, and innovative IT solutions that drive growth and protect their digital assets. We strive to be the trusted technology partner that businesses can count on 24/7.
              </p>
            </div>
            <div className="bg-[#121212] border border-white/25 p-12" style={{ borderRadius: '0px' }}>
              <div className="w-16 h-16 flex items-center justify-center bg-[#00FFD1]/10 mb-6">
                <CheckCircle size={40} style={{ color: '#00FFD1' }} />
              </div>
              <h3 className="text-3xl font-semibold mb-4">Our Vision</h3>
              <p className="text-lg text-white/85 leading-relaxed">
                To become the leading IT and cybersecurity services provider, recognized for our commitment to excellence, innovation, and customer success. We envision a future where every business operates with confidence in their digital infrastructure.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Our Approach */}
      <section className="py-24 px-[7.6923%] bg-[#121212]/50">
        <div className="max-w-[1400px] mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-semibold mb-4" style={{ letterSpacing: '-0.02em' }}>
              Our Approach
            </h2>
            <p className="text-xl text-white/85">
              A systematic methodology that ensures success at every stage
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {approachSteps.map((item) => (
              <div key={item.step} className="relative">
                <div className="bg-black/50 border border-white/25 p-8 h-full" style={{ borderRadius: '0px' }}>
                  <div 
                    className="w-16 h-16 flex items-center justify-center bg-[#00FFD1] text-black text-2xl font-bold mb-6"
                    style={{ borderRadius: '0px' }}
                  >
                    {item.step}
                  </div>
                  <h3 className="text-2xl font-semibold mb-4">{item.title}</h3>
                  <p className="text-base text-white/85 leading-relaxed">{item.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-24 px-[7.6923%]">
        <div className="max-w-[1400px] mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-semibold mb-4" style={{ letterSpacing: '-0.02em' }}>
              Meet Our Team
            </h2>
            <p className="text-xl text-white/85">
              Industry-certified professionals dedicated to your success
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {teamMembers.map((member) => (
              <div
                key={member.id}
                className="bg-[#121212] border border-white/25 overflow-hidden transition-all duration-400 hover:-translate-y-2 hover:shadow-lg hover:shadow-cyan-500/20"
                style={{ borderRadius: '0px' }}
              >
                <img
                  src={member.image}
                  alt={member.name}
                  className="w-full h-80 object-cover"
                />
                <div className="p-6">
                  <h3 className="text-xl font-semibold mb-2">{member.name}</h3>
                  <p className="text-base text-[#00FFD1] mb-3">{member.role}</p>
                  <p className="text-sm text-white/85 leading-relaxed">{member.bio}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;