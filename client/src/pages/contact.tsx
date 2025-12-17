import { Layout } from "@/components/layout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Mail, MapPin, Phone } from "lucide-react";

export default function ContactPage() {
  return (
    <Layout>
      <div className="container mx-auto px-4 py-12">
        <h1 className="text-4xl font-display font-bold uppercase mb-12 text-center">Contact Us</h1>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 max-w-5xl mx-auto">
          {/* Contact Info */}
          <div>
            <h2 className="text-2xl font-bold uppercase mb-6">Get In Touch</h2>
            <p className="text-muted-foreground mb-8 text-lg">
              Have a question about an order, our products, or just want to say hello? 
              We'd love to hear from you.
            </p>

            <div className="space-y-8">
              <div className="flex items-start gap-4">
                <div className="bg-black text-white p-3 rounded-none">
                  <MapPin className="h-6 w-6" />
                </div>
                <div>
                  <h3 className="font-bold uppercase text-lg">Visit Us</h3>
                  <p className="text-muted-foreground">123 Fashion District<br />New York, NY 10001</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="bg-black text-white p-3 rounded-none">
                  <Mail className="h-6 w-6" />
                </div>
                <div>
                  <h3 className="font-bold uppercase text-lg">Email Us</h3>
                  <p className="text-muted-foreground">hello@acestore.com<br />support@acestore.com</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="bg-black text-white p-3 rounded-none">
                  <Phone className="h-6 w-6" />
                </div>
                <div>
                  <h3 className="font-bold uppercase text-lg">Call Us</h3>
                  <p className="text-muted-foreground">+1 (555) 123-4567<br />Mon-Fri, 9am - 6pm EST</p>
                </div>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="bg-secondary/30 p-8 border-2 border-black">
            <h2 className="text-2xl font-bold uppercase mb-6">Send a Message</h2>
            <form className="space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase">First Name</label>
                  <Input placeholder="Jane" className="rounded-none border-2 border-input focus-visible:ring-0 focus-visible:border-black" />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase">Last Name</label>
                  <Input placeholder="Doe" className="rounded-none border-2 border-input focus-visible:ring-0 focus-visible:border-black" />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-xs font-bold uppercase">Email</label>
                <Input placeholder="jane@example.com" type="email" className="rounded-none border-2 border-input focus-visible:ring-0 focus-visible:border-black" />
              </div>

              <div className="space-y-2">
                <label className="text-xs font-bold uppercase">Message</label>
                <Textarea placeholder="How can we help you?" className="min-h-[150px] rounded-none border-2 border-input focus-visible:ring-0 focus-visible:border-black" />
              </div>

              <Button className="w-full rounded-none h-12 font-bold uppercase text-base">Send Message</Button>
            </form>
          </div>
        </div>
      </div>
    </Layout>
  );
}
