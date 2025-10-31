import { Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";

const Terms = () => {
  return (
    <div className="min-h-screen bg-background py-20">
      <div className="container mx-auto px-4 max-w-4xl">
        <Link to="/">
          <Button variant="ghost" className="mb-8">
            <ArrowLeft className="mr-2" size={20} />
            Back to Home
          </Button>
        </Link>

        <h1 className="text-4xl font-bold mb-8">Terms and Conditions</h1>

        <div className="prose prose-invert max-w-none space-y-6 text-muted-foreground">
          <section>
            <h2 className="text-2xl font-semibold text-foreground mb-4">Service Agreement</h2>
            <p>
              By booking Katherine's Cleaning Services, you agree to the following terms and conditions. These terms
              apply to all residential and commercial cleaning services provided.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-foreground mb-4">Booking and Confirmation</h2>
            <ul className="list-disc pl-6 space-y-2">
              <li>All appointments must be confirmed by text message or email</li>
              <li>We will provide an estimated arrival time for all scheduled services</li>
              <li>Service times may vary depending on the condition and size of the space</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-foreground mb-4">Cancellation Policy</h2>
            <ul className="list-disc pl-6 space-y-2">
              <li>Cancellations must be made at least 24 hours in advance</li>
              <li>Late cancellations (less than 24 hours) may result in a cancellation fee</li>
              <li>We reserve the right to reschedule in case of emergencies or severe weather</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-foreground mb-4">Payment Terms</h2>
            <ul className="list-disc pl-6 space-y-2">
              <li>Payment methods accepted: Cash, Zelle, Apple Pay</li>
              <li>Payment is due upon completion of service</li>
              <li>Quotes are estimates and may be adjusted based on actual conditions</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-foreground mb-4">Service Limitations</h2>
            <ul className="list-disc pl-6 space-y-2">
              <li>Excessively dirty or hazardous areas may result in an additional charge</li>
              <li>We reserve the right to refuse service for unsafe or unsanitary conditions</li>
              <li>Biohazardous materials or extreme hoarding situations require specialized services</li>
              <li>Clients must provide access to water and electricity</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-foreground mb-4">Client Responsibilities</h2>
            <ul className="list-disc pl-6 space-y-2">
              <li>Ensure safe and clear access to all areas to be cleaned</li>
              <li>Secure or remove valuable and fragile items before service</li>
              <li>Notify us of any pets, allergies, or special requirements</li>
              <li>Provide parking information for commercial properties</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-foreground mb-4">Liability</h2>
            <p>
              Katherine's Cleaning Services is fully insured. In the unlikely event of damage, we will work with you to
              resolve the issue promptly. Claims must be reported within 24 hours of service completion.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-foreground mb-4">Rescheduling</h2>
            <p>
              Weather-related or access issues may cause rescheduling at no cost to the client. We will notify you as
              soon as possible and work to find an alternative time that suits your schedule.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-foreground mb-4">Satisfaction Guarantee</h2>
            <p>
              Your satisfaction is our priority. If you're not completely satisfied with our service, please contact us
              within 24 hours, and we will address your concerns promptly.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-foreground mb-4">Contact Information</h2>
            <p>
              For questions about these terms or our services, please contact Katherine Garcia at (747) 313-3330 (text
              messages preferred).
            </p>
          </section>
        </div>

        <p className="text-sm text-muted-foreground mt-12">Last updated: January 2025</p>
      </div>
    </div>
  );
};

export default Terms;
