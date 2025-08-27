
import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import emailjs from '@emailjs/browser';
import { Mail, Github, Linkedin, Send, Loader2 } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

const formSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  email: z.string().email("Please enter a valid email address"),
  subject: z.string().min(5, "Subject must be at least 5 characters"),
  message: z.string().min(10, "Message must be at least 10 characters"),
});

type FormData = z.infer<typeof formSchema>;

export const Contact = () => {
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();
  
  const form = useForm<FormData>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: "",
      email: "",
      subject: "",
      message: "",
    },
  });

  const onSubmit = async (data: FormData) => {
    setIsLoading(true);
    
    try {
      // EmailJS configuration
      const result = await emailjs.send(
        'service_f3psvml', // EmailJS service ID
        'template_l27mgv9', // EmailJS template ID
        {
          from_name: data.name,
          from_email: data.email,
          subject: data.subject,
          message: data.message,
          to_name: 'Aryan Singh Negi',
        },
        'jelpe_Q73XWHnkRxb' // EmailJS public key
      );

      if (result.status === 200) {
        toast({
          title: "Message sent successfully!",
          description: "Thank you for reaching out. I'll get back to you soon.",
        });
        form.reset();
      }
    } catch (error) {
      console.error('EmailJS error:', error);
      toast({
        title: "Failed to send message",
        description: "Please try again or contact me directly via email.",
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  };
  return (
    <section className="py-20 bg-gradient-to-br from-slate-50 via-white to-gray-50">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-5xl font-bold text-slate-900 mb-6">
            Let's <span className="text-transparent bg-clip-text bg-gradient-to-r from-teal-600 via-sky-600 to-orange-600">Connect</span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-teal-500 via-sky-500 to-orange-500 mx-auto mb-8"></div>
          <p className="text-xl text-slate-600 max-w-3xl mx-auto">
            Ready to collaborate on exciting projects? Let's discuss how we can work together 
            to create something amazing. I believe in the power of teamwork and shared vision.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
          {/* Contact Form */}
          <Card className="border-2 border-teal-200 shadow-xl hover:shadow-2xl hover:shadow-teal-500/10 transition-all duration-300 bg-white">
            <CardHeader>
              <CardTitle className="text-2xl font-bold bg-gradient-to-r from-teal-700 to-sky-700 bg-clip-text text-transparent">Send Message</CardTitle>
            </CardHeader>
            <CardContent>
              <Form {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                  <div className="grid md:grid-cols-2 gap-4">
                    <FormField
                      control={form.control}
                      name="name"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="text-slate-700 font-medium">Name</FormLabel>
                          <FormControl>
                            <Input 
                              placeholder="Your Name" 
                              className="border-teal-300 focus:border-sky-500 focus:ring-sky-500/20 bg-white" 
                              {...field} 
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={form.control}
                      name="email"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="text-slate-700 font-medium">Email</FormLabel>
                          <FormControl>
                            <Input 
                              type="email" 
                              placeholder="your.email@example.com" 
                              className="border-teal-300 focus:border-sky-500 focus:ring-sky-500/20 bg-white" 
                              {...field} 
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>
                  <FormField
                    control={form.control}
                    name="subject"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-slate-700 font-medium">Subject</FormLabel>
                        <FormControl>
                          <Input 
                            placeholder="Project Discussion" 
                            className="border-teal-300 focus:border-sky-500 focus:ring-sky-500/20 bg-white" 
                            {...field} 
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="message"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-slate-700 font-medium">Message</FormLabel>
                        <FormControl>
                          <Textarea 
                            placeholder="Tell me about your project or idea..."
                            rows={6}
                            className="border-teal-300 focus:border-sky-500 focus:ring-sky-500/20 bg-white"
                            {...field}
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <Button 
                    type="submit" 
                    disabled={isLoading}
                    className="w-full bg-gradient-to-r from-teal-600 via-sky-600 to-orange-600 hover:from-teal-700 hover:via-sky-700 hover:to-orange-700 text-white font-semibold py-3 animate-modern-glow"
                  >
                    {isLoading ? (
                      <>
                        <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                        Sending...
                      </>
                    ) : (
                      <>
                        <Send className="w-4 h-4 mr-2" />
                        Send Message
                      </>
                    )}
                  </Button>
                </form>
              </Form>
            </CardContent>
          </Card>

          {/* Contact Information */}
          <div className="space-y-8">
            <div>
              <h3 className="text-2xl font-bold bg-gradient-to-r from-teal-700 to-sky-700 bg-clip-text text-transparent mb-6">Get In Touch</h3>
              <p className="text-lg text-slate-600 leading-relaxed mb-8">
                I'm always excited to discuss new opportunities, collaborate on projects, 
                or simply chat about technology, army values, sports, or adventure experiences.
              </p>
            </div>

            <div className="space-y-6">
              {/* Email */}
              <Card className="border-l-4 border-l-teal-500 hover:shadow-lg hover:shadow-teal-500/10 transition-all duration-300 hover:scale-[1.02] bg-white border-slate-200">
                <CardContent className="p-6">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-gradient-to-r from-teal-500 to-teal-600 rounded-full flex items-center justify-center">
                      <Mail className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <h4 className="text-lg font-semibold text-slate-900">Email</h4>
                      <a href="mailto:aryansinghnegi141@gmail.com" className="text-teal-700 hover:text-sky-700 transition-colors">
                        aryansinghnegi141@gmail.com
                      </a>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Phone */}
              <Card className="border-l-4 border-l-sky-500 hover:shadow-lg hover:shadow-sky-500/10 transition-all duration-300 hover:scale-[1.02] bg-white border-slate-200">
                <CardContent className="p-6">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-gradient-to-r from-sky-500 to-sky-600 rounded-full flex items-center justify-center">
                      <span className="text-white font-bold text-lg">📞</span>
                    </div>
                    <div>
                      <h4 className="text-lg font-semibold text-slate-900">Phone</h4>
                      <a href="tel:+919027905649" className="text-sky-700 hover:text-teal-700 transition-colors">
                        +91 9027905649
                      </a>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Social Links */}
            <div>
              <h4 className="text-lg font-semibold text-slate-900 mb-4">Connect on Social</h4>
              <div className="flex gap-4">
                <a href="https://github.com/aryansinghnegi-141" target="_blank" rel="noopener noreferrer"
                   className="w-12 h-12 bg-gradient-to-r from-slate-700 to-slate-800 rounded-full flex items-center justify-center hover:from-teal-600 hover:to-sky-600 transition-all duration-300 hover:scale-110">
                  <Github className="w-6 h-6 text-white" />
                </a>
                <a href="https://www.linkedin.com/in/aryan-singh-negi-5b4b33292/" target="_blank" rel="noopener noreferrer"
                   className="w-12 h-12 bg-gradient-to-r from-blue-600 to-blue-700 rounded-full flex items-center justify-center hover:from-teal-600 hover:to-sky-600 transition-all duration-300 hover:scale-110">
                  <Linkedin className="w-6 h-6 text-white" />
                </a>
              </div>
            </div>

            {/* Call to Action */}
            <div className="bg-gradient-to-r from-teal-50 via-sky-50 to-orange-50 rounded-lg p-6 border border-teal-200">
              <h4 className="text-lg font-semibold bg-gradient-to-r from-teal-800 to-sky-800 bg-clip-text text-transparent mb-2">Ready for Adventure?</h4>
              <p className="text-slate-700 mb-4">
                Whether it's coding a new project, discussing army values, sharing sports experiences, 
                or planning the next outdoor adventure - I'm always up for meaningful conversations!
              </p>
              <div className="flex gap-2">
                <div className="w-3 h-3 bg-teal-500 rounded-full animate-pulse"></div>
                <div className="w-3 h-3 bg-sky-500 rounded-full animate-pulse"></div>
                <div className="w-3 h-3 bg-orange-500 rounded-full animate-pulse"></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
