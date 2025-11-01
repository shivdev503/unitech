import React, { useState } from 'react';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from './ui/dialog';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Textarea } from './ui/textarea';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from './ui/select';
import { Label } from './ui/label';
import { useToast } from '../hooks/use-toast';

const EnquiryModal = ({ isOpen, onClose }) => {
  const { toast } = useToast();
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    service: '',
    message: ''
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    
    // Frontend validation
    if (!formData.fullName || !formData.email || !formData.phone || !formData.service) {
      toast({
        title: "Missing Information",
        description: "Please fill in all required fields.",
        variant: "destructive"
      });
      return;
    }

    // Mock success
    toast({
      title: "Enquiry Submitted!",
      description: "Thank you! Our team will reach out to you soon.",
    });

    // Reset form
    setFormData({
      fullName: '',
      email: '',
      phone: '',
      service: '',
      message: ''
    });
    
    onClose();
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-[500px] bg-[#121212] border border-white/25 text-white">
        <DialogHeader>
          <DialogTitle className="text-2xl font-semibold text-white">Send Enquiry</DialogTitle>
          <DialogDescription className="text-white/85">
            Fill out the form below and our team will get back to you shortly.
          </DialogDescription>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-4 mt-4">
          <div>
            <Label htmlFor="fullName" className="text-white">Full Name *</Label>
            <Input
              id="fullName"
              value={formData.fullName}
              onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
              className="bg-black/50 border-white/40 text-white mt-1"
              required
            />
          </div>

          <div>
            <Label htmlFor="email" className="text-white">Email *</Label>
            <Input
              id="email"
              type="email"
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              className="bg-black/50 border-white/40 text-white mt-1"
              required
            />
          </div>

          <div>
            <Label htmlFor="phone" className="text-white">Phone *</Label>
            <Input
              id="phone"
              type="tel"
              value={formData.phone}
              onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
              className="bg-black/50 border-white/40 text-white mt-1"
              required
            />
          </div>

          <div>
            <Label htmlFor="service" className="text-white">Service Interested In *</Label>
            <Select value={formData.service} onValueChange={(value) => setFormData({ ...formData, service: value })}>
              <SelectTrigger className="bg-black/50 border-white/40 text-white mt-1">
                <SelectValue placeholder="Select a service" />
              </SelectTrigger>
              <SelectContent className="bg-[#121212] border-white/25 text-white">
                <SelectItem value="hardware">IT Hardware Maintenance</SelectItem>
                <SelectItem value="software">Software Installation & Licensing</SelectItem>
                <SelectItem value="network">Network Setup & Security Monitoring</SelectItem>
                <SelectItem value="firewall">Firewall and VPN Configuration</SelectItem>
                <SelectItem value="remote">Remote Technical Support</SelectItem>
                <SelectItem value="training">Cybersecurity Awareness & Training</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div>
            <Label htmlFor="message" className="text-white">Message</Label>
            <Textarea
              id="message"
              value={formData.message}
              onChange={(e) => setFormData({ ...formData, message: e.target.value })}
              className="bg-black/50 border-white/40 text-white mt-1 min-h-[100px]"
              placeholder="Tell us about your requirements..."
            />
          </div>

          <Button
            type="submit"
            className="w-full bg-[#00FFD1] text-black hover:bg-[#00FFD1]/10 hover:text-[#00FFD1] font-medium"
            style={{ borderRadius: '0px', minHeight: '56px' }}
          >
            Submit Enquiry
          </Button>
        </form>
      </DialogContent>
    </Dialog>
  );
};

export default EnquiryModal;