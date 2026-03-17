import { useState } from "react";
import { motion } from "framer-motion";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useCaptureLead } from "@workspace/api-client-react";
import { useToast } from "@/hooks/use-toast";
import { MapPin, Phone, Mail, Loader2, CheckCircle2 } from "lucide-react";

const formSchema = z.object({
  name: z.string().min(2, "Name is required"),
  email: z.string().email("Invalid email"),
  phone: z.string().min(10, "Phone is required"),
  clinic: z.string().optional(),
  city: z.string().min(2, "City is required"),
  message: z.string().optional(),
  leadType: z.enum(["surgeon", "clinic_owner", "pet_owner", "demo_request"], {
    required_error: "Please select an inquiry type",
  }),
});

type FormData = z.infer<typeof formSchema>;

export default function Contact() {
  const { toast } = useToast();
  const captureLead = useCaptureLead();
  const [submitted, setSubmitted] = useState(false);

  const form = useForm<FormData>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: "",
      email: "",
      phone: "",
      clinic: "",
      city: "",
      message: "",
      leadType: "surgeon",
    },
  });

  const onSubmit = async (data: FormData) => {
    try {
      await captureLead.mutateAsync({ data });
      setSubmitted(true);
      toast({
        title: "Success!",
        description: "Your inquiry has been submitted. We'll be in touch soon.",
      });
    } catch (error) {
      toast({
        title: "Error",
        description: "Something went wrong. Please try again.",
        variant: "destructive"
      });
    }
  };

  return (
    <main className="w-full pt-24 pb-24 bg-gray-50 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h1 className="text-4xl md:text-5xl font-display font-bold mb-6">
            Let's <span className="text-primary">Connect</span>
          </h1>
          <p className="text-lg text-muted-foreground">
            Whether you want to offer Prime Hip at your clinic or need an implant for your dog, our team is ready to assist you.
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-12 max-w-5xl mx-auto">
          {/* Contact Info */}
          <div className="lg:col-span-1 space-y-8">
            <div className="bg-white p-8 rounded-2xl border border-border shadow-sm">
              <h3 className="font-display font-bold text-xl mb-6">Contact Details</h3>
              
              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-full bg-teal-50 flex items-center justify-center text-primary shrink-0">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="font-semibold text-sm">Headquarters</div>
                    <div className="text-sm text-muted-foreground">Level 4, Innova Tower,<br/>Andheri East, Mumbai 400053</div>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-full bg-teal-50 flex items-center justify-center text-primary shrink-0">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="font-semibold text-sm">Phone</div>
                    <div className="text-sm text-muted-foreground">+91 1800-HIP-DOG</div>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-full bg-teal-50 flex items-center justify-center text-primary shrink-0">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="font-semibold text-sm">Email</div>
                    <div className="text-sm text-muted-foreground">contact@primehip.in</div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Form */}
          <div className="lg:col-span-2">
            <div className="bg-white p-8 md:p-10 rounded-2xl border border-border shadow-xl shadow-black/5">
              {submitted ? (
                <motion.div 
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="flex flex-col items-center justify-center text-center py-12"
                >
                  <div className="w-20 h-20 bg-green-50 text-green-500 rounded-full flex items-center justify-center mb-6">
                    <CheckCircle2 className="w-10 h-10" />
                  </div>
                  <h3 className="text-2xl font-bold font-display mb-2">Inquiry Received!</h3>
                  <p className="text-muted-foreground">Thank you for reaching out. A Prime Hip representative will contact you within 24 hours.</p>
                  <button 
                    onClick={() => { setSubmitted(false); form.reset(); }}
                    className="mt-8 text-primary font-semibold hover:underline"
                  >
                    Submit another inquiry
                  </button>
                </motion.div>
              ) : (
                <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                  <div className="grid md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label className="text-sm font-semibold text-foreground">I am a...</label>
                      <select 
                        {...form.register("leadType")}
                        className="w-full px-4 py-3 rounded-xl border border-border bg-gray-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all"
                      >
                        <option value="surgeon">Veterinary Surgeon</option>
                        <option value="clinic_owner">Clinic Owner / Admin</option>
                        <option value="pet_owner">Pet Parent</option>
                        <option value="demo_request">Requesting a Product Demo</option>
                      </select>
                      {form.formState.errors.leadType && <p className="text-sm text-red-500">{form.formState.errors.leadType.message}</p>}
                    </div>

                    <div className="space-y-2">
                      <label className="text-sm font-semibold text-foreground">Full Name *</label>
                      <input 
                        {...form.register("name")}
                        className="w-full px-4 py-3 rounded-xl border border-border bg-gray-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all"
                        placeholder="Dr. John Doe"
                      />
                      {form.formState.errors.name && <p className="text-sm text-red-500">{form.formState.errors.name.message}</p>}
                    </div>

                    <div className="space-y-2">
                      <label className="text-sm font-semibold text-foreground">Email Address *</label>
                      <input 
                        {...form.register("email")}
                        type="email"
                        className="w-full px-4 py-3 rounded-xl border border-border bg-gray-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all"
                        placeholder="john@clinic.com"
                      />
                      {form.formState.errors.email && <p className="text-sm text-red-500">{form.formState.errors.email.message}</p>}
                    </div>

                    <div className="space-y-2">
                      <label className="text-sm font-semibold text-foreground">Phone Number *</label>
                      <input 
                        {...form.register("phone")}
                        className="w-full px-4 py-3 rounded-xl border border-border bg-gray-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all"
                        placeholder="+91 98765 43210"
                      />
                      {form.formState.errors.phone && <p className="text-sm text-red-500">{form.formState.errors.phone.message}</p>}
                    </div>

                    <div className="space-y-2">
                      <label className="text-sm font-semibold text-foreground">Clinic / Hospital Name</label>
                      <input 
                        {...form.register("clinic")}
                        className="w-full px-4 py-3 rounded-xl border border-border bg-gray-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all"
                        placeholder="City Vet Care"
                      />
                    </div>

                    <div className="space-y-2">
                      <label className="text-sm font-semibold text-foreground">City *</label>
                      <input 
                        {...form.register("city")}
                        className="w-full px-4 py-3 rounded-xl border border-border bg-gray-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all"
                        placeholder="Mumbai"
                      />
                      {form.formState.errors.city && <p className="text-sm text-red-500">{form.formState.errors.city.message}</p>}
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label className="text-sm font-semibold text-foreground">Message</label>
                    <textarea 
                      {...form.register("message")}
                      rows={4}
                      className="w-full px-4 py-3 rounded-xl border border-border bg-gray-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all resize-none"
                      placeholder="How can we help you?"
                    />
                  </div>

                  <button 
                    type="submit"
                    disabled={captureLead.isPending}
                    className="w-full px-8 py-4 rounded-xl font-bold bg-primary text-white shadow-lg shadow-primary/25 hover:shadow-xl hover:-translate-y-0.5 active:translate-y-0 transition-all duration-200 disabled:opacity-70 flex justify-center items-center"
                  >
                    {captureLead.isPending ? <Loader2 className="w-5 h-5 animate-spin" /> : "Submit Inquiry"}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>

      </div>
    </main>
  );
}
