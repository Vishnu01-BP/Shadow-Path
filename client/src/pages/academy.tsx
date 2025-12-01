import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { useLocation } from "wouter";
import { useState } from "react";
import React from "react";
import { motion } from "framer-motion";
import { 
  Brain, 
  Heart, 
  BookOpen,
  Moon,
  Eye,
  Compass,
  Zap,
  Shield,
  Crown,
  Star,
  Flame,
  Target,
  Search,
  ChevronRight,
  PlayCircle,
  Quote,
  Lightbulb,
  Users,
  Scale,
  TreePine,
  Waves,
  Mountain,
  Activity,
  AlertTriangle,
  CheckCircle,
  ArrowRight
} from "lucide-react";

export default function Academy() {
  const [, setLocation] = useLocation();
  const [activeSection, setActiveSection] = useState("overview");
  const [currentArchetype, setCurrentArchetype] = useState("critic");

  // Learning sections
  const sections = [
    {
      id: "overview",
      title: "What is Shadow Work?",
      icon: Moon,
      description: "Understanding the fundamentals of shadow work and Carl Jung's approach to the unconscious mind."
    },
    {
      id: "origins",
      title: "Origins & Psychology", 
      icon: Brain,
      description: "The psychological foundations and scientific understanding behind shadow work principles."
    },
    {
      id: "benefits",
      title: "Hidden Benefits",
      icon: Star,
      description: "Discover the profound emotional, relationship, and personal growth benefits of shadow work."
    },
    {
      id: "archetypes",
      title: "Shadow Archetypes",
      icon: Crown,
      description: "Explore the six common shadow archetypes we all carry and learn to recognize them."
    },
    {
      id: "journaling",
      title: "Shadow Work Journaling",
      icon: BookOpen,
      description: "Master the art of using journaling as your gateway to self-discovery and integration."
    },
    {
      id: "techniques",
      title: "Advanced Techniques",
      icon: Compass,
      description: "Learn sophisticated methods for deeper shadow exploration and integration."
    }
  ];

  // Shadow archetypes
  const archetypes = {
    critic: {
      title: "The Inner Critic",
      icon: Brain,
      color: "from-red-500 to-pink-600",
      description: "The harsh, judgmental voice that keeps you small through constant criticism.",
      signs: [
        "Constant self-judgment and perfectionism",
        "Harsh criticism of others (projection)",
        "Fear of making mistakes or being judged",
        "Imposter syndrome and self-doubt"
      ],
      transformation: "Transform criticism into compassionate self-guidance and constructive feedback."
    },
    rebel: {
      title: "The Rebel",
      icon: Flame,
      color: "from-orange-500 to-red-600", 
      description: "Your suppressed need for freedom, autonomy, and authentic expression.",
      signs: [
        "Passive-aggressive behavior",
        "Feeling suffocated by rules and expectations", 
        "Secret fantasies of rebellion or escape",
        "Resentment toward authority figures"
      ],
      transformation: "Channel rebellious energy into healthy boundary-setting and authentic self-expression."
    },
    victim: {
      title: "The Victim",
      icon: Shield,
      color: "from-blue-500 to-purple-600",
      description: "The part that feels powerless and believes life happens to you.",
      signs: [
        "Difficulty taking responsibility for your life",
        "Tendency to blame others for your problems",
        "Feeling constantly overwhelmed or defeated", 
        "Attracting drama or crisis situations"
      ],
      transformation: "Reclaim personal power and move from victim consciousness to empowered choice-making."
    },
    saboteur: {
      title: "The Saboteur", 
      icon: Zap,
      color: "from-purple-500 to-indigo-600",
      description: "The part that undermines success just when things are going well.",
      signs: [
        "Self-destructive behaviors when approaching goals",
        "Fear of success or being 'found out'",
        "Procrastination and avoidance patterns",
        "Attracting obstacles or creating problems"
      ],
      transformation: "Transform self-sabotage into self-support and sustainable success patterns."
    },
    pleaser: {
      title: "The People Pleaser",
      icon: Heart,  
      color: "from-green-500 to-teal-600",
      description: "The part that suppresses needs to keep others happy and maintain harmony.",
      signs: [
        "Difficulty saying no or setting boundaries",
        "Resentment toward others for 'making' you do things",
        "Loss of personal identity in relationships",
        "Anger or passive-aggression when needs aren't met"
      ],
      transformation: "Learn to honor your needs while maintaining loving, authentic relationships."
    },
    perfectionist: {
      title: "The Perfectionist",
      icon: Target,
      color: "from-teal-500 to-cyan-600",
      description: "The part that holds impossibly high standards and refuses imperfection.",
      signs: [
        "Procrastination due to fear of imperfection",
        "All-or-nothing thinking patterns", 
        "Harsh judgment of others' mistakes",
        "Burnout from unrealistic expectations"
      ],
      transformation: "Embrace 'good enough' and find freedom in authentic, imperfect action."
    }
  };

  return (
    <div className="min-h-screen bg-background pt-20 pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Hero Section */}
        <motion.div 
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <div className="flex justify-center mb-6">
            <div className="relative">
              <div className="w-24 h-24 bg-gradient-to-br from-mystical-500 to-mystical-700 rounded-full flex items-center justify-center shadow-lg">
                <Moon className="w-12 h-12 text-white" />
              </div>
              <div className="absolute -inset-1 bg-gradient-to-r from-mystical-400 to-mystical-600 rounded-full blur opacity-20"></div>
            </div>
          </div>
          
          <h1 className="text-5xl font-bold gradient-text mb-6">
            The Complete Guide to Shadow Work
          </h1>
          <p className="text-xl text-muted-foreground max-w-4xl mx-auto mb-8">
            Discover the transformative power of shadow work and learn how journaling can help you integrate 
            your unconscious patterns for profound personal growth and healing.
          </p>

          {/* Jung Quote */}
          <motion.div 
            className="max-w-2xl mx-auto p-6 bg-gradient-to-r from-mystical-50/50 to-amber-50/50 dark:from-mystical-900/20 dark:to-amber-900/20 rounded-xl border border-mystical-200/50 dark:border-mystical-700/50"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.3 }}
          >
            <Quote className="w-8 h-8 text-mystical-500 mx-auto mb-4" />
            <blockquote className="text-lg italic text-center text-muted-foreground">
              "Everyone carries a shadow, and the less it is embodied in the individual's conscious life, 
              the blacker and denser it is."
            </blockquote>
            <p className="text-center mt-3 font-medium text-mystical-700 dark:text-mystical-300">— Carl Jung</p>
          </motion.div>
        </motion.div>

        {/* Navigation Tabs */}
        <Tabs value={activeSection} onValueChange={setActiveSection} className="w-full">
          <TabsList className="grid w-full grid-cols-6 mb-12 bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-gray-200/50 dark:border-gray-600/50">
            {sections.map((section) => (
              <TabsTrigger 
                key={section.id} 
                value={section.id}
                className="flex items-center space-x-2 text-gray-700 dark:text-gray-100 hover:text-mystical-600 dark:hover:text-mystical-300 data-[state=active]:bg-mystical-100 data-[state=active]:text-mystical-800 dark:data-[state=active]:bg-mystical-900/70 dark:data-[state=active]:text-mystical-200"
              >
                <section.icon className="w-4 h-4 text-gray-700 dark:text-gray-100 group-hover:text-mystical-600 dark:group-hover:text-mystical-300" />
                <span className="hidden sm:inline">{section.title}</span>
              </TabsTrigger>
            ))}
          </TabsList>

          {/* Overview Section */}
          <TabsContent value="overview" className="space-y-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <Card className="border-0 bg-gradient-to-br from-white/80 to-gray-50/80 dark:from-gray-800/80 dark:to-gray-900/80 backdrop-blur-sm">
                <CardContent className="p-8">
                  <div className="grid md:grid-cols-2 gap-8 items-center">
                    <div>
                      <h2 className="text-3xl font-bold mb-6 text-foreground">What is Shadow Work?</h2>
                      <div className="space-y-4 text-lg text-muted-foreground">
                        <p>
                          Shadow work is the practice of exploring and integrating the unconscious aspects of your personality—the parts of yourself that you've rejected, repressed, or hidden from conscious awareness.
                        </p>
                        <p>
                          The shadow isn't inherently evil or bad; it's simply the collection of everything you've learned to push away to fit in, be accepted, or maintain your self-image.
                        </p>
                        <p>
                          When you engage in shadow work, you're bringing light to what has been kept in darkness, not to judge or eliminate these aspects, but to understand and integrate them in healthy ways.
                        </p>
                      </div>
                      
                      <div className="mt-8">
                        <h3 className="text-xl font-semibold mb-4">Key Elements of Shadow Work:</h3>
                        <div className="grid grid-cols-1 gap-3">
                          {[
                            "Recognizing unconscious patterns and triggers",
                            "Exploring rejected aspects of personality", 
                            "Understanding projection and how you see your shadow in others",
                            "Integrating disowned parts for wholeness",
                            "Developing compassion for all aspects of yourself"
                          ].map((element, index) => (
                            <div key={index} className="flex items-center space-x-3">
                              <div className="w-2 h-2 bg-mystical-500 rounded-full"></div>
                              <span className="text-muted-foreground">{element}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                    
                    <div className="relative">
                      <div className="aspect-square bg-gradient-to-br from-mystical-100 to-amber-100 dark:from-mystical-900/30 dark:to-amber-900/30 rounded-3xl p-8 flex items-center justify-center">
                        <div className="text-center">
                          <div className="w-32 h-32 bg-gradient-to-br from-mystical-500 to-mystical-700 rounded-full flex items-center justify-center mb-6 mx-auto shadow-2xl">
                            <Eye className="w-16 h-16 text-white" />
                          </div>
                          <h3 className="text-2xl font-bold gradient-text mb-2">Integration</h3>
                          <p className="text-muted-foreground">Bringing unconscious patterns into conscious awareness</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          </TabsContent>

          {/* Origins & Psychology Section */}
          <TabsContent value="origins" className="space-y-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <Card className="border-0 bg-gradient-to-br from-white/80 to-gray-50/80 dark:from-gray-800/80 dark:to-gray-900/80 backdrop-blur-sm">
                <CardContent className="p-8">
                  <h2 className="text-3xl font-bold mb-8 text-center">Origins & Psychology</h2>
                  <p className="text-lg text-muted-foreground text-center mb-12 max-w-4xl mx-auto">
                    Understanding the psychological foundations of shadow work through Carl Jung's revolutionary insights and modern therapeutic applications.
                  </p>

                  <div className="grid md:grid-cols-2 gap-12 mb-12">
                    <div>
                      <div className="flex items-center mb-6">
                        <div className="w-16 h-16 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full flex items-center justify-center mr-4">
                          <Brain className="w-8 h-8 text-white" />
                        </div>
                        <h3 className="text-2xl font-bold">Carl Jung's Discovery</h3>
                      </div>
                      
                      <div className="space-y-4 text-muted-foreground">
                        <p>
                          Carl Gustav Jung, the Swiss psychiatrist and psychoanalyst, first introduced the concept of the "shadow" in the early 20th century as part of his analytical psychology framework.
                        </p>
                        <p>
                          Jung observed that humans have a tendency to repress or deny aspects of themselves that don't align with their conscious self-image or societal expectations.
                        </p>
                        <p>
                          This repressed material doesn't disappear—it forms what Jung called the "personal shadow," an unconscious complex that influences behavior from behind the scenes.
                        </p>
                      </div>

                      <div className="mt-6 p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg border border-blue-200/50 dark:border-blue-700/50">
                        <Quote className="w-6 h-6 text-blue-600 mb-2" />
                        <p className="text-blue-800 dark:text-blue-200 italic text-sm">
                          "The shadow is a moral problem that challenges the whole ego-personality, for no one can become conscious of the shadow without considerable moral effort."
                        </p>
                        <p className="text-xs text-blue-600 mt-2">— Carl Jung</p>
                      </div>
                    </div>

                    <div>
                      <div className="flex items-center mb-6">
                        <div className="w-16 h-16 bg-gradient-to-r from-green-500 to-teal-600 rounded-full flex items-center justify-center mr-4">
                          <Activity className="w-8 h-8 text-white" />
                        </div>
                        <h3 className="text-2xl font-bold">Modern Psychology</h3>
                      </div>
                      
                      <div className="space-y-4 text-muted-foreground">
                        <p>
                          Contemporary psychology has validated many of Jung's insights through research in cognitive psychology, neuroscience, and trauma therapy.
                        </p>
                        <p>
                          Studies show that suppressed emotions and denied aspects of personality can manifest as anxiety, depression, relationship conflicts, and self-sabotaging behaviors.
                        </p>
                        <p>
                          Modern therapeutic approaches like Internal Family Systems (IFS), Gestalt therapy, and somatic experiencing incorporate shadow work principles.
                        </p>
                      </div>

                      <div className="mt-6">
                        <h4 className="font-semibold mb-3">Scientific Support:</h4>
                        <div className="space-y-2">
                          {[
                            "Neuroscience research on emotional suppression",
                            "Studies on projection and unconscious bias",
                            "Research on self-awareness and emotional intelligence",
                            "Trauma therapy and parts work validation"
                          ].map((item, index) => (
                            <div key={index} className="flex items-center space-x-2 text-sm text-muted-foreground">
                              <CheckCircle className="w-4 h-4 text-green-500" />
                              <span>{item}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Psychological Mechanisms */}
                  <div className="mt-12">
                    <h3 className="text-2xl font-semibold mb-6 text-center">How the Shadow Forms</h3>
                    
                    <div className="grid md:grid-cols-3 gap-6">
                      {[
                        {
                          title: "Childhood Conditioning",
                          icon: TreePine,
                          description: "Family and cultural messages about what's acceptable shape our persona and shadow.",
                          process: [
                            "Praise for 'good' behavior",
                            "Punishment for 'bad' emotions",
                            "Modeling from caregivers",
                            "Social pressure to conform"
                          ]
                        },
                        {
                          title: "Psychological Defense",
                          icon: Shield,
                          description: "The psyche protects itself by pushing threatening material out of awareness.",
                          process: [
                            "Repression of painful emotions",
                            "Projection onto others",
                            "Denial of unwanted traits",
                            "Splitting into 'good' and 'bad'"
                          ]
                        },
                        {
                          title: "Unconscious Activation",
                          icon: Zap,
                          description: "Shadow material influences behavior through triggers, projections, and patterns.",
                          process: [
                            "Emotional reactions to others",
                            "Repetitive life patterns",
                            "Dreams and fantasies",
                            "Slips of tongue and actions"
                          ]
                        }
                      ].map((mechanism, index) => (
                        <Card key={index} className="p-6 bg-gradient-to-br from-white to-gray-50 dark:from-gray-800 dark:to-gray-900">
                          <CardContent className="p-0">
                            <div className="flex items-center mb-4">
                              <div className="w-12 h-12 bg-gradient-to-r from-mystical-500 to-mystical-700 rounded-lg flex items-center justify-center mr-3">
                                <mechanism.icon className="w-6 h-6 text-white" />
                              </div>
                              <h4 className="font-semibold">{mechanism.title}</h4>
                            </div>
                            <p className="text-sm text-muted-foreground mb-4">{mechanism.description}</p>
                            <div className="space-y-2">
                              {mechanism.process.map((step, stepIndex) => (
                                <div key={stepIndex} className="flex items-center space-x-2 text-xs text-muted-foreground">
                                  <div className="w-1.5 h-1.5 bg-mystical-500 rounded-full"></div>
                                  <span>{step}</span>
                                </div>
                              ))}
                            </div>
                          </CardContent>
                        </Card>
                      ))}
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          </TabsContent>

          {/* Hidden Benefits Section */}
          <TabsContent value="benefits" className="space-y-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <Card className="border-0 bg-gradient-to-br from-white/80 to-gray-50/80 dark:from-gray-800/80 dark:to-gray-900/80 backdrop-blur-sm">
                <CardContent className="p-8">
                  <h2 className="text-3xl font-bold mb-8 text-center">Hidden Benefits of Shadow Work</h2>
                  <p className="text-lg text-muted-foreground text-center mb-12 max-w-4xl mx-auto">
                    Shadow work offers profound transformations that extend far beyond personal insight, touching every aspect of your life and relationships.
                  </p>

                  {/* Core Benefits Grid */}
                  <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
                    {[
                      {
                        title: "Emotional Freedom",
                        icon: Heart,
                        color: "from-red-500 to-pink-600",
                        benefits: [
                          "Stop suppressing difficult emotions",
                          "Reduce anxiety and depression symptoms",
                          "Increase emotional resilience and regulation",
                          "Feel more authentic and whole"
                        ],
                        description: "Experience the liberation of feeling all your emotions without being overwhelmed by them."
                      },
                      {
                        title: "Relationship Transformation",
                        icon: Users,
                        color: "from-blue-500 to-purple-600",
                        benefits: [
                          "Stop projecting onto partners and friends",
                          "Set healthy boundaries without guilt",
                          "Attract more authentic relationships",
                          "Reduce conflict and drama patterns"
                        ],
                        description: "Create deeper, more honest connections by owning your projections and patterns."
                      },
                      {
                        title: "Creative & Professional Growth",
                        icon: Star,
                        color: "from-yellow-500 to-orange-600",
                        benefits: [
                          "Access suppressed creativity and passion",
                          "Overcome imposter syndrome",
                          "Make decisions from authenticity",
                          "Stop self-sabotaging success"
                        ],
                        description: "Unlock your full potential by integrating all aspects of yourself."
                      },
                      {
                        title: "Inner Peace & Confidence",
                        icon: Mountain,
                        color: "from-green-500 to-teal-600",
                        benefits: [
                          "Reduce inner criticism and judgment",
                          "Develop genuine self-compassion",
                          "Feel comfortable with imperfection",
                          "Trust your inner wisdom"
                        ],
                        description: "Find lasting peace by accepting and integrating all parts of yourself."
                      },
                      {
                        title: "Spiritual Development",
                        icon: Eye,
                        color: "from-purple-500 to-indigo-600",
                        benefits: [
                          "Avoid spiritual bypassing",
                          "Deepen meditation and presence",
                          "Access profound compassion",
                          "Experience true wholeness"
                        ],
                        description: "Authentic spiritual growth requires embracing the full spectrum of human experience."
                      },
                      {
                        title: "Breaking Generational Patterns",
                        icon: TreePine,
                        color: "from-teal-500 to-cyan-600",
                        benefits: [
                          "Stop passing trauma to children",
                          "Break family dysfunction cycles",
                          "Heal ancestral wounds",
                          "Create new legacy patterns"
                        ],
                        description: "Transform inherited patterns to create healthier futures for yourself and others."
                      }
                    ].map((benefit, index) => (
                      <Card key={index} className="group hover:shadow-lg transition-all duration-300 border-0 bg-gradient-to-br from-white to-gray-50 dark:from-gray-800 dark:to-gray-900">
                        <CardContent className="p-6">
                          <div className="flex items-center mb-4">
                            <div className={`w-12 h-12 bg-gradient-to-r ${benefit.color} rounded-xl flex items-center justify-center mr-4 group-hover:scale-110 transition-transform duration-300`}>
                              <benefit.icon className="w-6 h-6 text-white" />
                            </div>
                            <h3 className="font-bold text-lg">{benefit.title}</h3>
                          </div>
                          
                          <p className="text-sm text-muted-foreground mb-4">{benefit.description}</p>
                          
                          <div className="space-y-2">
                            {benefit.benefits.map((item, itemIndex) => (
                              <div key={itemIndex} className="flex items-start space-x-3">
                                <CheckCircle className="w-4 h-4 text-green-500 mt-0.5 flex-shrink-0" />
                                <span className="text-sm text-muted-foreground">{item}</span>
                              </div>
                            ))}
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                  </div>

                  {/* Transformation Timeline */}
                  <div className="mt-16">
                    <h3 className="text-2xl font-semibold mb-8 text-center">Your Shadow Work Journey</h3>
                    
                    <div className="relative">
                      {/* Timeline line */}
                      <div className="absolute left-1/2 transform -translate-x-1/2 w-1 h-full bg-gradient-to-b from-mystical-500 to-mystical-700 rounded-full"></div>
                      
                      <div className="space-y-12">
                        {[
                          {
                            phase: "Initial Recognition",
                            timeframe: "First 1-3 months",
                            description: "Begin noticing patterns, triggers, and projections",
                            milestones: [
                              "Increased self-awareness",
                              "Recognition of emotional triggers",
                              "Beginning to notice projections"
                            ]
                          },
                          {
                            phase: "Active Integration",
                            timeframe: "3-12 months",
                            description: "Actively working with shadow material through journaling and reflection",
                            milestones: [
                              "Regular shadow work practice",
                              "Improved emotional regulation",
                              "Better relationship dynamics"
                            ]
                          },
                          {
                            phase: "Deeper Healing",
                            timeframe: "1-3 years",
                            description: "Addressing core wounds and childhood patterns",
                            milestones: [
                              "Healing major life patterns",
                              "Increased compassion for self",
                              "Breaking generational cycles"
                            ]
                          },
                          {
                            phase: "Ongoing Mastery",
                            timeframe: "Lifelong practice",
                            description: "Shadow work becomes a natural part of personal growth",
                            milestones: [
                              "Integrated self-awareness",
                              "Authentic relationships",
                              "Continued growth and expansion"
                            ]
                          }
                        ].map((phase, index) => (
                          <div key={index} className={`flex items-center ${index % 2 === 0 ? 'flex-row' : 'flex-row-reverse'}`}>
                            <div className={`w-1/2 ${index % 2 === 0 ? 'pr-8 text-right' : 'pl-8 text-left'}`}>
                              <Card className="p-6 bg-gradient-to-br from-white to-mystical-50 dark:from-gray-800 dark:to-mystical-900/20">
                                <CardContent className="p-0">
                                  <h4 className="font-bold text-lg mb-2">{phase.phase}</h4>
                                  <p className="text-sm text-mystical-600 dark:text-mystical-400 mb-3">{phase.timeframe}</p>
                                  <p className="text-muted-foreground mb-4">{phase.description}</p>
                                  <div className="space-y-1">
                                    {phase.milestones.map((milestone, mIndex) => (
                                      <div key={mIndex} className={`flex items-center space-x-2 ${index % 2 === 0 ? 'justify-end' : 'justify-start'}`}>
                                        <CheckCircle className="w-3 h-3 text-green-500" />
                                        <span className="text-xs text-muted-foreground">{milestone}</span>
                                      </div>
                                    ))}
                                  </div>
                                </CardContent>
                              </Card>
                            </div>
                            
                            <div className="relative z-10">
                              <div className="w-8 h-8 bg-gradient-to-r from-mystical-500 to-mystical-700 rounded-full flex items-center justify-center">
                                <div className="w-3 h-3 bg-white rounded-full"></div>
                              </div>
                            </div>
                            
                            <div className="w-1/2"></div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          </TabsContent>

          {/* Archetypes Section */}
          <TabsContent value="archetypes" className="space-y-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <Card className="border-0 bg-gradient-to-br from-white/80 to-gray-50/80 dark:from-gray-800/80 dark:to-gray-900/80 backdrop-blur-sm">
                <CardContent className="p-8">
                  <h2 className="text-3xl font-bold mb-6 text-center">Common Shadow Archetypes We All Carry</h2>
                  <p className="text-lg text-muted-foreground text-center mb-8 max-w-4xl mx-auto">
                    While everyone's shadow is unique, certain archetypal patterns appear across cultures and individuals. 
                    Recognizing these common shadow archetypes can help you identify your own hidden aspects.
                  </p>
                  
                  {/* Archetype Selector */}
                  <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 mb-8">
                    {Object.entries(archetypes).map(([key, archetype]) => (
                      <Button
                        key={key}
                        variant={currentArchetype === key ? "default" : "outline"}
                        className={`p-4 h-auto flex flex-col items-center space-y-2 ${
                          currentArchetype === key 
                            ? `bg-gradient-to-r ${archetype.color} text-white` 
                            : "hover:bg-muted"
                        }`}
                        onClick={() => setCurrentArchetype(key)}
                      >
                        {React.createElement(archetype.icon, { className: "w-6 h-6" })}
                        <span className="text-xs font-medium text-center">{archetype.title}</span>
                      </Button>
                    ))}
                  </div>

                  {/* Active Archetype Display */}
                  <motion.div
                    key={currentArchetype}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.4 }}
                    className="p-8 bg-gradient-to-br from-white to-gray-50 dark:from-gray-800 dark:to-gray-900 rounded-xl border border-gray-200 dark:border-gray-700"
                  >
                    <div className="grid md:grid-cols-2 gap-8">
                      <div>
                        <div className="flex items-center mb-6">
                          <div className={`p-4 rounded-xl bg-gradient-to-r ${archetypes[currentArchetype].color} shadow-lg`}>
                            {React.createElement(archetypes[currentArchetype].icon, { className: "w-8 h-8 text-white" })}
                          </div>
                          <h3 className="text-2xl font-bold ml-4">{archetypes[currentArchetype].title}</h3>
                        </div>
                        
                        <p className="text-lg text-muted-foreground mb-6">
                          {archetypes[currentArchetype].description}
                        </p>
                        
                        <div className="p-4 bg-gradient-to-r from-green-50 to-emerald-50 dark:from-green-900/20 dark:to-emerald-900/20 rounded-lg border border-green-200/50 dark:border-green-700/50">
                          <h4 className="font-semibold text-green-800 dark:text-green-200 mb-2">Transformation Path:</h4>
                          <p className="text-green-700 dark:text-green-300 text-sm">
                            {archetypes[currentArchetype].transformation}
                          </p>
                        </div>
                      </div>
                      
                      <div>
                        <h4 className="text-lg font-semibold mb-4 flex items-center">
                          <Search className="w-5 h-5 mr-2 text-amber-500" />
                          Signs You May Carry This Archetype:
                        </h4>
                        <ul className="space-y-3">
                          {archetypes[currentArchetype].signs.map((sign, index) => (
                            <li key={index} className="flex items-start space-x-3 p-3 bg-amber-50 dark:bg-amber-900/20 rounded-lg">
                              <div className="w-2 h-2 bg-amber-500 rounded-full mt-2 flex-shrink-0"></div>
                              <span className="text-muted-foreground">{sign}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </motion.div>
                </CardContent>
              </Card>
            </motion.div>
          </TabsContent>

          {/* Journaling Section */}
          <TabsContent value="journaling" className="space-y-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <Card className="border-0 bg-gradient-to-br from-white/80 to-gray-50/80 dark:from-gray-800/80 dark:to-gray-900/80 backdrop-blur-sm">
                <CardContent className="p-8">
                  <h2 className="text-3xl font-bold mb-6">Shadow Work Journaling: Your Gateway to Self-Discovery</h2>
                  
                  <div className="grid md:grid-cols-2 gap-8 mb-8">
                    <div>
                      <p className="text-lg text-muted-foreground mb-6">
                        Journaling is one of the most accessible and effective tools for shadow work. Unlike other therapeutic approaches, 
                        shadow work journaling can be practiced independently, allowing you to explore your unconscious patterns at your own pace.
                      </p>
                      
                      <div className="space-y-4">
                        <h3 className="text-xl font-semibold">Why Journaling Works for Shadow Work:</h3>
                        <div className="space-y-3">
                          {[
                            {
                              title: "Safety and Privacy",
                              description: "Your journal is a private space where you can explore difficult emotions without fear of judgment."
                            },
                            {
                              title: "Slowing Down the Mind", 
                              description: "Writing forces you to examine thoughts more carefully, allowing unconscious material to surface."
                            },
                            {
                              title: "Creating Distance",
                              description: "Written experiences create psychological distance, making it easier to observe patterns objectively."
                            },
                            {
                              title: "Tracking Patterns",
                              description: "Regular journaling creates a record that reveals recurring themes and shadow patterns over time."
                            }
                          ].map((benefit, index) => (
                            <div key={index} className="p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg border border-blue-200/50 dark:border-blue-700/50">
                              <h4 className="font-semibold text-blue-800 dark:text-blue-200 mb-1">{benefit.title}</h4>
                              <p className="text-blue-700 dark:text-blue-300 text-sm">{benefit.description}</p>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                    
                    <div className="space-y-6">
                      <div className="p-6 bg-gradient-to-br from-mystical-50 to-purple-50 dark:from-mystical-900/20 dark:to-purple-900/20 rounded-xl border border-mystical-200/50 dark:border-mystical-700/50">
                        <BookOpen className="w-12 h-12 text-mystical-600 mb-4" />
                        <h3 className="text-lg font-semibold mb-2">Setting Up Your Practice</h3>
                        <div className="space-y-2 text-sm text-muted-foreground">
                          <p>• Choose a medium that feels sacred to you</p>
                          <p>• Create a consistent ritual and space</p>
                          <p>• Set clear intentions before each session</p>
                          <p>• Practice non-judgmental exploration</p>
                        </div>
                      </div>
                      
                      <div className="p-6 bg-gradient-to-br from-green-50 to-teal-50 dark:from-green-900/20 dark:to-teal-900/20 rounded-xl border border-green-200/50 dark:border-green-700/50">
                        <Lightbulb className="w-12 h-12 text-green-600 mb-4" />
                        <h3 className="text-lg font-semibold mb-2">Integration Through Expression</h3>
                        <p className="text-sm text-muted-foreground">
                          The act of putting unconscious material into words begins the integration process. 
                          What was once hidden becomes manageable when expressed in language.
                        </p>
                      </div>
                      
                      <Button 
                        className="w-full bg-gradient-to-r from-mystical-600 to-mystical-700 hover:from-mystical-700 hover:to-mystical-800"
                        onClick={() => setLocation('/journal')}
                      >
                        <BookOpen className="w-4 h-4 mr-2" />
                        Start Your Shadow Work Journal
                      </Button>
                    </div>
                  </div>

                  {/* Essential Journal Prompts */}
                  <div className="mt-12">
                    <h3 className="text-2xl font-semibold mb-6 text-center">Essential Shadow Work Journal Prompts</h3>
                    
                    <Accordion type="single" collapsible className="w-full">
                      {[
                        {
                          id: "identifying",
                          title: "Identifying Your Shadow",
                          prompts: [
                            "What qualities do I most dislike in other people? How might I possess these same qualities?",
                            "What parts of myself do I try to hide from others? What am I afraid they would think?",
                            "When do I feel most reactive or triggered? What might these reactions be showing me?",
                            "What did I have to give up or suppress to be loved and accepted as a child?",
                            "What aspects of my personality do I judge as 'bad' or 'wrong'?"
                          ]
                        },
                        {
                          id: "childhood",
                          title: "Exploring Childhood Patterns", 
                          prompts: [
                            "What messages did I receive about which emotions were acceptable and which weren't?",
                            "How did I learn to get attention, love, or approval as a child? Do I still use these strategies?",
                            "What parts of myself did I have to hide to fit in with my family?",
                            "What would have happened if I had expressed my authentic self as a child?",
                            "What dreams or desires did I abandon to meet others' expectations?"
                          ]
                        },
                        {
                          id: "projection",
                          title: "Understanding Projection",
                          prompts: [
                            "Who in my life irritates me the most? What specific qualities bother me about them?",
                            "What do I frequently criticize or judge in others? How might I possess these same traits?",
                            "When I'm upset with someone, what am I really upset about? What need isn't being met?", 
                            "What do I admire most in others? How might I possess these same qualities?",
                            "How do I complete this sentence: 'People are always...' What does this reveal?"
                          ]
                        },
                        {
                          id: "emotional",
                          title: "Emotional Shadow Work",
                          prompts: [
                            "What emotion am I most uncomfortable expressing? When did I learn this was unacceptable?",
                            "What do I do when I feel angry? Sad? Afraid? How did I learn these coping strategies?",
                            "What emotions did my family not allow? How do I still suppress these emotions today?",
                            "When I feel intense emotion, what stories do I tell myself about what it means?",
                            "What would change in my life if I allowed myself to feel all my emotions fully?"
                          ]
                        }
                      ].map((section) => (
                        <AccordionItem key={section.id} value={section.id}>
                          <AccordionTrigger className="text-lg font-semibold hover:text-mystical-600">
                            {section.title}
                          </AccordionTrigger>
                          <AccordionContent>
                            <div className="space-y-3 pt-4">
                              {section.prompts.map((prompt, index) => (
                                <div key={index} className="p-4 bg-gradient-to-r from-gray-50 to-gray-100 dark:from-gray-800 dark:to-gray-900 rounded-lg border border-gray-200 dark:border-gray-700">
                                  <p className="italic text-muted-foreground">"{prompt}"</p>
                                </div>
                              ))}
                            </div>
                          </AccordionContent>
                        </AccordionItem>
                      ))}
                    </Accordion>
                  </div>
                  
                  <div className="mt-8 text-center">
                    <Button 
                      onClick={() => setLocation('/journal')}
                      className="bg-gradient-to-r from-mystical-600 to-mystical-700 hover:from-mystical-700 hover:to-mystical-800"
                    >
                      Start Journaling <PlayCircle className="w-4 h-4 ml-2" />
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          </TabsContent>

          {/* Advanced Techniques Section */}
          <TabsContent value="techniques" className="space-y-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <Card className="border-0 bg-gradient-to-br from-white/80 to-gray-50/80 dark:from-gray-800/80 dark:to-gray-900/80 backdrop-blur-sm">
                <CardContent className="p-8">
                  <h2 className="text-3xl font-bold mb-8 text-center">Advanced Shadow Work Techniques</h2>
                  <p className="text-lg text-muted-foreground text-center mb-12 max-w-4xl mx-auto">
                    Deepen your shadow work practice with sophisticated techniques for transformation and integration.
                  </p>

                  <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {[
                      {
                        title: "Dream Work",
                        icon: Moon,
                        color: "from-indigo-500 to-purple-600",
                        description: "Dreams reveal shadow material that the conscious mind resists acknowledging.",
                        techniques: [
                          "Keep a dream journal by your bed",
                          "Notice recurring themes and characters",
                          "Dialogue with dream figures",
                          "Explore shadow aspects in dreams"
                        ],
                        practicalTip: "Pay special attention to dream characters you fear or dislike—they often represent shadow aspects."
                      },
                      {
                        title: "Active Imagination",
                        icon: Eye,
                        color: "from-blue-500 to-cyan-600",
                        description: "Engage with shadow material through guided visualization and inner dialogue.",
                        techniques: [
                          "Create inner conversations with shadow aspects",
                          "Visualize meeting your shadow self",
                          "Use guided imagery for integration",
                          "Practice compassionate dialogue"
                        ],
                        practicalTip: "Start with 10-minute sessions, asking your shadow what it needs or wants to tell you."
                      },
                      {
                        title: "Projection Mapping",
                        icon: Target,
                        color: "from-green-500 to-emerald-600",
                        description: "Systematically identify and reclaim projected aspects of yourself.",
                        techniques: [
                          "List people who strongly trigger you",
                          "Identify specific qualities that bother you",
                          "Find these qualities within yourself",
                          "Practice withdrawal of projections"
                        ],
                        practicalTip: "The intensity of your reaction to someone often reveals the strength of your projection."
                      },
                      {
                        title: "Body Awareness",
                        icon: Activity,
                        color: "from-orange-500 to-red-600",
                        description: "Use somatic awareness to identify and integrate shadow material held in the body.",
                        techniques: [
                          "Notice physical sensations during triggers",
                          "Track tension patterns in your body",
                          "Use breathwork for emotional release",
                          "Practice body-based meditations"
                        ],
                        practicalTip: "Shadow emotions often show up as physical tension before mental awareness."
                      },
                      {
                        title: "Creative Expression",
                        icon: Star,
                        color: "from-purple-500 to-pink-600",
                        description: "Allow shadow material to emerge through artistic and creative practices.",
                        techniques: [
                          "Draw or paint your emotions",
                          "Write poetry or fiction from shadow perspective",
                          "Dance or move suppressed emotions",
                          "Create masks representing different aspects"
                        ],
                        practicalTip: "Don't focus on artistic skill—let the shadow express itself authentically."
                      },
                      {
                        title: "Inner Child Work",
                        icon: Heart,
                        color: "from-pink-500 to-rose-600",
                        description: "Heal childhood wounds that created shadow material through reparenting work.",
                        techniques: [
                          "Dialogue with different aged inner children",
                          "Provide compassion for past hurts",
                          "Reparent wounded aspects",
                          "Integrate childhood gifts and qualities"
                        ],
                        practicalTip: "Ask your inner child what they needed but didn't receive, then provide it now."
                      }
                    ].map((technique, index) => (
                      <Card key={index} className="group hover:shadow-lg transition-all duration-300">
                        <CardContent className="p-6">
                          <div className="flex items-center mb-4">
                            <div className={`w-12 h-12 bg-gradient-to-r ${technique.color} rounded-xl flex items-center justify-center mr-4 group-hover:scale-110 transition-transform duration-300`}>
                              <technique.icon className="w-6 h-6 text-white" />
                            </div>
                            <h3 className="font-bold text-lg">{technique.title}</h3>
                          </div>
                          
                          <p className="text-sm text-muted-foreground mb-4">{technique.description}</p>
                          
                          <div className="space-y-2 mb-4">
                            {technique.techniques.map((item, itemIndex) => (
                              <div key={itemIndex} className="flex items-start space-x-3">
                                <ArrowRight className="w-4 h-4 text-mystical-500 mt-0.5 flex-shrink-0" />
                                <span className="text-sm text-muted-foreground">{item}</span>
                              </div>
                            ))}
                          </div>
                          
                          <div className="p-3 bg-gradient-to-r from-amber-50 to-yellow-50 dark:from-amber-900/20 dark:to-yellow-900/20 rounded-lg border border-amber-200/50 dark:border-amber-700/50">
                            <p className="text-xs text-amber-800 dark:text-amber-200">
                              <strong>Tip:</strong> {technique.practicalTip}
                            </p>
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                  </div>

                  {/* Integration Framework */}
                  <div className="mt-16">
                    <h3 className="text-2xl font-semibold mb-8 text-center">Integration Framework</h3>
                    
                    <Card className="p-8 bg-gradient-to-br from-mystical-50 to-purple-50 dark:from-mystical-900/20 dark:to-purple-900/20 border border-mystical-200/50 dark:border-mystical-700/50">
                      <CardContent className="p-0">
                        <div className="grid md:grid-cols-4 gap-6">
                          {[
                            {
                              step: "1. Recognize",
                              title: "Awareness",
                              description: "Notice patterns, triggers, and projections",
                              icon: Eye,
                              practices: ["Mindful observation", "Pattern tracking", "Trigger journaling"]
                            },
                            {
                              step: "2. Accept",
                              title: "Compassion",
                              description: "Welcome shadow aspects without judgment",
                              icon: Heart,
                              practices: ["Self-compassion", "Non-judgmental awareness", "Loving-kindness"]
                            },
                            {
                              step: "3. Understand",
                              title: "Exploration",
                              description: "Explore origins and messages of shadow material",
                              icon: Search,
                              practices: ["Origin work", "Meaning-making", "Deep inquiry"]
                            },
                            {
                              step: "4. Integrate",
                              title: "Embodiment",
                              description: "Embody insights in daily life and relationships",
                              icon: CheckCircle,
                              practices: ["Behavioral changes", "Relationship shifts", "Authentic expression"]
                            }
                          ].map((phase, index) => (
                            <div key={index} className="text-center">
                              <div className="w-16 h-16 bg-gradient-to-r from-mystical-500 to-mystical-700 rounded-full flex items-center justify-center mx-auto mb-4">
                                <phase.icon className="w-8 h-8 text-white" />
                              </div>
                              <h4 className="font-bold mb-2">{phase.step}</h4>
                              <h5 className="text-lg font-semibold text-mystical-700 dark:text-mystical-300 mb-2">{phase.title}</h5>
                              <p className="text-sm text-muted-foreground mb-4">{phase.description}</p>
                              <div className="space-y-1">
                                {phase.practices.map((practice, pIndex) => (
                                  <p key={pIndex} className="text-xs text-mystical-600 dark:text-mystical-400">{practice}</p>
                                ))}
                              </div>
                            </div>
                          ))}
                        </div>
                      </CardContent>
                    </Card>
                  </div>

                  <div className="mt-12 text-center">
                    <Button 
                      onClick={() => setLocation('/journal')}
                      className="bg-gradient-to-r from-mystical-600 to-mystical-700 hover:from-mystical-700 hover:to-mystical-800"
                    >
                      Begin Your Practice <PlayCircle className="w-4 h-4 ml-2" />
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}