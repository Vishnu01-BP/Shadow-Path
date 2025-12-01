import { Link } from "wouter";
import { ArrowLeft } from "lucide-react";
import { useEffect } from "react";

export default function TermsPage() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-mystical-950 via-mystical-900 to-black text-white">
      <div className="container mx-auto px-4 py-8 max-w-4xl">
        <Link 
          href="/"
          className="inline-flex items-center gap-2 text-mystical-300 hover:text-amber-400 mb-8 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Home
        </Link>

        <div className="prose prose-invert max-w-none">
          <h1 className="text-4xl font-bold mb-8 bg-gradient-to-r from-mystical-400 to-amber-400 bg-clip-text text-transparent">
            Terms of Service
          </h1>
          
          <p className="text-mystical-200 text-lg mb-8">
            <strong>Effective Date:</strong> June 17, 2025<br />
            <strong>Last Updated:</strong> June 17, 2025
          </p>

          <div className="space-y-8 text-mystical-100">
            <section>
              <h2 className="text-2xl font-semibold text-mystical-300 mb-4">1. Acceptance of Terms</h2>
              <p className="mb-4">
                By accessing and using ShadowPath ("the Service"), you accept and agree to be bound by these Terms of Service ("Terms"). If you do not agree to these Terms, you may not use our Service.
              </p>
              <p>
                These Terms constitute a legally binding agreement between you and ShadowPath regarding your use of our shadow work therapy platform and related services.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-mystical-300 mb-4">2. Description of Service</h2>
              <p className="mb-4">
                ShadowPath is a digital platform that provides:
              </p>
              <ul className="list-disc pl-6 space-y-2">
                <li>AI-powered therapeutic prompts for shadow work journaling</li>
                <li>Psychological assessments and personality insights</li>
                <li>Personal development tools and guided exercises</li>
                <li>Progress tracking and analytics</li>
                <li>Educational content based on Jungian psychology</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-mystical-300 mb-4">3. Eligibility and Account Registration</h2>
              
              <h3 className="text-xl font-medium text-mystical-200 mb-3">3.1 Age Requirement</h3>
              <p className="mb-4">
                You must be at least 18 years old to use ShadowPath. By using our Service, you represent and warrant that you meet this age requirement.
              </p>

              <h3 className="text-xl font-medium text-mystical-200 mb-3">3.2 Account Responsibility</h3>
              <ul className="list-disc pl-6 space-y-2">
                <li>You are responsible for maintaining the confidentiality of your account credentials</li>
                <li>You agree to provide accurate and complete information</li>
                <li>You are responsible for all activities that occur under your account</li>
                <li>You must notify us immediately of any unauthorized use of your account</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-mystical-300 mb-4">4. Acceptable Use Policy</h2>
              
              <h3 className="text-xl font-medium text-mystical-200 mb-3">4.1 Permitted Uses</h3>
              <p className="mb-4">You may use ShadowPath for:</p>
              <ul className="list-disc pl-6 mb-4 space-y-2">
                <li>Personal development and self-reflection</li>
                <li>Shadow work therapy and psychological exploration</li>
                <li>Journaling and progress tracking</li>
                <li>Educational purposes related to Jungian psychology</li>
              </ul>

              <h3 className="text-xl font-medium text-mystical-200 mb-3">4.2 Prohibited Uses</h3>
              <p className="mb-4">You agree not to:</p>
              <ul className="list-disc pl-6 space-y-2">
                <li>Use the Service for any illegal or unauthorized purpose</li>
                <li>Share your account with others or create multiple accounts</li>
                <li>Attempt to reverse engineer or hack the platform</li>
                <li>Upload malicious content or spam</li>
                <li>Violate any applicable laws or regulations</li>
                <li>Use the Service to harm yourself or others</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-mystical-300 mb-4">5. Medical Disclaimer</h2>
              <div className="bg-red-900/20 p-6 rounded-lg border border-red-500/30 mb-6">
                <h3 className="text-xl font-semibold text-red-400 mb-3">Important Medical Notice</h3>
                <p className="text-red-100 mb-4">
                  <strong>ShadowPath is NOT a substitute for professional mental health treatment.</strong>
                </p>
                <ul className="list-disc pl-6 space-y-2 text-red-100">
                  <li>Our Service provides educational and self-help tools only</li>
                  <li>We do not provide medical, psychiatric, or psychological advice</li>
                  <li>Content is for informational purposes and personal development</li>
                  <li>If you are experiencing mental health issues, please consult a qualified professional</li>
                  <li>In case of emergency, contact local emergency services immediately</li>
                </ul>
              </div>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-mystical-300 mb-4">6. Intellectual Property Rights</h2>
              
              <h3 className="text-xl font-medium text-mystical-200 mb-3">6.1 Our Content</h3>
              <p className="mb-4">
                All content, features, and functionality of ShadowPath, including but not limited to text, graphics, logos, and software, are owned by us and protected by intellectual property laws.
              </p>

              <h3 className="text-xl font-medium text-mystical-200 mb-3">6.2 Your Content</h3>
              <ul className="list-disc pl-6 space-y-2">
                <li>You retain ownership of your journal entries and personal content</li>
                <li>You grant us a limited license to process your content to provide our services</li>
                <li>You represent that your content does not violate any third-party rights</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-mystical-300 mb-4">7. Privacy and Data Protection</h2>
              <p>
                Your privacy is important to us. Our collection and use of your information is governed by our Privacy Policy, which is incorporated into these Terms by reference. Please review our Privacy Policy to understand our data practices.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-mystical-300 mb-4">8. Service Availability</h2>
              <ul className="list-disc pl-6 space-y-2">
                <li>We strive to maintain high service availability but cannot guarantee uninterrupted access</li>
                <li>We may modify, suspend, or discontinue the Service at any time</li>
                <li>We will provide reasonable notice of planned maintenance or significant changes</li>
                <li>We are not liable for any downtime or service interruptions</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-mystical-300 mb-4">9. Limitation of Liability</h2>
              <p className="mb-4">
                To the fullest extent permitted by law:
              </p>
              <ul className="list-disc pl-6 space-y-2">
                <li>ShadowPath is provided "as is" without warranties of any kind</li>
                <li>We are not liable for any indirect, incidental, or consequential damages</li>
                <li>Our total liability shall not exceed the amount you paid for the Service</li>
                <li>We do not warrant that the Service will meet your specific needs</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-mystical-300 mb-4">10. Indemnification</h2>
              <p>
                You agree to indemnify and hold ShadowPath harmless from any claims, damages, losses, or expenses arising from your use of the Service, violation of these Terms, or infringement of any third-party rights.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-mystical-300 mb-4">11. Termination</h2>
              
              <h3 className="text-xl font-medium text-mystical-200 mb-3">11.1 Termination by You</h3>
              <p className="mb-4">
                You may terminate your account at any time by contacting us or using the account deletion feature.
              </p>

              <h3 className="text-xl font-medium text-mystical-200 mb-3">11.2 Termination by Us</h3>
              <p className="mb-4">
                We may terminate or suspend your account immediately if you violate these Terms or engage in harmful behavior.
              </p>

              <h3 className="text-xl font-medium text-mystical-200 mb-3">11.3 Effect of Termination</h3>
              <p>
                Upon termination, your right to use the Service ceases immediately. We may delete your data according to our data retention policies.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-mystical-300 mb-4">12. Governing Law</h2>
              <p>
                These Terms are governed by and construed in accordance with applicable laws. Any disputes will be resolved through binding arbitration or in courts of competent jurisdiction.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-mystical-300 mb-4">13. Changes to Terms</h2>
              <p>
                We reserve the right to modify these Terms at any time. We will notify you of material changes by posting the updated Terms on our platform. Your continued use after changes constitutes acceptance of the new Terms.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-mystical-300 mb-4">14. Contact Information</h2>
              <p className="mb-4">
                If you have questions about these Terms, please contact us:
              </p>
              <div className="bg-mystical-900/50 p-4 rounded-lg">
                <p><strong>Email:</strong> legal@shadowpath.life</p>
                <p><strong>Address:</strong> ShadowPath Legal Team</p>
              </div>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-mystical-300 mb-4">15. Severability</h2>
              <p>
                If any provision of these Terms is found to be unenforceable, the remaining provisions will continue in full force and effect.
              </p>
            </section>

            <section className="mt-12 p-6 bg-amber-900/20 rounded-lg border border-amber-500/30">
              <h2 className="text-xl font-semibold text-amber-400 mb-3">Crisis Resources</h2>
              <p className="text-amber-100 mb-3">
                If you are experiencing a mental health crisis, please reach out for help immediately:
              </p>
              <ul className="text-amber-100 space-y-1">
                <li><strong>National Suicide Prevention Lifeline:</strong> 988</li>
                <li><strong>Crisis Text Line:</strong> Text HOME to 741741</li>
                <li><strong>Emergency Services:</strong> 911</li>
              </ul>
            </section>
          </div>
        </div>
      </div>
    </div>
  );
}