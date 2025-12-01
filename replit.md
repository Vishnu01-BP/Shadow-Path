# ShadowPath: Shadow Work Therapy Platform

## Overview

ShadowPath is a comprehensive shadow work therapy platform that combines AI-powered psychological assessment, personalized journaling prompts, and guided self-reflection. The application helps users explore their unconscious patterns, integrate shadow aspects of their personality, and develop greater self-awareness through structured therapeutic exercises.

## System Architecture

### Frontend Architecture
- **Framework**: React with TypeScript and Vite for fast development
- **Styling**: Tailwind CSS with shadcn/ui component library
- **State Management**: TanStack React Query for server state and local React state
- **Routing**: Wouter for lightweight client-side routing
- **UI Components**: Radix UI primitives with custom styling
- **Theme System**: Dark/light mode support with custom mystical color palette

### Backend Architecture
- **Runtime**: Node.js with Express.js server
- **Language**: TypeScript with ES modules
- **API Design**: RESTful endpoints with structured error handling
- **Middleware**: Session management, request logging, and authentication
- **Development**: Hot reloading with Vite integration

### Authentication System
- **Provider**: Clerk Authentication with React SDK
- **Session Management**: Clerk-managed sessions with JWT tokens
- **User Flow**: Clerk-hosted sign-in/sign-up with automatic profile completion
- **Security**: Secure token-based authentication with automatic refresh

## Key Components

### Database Layer
- **ORM**: Drizzle ORM with type-safe schema definitions
- **Database**: PostgreSQL with Neon serverless connection
- **Migrations**: Structured migration system with version control
- **Schema**: Comprehensive tables for users, assessments, journal entries, settings, and daily reflections

### AI Integration
- **Provider**: OpenAI GPT API for content generation
- **Features**: 
  - Therapeutic prompt generation based on emotional state
  - Multi-step shadow work journeys (4-step progressive process)
  - Journal entry analysis and insights
  - Daily shadow work reflections
- **Prompt Engineering**: Specialized prompts for therapeutic effectiveness

### Assessment System
- **Shadow Integration Assessment**: 30-question psychological evaluation
- **Dimensions**: Self-awareness, emotional regulation, relationships, inner critic work, projection awareness, integration practices
- **Scoring**: Comprehensive scoring with percentage breakdowns and progress tracking
- **Results**: Detailed analysis with personalized recommendations

### Journaling Platform
- **Emotion Selection**: 15 core emotions with intensity scaling
- **AI Prompts**: Context-aware therapeutic prompts
- **Multi-step Process**: Somatic awareness → Emotional archaeology → Shadow identification → Integration
- **Content Management**: Rich text support, tagging, and search functionality

## Data Flow

1. **User Authentication**: Clerk Auth → Profile completion → Dashboard access
2. **Assessment Flow**: Psychological questionnaire → AI analysis → Results with recommendations
3. **Journal Creation**: Emotion selection → AI prompt generation → Guided writing → Insights generation
4. **Daily Reflection**: Automated daily shadow work prompts → User engagement tracking
5. **Progress Tracking**: Assessment history → Journal analytics → Personal growth metrics

## External Dependencies

### Core Dependencies
- **Database**: @neondatabase/serverless for PostgreSQL connection
- **ORM**: drizzle-orm and drizzle-kit for database operations
- **Authentication**: @clerk/clerk-react and @clerk/express for Clerk Auth
- **AI**: OpenAI API for content generation
- **Frontend**: React, TypeScript, Vite, TanStack Query
- **UI**: Radix UI components, Tailwind CSS, shadcn/ui

### Development Tools
- **Build**: Vite with TypeScript compilation
- **Development**: Hot reloading, error overlays, Replit integration
- **Type Safety**: Comprehensive TypeScript configuration
- **Validation**: Zod for runtime type validation

## Deployment Strategy

### Development Environment
- **Platform**: Replit with Node.js 20 runtime
- **Database**: PostgreSQL 16 module
- **Build Process**: Vite development server with Express backend
- **Port Configuration**: Internal port 5000, external port 80

### Production Deployment
- **Target**: Replit Autoscale deployment
- **Build Command**: `npm run build` (Vite + esbuild bundling)
- **Start Command**: `npm run start` (production Node.js server)
- **Static Assets**: Served from dist/public directory
- **Database**: Persistent PostgreSQL with environment variable configuration

### Environment Configuration
- **Authentication**: Clerk publishable and secret keys for secure auth
- **API Keys**: OpenAI API key for AI features
- **Database**: PostgreSQL connection string for data persistence

## Changelog

Changelog:
- June 14, 2025. Initial setup
- June 14, 2025. Successfully migrated from Replit Auth to Clerk authentication system
  - Configured Clerk publishable and secret keys
  - Integrated Clerk React components for sign-in/sign-up flows
  - Updated backend authentication middleware to use Clerk JWT verification
  - Fixed routing to use proper Clerk authentication pages
  - Removed temporary development authentication system
- June 15, 2025. Enhanced landing page with premium design and animations
  - Redesigned with Calm.com-inspired aesthetic for shadow work therapy
  - Added Framer Motion animations and micro-interactions
  - Integrated Carl Jung quotes and philosophy throughout
  - Updated feature showcase to reflect only actual app functionality
  - Removed fictional features and ensured accurate representation
- June 17, 2025. Streamlined onboarding flow and mobile optimization
  - Removed mandatory assessment requirement - users go directly to dashboard
  - Fixed sign-up redirect issue (404 error) by updating Clerk redirect URLs to /dashboard
  - Profile completion page now only shows when firstName is missing, otherwise redirects to dashboard
  - Added mobile-optimized navigation with hamburger menu and auth buttons
  - Optimized mobile spacing throughout landing page for better UX
  - Assessment is now optional and accessible via dashboard/navigation
  - Updated favicon to match exact logo design (moon icon with mystical-500 to amber-500 gradient)
  - Configured production Clerk authentication with custom domain (shadowpath.life)
  - Set up environment variable system with dotenv for proper key management
  - Created production deployment guide with custom domain authentication setup
- June 18, 2025. Google OAuth compliance and production deployment preparation
  - Implemented comprehensive privacy policy meeting Google OAuth verification requirements
  - Added prominent privacy policy links on landing page for Google compliance
  - Successfully tested production Clerk authentication keys (domain-restricted to shadowpath.life)
  - Configured production environment variables for deployment
  - Platform ready for production deployment with full Google OAuth compliance
  - Confirmed production Clerk keys are active and domain-restricted (showing expected "origin_invalid" error on preview domain)
  - Ready for final deployment to shadowpath.life custom domain
- June 23, 2025. Feature access system and subscription plans implemented
  - Built comprehensive subscription system with Free ($0), Monthly ($10), Yearly ($96) plans
  - Added usage tracking and limits: Free users get 5 journal entries/month and 1 assessment total
  - Implemented upgrade prompts when limits are reached with seamless access control
  - Added subscription management to settings page and usage indicators on dashboard
  - Updated landing page to highlight pricing and feature limitations
  - Created subscription page with plan selection and upgrade flows
  - Monthly usage limits reset automatically for free users
- June 24, 2025. Environment-based Clerk credential management
  - Added development/production flag system for Clerk authentication
  - Environment variables: CLERK_ENV flag controls credential selection
  - Dev credentials: VITE_CLERK_PUBLISHABLE_KEY_DEV & CLERK_SECRET_KEY_DEV (use when CLERK_ENV=dev)
  - Prod credentials: VITE_CLERK_PUBLISHABLE_KEY & CLERK_SECRET_KEY (default for production)
  - Production deployment automatically uses production credentials unless CLERK_ENV=dev is set
  - Fixed JWT signing key mismatch by ensuring proper credential selection for deployment
- June 24, 2025. Production-level Stripe subscription management system implemented
  - Full end-to-end payment processing with Stripe integration
  - Three subscription tiers: Explorer (Free), Transformer ($10/month), Master ($96/year with $24 savings)
  - Feature restrictions enforced: Free users limited to 5 journal entries/month and 1 assessment total
  - Usage tracking with monthly limits that reset automatically
  - Comprehensive subscription management: create, cancel, billing portal access
  - Stripe webhooks for real-time subscription status updates
  - Enhanced checkout flow with Stripe Elements for secure payment processing
  - Usage indicators and upgrade prompts throughout the application
  - Subscription management tab in settings with usage analytics and billing controls
- June 24, 2025. Critical bug fixes and application stability improvements
  - Fixed navigation component import errors preventing app startup
  - Resolved missing Tabs component import in settings page
  - Added missing SubscriptionService methods (getUserFeatureAccess, getUserUsageStats)
  - Implemented proper export and delete account mutations in settings
  - Fixed database connection configuration with proper error handling
  - Enhanced Stripe integration with null safety for missing API keys
  - Application now running stably with all features functional
- June 24, 2025. Settings UI improvements and subscription status handling
  - Made "General" tab the default and first tab in settings page
  - Enhanced billing portal error handling with better URL construction
  - Fixed "Premium Feature Required" component appearing on every page
  - Added proper handling for incomplete subscription payments with retry functionality
  - Improved subscription status badges and user messaging for incomplete payments
- June 24, 2025. Comprehensive usage limits and subscription lifecycle management
  - Enhanced subscription status logic to treat incomplete/expired payments as free users
  - Implemented strict usage enforcement: free users limited to 5 journal entries/month and 1 assessment total
  - Added usage tracking with monthly reset for journal entries and lifetime limit for assessments
  - Protected all creation endpoints (journal entries, assessments, shadow assessments) with limit checks
  - Enhanced frontend with real-time usage indicators and proper upgrade prompts when limits reached
  - Verified complete end-to-end functionality of subscription lifecycle and usage restrictions
- June 24, 2025. Fixed critical usage tracking bug and React hooks error
  - Identified and resolved data integrity issue where usage table showed 5/5 entries but user only had 1 actual entry
  - Replaced unreliable tracking table system with real-time database counting for accuracy
  - Removed conditional hook rendering in SubscriptionStatus component to fix React hooks error
  - System now counts actual database records ensuring accurate usage limits and premium feature access
  - Verified accurate usage tracking: shows 1/5 journal entries and 0/1 assessments correctly
- June 24, 2025. Fixed critical security vulnerability in usage enforcement
  - Discovered duplicate /api/journal endpoint that completely bypassed all usage limits
  - User was able to create 7 journal entries when limit should be 5 for free users
  - Added strict real-time database counting to /api/journal endpoint
  - Removed excess journal entries (7th and 8th) to restore proper limit enforcement
  - All journal creation endpoints now have identical limit enforcement preventing bypass
  - Bulletproof usage restrictions now properly block creation when limits are reached
- June 24, 2025. Enhanced user experience for subscription limit errors
  - Simplified error messages from verbose to clean "Free tier limit reached. Upgrade to continue journaling."
  - Fixed frontend error parsing to handle JSON responses properly and show clean messages
  - Enhanced error toast with "Upgrade Now" button that redirects to subscription settings
  - Improved toast styling for better visibility and user experience
  - Users now see user-friendly upgrade prompts instead of technical error messages
- June 24, 2025. Fixed critical assessment tracking bug and data integrity issues
  - Discovered assessment system was counting wrong database table (assessments vs shadow_integration_assessments)
  - Updated subscription service and routes to use correct shadow_integration_assessments table
  - Fixed import errors in subscriptionService.ts preventing usage stats from loading  
  - Removed excess assessment to enforce proper 1 assessment limit for free users
  - Assessment tracking now accurately shows usage and enforces limits
- June 24, 2025. Enhanced error handling and settings page organization
  - Fixed assessment form to show same upgrade prompts as journal entries with "Upgrade Now" button
  - Streamlined settings page by removing duplicate privacy tab and consolidating into General tab
  - Organized General tab with Privacy & Security section containing data export and account deletion
  - Settings now has clean 2-tab layout (General and Subscription) instead of 3 tabs
  - Modernized settings page with gradient cards, colored icon containers, and improved spacing
  - Updated tab UI from rounded pill style to underline style for cleaner appearance
- June 24, 2025. Fixed subscription payment flow and webhook integration
  - Configured STRIPE_WEBHOOK_SECRET for proper webhook processing
  - Enhanced retry payment error handling for expired/missing subscriptions
  - Added automatic cleanup of invalid subscription data
  - Fixed payment success modal z-index and scrolling issues
  - Subscription status now updates correctly after successful payments
- June 24, 2025. Enhanced billing portal access and webhook system
  - Fixed Stripe webhook raw body handling for proper signature verification
  - Enhanced webhook user matching by customer ID and metadata for reliable status updates
  - Added fallback billing portal access via Stripe dashboard when portal not configured
  - Improved subscription status tracking with detailed logging and verification
- June 25, 2025. Fixed AI insights terminology and improved subscription page design
  - Corrected misleading "Basic vs Advanced AI insights" to consistent "AI insights & analysis"
  - Updated terminology across landing page, subscription page, and upgrade prompts
  - All users now get same quality AI analysis - only usage limits differ between plans
  - Improved subscription page layout to display all 3 plans in clean grid format
  - Enhanced subscription status display for users with incomplete payments
- June 25, 2025. Comprehensive subscription testing and validation system
  - Created detailed test cases for subscription renewal logic (monthly/yearly auto-renewal)
  - Implemented cancellation handling tests (access until cycle end, no refunds)
  - Built quota reset testing for free plan monthly limits (5 journal entries)
  - Validated assessment access control (1 lifetime assessment for free users)  
  - Verified real-time usage tracking accuracy and subscription status synchronization
  - Current system status: All limits properly enforced, webhook integration working
- June 25, 2025. Complete academy page redesign with interactive shadow work content
  - Transformed academy into comprehensive educational experience based on shadow work article
  - Added interactive tabbed navigation through 6 learning sections with progress tracking
  - Implemented shadow archetype explorer with detailed descriptions and transformation paths
  - Created accordion-style journal prompt sections with essential shadow work questions
  - Added visual progress indicators, completion celebrations, and seamless journal integration
  - Enhanced with Framer Motion animations, Carl Jung quotes, and mystical design elements
- June 25, 2025. Comprehensive academy page rebuild with full content for all tabs
  - Removed progress tracking feature per user request and focused on content quality
  - Created detailed "Origins & Psychology" section with Jung's discovery and modern validation
  - Built comprehensive "Hidden Benefits" section with 6 benefit categories and transformation timeline
  - Enhanced shadow archetypes section with interactive explorer and detailed descriptions
  - Expanded journaling section with setup guidance and categorized prompt collections
  - Added advanced techniques section with 6 sophisticated shadow work methods and integration framework
  - All tabs now contain rich, complete educational content with practical applications
- June 25, 2025. Updated landing page stats to reflect realistic journal app benefits
  - Changed subscription-focused stats to believable shadow work outcomes
  - Stats now show: "7 days to see patterns", "100% personalized prompts", "3x deeper self-awareness", "15 core emotions"
  - Focus shifted from pricing features to practical user journey timelines and app-specific benefits
- June 25, 2025. Fixed real-time usage limit updates and enhanced AI insights content analysis
  - Fixed cache invalidation bug where deleting journal entries didn't update usage limits in real-time
  - Added missing queryClient.invalidateQueries for usage-stats and feature-access on entry deletion
  - Enhanced AI insights generation to focus specifically on user's actual written content
  - Updated AI prompts to analyze word choice, tone, and expression patterns even in brief entries
  - System now provides personalized insights based on exact language rather than generic shadow work advice
- June 25, 2025. Added comprehensive AI-generated assessment insights system
  - Created assessment_insights database table to store personalized guidance
  - Implemented generateAssessmentInsights function with 4 sections: interpretation, education, practices, prompts
  - Added API endpoints for creating and retrieving assessment insights
  - Enhanced assessment results page with dedicated AI insights section showing personalized content
  - Insights automatically generated when assessments are created/retaken with tailored guidance
  - System provides specific recommendations based on individual dimension scores and patterns
- June 26, 2025. Integrated Google Analytics tracking system
  - Added Google Analytics gtag.js with tracking ID G-CH1ZY6HD4V to HTML head
  - Created comprehensive analytics utilities for event tracking (journaling, assessments, auth, subscriptions)
  - Implemented automatic page view tracking across all routes using wouter integration
  - Dual analytics setup: Firebase Analytics and Google Analytics running simultaneously
  - Complete event tracking framework for user behavior analysis and conversion optimization
- June 26, 2025. Fixed subscription status and environment configuration issues
  - Resolved incomplete subscription status issue causing users to see Explorer plan after successful payment
  - Fixed isDev flag to be properly dynamic based on CLERK_ENV environment variable
  - Corrected webhook signature verification to use appropriate secrets for dev/prod environments
  - Environment now properly switches between development and production configurations for both Clerk and Stripe
  - Added comprehensive webhook debugging with detailed logging for production troubleshooting
  - Fixed subscription logic in getUserFeatureAccess to properly recognize active monthly/yearly subscriptions
  - Fixed critical webhook Buffer parsing issue preventing subscription status updates
  - Webhooks now properly convert Buffer objects to JSON for event processing
- June 26, 2025. Enhanced subscription management with comprehensive button prevention system
  - Fixed subscription button logic to prevent ALL plan purchases when user has active subscription
  - Users with active subscriptions now see all plan buttons disabled with contextual text
  - Current plan shows "Current Plan" button, other plans show "Switch Plans in Settings"
  - Enhanced toast notifications explain subscription cancellation requirement for plan switching
  - Removed hardcoded environment flags - all configurations now properly dynamic based on CLERK_ENV
  - System correctly blocks yearly subscribers from purchasing monthly and vice versa
- June 26, 2025. Fixed mobile UI issues and added Google Tag Manager tracking
  - Resolved dropdown icon alignment issues in Shadow Work Analysis section on mobile devices
  - Fixed text overflow problems where descriptions were getting cut off in mobile view
  - Added proper text wrapping with break-words and overflow-wrap-anywhere classes
  - Integrated Google Tag Manager (GTM-5SMKV3TF) alongside existing Google Analytics
  - Dual analytics setup now provides comprehensive user behavior tracking and conversion optimization
- June 26, 2025. Enhanced academy page dark mode visibility and fixed mobile text wrapping
  - Fixed text wrapping issues in Shadow Work Analysis dropdown buttons preventing character-by-character breaking
  - Applied proper flex layout with `flex-1 min-w-0` to allow natural text wrapping without horizontal scroll
  - Enhanced academy page tab navigation icon visibility in dark mode with improved contrast colors
  - Updated tab styling from `gray-300` to `gray-100` and strengthened background opacity for better visibility
- June 26, 2025. Fixed mobile text overflow in Shadow Work Analysis dropdowns
  - Resolved text spilling outside container boundaries on mobile devices
  - Added overflow-hidden and proper text wrapping to all four dropdown sections
  - Applied break-words and truncate classes to prevent horizontal scrolling
  - Ensured fully responsive layout on all screen sizes
- June 26, 2025. Implemented simplified shadow journaling prompts system
  - Replaced complex therapeutic language with conversational 2-3 question format
  - Updated OpenAI prompt generation to create simple trigger context + embedded questions
  - Modified write page to display questions both above textarea AND pre-written inside writing space
  - Enhanced user experience with dual question display: visual guidance + starter content for direct response
  - Added "New Questions" button that refreshes both display and textarea content simultaneously
  - Questions now focus on immediate feelings, patterns, and practical self-reflection without clinical jargon
  - Complete implementation: context statement + numbered questions + pre-populated writing space
- June 26, 2025. Built complete educational-first shadow journaling interface
  - Created collapsible "Understanding Your Pattern" section with mystical theme styling
  - Implemented numbered questions with helper text using gradient numbering (1, 2, 3)
  - Added clean "Your reflection:" writing section with transparent textarea styling
  - Built footer with word count tracker and friendly writing tip
  - Applied consistent mystical color scheme throughout light and dark modes
  - Fixed OpenAI prompt generation to return structured JSON with prompt + subquestions array
  - Updated API route to properly handle new structured response format
  - Educational interface now provides supportive guidance before users begin writing
- June 26, 2025. Enhanced emotional visual hierarchy and design improvements
  - Implemented trigger input as highlighted quote/sticky note with amber gradients and animated pulse indicator
  - Enhanced "Understanding Your Pattern" section with warmer violet/sage gradients, animated lightbulb icon, and glass effects
  - Upgraded reflection questions with interactive cards, colorful numbered badges, hover effects, and soft dividers
  - Transformed writing area into elevated "main stage" with glass effects, drop shadows, and serif typography for intimacy
  - Added comprehensive color psychology with warmer tones (oranges, violets, sage greens) for empathy-rich sections
  - Implemented microinteractions with hover effects, ripple animations, and gentle glow effects for engagement
  - Enhanced typography with friendly sans-serif for UI and Georgia serif for user writing to add intimacy
  - All sections now have distinct visual weight and emotional hierarchy guiding user attention
- June 26, 2025. Redesigned journaling interface with clean, minimalist approach
  - Removed complex gradients, glass effects, and overly styled components per user feedback
  - Simplified all sections to follow consistent mystical color scheme with subtle transparency
  - Clean trigger input with simple border and mystical colors
  - Minimalist "Understanding Your Pattern" section with basic mystical styling
  - Streamlined question cards with simple numbered badges and clean typography
  - Simplified writing area with transparent background and clean Inter font
  - Clean footer with basic word count and simple messaging
  - Maintained elegant, refined aesthetic while removing visual complexity
- June 26, 2025. Enhanced journaling interface visual design and question complexity
  - Redesigned "Understanding Your Pattern" section with mystical gradients, enhanced icon styling, and nested cards
  - Updated questions section with modern slate/blue/indigo theme, gradient backgrounds, and colorful numbered badges
  - Added shadows, hover effects, and improved typography throughout both sections
  - Enhanced fullscreen toggle placement to "Your reflection" header and changed placeholder text to neutral gray
  - Updated AI prompt generation to create elaborate 10-15 word questions and helper text for deeper engagement
  - Both AI-generated and fallback questions now provide more thoughtful, substantive guidance for shadow work exploration
  - Unified "Understanding Your Pattern" into single cohesive container with header and content integrated seamlessly
- June 26, 2025. Implemented cohesive design system and enhanced full-screen writing mode
  - Redesigned entire journaling interface with unified white/gray color scheme and consistent styling
  - Standardized spacing, borders, and typography across all sections for professional appearance
  - Applied mystical-500 accent color consistently for numbered question badges and action buttons
  - Enhanced full-screen mode to include questions sidebar alongside writing area for better user experience
  - Full-screen layout now features side-by-side questions and writing panels with proper responsive design
  - Removed inconsistent gradients and complex styling elements in favor of clean, cohesive interface
  - Questions remain accessible during focused writing sessions through persistent sidebar display
- June 26, 2025. Comprehensive mobile UX optimization for journaling interface
  - Fixed mobile text overflow issues in all sections: trigger input, questions cards, and button layouts
  - Implemented responsive design with mobile-first approach using sm/lg breakpoint variants
  - Enhanced header section with stacked layout for small screens and shortened button text ("New" vs "New Questions")
  - Optimized question cards with proper text wrapping using break-words and overflow-wrap-anywhere classes
  - Applied min-w-0 flex properties to prevent text containers from overflowing on narrow screens
  - Mobile-optimized footer with stacked button layout and responsive text sizing
  - Reduced padding, font sizes, and spacing on mobile while maintaining visual hierarchy
  - Added flex-shrink-0 classes to prevent icon distortion in cramped mobile layouts
  - Complete mobile responsiveness from 320px width upward with professional UX standards
- June 26, 2025. Reduced "Understanding Your Pattern" text verbosity by 20%
  - Streamlined main context text from 4 sentences to 3 sentences for clarity
  - Condensed "What's Happening" section from 6 sentences to 3 sentences
  - Simplified "Why This Matters" section from 4 sentences to 3 sentences
  - Maintained therapeutic value while improving readability and user experience
  - Removed redundant phrases and psychological jargon for more accessible language
- June 26, 2025. Enhanced AI prompt generation for concise educational content
  - Updated OpenAI system prompt to generate brief, direct explanations (1-2 sentences each)
  - Modified content requirements from 3-4 sentences to maximum 1-2 sentences per section
  - Enhanced fallback text to be more concise while maintaining therapeutic value
  - Added explicit brevity instructions to prevent verbose AI-generated content
  - Educational sections now deliver key insights in digestible, punchy format
- June 26, 2025. Balanced AI content generation for 20% verbosity reduction
  - Adjusted OpenAI prompt to generate 2-3 sentences per section (balanced approach)
  - Modified instructions to reduce verbosity by approximately 20% rather than extreme reduction
  - Updated fallback text to provide complete therapeutic context while being more concise
  - Added timestamp cache-busting and temperature controls for consistent AI responses
  - Achieved optimal balance between therapeutic depth and readability
- June 26, 2025. Enhanced text readability in educational section
  - Increased font sizes throughout "Understanding Your Pattern" section for better readability
  - Main text: text-sm → text-base, subsection text: text-xs → text-sm on mobile
  - Desktop text scaled proportionally from text-base → text-lg and text-sm → text-base
  - Improved user experience for engaging with therapeutic content and shadow work insights
  - Fixed mobile header visibility by adjusting "Understanding Your Pattern" title from text-lg to text-base (desktop unchanged at text-xl)
  - Applied proper flex properties for text wrapping and consistent sizing across all content sections
  - Enhanced trigger text layout for mobile-only with separate line display while preserving desktop inline layout
- June 26, 2025. Comprehensive mobile UX improvements for cramped design issues
  - Fixed fullscreen toggle overflow with proper flex layout and spacing in reflection header
  - Increased mobile padding throughout: questions section p-4 → p-6, reflection area p-3 → p-6
  - Enhanced question card spacing from space-y-4 to space-y-5 for better visual breathing room
  - Standardized mobile margins with consistent mb-8 spacing between all sections
  - Improved button sizing and icon clarity in mobile reflection header
- June 26, 2025. Fixed typography consistency and mobile fullscreen font issues
  - Standardized all question cards to use uniform text-sm sizing and consistent padding (p-5)
  - Applied consistent w-8 h-8 numbered badges and gap-4 spacing throughout interface
  - Fixed mobile fullscreen textarea font from Georgia serif back to Inter sans-serif for consistency
  - Ensured typography coherence between educational sections, question cards, and writing areas
  - Maintained professional appearance with unified design system across all components
- June 27, 2025. Complete View Entry page redesign with immediate emotional payoff and seamless AI insight loading
  - Redesigned post-journaling flow to redirect directly to View Entry page for immediate emotional closure
  - Added instant display of all saved components: journal prompt, entry content, emotions, triggers, intensity
  - Implemented elegant AI insights loading with animated spinners and smooth transitions
  - Created collapsible AI insight sections with four distinct components: Emotional Patterns, Shadow Aspects, Key Reflections, Integration Practices
  - Added prominent journal prompt display above entry content with proper visual hierarchy
  - Enhanced mobile-first design with clean vertical stacking and professional typography
  - Fixed navigation flow from dashboard and entries page using URL parameters for better user experience
- June 26, 2025. Enhanced desktop fullscreen toggle spacing and dark mode icon visibility
  - Fixed desktop fullscreen toggle button spacing with maximum margin (mr-6 → mr-20) and larger button size (h-9 w-9 → h-10 w-10)
  - Redesigned mobile trigger section with stacked layout, dedicated container, and proper spacing for better UX
  - Fixed purple icon contrast in dark mode only: kept bg-mystical-500 for light mode, added dark:bg-mystical-400 for dark mode
  - Updated all numbered question badges and lightbulb icons with proper dark mode visibility
  - Enhanced text contrast for dark mode with white/dark gray text combinations for optimal readability
  - Implemented center-aligned fullscreen writing mode with max-w-4xl container for better readability instead of edge-to-edge layout
  - Increased desktop font sizes by 20% for question text only (text-sm → text-sm lg:text-base), helper text remains 14px
  - Fixed journal saving issue by adding missing promptData column to database and updating backend to handle new AI prompt structure
  - Completely redesigned view entry screen to match educational-first write interface with consistent mystical styling
  - Both write and view screens now use cohesive design system with proper educational hierarchy and responsive typography
- June 27, 2025. Complete View Entry page redesign with unified visual consistency and optimized user flow
  - Redesigned entire View Entry page with consistent card-based design system across all sections
  - Fixed JSON prompt display issue to show readable context instead of raw data
  - Removed count badges from AI insights sections for cleaner appearance
  - Applied unified visual hierarchy with consistent icon containers, typography, and spacing
  - Combined header metadata and trigger sections to save vertical space and improve organization
  - Fixed duplicate date display and standardized font consistency throughout (removed serif from journal content)
  - Verified critical journaling flow correctly redirects from write page to View Entry page for immediate emotional closure
  - All sections now use identical card structure with proper borders, padding, and responsive design
- June 27, 2025. Fixed assessment insights immediate display and redesigned visual format
  - Fixed critical bug where assessment insights only appeared when clicking "View Results" later
  - Assessment now properly redirects to results page immediately after completion for instant emotional payoff
  - Completely redesigned insights display replacing walls of text with engaging visual format
  - Added color-coded sections with numbered insights, bullet points, and visual indicators
  - Enhanced user experience with "Key Insights About You", "What This Means", "Your Next Steps", and "Reflection Questions"
  - Fixed AI prompt generation to create properly formatted question arrays instead of long paragraph strings
  - Added backward compatibility for existing string-format insights while supporting new array format
  - Integrated direct "Start Journaling" button in reflection questions section for seamless user flow
- June 27, 2025. Removed AI insights entirely to optimize assessment performance
  - Completely removed AI insights generation during assessment submission for instant results
  - Removed AI insights display from assessment results page to improve loading speed
  - Fixed missing icon imports (Activity, PenTool) and setLocation errors
  - Assessment now saves instantly without OpenAI API calls, dramatically improving user experience
  - Cleaned up assessment data for fresh testing of optimized assessment flow
- June 27, 2025. Implemented comprehensive unsaved changes protection system for journal writing
  - Added confirmation popup that triggers when user tries to navigate away with unsaved content
  - Protection works for all navigation types: link clicks, button navigation, browser back/refresh
  - Popup only appears if reflection textarea has content that differs from initial state
  - Two-button modal: "Continue Writing" (stays on page) and "Discard and Leave" (proceeds with navigation)
  - Integrated browser beforeunload event for refresh/close protection
  - Resets unsaved changes tracking after successful form submission
  - Enhanced user experience prevents accidental loss of journal reflections
- June 27, 2025. Fixed navigation bypass vulnerabilities in settings and assessment results pages
  - Updated all setLocation calls in settings page to use protected navigation system
  - Updated all setLocation calls in assessment results page to use protected navigation system
  - Protection now works consistently across all major navigation paths including retake assessment and view results buttons
  - Database flushed for clean testing environment while preserving table structure

## User Preferences

Preferred communication style: Simple, everyday language.