import React, { useState } from 'react';
import { MapPin, Phone, Mail, Clock } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Textarea } from '../components/ui/textarea';
import { Label } from '../components/ui/label';
import { useToast } from '../hooks/use-toast';

const Contact = () => {
  const { toast } = useToast();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: ''
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (!formData.name || !formData.email || !formData.phone || !formData.message) {
      toast({
        title: "Missing Information",
        description: "Please fill in all fields.",
        variant: "destructive"
      });
      return;
    }

    toast({
      title: "Message Sent!",
      description: "Thank you for contacting us. We'll get back to you soon.",
    });

    setFormData({
      name: '',
      email: '',
      phone: '',
      message: ''
    });
  };

  return (
    <div className="min-h-screen bg-black text-white" style={{ paddingTop: '80px' }}>
      {/* Hero Section */}
      <section className="py-24 px-[7.6923%]">
        <div className="max-w-[1400px] mx-auto">
          <div className="max-w-[900px] mx-auto text-center">
            <h1 className="text-5xl md:text-6xl font-semibold leading-tight mb-6" style={{ letterSpacing: '-0.62px' }}>
              Get In Touch
            </h1>
            <p className="text-xl text-white/85 leading-relaxed">
              Have questions or need assistance? Our team is here to help you 24/7.
            </p>
          </div>
        </div>
      </section>

      {/* Contact Form and Info */}
      <section className="py-12 px-[7.6923%]">
        <div className="max-w-[1400px] mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Contact Form */}
            <div className="bg-[#121212] border border-white/25 p-12" style={{ borderRadius: '0px' }}>
              <h2 className="text-3xl font-semibold mb-6">Send Us a Message</h2>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <Label htmlFor="name" className="text-white text-base">Full Name *</Label>
                  <Input
                    id="name"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="bg-black/50 border-white/40 text-white mt-2 h-14"
                    required
                  />
                </div>

                <div>
                  <Label htmlFor="email" className="text-white text-base">Email Address *</Label>
                  <Input
                    id="email"
                    type="email"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="bg-black/50 border-white/40 text-white mt-2 h-14"
                    required
                  />
                </div>

                <div>
                  <Label htmlFor="phone" className="text-white text-base">Phone Number *</Label>
                  <Input
                    id="phone"
                    type="tel"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    className="bg-black/50 border-white/40 text-white mt-2 h-14"
                    required
                  />
                </div>

                <div>
                  <Label htmlFor="message" className="text-white text-base">Your Message *</Label>
                  <Textarea
                    id="message"
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="bg-black/50 border-white/40 text-white mt-2 min-h-[150px]"
                    placeholder="Tell us about your IT needs..."
                    required
                  />
                </div>

                <Button
                  type="submit"
                  className="w-full bg-[#00FFD1] text-black hover:bg-[#00FFD1]/10 hover:text-[#00FFD1] font-medium"
                  style={{ borderRadius: '0px', minHeight: '56px', fontSize: '18px' }}
                >
                  Send Message
                </Button>
              </form>
            </div>

            {/* Contact Information */}
            <div className="space-y-8">
              <div className="bg-[#121212] border border-white/25 p-8" style={{ borderRadius: '0px' }}>
                <div className="flex items-start gap-4">
                  <div className="w-14 h-14 flex items-center justify-center bg-[#00FFD1]/10 flex-shrink-0">
                    <Phone size={28} style={{ color: '#00FFD1' }} />
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold mb-2">Phone</h3>
                    <p className="text-lg text-white/85">+1 (555) 123-4567</p>
                    <p className="text-base text-white/70 mt-1">Available 24/7</p>
                  </div>
                </div>
              </div>

              <div className="bg-[#121212] border border-white/25 p-8" style={{ borderRadius: '0px' }}>
                <div className="flex items-start gap-4">
                  <div className="w-14 h-14 flex items-center justify-center bg-[#00FFD1]/10 flex-shrink-0">
                    <Mail size={28} style={{ color: '#00FFD1' }} />
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold mb-2">Email</h3>
                    <p className="text-lg text-white/85">support@securetech.com</p>
                    <p className="text-base text-white/70 mt-1">Response within 2 hours</p>
                  </div>
                </div>
              </div>

              <div className="bg-[#121212] border border-white/25 p-8" style={{ borderRadius: '0px' }}>
                <div className="flex items-start gap-4">
                  <div className="w-14 h-14 flex items-center justify-center bg-[#00FFD1]/10 flex-shrink-0">
                    <MapPin size={28} style={{ color: '#00FFD1' }} />
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold mb-2">Office Location</h3>
                    <p className="text-lg text-white/85">123 Tech Street</p>
                    <p className="text-lg text-white/85">Silicon Valley, CA 94025</p>
                  </div>
                </div>
              </div>

              <div className="bg-[#121212] border border-white/25 p-8" style={{ borderRadius: '0px' }}>
                <div className="flex items-start gap-4">
                  <div className="w-14 h-14 flex items-center justify-center bg-[#00FFD1]/10 flex-shrink-0">
                    <Clock size={28} style={{ color: '#00FFD1' }} />
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold mb-2">Business Hours</h3>
                    <p className="text-lg text-white/85">24/7 Support Available</p>
                    <p className="text-base text-white/70 mt-1">Office: Mon-Fri, 9AM-6PM PST</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Map Section */}
      <section className="py-12 px-[7.6923%]">
        <div className="max-w-[1400px] mx-auto">
          <div className="bg-[#121212] border border-white/25 overflow-hidden" style={{ borderRadius: '0px', height: '500px' }}>
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3168.639290103193!2d-122.08424908469285!3d37.38605097982568!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x808fb5d4c6e5c2f3%3A0x8b6f1c5e9a3b2c1d!2sSilicon%20Valley%2C%20CA!5e0!3m2!1sen!2sus!4v1234567890123!5m2!1sen!2sus"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen=""
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Office Location"
            ></iframe>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Contact;
