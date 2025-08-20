import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import { Mail, MessageCircle, User } from "lucide-react";

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: ""
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { toast } = useToast();

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulate form submission
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    toast({
      title: "Message sent successfully!",
      description: "Thank you for your message. I'll get back to you soon.",
    });

    setFormData({ name: "", email: "", message: "" });
    setIsSubmitting(false);
  };

  return (
    <div className="max-w-4xl mx-auto px-6 py-12">
      <div className="text-center mb-12">
        <h2 className="text-4xl font-light text-foreground mb-4 tracking-wide">
          Get in Touch
        </h2>
        <p className="quote-text text-lg max-w-2xl mx-auto">
          I'd love to hear your thoughts on poetry, literature, or simply connect with fellow lovers of the written word.
        </p>
      </div>

      <div className="grid lg:grid-cols-3 gap-8">
        {/* Contact Form */}
        <div className="lg:col-span-2">
          <Card 
            className="border-border/50 hover:border-primary/30 transition-all duration-300"
            style={{ boxShadow: 'var(--shadow-elegant)' }}
          >
            <CardHeader className="bg-poetry-background/30 border-b border-border/30">
              <CardTitle className="poetry-title text-2xl text-foreground">
                Send me a message
              </CardTitle>
            </CardHeader>
            <CardContent className="p-8">
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid sm:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label 
                      htmlFor="name" 
                      className="text-foreground font-medium flex items-center gap-2"
                    >
                      <User className="w-4 h-4 text-primary" />
                      Name
                    </Label>
                    <Input
                      id="name"
                      name="name"
                      type="text"
                      value={formData.name}
                      onChange={handleInputChange}
                      required
                      placeholder="Your name"
                      className="border-border/50 focus:border-primary transition-colors duration-300"
                    />
                  </div>
                  
                  <div className="space-y-2">
                    <Label 
                      htmlFor="email" 
                      className="text-foreground font-medium flex items-center gap-2"
                    >
                      <Mail className="w-4 h-4 text-primary" />
                      Email
                    </Label>
                    <Input
                      id="email"
                      name="email"
                      type="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      required
                      placeholder="your.email@example.com"
                      className="border-border/50 focus:border-primary transition-colors duration-300"
                    />
                  </div>
                </div>
                
                <div className="space-y-2">
                  <Label 
                    htmlFor="message" 
                    className="text-foreground font-medium flex items-center gap-2"
                  >
                    <MessageCircle className="w-4 h-4 text-primary" />
                    Message
                  </Label>
                  <Textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleInputChange}
                    required
                    rows={6}
                    placeholder="Share your thoughts, ask questions, or simply say hello..."
                    className="border-border/50 focus:border-primary transition-colors duration-300 resize-none"
                  />
                </div>
                
                <Button 
                  type="submit" 
                  disabled={isSubmitting}
                  className="w-full sm:w-auto bg-primary hover:bg-accent text-primary-foreground transition-all duration-300 disabled:opacity-50"
                  style={{ background: isSubmitting ? 'hsl(var(--muted))' : 'var(--gradient-primary)' }}
                >
                  {isSubmitting ? "Sending..." : "Send Message"}
                </Button>
              </form>
            </CardContent>
          </Card>
        </div>

        {/* Contact Information */}
        <div className="space-y-6">
          <Card 
            className="border-border/50"
            style={{ boxShadow: 'var(--shadow-soft)' }}
          >
            <CardContent className="p-6">
              <h3 className="poetry-title text-xl mb-4 text-foreground">
                Let's Connect
              </h3>
              <p className="poetry-text text-muted-foreground text-sm leading-relaxed">
                Whether you're a fellow poet, a reader seeking deeper understanding, 
                or someone who simply appreciates the beauty of language, I welcome 
                your thoughts and conversations.
              </p>
            </CardContent>
          </Card>
          
          <Card 
            className="border-border/50 bg-poetry-background/30"
            style={{ boxShadow: 'var(--shadow-soft)' }}
          >
            <CardContent className="p-6">
              <h3 className="poetry-title text-xl mb-4 text-foreground">
                Response Time
              </h3>
              <p className="poetry-text text-muted-foreground text-sm leading-relaxed">
                I typically respond to messages within 24-48 hours. Thank you for 
                your patience as I take time to craft thoughtful responses.
              </p>
            </CardContent>
          </Card>

          <div className="bg-poetry-background/50 backdrop-blur-sm rounded-lg p-6 border border-border/30">
            <blockquote className="quote-text text-center">
              "The best way to find out if you can trust somebody is to trust them."
            </blockquote>
            <p className="text-sm text-muted-foreground/70 text-center mt-2">— Ernest Hemingway</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;