import { Link } from "wouter";
import { ArrowLeft } from "lucide-react";
import { useEffect } from "react";

export default function PrivacyPage() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-mystical-950 via-mystical-900 to-black text-white">
      <div className="container mx-auto px-4 py-8 max-w-5xl">
        <Link 
          href="/"
          className="inline-flex items-center gap-2 text-mystical-300 hover:text-amber-400 mb-8 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Home
        </Link>

        <div className="prose prose-invert max-w-none">
          <h1 className="text-4xl font-bold mb-4 bg-gradient-to-r from-mystical-400 to-amber-400 bg-clip-text text-transparent">
            Privacy Policy
          </h1>
          
          <h2 className="text-2xl font-semibold text-mystical-300 mb-2">
            ShadowPath - AI-Powered Shadow Work Therapy Platform
          </h2>
          
          <p className="text-mystical-200 text-lg mb-8">
            <strong>Effective Date:</strong> June 18, 2025<br />
            <strong>Last Updated:</strong> June 18, 2025
          </p>

          <div className="mb-8">
            <h3 className="text-xl font-semibold text-mystical-300 mb-4">Table of Contents</h3>
            <ol className="list-decimal list-inside space-y-2 text-mystical-200">
              <li>Introduction</li>
              <li>Information We Collect</li>
              <li>How We Use Your Information</li>
              <li>Information Sharing and Disclosure</li>
              <li>Data Security and Protection</li>
              <li>Your Rights and Choices</li>
              <li>Data Retention and Deletion</li>
              <li>International Data Transfers</li>
              <li>Children's Privacy</li>
              <li>State-Specific Privacy Rights</li>
              <li>Changes to This Privacy Policy</li>
              <li>Contact Us</li>
            </ol>
          </div>

          <div className="space-y-8 text-mystical-100">
            <section>
              <h2 className="text-2xl font-semibold text-mystical-300 mb-4">1. Introduction</h2>
              <p className="mb-4">
                ShadowPath ("we," "our," or "us") is committed to protecting your privacy and maintaining the confidentiality of your personal information. This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you use our AI-powered shadow work therapy platform and related services (collectively, the "Services").
              </p>
              <p className="mb-4">
                We understand that mental health and personal development information is highly sensitive and deeply personal. As a platform dedicated to psychological integration and therapeutic support, we are committed to maintaining the highest standards of privacy protection and data security. This commitment extends beyond mere legal compliance to encompass ethical responsibility for safeguarding the intimate details of your personal growth journey.
              </p>
              <p className="mb-4">
                This Privacy Policy has been designed to comply with applicable privacy laws and regulations, including but not limited to the General Data Protection Regulation (GDPR), the California Consumer Privacy Act (CCPA), and other state privacy laws that took effect in 2025, including the Iowa Consumer Data Protection Act (ICDPA), Delaware Personal Data Privacy Act (DPDPA), Nebraska Data Privacy Act (NDPA), New Hampshire Privacy Act (NHPA), New Jersey Data Privacy Law (NJDPL), Tennessee Information Protection Act (TIPA), Minnesota Consumer Data Privacy Act (MCDPA), and Maryland Online Data Privacy Act (MODPA). Additionally, this policy addresses requirements for Google OAuth integration and verification processes.
              </p>

              <h3 className="text-xl font-medium text-mystical-200 mb-3">Our Privacy Principles</h3>
              <p className="mb-4">
                Our approach to privacy is guided by several fundamental principles that reflect our commitment to your personal autonomy and data protection:
              </p>
              <ul className="list-disc pl-6 mb-4 space-y-2">
                <li><strong>Transparency:</strong> We believe you have the right to understand exactly what information we collect, how we use it, and with whom we share it. This policy provides comprehensive details about our data practices in clear, accessible language.</li>
                <li><strong>Minimization:</strong> We collect only the information necessary to provide and improve our Services. We do not gather extraneous data that does not directly support your therapeutic journey or platform functionality.</li>
                <li><strong>Purpose Limitation:</strong> We use your information solely for the purposes disclosed in this policy. We do not repurpose your data for unrelated activities without your explicit consent.</li>
                <li><strong>Security:</strong> We implement robust technical and organizational measures to protect your information from unauthorized access, disclosure, alteration, or destruction.</li>
                <li><strong>User Control:</strong> You maintain significant control over your personal information, including the ability to access, correct, delete, and export your data.</li>
              </ul>

              <h3 className="text-xl font-medium text-mystical-200 mb-3">Scope of This Policy</h3>
              <p className="mb-4">
                This Privacy Policy applies to all information collected through our website (shadowpath.life), mobile applications, and any other digital platforms or services we operate. It covers information collected directly from you, information we receive from third parties (such as authentication providers), and information we generate about your use of our Services.
              </p>
              <p className="mb-4">
                This policy does not apply to third-party websites, applications, or services that may be linked to or integrated with our platform. We encourage you to review the privacy policies of any third-party services you choose to use in connection with our platform.
              </p>

              <h3 className="text-xl font-medium text-mystical-200 mb-3">Important Notice for Mental Health Data</h3>
              <p className="mb-4">
                Given the sensitive nature of mental health information, we want to emphasize that while our Services are designed to support your personal development and psychological well-being, they are not intended to replace professional mental health treatment. We are not a covered entity under the Health Insurance Portability and Accountability Act (HIPAA), as we do not provide direct medical services or maintain medical records in the traditional sense. However, we recognize that the information you share with us may be deeply personal and potentially sensitive, and we treat it with the same level of care and protection that would be expected for health-related information.
              </p>
              <p className="mb-4">
                If you are experiencing a mental health crisis or emergency, please contact emergency services (911 in the US) or a mental health crisis hotline immediately. Our platform includes resources for crisis support, including the 988 Suicide & Crisis Lifeline and emergency contact information.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-mystical-300 mb-4">2. Information We Collect</h2>
              <p className="mb-4">
                We collect several types of information to provide, maintain, and improve our Services. This section provides a comprehensive overview of all data collection practices, with particular attention to Google user data as required for OAuth verification compliance.
              </p>
              
              <h3 className="text-xl font-medium text-mystical-200 mb-3">2.1 Google User Data Collection</h3>
              <p className="mb-4">
                <strong>What Google User Data We Collect:</strong> When you choose to sign in with Google through our authentication system, we collect your basic profile information including your name, email address, and profile picture. We request access only to the minimum Google user data necessary for account creation and authentication purposes.
              </p>
              <p className="mb-4">Specifically, the Google user data we collect includes:</p>
              <ul className="list-disc pl-6 mb-4 space-y-2">
                <li><strong>Name:</strong> Your full name as provided in your Google profile, which we use to personalize your experience and display your identity within the platform</li>
                <li><strong>Email Address:</strong> Your primary email address associated with your Google account, which serves as your unique identifier and primary communication channel</li>
                <li><strong>Profile Picture:</strong> Your Google profile image, which we display in your ShadowPath profile to enhance the personalized experience</li>
              </ul>
              <p className="mb-4">
                We do not request access to any other Google services or data beyond this basic authentication information. We do not access your Gmail, Google Drive, Google Calendar, Google Photos, or any other Google services. Our integration is limited strictly to the authentication data necessary for secure account creation and login functionality.
              </p>
              <p className="mb-4">
                <strong>Scope Limitations:</strong> Our Google OAuth integration requests only the most basic profile scope (openid, email, profile). We do not request any sensitive or restricted scopes that would provide access to additional Google services or personal data.
              </p>

              <h3 className="text-xl font-medium text-mystical-200 mb-3">2.2 Personal Information You Provide</h3>
              <p className="mb-4">Beyond Google authentication data, we collect personal information that you voluntarily provide when using our Services:</p>
              <ul className="list-disc pl-6 mb-4 space-y-2">
                <li><strong>Account Information:</strong> When creating an account directly (not through Google), you provide your name, email address, and password. You may also choose to provide additional profile information such as your preferred name, time zone, and communication preferences.</li>
                <li><strong>Profile Information:</strong> You may choose to provide additional information to personalize your experience, including your therapeutic goals, areas of focus for shadow work, preferred session times, and other preferences that help us tailor our Services to your needs.</li>
                <li><strong>Authentication Data:</strong> We work with Clerk Auth services to manage user authentication and account security. This includes encrypted password data (for direct accounts), session tokens, and security-related information necessary to protect your account.</li>
              </ul>

              <h3 className="text-xl font-medium text-mystical-200 mb-3">2.3 Mental Health and Wellness Data</h3>
              <p className="mb-4">As a platform focused on psychological integration and personal development, we collect various types of sensitive information related to your mental health and wellness journey:</p>
              <ul className="list-disc pl-6 mb-4 space-y-2">
                <li><strong>Journal Entries and Reflections:</strong> The core of our platform involves your personal writing and reflection. This includes journal entries, responses to therapeutic prompts, personal insights, and any other written content you create within the platform. This information is among the most sensitive data we handle and receives the highest level of protection.</li>
                <li><strong>Assessment Responses and Results:</strong> Our platform includes a comprehensive 30-question psychological evaluation measuring six dimensions of shadow work progress. Your responses to these assessments, along with the generated results and insights, are stored to track your progress over time and provide personalized recommendations.</li>
                <li><strong>Emotional State Data:</strong> You may choose to log your current emotional states, including mood selections, intensity ratings, and contextual information about triggers or circumstances affecting your emotional well-being. This data helps our AI generate more relevant therapeutic prompts and track patterns in your emotional journey.</li>
                <li><strong>Progress Tracking Information:</strong> We collect data about your engagement with various platform features, including completion of assessments, frequency of journaling, participation in guided exercises, and progress toward personal goals you've set within the platform.</li>
                <li><strong>AI-Generated Content and Interactions:</strong> Our platform uses artificial intelligence to generate personalized therapeutic prompts, insights, and recommendations based on your input. We store both the AI-generated content and your interactions with it to improve the relevance and effectiveness of future recommendations.</li>
                <li><strong>Therapeutic Goals and Preferences:</strong> Information about your personal development objectives, areas of focus for shadow work, preferred types of exercises or prompts, and other preferences that help us customize your experience.</li>
              </ul>

              <h3 className="text-xl font-medium text-mystical-200 mb-3">2.4 Technical Information</h3>
              <p className="mb-4">To provide secure and reliable Services, we automatically collect certain technical information:</p>
              <ul className="list-disc pl-6 mb-4 space-y-2">
                <li><strong>Device Information:</strong> We collect information about the device you use to access our Services, including device type, operating system, browser type and version, screen resolution, and device identifiers. This information helps us optimize the platform for different devices and troubleshoot technical issues.</li>
                <li><strong>IP Address and Location Data:</strong> We collect your IP address to provide security features, prevent fraud, and comply with legal requirements. We may derive general location information (such as city or region) from your IP address to provide location-relevant features, but we do not collect precise geolocation data without your explicit consent.</li>
                <li><strong>Usage Patterns and Analytics:</strong> We collect information about how you interact with our Services, including pages visited, features used, time spent on different sections, click patterns, and navigation paths. This data helps us understand user behavior and improve the platform's usability and effectiveness.</li>
                <li><strong>Performance and Error Logs:</strong> We automatically collect information about platform performance, including page load times, error messages, system crashes, and other technical issues. This data is essential for maintaining platform reliability and identifying areas for improvement.</li>
                <li><strong>Session Information:</strong> We collect data about your sessions on the platform, including login times, session duration, and activity patterns. This information helps us provide security features and understand usage patterns.</li>
              </ul>

              <h3 className="text-xl font-medium text-mystical-200 mb-3">2.5 Information from Third Parties</h3>
              <p className="mb-4">In addition to information you provide directly and Google authentication data, we may receive information from other sources:</p>
              <ul className="list-disc pl-6 mb-4 space-y-2">
                <li><strong>Authentication Providers:</strong> Beyond Google, we may support additional authentication providers in the future. Any information received from these providers will be limited to basic profile information necessary for account creation and authentication.</li>
                <li><strong>Analytics and Service Providers:</strong> We may receive aggregated, anonymized information from our service providers about platform performance, user engagement patterns, and other metrics that help us improve our Services. This information does not include personally identifiable details.</li>
                <li><strong>Legal and Safety Sources:</strong> In rare circumstances, we may receive information from law enforcement, legal authorities, or safety organizations if required by law or necessary to protect user safety.</li>
              </ul>

              <h3 className="text-xl font-medium text-mystical-200 mb-3">2.6 Cookies and Tracking Technologies</h3>
              <p className="mb-4">We use various technologies to collect information automatically:</p>
              <ul className="list-disc pl-6 mb-4 space-y-2">
                <li><strong>Essential Cookies:</strong> These are necessary for the platform to function properly, including session management, authentication, and security features. These cookies cannot be disabled without affecting platform functionality.</li>
                <li><strong>Analytics Cookies:</strong> We use analytics tools to understand how users interact with our platform. These cookies help us identify popular features, understand user journeys, and optimize the user experience.</li>
                <li><strong>Preference Cookies:</strong> These cookies remember your settings and preferences, such as language selection, theme preferences, and other customization options.</li>
                <li><strong>Security Cookies:</strong> We use cookies to detect and prevent fraudulent activity, protect against unauthorized access, and maintain platform security.</li>
              </ul>
              <p className="mb-4">
                We do not use advertising cookies or share cookie data with advertising networks. Our use of tracking technologies is limited to improving platform functionality, security, and user experience.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-mystical-300 mb-4">3. How We Use Your Information</h2>
              <p className="mb-4">
                This section provides a comprehensive explanation of how we use the information we collect, with specific attention to Google user data usage as required for OAuth verification compliance.
              </p>
              
              <h3 className="text-xl font-medium text-mystical-200 mb-3">3.1 How We Use Google User Data</h3>
              <p className="mb-4">
                <strong>Google User Data Usage:</strong> We use your Google profile information (name, email address, profile picture) exclusively for account creation, authentication, and displaying your profile within our application. We will not use your Google data for any other purposes, including marketing, advertising, or sharing with third parties beyond what is explicitly disclosed in this policy.
              </p>
              <p className="mb-4">Specifically, we use Google user data for the following limited purposes:</p>
              <ul className="list-disc pl-6 mb-4 space-y-2">
                <li><strong>Account Creation and Management:</strong> Your Google email address serves as your unique account identifier, allowing you to create and access your ShadowPath account. Your name is used to personalize your experience and create your user profile within our platform.</li>
                <li><strong>Authentication and Security:</strong> We use your Google authentication data to verify your identity when you log in, providing a secure and convenient access method that leverages Google's robust security infrastructure.</li>
                <li><strong>Profile Personalization:</strong> Your Google profile picture and name are displayed within your ShadowPath profile to create a personalized experience and help you recognize your account across different platform features.</li>
                <li><strong>Communication:</strong> We use your Google email address to send you important account-related communications, such as security notifications, password reset instructions, and critical platform updates. We do not use your Google email for marketing communications unless you separately opt in to such communications.</li>
              </ul>
              <p className="mb-4">
                We do not use your Google data for any purposes beyond providing you with the core authentication and personalization features of our shadow work therapy platform. We do not analyze your Google data for advertising purposes, do not share it with advertising networks, and do not use it to build marketing profiles or target advertisements.
              </p>

              <h3 className="text-xl font-medium text-mystical-200 mb-3">3.2 Primary Uses of Your Information</h3>
              <ul className="list-disc pl-6 mb-4 space-y-2">
                <li><strong>Providing Core Services:</strong> The primary purpose for collecting your information is to deliver our AI-powered shadow work therapy services. This includes generating personalized therapeutic prompts based on your emotional state and progress, providing insights and analysis of your journal entries, tracking your psychological development over time, and offering customized recommendations for your personal growth journey.</li>
                <li><strong>Personalization and Customization:</strong> We use your information to tailor the platform experience to your individual needs and preferences. This includes customizing the types of therapeutic prompts you receive, adjusting the platform interface to match your preferences, recommending relevant exercises and activities based on your goals, and providing insights that are specifically relevant to your personal development journey.</li>
                <li><strong>Progress Tracking and Analytics:</strong> Your assessment responses, journal entries, and engagement data help us track your progress through your shadow work journey. We analyze patterns in your emotional states, identify areas of growth and challenge, provide visual representations of your progress over time, and generate insights about your psychological development patterns.</li>
                <li><strong>AI Enhancement and Learning:</strong> We use aggregated, anonymized data to improve our AI algorithms and therapeutic content. This includes training our AI to generate more effective therapeutic prompts, improving the relevance of insights and recommendations, enhancing pattern recognition capabilities, and developing new features that better serve user needs. Importantly, this AI training uses only anonymized data that cannot be traced back to individual users.</li>
              </ul>

              <h3 className="text-xl font-medium text-mystical-200 mb-3">3.3 Platform Improvement and Development</h3>
              <ul className="list-disc pl-6 mb-4 space-y-2">
                <li><strong>Service Enhancement:</strong> We analyze usage patterns and user feedback to continuously improve our Services. This includes identifying popular features and areas for expansion, understanding user journeys and optimizing the experience, detecting and resolving technical issues, and developing new therapeutic tools and resources.</li>
                <li><strong>Research and Development:</strong> We may use aggregated, anonymized data for research purposes related to digital mental health, shadow work effectiveness, and personal development methodologies. This research helps us advance the field of digital therapeutics and improve our understanding of effective online psychological support. All research use of data is conducted with appropriate anonymization and aggregation to protect individual privacy.</li>
                <li><strong>Quality Assurance:</strong> We use your information to ensure the quality and effectiveness of our Services, including monitoring platform performance and reliability, identifying and addressing user experience issues, ensuring the accuracy and relevance of AI-generated content, and maintaining high standards of therapeutic support.</li>
              </ul>

              <h3 className="text-xl font-medium text-mystical-200 mb-3">3.4 Communication and Support</h3>
              <ul className="list-disc pl-6 mb-4 space-y-2">
                <li><strong>Customer Support:</strong> We use your contact information to provide customer support and respond to your inquiries. This includes troubleshooting technical issues, answering questions about platform features, providing guidance on using therapeutic tools effectively, and addressing any concerns about your account or privacy.</li>
                <li><strong>Important Notifications:</strong> We use your email address to send critical communications about your account and our Services, including security alerts and account protection notifications, changes to our terms of service or privacy policy, platform maintenance and update announcements, and safety-related communications if we detect potential risks to your well-being.</li>
                <li><strong>Optional Communications:</strong> With your explicit consent, we may send you additional communications such as newsletters about mental health and personal development, updates about new platform features and tools, educational content related to shadow work and psychological integration, and invitations to participate in research or feedback opportunities.</li>
              </ul>

              <h3 className="text-xl font-medium text-mystical-200 mb-3">3.5 Security and Legal Compliance</h3>
              <ul className="list-disc pl-6 mb-4 space-y-2">
                <li><strong>Platform Security:</strong> We use your information to maintain the security and integrity of our platform, including detecting and preventing fraudulent activity, protecting against unauthorized access and cyber threats, monitoring for suspicious behavior or policy violations, and maintaining audit logs for security purposes.</li>
                <li><strong>Legal Compliance:</strong> We may use your information to comply with applicable laws and regulations, including responding to legal requests and court orders, cooperating with law enforcement when legally required, meeting regulatory requirements for data protection and privacy, and protecting our legal rights and interests.</li>
                <li><strong>Safety and Crisis Prevention:</strong> Given the mental health focus of our platform, we may use your information to identify potential safety concerns and provide appropriate resources. This includes detecting language or patterns that may indicate crisis situations, providing relevant crisis support resources and contact information, and, in extreme circumstances where we believe there is imminent risk of harm, contacting appropriate authorities or emergency services.</li>
              </ul>

              <h3 className="text-xl font-medium text-mystical-200 mb-3">3.6 Data Processing Legal Bases</h3>
              <p className="mb-4">Under applicable privacy laws, we process your information based on several legal grounds:</p>
              <ul className="list-disc pl-6 mb-4 space-y-2">
                <li><strong>Consent:</strong> For certain types of data processing, particularly involving sensitive personal information, we rely on your explicit consent. This includes processing your mental health and wellness data for therapeutic purposes, using your information for research and development activities, and sending you optional marketing or educational communications.</li>
                <li><strong>Contract Performance:</strong> We process information necessary to provide the Services you've requested and to fulfill our contractual obligations to you. This includes basic account management, providing core platform features, and delivering the therapeutic services you've signed up for.</li>
                <li><strong>Legitimate Interests:</strong> We may process information based on our legitimate business interests, provided these interests do not override your privacy rights. This includes improving our Services, ensuring platform security, conducting business analytics, and developing new features that benefit our user community.</li>
                <li><strong>Legal Obligations:</strong> We process information when required to comply with applicable laws, regulations, or legal processes. This includes maintaining records for regulatory compliance, responding to legal requests, and meeting data protection requirements.</li>
              </ul>

              <h3 className="text-xl font-medium text-mystical-200 mb-3">3.7 Automated Decision-Making and AI Processing</h3>
              <p className="mb-4">Our platform uses artificial intelligence and automated systems to enhance your therapeutic experience. We want to be transparent about how these systems work:</p>
              <ul className="list-disc pl-6 mb-4 space-y-2">
                <li><strong>AI-Generated Therapeutic Content:</strong> Our AI analyzes your journal entries, assessment responses, and emotional state data to generate personalized therapeutic prompts and insights. This automated processing is designed to provide more relevant and effective support for your personal development journey.</li>
                <li><strong>Pattern Recognition:</strong> We use automated systems to identify patterns in your emotional states, progress indicators, and engagement with platform features. These insights help you understand your psychological development and identify areas for focus.</li>
                <li><strong>Risk Assessment:</strong> Our systems may automatically analyze content for potential safety concerns, such as language indicating crisis situations or self-harm risk. This automated monitoring is designed to ensure appropriate safety resources are provided when needed.</li>
              </ul>
              <p className="mb-4">
                You have the right to request human review of any automated decisions that significantly affect you, and you can contact us to discuss how our AI systems work and how they impact your experience on the platform.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-mystical-300 mb-4">4. Information Sharing and Disclosure</h2>
              <p className="mb-4">
                This section provides comprehensive details about when, how, and with whom we share your information, with specific attention to Google user data sharing requirements for OAuth verification compliance.
              </p>
              
              <h3 className="text-xl font-medium text-mystical-200 mb-3">4.1 Google User Data Sharing</h3>
              <p className="mb-4">
                <strong>Google User Data Sharing Policy:</strong> We do not sell, trade, rent, or share your Google user data with any third parties. Your Google profile information (name, email address, profile picture) is used exclusively within our platform for authentication and personalization purposes. We do not transfer or disclose your Google data to third parties for any purpose other than those explicitly stated in this privacy policy.
              </p>
              <p className="mb-4">Specifically regarding Google user data:</p>
              <ul className="list-disc pl-6 mb-4 space-y-2">
                <li><strong>No Third-Party Sales or Transfers:</strong> We will never sell your Google user data to third parties, share it with advertising networks, provide it to data brokers or marketing companies, or use it for any commercial purposes beyond providing our core Services.</li>
                <li><strong>Limited Service Provider Access:</strong> The only exception to our no-sharing policy involves essential service providers who require access to provide core platform functionality. These providers are bound by strict contractual obligations to protect your data and use it only for the specific services they provide to us.</li>
                <li><strong>No Marketing or Advertising Use:</strong> We do not use your Google user data for marketing purposes, advertising targeting, building user profiles for commercial use, or any promotional activities beyond our direct Services.</li>
              </ul>

              <h3 className="text-xl font-medium text-mystical-200 mb-3">4.2 General Data Sharing Policy</h3>
              <p className="mb-4">
                We maintain a strict policy of not selling, trading, or renting your personal information to third parties. We share your information only in the following limited circumstances, and always with appropriate safeguards to protect your privacy:
              </p>

              <h3 className="text-xl font-medium text-mystical-200 mb-3">4.3 Service Providers and Business Partners</h3>
              <p className="mb-4">
                We work with carefully selected service providers who help us deliver and improve our Services. These providers have access to your information only to the extent necessary to perform their specific functions:
              </p>
              <ul className="list-disc pl-6 mb-4 space-y-2">
                <li><strong>Authentication Services:</strong> We use Clerk Auth for secure user management and Google OAuth integration. Clerk processes authentication data, session management information, and basic account details necessary to provide secure login functionality. Clerk is bound by strict data processing agreements and security requirements.</li>
                <li><strong>AI and Machine Learning Services:</strong> We use OpenAI for AI-powered content generation and therapeutic prompt creation. Importantly, we do not share personal identifiers or sensitive personal information with OpenAI. We use anonymized, aggregated data patterns to generate therapeutic content, ensuring that your individual identity and specific personal details remain protected.</li>
                <li><strong>Database and Hosting Services:</strong> We use Neon Database for secure data storage with encryption and Replit for hosting and infrastructure. These providers have access to encrypted data necessary to provide storage and hosting services but are contractually prohibited from accessing or using your personal information for any other purposes.</li>
                <li><strong>Analytics and Performance Monitoring:</strong> We may use analytics services to understand platform performance and user experience. These services receive only aggregated, anonymized data that cannot be traced back to individual users.</li>
              </ul>
              <p className="mb-4">All service providers are required to:</p>
              <ul className="list-disc pl-6 mb-4 space-y-1">
                <li>Implement appropriate technical and organizational security measures</li>
                <li>Use your information only for the specific services they provide to us</li>
                <li>Not retain your information longer than necessary to provide their services</li>
                <li>Not share your information with any other parties</li>
                <li>Comply with applicable data protection laws and regulations</li>
              </ul>

              <h3 className="text-xl font-medium text-mystical-200 mb-3">4.4 Legal Requirements and Safety</h3>
              <p className="mb-4">We may disclose your information in certain legal and safety circumstances:</p>
              <ul className="list-disc pl-6 mb-4 space-y-2">
                <li><strong>Legal Compliance:</strong> We may share your information when required by law, including responding to valid legal requests such as subpoenas, court orders, or search warrants; complying with regulatory investigations or audits; meeting legal obligations under applicable privacy laws; and cooperating with law enforcement when legally mandated.</li>
                <li><strong>Safety and Emergency Situations:</strong> Given the mental health focus of our platform, we may share information in emergency situations where we believe there is an imminent risk of harm. This includes contacting emergency services if we detect immediate threats of self-harm or suicide, reaching out to mental health crisis professionals when appropriate, and providing information to authorities when legally required to prevent harm to you or others.</li>
                <li><strong>Protection of Rights:</strong> We may share information to protect our legal rights and interests, including defending against legal claims or litigation, investigating potential violations of our terms of service, protecting against fraud, abuse, or security threats, and enforcing our agreements and policies.</li>
              </ul>

              <h3 className="text-xl font-medium text-mystical-200 mb-3">4.5 Business Transfers</h3>
              <p className="mb-4">
                In the event of a merger, acquisition, sale of assets, or other business transfer, your information may be transferred to the new entity. In such circumstances:
              </p>
              <ul className="list-disc pl-6 mb-4 space-y-2">
                <li><strong>Advance Notice:</strong> We will provide advance notice of any such transfer and how it may affect your personal information</li>
                <li><strong>Continued Protection:</strong> The acquiring entity will be required to honor the commitments made in this privacy policy</li>
                <li><strong>Opt-Out Rights:</strong> You will have the opportunity to delete your account and data before any transfer if you do not wish your information to be transferred</li>
                <li><strong>Regulatory Compliance:</strong> Any transfer will comply with applicable data protection laws and regulations</li>
              </ul>

              <h3 className="text-xl font-medium text-mystical-200 mb-3">4.6 Aggregated and Anonymized Data</h3>
              <p className="mb-4">
                We may share aggregated, anonymized data that cannot be used to identify individual users:
              </p>
              <ul className="list-disc pl-6 mb-4 space-y-2">
                <li><strong>Research and Development:</strong> We may share anonymized insights about digital mental health trends, therapeutic effectiveness patterns, and user engagement metrics with researchers, academic institutions, and mental health organizations to advance the field of digital therapeutics.</li>
                <li><strong>Industry Analytics:</strong> We may provide aggregated usage statistics and platform performance metrics to industry partners and stakeholders to support the development of digital mental health standards and best practices.</li>
                <li><strong>Public Health Research:</strong> With appropriate anonymization safeguards, we may contribute de-identified data to public health research initiatives focused on understanding mental health trends and improving therapeutic interventions.</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-mystical-300 mb-4">5. Data Security and Protection</h2>
              <p className="mb-4">
                Protecting your personal information is fundamental to our mission. We implement comprehensive security measures designed to safeguard your data against unauthorized access, disclosure, alteration, or destruction. Given the sensitive nature of mental health information, we apply multiple layers of protection to ensure your privacy and security.
              </p>

              <h3 className="text-xl font-medium text-mystical-200 mb-3">5.1 Technical Security Measures</h3>
              <ul className="list-disc pl-6 mb-4 space-y-2">
                <li><strong>Encryption in Transit and at Rest:</strong> All data transmitted between your device and our servers is protected using industry-standard TLS/SSL encryption. Data stored in our databases is encrypted using AES-256 encryption standards.</li>
                <li><strong>Secure Authentication:</strong> We use Clerk Auth's enterprise-grade authentication system with OAuth 2.0 protocols for secure user authentication. This includes support for multi-factor authentication and secure session management.</li>
                <li><strong>Database Security:</strong> Our PostgreSQL databases are hosted on secure cloud infrastructure with encryption at rest, regular security patching, and access controls that limit database access to authorized personnel only.</li>
                <li><strong>Network Security:</strong> Our infrastructure includes firewalls, intrusion detection systems, and regular security monitoring to protect against unauthorized access and cyber threats.</li>
                <li><strong>Secure Development Practices:</strong> Our development team follows secure coding practices, including regular security reviews, vulnerability assessments, and penetration testing.</li>
              </ul>

              <h3 className="text-xl font-medium text-mystical-200 mb-3">5.2 Organizational Security Measures</h3>
              <ul className="list-disc pl-6 mb-4 space-y-2">
                <li><strong>Access Controls:</strong> We implement strict access controls based on the principle of least privilege. Only authorized personnel who require access to perform their job functions have access to personal information.</li>
                <li><strong>Employee Training:</strong> All personnel with access to personal information receive regular security and privacy training, including specific training on handling sensitive mental health information.</li>
                <li><strong>Background Checks:</strong> Personnel with access to sensitive information undergo appropriate background checks and are bound by confidentiality agreements.</li>
                <li><strong>Regular Security Audits:</strong> We conduct regular internal security audits and engage third-party security firms to perform independent assessments of our security posture.</li>
                <li><strong>Incident Response Plan:</strong> We maintain a comprehensive incident response plan to quickly identify, contain, and remediate any security incidents.</li>
              </ul>

              <h3 className="text-xl font-medium text-mystical-200 mb-3">5.3 Data Protection Specific to Mental Health Information</h3>
              <ul className="list-disc pl-6 mb-4 space-y-2">
                <li><strong>Enhanced Encryption:</strong> Mental health data, including journal entries and assessment responses, receive additional layers of encryption and access controls.</li>
                <li><strong>Segregated Storage:</strong> Particularly sensitive information is stored in segregated systems with enhanced security measures and limited access.</li>
                <li><strong>Anonymization for Analytics:</strong> When using data for platform improvement or research purposes, we employ advanced anonymization techniques to ensure individual privacy is protected.</li>
                <li><strong>Crisis Detection Safeguards:</strong> Our automated crisis detection systems are designed with privacy-by-design principles, analyzing content patterns while maintaining strict confidentiality.</li>
              </ul>

              <h3 className="text-xl font-medium text-mystical-200 mb-3">5.4 Third-Party Security</h3>
              <p className="mb-4">
                All third-party service providers who have access to your information are required to maintain security standards that meet or exceed our own requirements:
              </p>
              <ul className="list-disc pl-6 mb-4 space-y-2">
                <li><strong>Contractual Safeguards:</strong> All service providers are bound by comprehensive data processing agreements that include strict security and confidentiality requirements.</li>
                <li><strong>Regular Assessments:</strong> We regularly assess the security practices of our service providers and require them to demonstrate compliance with applicable security standards.</li>
                <li><strong>Limited Access:</strong> Third-party access to your information is limited to the minimum necessary to provide their specific services.</li>
              </ul>

              <h3 className="text-xl font-medium text-mystical-200 mb-3">5.5 Security Incident Response</h3>
              <p className="mb-4">
                In the unlikely event of a security incident affecting your personal information:
              </p>
              <ul className="list-disc pl-6 mb-4 space-y-2">
                <li><strong>Immediate Response:</strong> We will immediately take steps to contain the incident and assess the scope of any potential data exposure.</li>
                <li><strong>User Notification:</strong> If the incident poses a risk to your privacy or security, we will notify you promptly with details about what happened, what information was involved, and what steps we are taking to address the incident.</li>
                <li><strong>Regulatory Notification:</strong> We will comply with all applicable legal requirements for reporting security incidents to relevant authorities.</li>
                <li><strong>Remediation:</strong> We will take appropriate steps to remediate the incident and prevent similar occurrences in the future.</li>
              </ul>

              <h3 className="text-xl font-medium text-mystical-200 mb-3">5.6 Your Role in Security</h3>
              <p className="mb-4">
                While we implement comprehensive security measures, your participation is essential for maintaining the security of your account:
              </p>
              <ul className="list-disc pl-6 mb-4 space-y-2">
                <li><strong>Strong Passwords:</strong> Use strong, unique passwords for your account and enable multi-factor authentication when available.</li>
                <li><strong>Secure Access:</strong> Log out of your account when using shared or public devices, and avoid accessing your account over unsecured networks.</li>
                <li><strong>Suspicious Activity:</strong> Report any suspicious account activity or security concerns to us immediately.</li>
                <li><strong>Software Updates:</strong> Keep your devices and browsers updated with the latest security patches.</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-mystical-300 mb-4">6. Your Rights and Choices</h2>
              <p className="mb-4">
                We believe in empowering you with control over your personal information. You have several important rights regarding your data, and we provide multiple ways for you to exercise these rights. This section outlines your rights under various privacy laws and how to exercise them.
              </p>

              <h3 className="text-xl font-medium text-mystical-200 mb-3">6.1 Universal Privacy Rights</h3>
              <p className="mb-4">Regardless of your location, you have the following rights regarding your personal information:</p>
              <ul className="list-disc pl-6 mb-4 space-y-2">
                <li><strong>Right to Access:</strong> You can request copies of your personal data and information about how we process it.</li>
                <li><strong>Right to Rectification:</strong> You can request correction of inaccurate or incomplete personal information.</li>
                <li><strong>Right to Erasure:</strong> You can request deletion of your personal data under certain circumstances.</li>
                <li><strong>Right to Data Portability:</strong> You can request to receive your personal data in a structured, machine-readable format.</li>
                <li><strong>Right to Restriction:</strong> You can request that we limit the processing of your personal data under certain circumstances.</li>
                <li><strong>Right to Object:</strong> You can object to certain types of processing, including direct marketing.</li>
                <li><strong>Right to Withdraw Consent:</strong> Where processing is based on consent, you can withdraw that consent at any time.</li>
              </ul>

              <h3 className="text-xl font-medium text-mystical-200 mb-3">6.2 How to Exercise Your Rights</h3>
              <ul className="list-disc pl-6 mb-4 space-y-2">
                <li><strong>Account Settings:</strong> Many privacy controls are available directly through your account settings.</li>
                <li><strong>Email Requests:</strong> Submit privacy requests by emailing privacy@shadowpath.life.</li>
                <li><strong>In-Platform Requests:</strong> Submit requests directly through the platform using our privacy request form.</li>
              </ul>

              <h3 className="text-xl font-medium text-mystical-200 mb-3">6.3 Response Timeline</h3>
              <p className="mb-4">
                We will respond to privacy requests within 30 days of receipt, or as required by applicable law. For complex requests, we may extend this period by an additional 60 days with notification.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-mystical-300 mb-4">7. Data Retention and Deletion</h2>
              
              <h3 className="text-xl font-medium text-mystical-200 mb-3">7.1 Retention Principles</h3>
              <p className="mb-4">
                Our data retention practices are guided by the principle of data minimization. We retain personal information only for as long as necessary to fulfill the purposes for which it was collected, comply with legal obligations, resolve disputes, and enforce our agreements. When determining retention periods, we consider the sensitivity of the information, the purposes for processing, applicable legal requirements, and your reasonable expectations.
              </p>

              <h3 className="text-xl font-medium text-mystical-200 mb-3">7.2 Specific Retention Periods</h3>
              <ul className="list-disc pl-6 mb-4 space-y-2">
                <li><strong>Google User Data:</strong> Retained for the duration of your account and deleted within 30 days of account closure, unless longer retention is required by law.</li>
                <li><strong>Account Information:</strong> Retained for the life of your account and for up to 7 years after account closure for legal compliance purposes.</li>
                <li><strong>Journal Entries and Therapeutic Content:</strong> Retained until you delete them individually or close your account. We provide tools for selective deletion of journal entries.</li>
                <li><strong>Assessment Data:</strong> Retained for the life of your account to track progress. Deleted within 30 days of account closure unless you specifically request earlier deletion.</li>
                <li><strong>Communication Records:</strong> Customer support communications retained for 3 years. Marketing communications retained until you unsubscribe or close your account.</li>
                <li><strong>Technical and Usage Data:</strong> System logs retained for 90 days. Aggregated analytics data retained for 2 years in anonymized form.</li>
                <li><strong>Security and Fraud Prevention Data:</strong> Retained for up to 5 years or as required by law to detect and prevent fraudulent activity.</li>
                <li><strong>Legal Compliance Data:</strong> Retained as required by applicable laws and regulations, which may vary by jurisdiction.</li>
              </ul>

              <h3 className="text-xl font-medium text-mystical-200 mb-3">7.3 Data Deletion Process</h3>
              <p className="mb-4">
                We provide multiple options for data deletion to give you control over your information:
              </p>
              <ul className="list-disc pl-6 mb-4 space-y-2">
                <li><strong>Selective Deletion:</strong> You can delete individual journal entries, assessment results, or other specific data through your account settings.</li>
                <li><strong>Account Deactivation:</strong> Temporarily suspend your account while preserving your data for potential future reactivation.</li>
                <li><strong>Complete Account Deletion:</strong> Permanently delete your account and all associated data. This action is irreversible.</li>
                <li><strong>Automatic Deletion:</strong> Data is automatically deleted according to our retention schedules outlined above.</li>
              </ul>

              <h3 className="text-xl font-medium text-mystical-200 mb-3">7.4 Secure Deletion Procedures</h3>
              <p className="mb-4">
                When we delete your information, we use secure deletion methods to ensure the data cannot be recovered:
              </p>
              <ul className="list-disc pl-6 mb-4 space-y-2">
                <li><strong>Database Deletion:</strong> Data is permanently removed from our active databases and cannot be recovered through normal system operations.</li>
                <li><strong>Backup Removal:</strong> Data is removed from backup systems according to our backup retention schedule, typically within 90 days.</li>
                <li><strong>Third-Party Deletion:</strong> We ensure that any data shared with service providers is also deleted according to our data processing agreements.</li>
                <li><strong>Physical Media:</strong> Any data stored on physical media is securely wiped or destroyed according to industry standards.</li>
              </ul>

              <h3 className="text-xl font-medium text-mystical-200 mb-3">7.5 Exceptions to Deletion</h3>
              <p className="mb-4">
                In certain limited circumstances, we may retain information even after a deletion request:
              </p>
              <ul className="list-disc pl-6 mb-4 space-y-2">
                <li><strong>Legal Requirements:</strong> Information required to be retained by law, regulation, or court order.</li>
                <li><strong>Safety and Security:</strong> Information necessary to protect the safety and security of our users or the public.</li>
                <li><strong>Fraud Prevention:</strong> Information necessary to detect, prevent, or investigate fraud or other illegal activities.</li>
                <li><strong>Dispute Resolution:</strong> Information necessary to resolve existing disputes or legal claims.</li>
                <li><strong>Aggregated Data:</strong> De-identified, aggregated data that cannot be linked back to you personally.</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-mystical-300 mb-4">8. International Data Transfers</h2>
              <p className="mb-4">
                Our Services are operated globally, and your personal information may be transferred to, processed, and stored in countries other than your country of residence. These countries may have data protection laws that differ from those in your jurisdiction. We take appropriate measures to ensure that your personal information receives adequate protection wherever it is processed.
              </p>

              <h3 className="text-xl font-medium text-mystical-200 mb-3">8.1 Legal Basis for Transfers</h3>
              <p className="mb-4">When we transfer personal information internationally, we rely on the following legal mechanisms:</p>
              <ul className="list-disc pl-6 mb-4 space-y-2">
                <li><strong>Adequacy Decisions:</strong> Transfers to countries that have been deemed to provide adequate protection by relevant authorities.</li>
                <li><strong>Standard Contractual Clauses:</strong> Use of contractual safeguards approved by regulatory authorities to ensure appropriate data protection.</li>
                <li><strong>Certification Programs:</strong> Participation in recognized certification programs that provide appropriate safeguards.</li>
                <li><strong>Explicit Consent:</strong> Where you have provided explicit consent for the transfer after being informed of the potential risks.</li>
              </ul>

              <h3 className="text-xl font-medium text-mystical-200 mb-3">8.2 Safeguards for International Transfers</h3>
              <ul className="list-disc pl-6 mb-4 space-y-2">
                <li><strong>Contractual Protection:</strong> All international data transfers are governed by contracts that require the receiving party to provide adequate protection for your personal information.</li>
                <li><strong>Regular Assessments:</strong> We regularly assess the data protection practices of countries and organizations that receive personal information to ensure continued adequacy of protection.</li>
                <li><strong>Additional Security Measures:</strong> We implement additional technical and organizational measures when transferring data to countries with less robust data protection frameworks.</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-mystical-300 mb-4">9. Children's Privacy</h2>
              <p className="mb-4">
                Protecting the privacy of children is particularly important to us. Our Services are not intended for, and we do not knowingly collect personal information from, individuals under the age of 18 years ("Children" or "Child").
              </p>

              <h3 className="text-xl font-medium text-mystical-200 mb-3">9.1 Age Restrictions</h3>
              <ul className="list-disc pl-6 mb-4 space-y-2">
                <li><strong>Minimum Age:</strong> You must be at least 18 years old to use our Services. We do not provide Services to anyone under 18.</li>
                <li><strong>Age Verification:</strong> We may implement age verification measures to ensure compliance with this policy.</li>
                <li><strong>Parental Supervision:</strong> If you are a parent or guardian and believe your child has provided us with personal information, please contact us immediately.</li>
              </ul>

              <h3 className="text-xl font-medium text-mystical-200 mb-3">9.2 Discovery of Child Information</h3>
              <p className="mb-4">
                If we discover that we have collected personal information from a Child, we will take immediate steps to:
              </p>
              <ul className="list-disc pl-6 mb-4 space-y-2">
                <li><strong>Cease Collection:</strong> Immediately stop collecting any additional personal information from the Child.</li>
                <li><strong>Delete Information:</strong> Delete all personal information we have collected from the Child from our systems.</li>
                <li><strong>Terminate Account:</strong> Terminate any account associated with the Child.</li>
                <li><strong>Parental Notification:</strong> Where possible and appropriate, notify the Child's parent or guardian.</li>
              </ul>

              <h3 className="text-xl font-medium text-mystical-200 mb-3">9.3 Reporting Child Information</h3>
              <p className="mb-4">
                If you believe we have collected information from a Child, please contact us immediately at privacy@shadowpath.life with the following information:
              </p>
              <ul className="list-disc pl-6 mb-4 space-y-2">
                <li>The name and age of the Child</li>
                <li>The Child's email address or username</li>
                <li>Your relationship to the Child</li>
                <li>Any other relevant information that will help us identify and remove the Child's information</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-mystical-300 mb-4">10. State-Specific Privacy Rights</h2>
              <p className="mb-4">
                Residents of certain U.S. states have additional privacy rights under state laws. This section outlines the specific rights available to residents of states with comprehensive privacy legislation.
              </p>

              <h3 className="text-xl font-medium text-mystical-200 mb-3">10.1 California Residents (CCPA/CPRA)</h3>
              <p className="mb-4">California residents have additional rights under the California Consumer Privacy Act (CCPA) and California Privacy Rights Act (CPRA):</p>
              <ul className="list-disc pl-6 mb-4 space-y-2">
                <li><strong>Right to Know:</strong> Request information about the categories and specific pieces of personal information we have collected about you.</li>
                <li><strong>Right to Delete:</strong> Request deletion of personal information we have collected from you.</li>
                <li><strong>Right to Correct:</strong> Request correction of inaccurate personal information.</li>
                <li><strong>Right to Opt-Out of Sale/Sharing:</strong> We do not sell or share personal information for advertising purposes.</li>
                <li><strong>Right to Limit Sensitive Personal Information:</strong> Request limits on the use of sensitive personal information.</li>
                <li><strong>Non-Discrimination:</strong> You will not receive discriminatory treatment for exercising your privacy rights.</li>
              </ul>

              <h3 className="text-xl font-medium text-mystical-200 mb-3">10.2 Other State Rights</h3>
              <p className="mb-4">Residents of the following states have similar privacy rights under their respective state laws:</p>
              <ul className="list-disc pl-6 mb-4 space-y-2">
                <li><strong>Virginia (VCDPA):</strong> Right to access, correct, delete, and obtain a copy of personal data.</li>
                <li><strong>Colorado (CPA):</strong> Right to access, correct, delete, and data portability.</li>
                <li><strong>Connecticut (CTDPA):</strong> Right to access, correct, delete, and data portability.</li>
                <li><strong>Utah (UCPA):</strong> Right to access, delete, and data portability.</li>
                <li><strong>Iowa (ICDPA), Delaware (DPDPA), New Hampshire (NHPA), Nebraska (NDPA), New Jersey (NJDPL), Tennessee (TIPA), Minnesota (MCDPA), Maryland (MODPA):</strong> Rights vary by state but generally include access, deletion, and data portability rights.</li>
              </ul>

              <h3 className="text-xl font-medium text-mystical-200 mb-3">10.3 Exercising State-Specific Rights</h3>
              <p className="mb-4">
                To exercise your state-specific privacy rights, please contact us at privacy@shadowpath.life or use the privacy request form in your account settings. We may need to verify your identity and state residency before processing your request.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-mystical-300 mb-4">11. Changes to This Privacy Policy</h2>
              <p className="mb-4">
                We may update this Privacy Policy from time to time to reflect changes in our practices, technology, legal requirements, or other factors. When we make changes, we are committed to providing you with appropriate notice and ensuring you understand how the changes affect your privacy rights.
              </p>

              <h3 className="text-xl font-medium text-mystical-200 mb-3">11.1 Types of Changes</h3>
              <ul className="list-disc pl-6 mb-4 space-y-2">
                <li><strong>Material Changes:</strong> Significant changes that affect your privacy rights or how we use your information will be communicated with prominent notice.</li>
                <li><strong>Administrative Changes:</strong> Minor updates, clarifications, or contact information changes may be made without additional notice beyond updating this policy.</li>
                <li><strong>Legal Updates:</strong> Changes required by new laws or regulations will be implemented as required and communicated appropriately.</li>
              </ul>

              <h3 className="text-xl font-medium text-mystical-200 mb-3">11.2 Notice of Changes</h3>
              <p className="mb-4">When we make material changes to this Privacy Policy, we will provide notice through:</p>
              <ul className="list-disc pl-6 mb-4 space-y-2">
                <li><strong>Email Notification:</strong> We will send an email to the address associated with your account explaining the changes.</li>
                <li><strong>Platform Notice:</strong> We will display prominent notice within our platform when you log in.</li>
                <li><strong>Updated Policy:</strong> We will update the "Last Updated" date at the top of this policy and maintain a change log of significant updates.</li>
              </ul>

              <h3 className="text-xl font-medium text-mystical-200 mb-3">11.3 Your Options</h3>
              <p className="mb-4">
                If you disagree with changes to this Privacy Policy, you have several options:
              </p>
              <ul className="list-disc pl-6 mb-4 space-y-2">
                <li><strong>Continue Using Services:</strong> Your continued use of our Services after the effective date of changes constitutes acceptance of the updated policy.</li>
                <li><strong>Contact Us:</strong> You can contact us with questions or concerns about the changes.</li>
                <li><strong>Close Your Account:</strong> If you do not agree with the changes, you can close your account and request deletion of your data before the changes take effect.</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-mystical-300 mb-4">12. Contact Us</h2>
              <p className="mb-4">
                We are committed to addressing your privacy questions and concerns promptly and thoroughly. If you have any questions about this Privacy Policy, our privacy practices, or wish to exercise your privacy rights, please contact us using the information below.
              </p>

              <h3 className="text-xl font-medium text-mystical-200 mb-3">12.1 Privacy Contact Information</h3>
              <div className="bg-mystical-900/50 p-6 rounded-lg mb-4">
                <div className="space-y-3">
                  <p><strong>Email:</strong> privacy@shadowpath.life</p>
                  <p><strong>Subject Line:</strong> Please include "Privacy Request" or "Privacy Question" in your subject line for faster processing</p>
                  <p><strong>Response Time:</strong> We typically respond to privacy inquiries within 1-2 business days</p>
                  <p><strong>Data Protection Officer:</strong> For GDPR-related inquiries, you can reach our Data Protection Officer at dpo@shadowpath.life</p>
                </div>
              </div>

              <h3 className="text-xl font-medium text-mystical-200 mb-3">12.2 General Support</h3>
              <div className="bg-mystical-900/50 p-6 rounded-lg mb-4">
                <div className="space-y-3">
                  <p><strong>General Support:</strong> support@shadowpath.life</p>
                  <p><strong>Technical Issues:</strong> tech@shadowpath.life</p>
                  <p><strong>Crisis Support:</strong> If you are experiencing a mental health emergency, please contact emergency services (911 in the US) or the 988 Suicide & Crisis Lifeline immediately</p>
                </div>
              </div>

              <h3 className="text-xl font-medium text-mystical-200 mb-3">12.3 Regulatory Authorities</h3>
              <p className="mb-4">
                If you are not satisfied with our response to your privacy concerns, you have the right to lodge a complaint with the relevant data protection authority in your jurisdiction. For residents of the European Union, you can find your local data protection authority through the European Data Protection Board website. For California residents, you can contact the California Privacy Protection Agency.
              </p>

              <h3 className="text-xl font-medium text-mystical-200 mb-3">12.4 Business Information</h3>
              <div className="bg-mystical-900/50 p-6 rounded-lg">
                <div className="space-y-3">
                  <p><strong>Company Name:</strong> ShadowPath</p>
                  <p><strong>Website:</strong> shadowpath.life</p>
                  <p><strong>Service Type:</strong> AI-Powered Shadow Work Therapy Platform</p>
                  <p><strong>Last Policy Update:</strong> June 18, 2025</p>
                </div>
              </div>
            </section>

            <section className="mt-12 p-6 bg-amber-900/20 rounded-lg border border-amber-500/30">
              <h2 className="text-xl font-semibold text-amber-400 mb-3">Important Notice</h2>
              <p className="text-amber-100">
                ShadowPath is a personal development tool and is not a substitute for professional mental health treatment. If you are experiencing a mental health crisis, please contact your local emergency services or a mental health professional immediately.
              </p>
            </section>
          </div>
        </div>
      </div>
    </div>
  );
}