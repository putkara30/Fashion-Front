import { Layout } from "@/components/layout";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";

export default function ShippingReturnsPage() {
  return (
    <Layout>
      <div className="container mx-auto px-4 py-12 max-w-3xl">
        <h1 className="text-4xl font-display font-bold uppercase mb-8 text-center">Shipping & Returns</h1>
        
        <div className="prose prose-neutral max-w-none">
          <p className="text-lg text-muted-foreground mb-8 text-center">
            We want you to love your ACE purchase. Here's everything you need to know about getting your order and sending it back if it's not quite right.
          </p>

          <Accordion type="single" collapsible className="w-full">
            <AccordionItem value="shipping-1">
              <AccordionTrigger className="font-bold uppercase">Shipping Rates & Delivery Estimates</AccordionTrigger>
              <AccordionContent className="text-muted-foreground">
                <p className="mb-4">We offer free standard shipping on all orders over $150 within the United States.</p>
                <ul className="list-disc pl-5 space-y-2">
                  <li><strong>Standard Shipping (3-5 business days):</strong> $9.95 (Free over $150)</li>
                  <li><strong>Express Shipping (1-2 business days):</strong> $24.95</li>
                  <li><strong>International Shipping (7-14 business days):</strong> Calculated at checkout</li>
                </ul>
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="shipping-2">
              <AccordionTrigger className="font-bold uppercase">Order Processing</AccordionTrigger>
              <AccordionContent className="text-muted-foreground">
                All orders are processed within 1-2 business days. Orders are not shipped or delivered on weekends or holidays. If we are experiencing a high volume of orders, shipments may be delayed by a few days.
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="returns-1">
              <AccordionTrigger className="font-bold uppercase">Return Policy</AccordionTrigger>
              <AccordionContent className="text-muted-foreground">
                <p className="mb-2">Our return policy lasts 30 days. If 30 days have gone by since your purchase, unfortunately, we can’t offer you a refund or exchange.</p>
                <p>To be eligible for a return, your item must be unused and in the same condition that you received it. It must also be in the original packaging with tags attached.</p>
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="returns-2">
              <AccordionTrigger className="font-bold uppercase">How to Initiate a Return</AccordionTrigger>
              <AccordionContent className="text-muted-foreground">
                To return your product, please visit our Returns Portal using your order number and email address. You will receive a pre-paid shipping label. A flat fee of $5.00 will be deducted from your refund for return shipping.
              </AccordionContent>
            </AccordionItem>
          </Accordion>
        </div>
      </div>
    </Layout>
  );
}
