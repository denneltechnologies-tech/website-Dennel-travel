
import { useState } from 'react';
import { MessageCircle, Phone, Calendar, Clock } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';

interface WhatsAppFormProps {
  isOpen: boolean;
  onClose: () => void;
  type: 'consultation' | 'call';
}

const WhatsAppForm = ({ isOpen, onClose, type }: WhatsAppFormProps) => {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    message: '',
    date: '',
    time: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    let whatsappMessage = `Hello! I'm ${formData.name}.\n\nPhone: ${formData.phone}\n\nMessage: ${formData.message}`;
    
    if (type === 'call' && formData.date && formData.time) {
      whatsappMessage += `\n\nPreferred Call Date: ${formData.date}\nPreferred Call Time: ${formData.time}`;
    }
    
    const whatsappNumber = '233273557256';
    const encodedMessage = encodeURIComponent(whatsappMessage);
    const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodedMessage}`;
    
    window.open(whatsappUrl, '_blank');
    onClose();
    
    // Reset form
    setFormData({
      name: '',
      phone: '',
      message: '',
      date: '',
      time: ''
    });
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-md">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            {type === 'consultation' ? (
              <>
                <MessageCircle className="h-5 w-5 text-green-600" />
                WhatsApp Consultation
              </>
            ) : (
              <>
                <Phone className="h-5 w-5 text-green-600" />
                Schedule a Call
              </>
            )}
          </DialogTitle>
        </DialogHeader>
        
        <form onSubmit={handleSubmit} className="space-y-4">
          <Input
            name="name"
            placeholder="Your Full Name"
            value={formData.name}
            onChange={handleInputChange}
            required
          />
          
          <Input
            name="phone"
            placeholder="Your WhatsApp Number"
            value={formData.phone}
            onChange={handleInputChange}
            required
          />
          
          {type === 'call' && (
            <>
              <div className="grid grid-cols-2 gap-2">
                <div className="relative">
                  <Calendar className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                  <Input
                    name="date"
                    type="date"
                    value={formData.date}
                    onChange={handleInputChange}
                    className="pl-10"
                    required
                  />
                </div>
                <div className="relative">
                  <Clock className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                  <Input
                    name="time"
                    type="time"
                    value={formData.time}
                    onChange={handleInputChange}
                    className="pl-10"
                    required
                  />
                </div>
              </div>
            </>
          )}
          
          <Textarea
            name="message"
            placeholder={type === 'consultation' ? "Tell us about your travel goals..." : "What would you like to discuss on the call?"}
            value={formData.message}
            onChange={handleInputChange}
            rows={4}
            required
          />
          
          <Button type="submit" className="w-full bg-green-600 hover:bg-green-700 text-white">
            <MessageCircle className="mr-2 h-4 w-4" />
            Send WhatsApp Message
          </Button>
        </form>
      </DialogContent>
    </Dialog>
  );
};

export default WhatsAppForm;
