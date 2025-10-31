import { Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";

const Privacy = () => {
  return (
    <div className="min-h-screen bg-background py-20">
      <div className="container mx-auto px-4 max-w-4xl">
        <Link to="/">
          <Button variant="ghost" className="mb-8">
            <ArrowLeft className="mr-2" size={20} />
            Back to Home
          </Button>
        </Link>

        <h1 className="text-4xl font-bold mb-8">Privacy Policy</h1>

        <div className="prose prose-invert max-w-none space-y-6 text-muted-foreground">
          <section>
            <h2 className="text-2xl font-semibold text-foreground mb-4">Information Collection</h2>
            <p>
              Katherine's Cleaning Services collects personal information such as your name, email address, phone
              number, and service preferences when you contact us or book our services.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-foreground mb-4">How We Use Your Information</h2>
            <p>Your data is used only for:</p>
            <ul className="list-disc pl-6 space-y-2">
              <li>Appointment scheduling and confirmation</li>
              <li>Service communication and updates</li>
              <li>Responding to your inquiries</li>
              <li>Improving our services</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-foreground mb-4">Data Protection</h2>
            <p>
              We do not sell, trade, or share your information with third parties. Your data is stored securely and is
              only accessible by authorized personnel for the purposes outlined above.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-foreground mb-4">Your Rights</h2>
            <p>
              You may request removal of your information at any time by contacting us at (747) 313-3330. We will
              promptly delete your personal data from our systems.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-foreground mb-4">Communication Preferences</h2>
            <p>
              We prefer to communicate via text messages. You can opt out of communications at any time by replying
              "STOP" to any text message or by contacting us directly.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-foreground mb-4">Updates to This Policy</h2>
            <p>
              We may update this Privacy Policy from time to time. Any changes will be posted on this page with an
              updated revision date.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-foreground mb-4">Contact Us</h2>
            <p>
              If you have any questions about this Privacy Policy, please contact Katherine Garcia at (747) 313-3330
              (text messages preferred).
            </p>
          </section>
        </div>

        <p className="text-sm text-muted-foreground mt-12">Last updated: January 2025</p>
      </div>
    </div>
  );
};

export default Privacy;
