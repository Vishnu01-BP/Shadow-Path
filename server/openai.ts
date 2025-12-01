import OpenAI from "openai";

export interface PromptRequest {
  emotion: string;
  intensity: number;
  trigger: string;
  previousPrompts?: string[];
}

export interface PromptResponse {
  prompt: string;
  subquestions: string[];
  steps?: {
    step: number;
    title: string;
    instruction: string;
    questions: string[];
  }[];
}

if (!process.env.OPENAI_API_KEY) {
  throw new Error("OPENAI_API_KEY environment variable is required");
}

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

export async function generateTherapeuticPrompt(request: PromptRequest): Promise<PromptResponse> {
  const { emotion, intensity, trigger, previousPrompts } = request;

  try {
    const systemPrompt = `You are a wise therapist who helps people understand the hidden reasons behind their emotional reactions. Use warm, clear language that anyone can understand.

Your job: Look at their specific situation and help them see what's really going on underneath their feelings.

FORMAT YOUR RESPONSE AS:
{
  "triggerContext": "Explain what this specific trigger might really be about in simple, relatable terms (≤50 words)",
  "whatsHappening": "Elaborate explanation of the psychological mechanisms and patterns at play (4-5 sentences)",
  "whyThisMatters": "Detailed explanation of why exploring this pattern matters and what they'll gain (4-5 sentences)",
  "questions": [
    {
      "question": "Specific question about their exact trigger and emotion situation",
      "helperText": "Dynamic guidance specific to their trigger and emotion - not generic advice"
    },
    {
      "question": "Another specific question about their exact trigger and emotion situation", 
      "helperText": "Dynamic guidance specific to their trigger and emotion - not generic advice"
    },
    {
      "question": "Third specific question about their exact trigger and emotion situation",
      "helperText": "Dynamic guidance specific to their trigger and emotion - not generic advice"
    }
  ]
}

WHAT TO LOOK FOR BY EMOTION:

SHAME often means:
- They want attention but feel bad about wanting it
- They're trying to be perfect to avoid criticism
- They're scared of being judged or rejected
- They have a "good me vs bad me" battle inside
- They feel not good enough deep down

ANGER often means:
- They feel powerless or disrespected
- Someone crossed a boundary they care about
- They're actually hurt but anger feels safer
- They feel small and want to feel big
- They're tired of being overlooked

SADNESS often means:
- They feel unseen or unimportant
- Something reminds them of loss or disappointment
- They feel like they don't matter
- They're grieving something they wanted
- They feel helpless about their situation

FEAR often means:
- They want control but feel out of control
- They're worried about what others think
- They're afraid of being vulnerable
- Change feels dangerous to them
- They don't trust themselves to handle things

EXAMPLE - CORRECT SPECIFIC QUESTIONS:
Input: Shame, 7/10, "posting numerous gym selfies"
Output: {
  "triggerContext": "Posting gym selfies and then feeling shame suggests you want to be seen and celebrated, but there's a part of you that thinks wanting attention is bad or selfish.",
  "whatsHappening": "This shame reveals an internal conflict between your authentic desire for recognition and validation against the internalized belief that seeking attention is somehow wrong or narcissistic. The intensity suggests this taps into core wounds around worthiness and approval. Your fitness achievements deserve celebration, yet there's a part that judges this natural human need as selfish or inappropriate.",
  "whyThisMatters": "Understanding this pattern helps you separate authentic self-celebration from unhealthy attention-seeking behaviors. When you can own your desire for recognition without shame, you become more genuine in your sharing rather than posting from a place of desperate validation. This awareness allows you to celebrate achievements from a place of authentic joy rather than hidden neediness, leading to more fulfilling connections with others.",
  "questions": [
    {
      "question": "What does sharing your gym progress through selfies represent about your need to be seen and celebrated?",
      "helperText": "Notice how gym selfies might be your way of saying 'see my hard work' when you feel unseen in other areas"
    },
    {
      "question": "How does the shame about posting gym selfies conflict with your genuine pride in your fitness achievements?", 
      "helperText": "Pay attention to the war between your pride in your fitness transformation and the voice that calls gym selfies narcissistic"
    },
    {
      "question": "What would it mean to share your gym selfies without the internal critic calling you attention-seeking?",
      "helperText": "Imagine posting gym selfies from pure joy about your progress rather than needing others to validate your worth"
    }
  ]
}

EXAMPLE - WRONG GENERIC QUESTIONS (DO NOT DO THIS):
❌ "What insecurities might be hiding beneath this shame?"
❌ "How does this pattern connect to past experiences of judgment?"
❌ "What would self-compassion look like in this situation?"

EXAMPLE - RIGHT SPECIFIC QUESTIONS (DO THIS):
✅ "What does posting gym selfies represent about your relationship with being seen and admired?"
✅ "How does the shame about gym selfies conflict with your desire to celebrate your hard work?"
✅ "What would it mean to share your fitness progress without the internal battle about seeking attention?"`;

    const userPrompt = `Create an elaborate, insightful analysis for someone experiencing:

EMOTION: ${emotion} (intensity ${intensity}/10)
TRIGGER: "${trigger}"

Generate rich, detailed content that helps them understand the deeper psychology of why "${trigger}" specifically causes ${emotion}. 

For "Understanding Your Pattern" section, provide:

1. RICH CONTEXT (3-4 sentences): Elaborate explanation of what this emotional reaction reveals about their inner world, specific to their trigger
2. WHAT'S HAPPENING (4-5 sentences): Deep dive into the psychological mechanisms, emotional patterns, and unconscious processes at play
3. WHY THIS MATTERS (4-5 sentences): Detailed explanation of how exploring this will benefit them, what they'll gain, and why this insight is valuable

Make it feel like wisdom from an experienced therapist who truly understands their specific situation. Include psychological insights about why THIS trigger affects them THIS way. Connect to broader human patterns while staying specific to their experience.

The ${intensity}/10 intensity suggests this touches something core - address what that reveals about the depth of this pattern.

CRITICAL: Create 3 questions that are EXTREMELY specific to "${trigger}" and ${emotion}. DO NOT use generic questions like:
- "What insecurities are surfacing?"
- "How does this connect to past experiences?"
- "What would self-compassion look like?"

INSTEAD, create questions like:
- "What does posting gym selfies represent about the part of you that craves being seen and admired?"
- "How does the shame about gym selfies conflict with your desire to celebrate your fitness progress?"
- "What would it mean to post gym selfies without the internal battle about whether you're being attention-seeking?"

Each question MUST reference "${trigger}" directly and explore the specific psychology of why THIS situation causes THIS emotion.

HELPER TEXT REQUIREMENTS:
- Helper text must be dynamically generated and specific to their "${trigger}" and ${emotion}
- NOT generic advice like "Consider what this situation tells you about your values"
- INSTEAD dynamic advice like "Notice how gym selfies might represent your need to showcase your hard work" 
- Each helper text should guide them to explore their specific trigger/emotion combination
- Reference their exact situation in the helper text

Use warm, validating language that makes them feel seen and understood.

Return your response as a JSON object with the exact structure shown above.`;

    const response = await openai.chat.completions.create({
      model: "gpt-4o",
      messages: [
        { role: "system", content: systemPrompt },
        { role: "user", content: userPrompt + `\n\nTimestamp: ${Date.now()}` }
      ],
      response_format: { type: "json_object" },
      temperature: 0.8,
      max_tokens: 800
    });

    const result = JSON.parse(response.choices[0].message.content || "{}");
    
    return {
      context: result.triggerContext || getSimpleFallback(emotion, trigger).triggerContext,
      whatsHappening: result.whatsHappening || "This emotional reaction suggests deeper patterns worth exploring.",
      whyThisMatters: result.whyThisMatters || "Understanding these patterns helps you respond with more awareness and choice.",
      questions: result.questions || getSimpleFallback(emotion, trigger).questions
    };

  } catch (error) {
    console.error("OpenAI API error:", error);
    
    const fallback = getSimpleFallback(emotion, trigger);
    return {
      context: fallback.triggerContext,
      whatsHappening: "This emotional reaction suggests deeper patterns worth exploring.",
      whyThisMatters: "Understanding these patterns helps you respond with more awareness and choice.",
      questions: fallback.questions
    };
  }
}

function getSimpleFallback(emotion: string, trigger: string): { triggerContext: string; questions: Array<{question: string; helperText: string}> } {
  const emotionLower = emotion.toLowerCase();
  
  const fallbacks: { [key: string]: { triggerContext: string; questions: Array<{question: string; helperText: string}> } } = {
    anger: {
      triggerContext: `Feeling anger about "${trigger}" suggests this situation touched on themes of respect, boundaries, or personal power.`,
      questions: [
        {
          question: `What does "${trigger}" represent about how you want to be treated in the world?`,
          helperText: "Consider what this situation tells you about your values and boundaries"
        },
        {
          question: "Where else in your life do you feel this same sense of disrespect or boundary violation?",
          helperText: "Notice if this connects to a larger pattern in your relationships"
        },
        {
          question: "What would honoring both your anger and your need for connection look like here?",
          helperText: "Imagine a response that protects your boundaries while maintaining relationship"
        }
      ]
    },
    sadness: {
      triggerContext: `Feeling sadness about "${trigger}" may reveal deeper needs for acknowledgment, connection, or being seen that went unmet.`,
      questions: [
        `How might "${trigger}" connect to times when you've felt overlooked or unimportant?`, 
        "What does this sadness reveal about your need to matter and be considered by others?",
        "How can you both honor this hurt and maintain compassion for human imperfection?"
      ]
    },
    fear: {
      triggerContext: `Feeling fear about "${trigger}" suggests this situation activated concerns about safety, control, or future outcomes.`,
      questions: [
        `What does "${trigger}" make you worry might happen next or more broadly in your life?`,
        "Where else do you feel this same vulnerability or lack of control?",
        "What would it mean to find security within yourself rather than in external circumstances?"
      ]
    },
    shame: {
      triggerContext: `Feeling shame about "${trigger}" indicates this situation touched on concerns about how others perceive or judge you.`,
      questions: [
        `What does "${trigger}" make you worried others might think or conclude about you?`,
        "Where did you first learn that this type of situation reflected poorly on your worth?",
        "How would you comfort a friend experiencing this same shame about their actions?"
      ]
    },
    joy: {
      triggerContext: `Feeling joy about "${trigger}" reveals what brings you alive, though sometimes joy can feel vulnerable or temporary.`,
      questions: [
        `What does "${trigger}" represent about what you value most in life?`,
        "What fears come up about experiencing or expressing this happiness fully?",
        "How can you both savor this joy and accept its impermanent nature?"
      ]
    }
  };

  return fallbacks[emotionLower] || {
    triggerContext: `Feeling ${emotionLower} about "${trigger}" suggests this situation activated something significant in your emotional landscape.`,
    questions: [
      `What does "${trigger}" represent or symbolize that might explain this ${emotionLower} reaction?`,
      `Where else in your life do you experience this same ${emotionLower} when similar themes arise?`,
      `How can you honor this ${emotionLower} while also finding peace with the situation?`
    ]
  };
}





export async function generateSimpleShadowPrompt(emotion: string, intensity: number, trigger: string): Promise<{
  prompt: string;
  subquestions: string[];
}> {
  try {
    const systemPrompt = `You are an expert shadow work therapist creating personalized journaling prompts for deep psychological integration.

MISSION: Create a therapeutic context statement and 2-3 simple questions that help users explore their emotion through shadow work.

CRITICAL: Keep ALL text content brief, direct, and impactful. No verbose explanations or lengthy descriptions.

OUTPUT FORMAT: Return JSON with:
{
  "prompt": "A brief context statement about what's happening emotionally",
  "whatsHappening": "Explanation of the psychological process behind this emotion/trigger combination",
  "whyThisMatters": "Why exploring this pattern is valuable for personal growth",
  "subquestions": [
    {
      "question": "What deeper feelings or needs might be hiding underneath this emotional reaction you're experiencing right now?",
      "helperText": "Take time to explore what this surface emotion might be protecting or communicating about your inner world"
    },
    {
      "question": "How does this pattern of response connect to similar situations you've experienced in your past relationships?", 
      "helperText": "Consider the ways this reaction might be part of a larger theme or protective mechanism in your life"
    },
    {
      "question": "What would it look like to respond to this situation with complete self-compassion and understanding right now?",
      "helperText": "Imagine the gentle, wise voice you would use if comforting your closest friend through this exact same experience"
    }
  ]
}

QUESTION STYLE:
- MUST reference their specific trigger ("${trigger}") directly in each question
- Questions should be laser-focused on their exact situation, not generic emotions
- Conversational and friendly (like talking to a trusted friend)
- 2-3 questions maximum
- Use "you" language directly
- Each question should be 10-15 words long for depth and clarity
- Helper text should also be 10-15 words for meaningful guidance
- AVOID generic questions like "What insecurities..." - make them situation-specific

CONTENT REQUIREMENTS:
- Generate personalized content based on the specific emotion, trigger, and intensity
- "prompt": 3-4 sentences providing rich context about this emotional experience (elaborate and insightful)
- "whatsHappening": 4-5 sentences explaining the psychological process behind this emotion/trigger with depth and nuance
- "whyThisMatters": 4-5 sentences explaining why exploring this pattern matters with specific benefits and outcomes
- "subquestions": Each question needs specific, relevant helper text (not generic)
- Questions must be elaborate and thoughtful (10-15 words each)
- Helper text should be detailed and specific (10-15 words each)
- Examples: "Take time to notice what physical sensations arise when you think about this situation", "Pay careful attention to any resistance or defensiveness that comes up during reflection"
- Make both questions and helper text meaningful and substantive
- All explanatory text should be insightful, therapeutic, and educationally rich
- Make the content feel like it's coming from a wise, experienced therapist who really understands their situation
- Include specific psychological insights about why this trigger affects them this way
- Explain the deeper emotional dynamics at play in their specific situation
- Connect their experience to broader patterns and human psychology
- Use warm, empathetic language that validates their experience while offering insight

INTENSITY GUIDELINES:
- Low (1-3): Gentle, curious exploration
- Moderate (4-6): Direct but compassionate inquiry
- High (7-10): Extra gentle, safety-focused questions

EMOTION-SPECIFIC THEMES:
- Anger: Hidden power, boundaries, what needs protecting
- Sadness: Grief, tenderness, what needs honoring
- Fear: Safety, trust, what needs courage
- Shame: Self-worth, inner critic, what needs acceptance
- Joy: Permission to shine, what needs celebrating
- Anxiety: Control, uncertainty, what needs calming
- Envy: Desire, comparison, what needs owning`;

    const timestamp = Date.now(); // Force fresh generation
    const userPrompt = `[${timestamp}] Create concise shadow work content for:
- Emotion: ${emotion}
- Intensity: ${intensity}/10  
- Trigger: ${trigger}

BALANCED BREVITY RULES:
- "prompt": 2-3 sentences providing context (about 20% shorter than typical verbose explanations)
- "whatsHappening": 2-3 sentences explaining the psychological process (concise but complete)
- "whyThisMatters": 2-3 sentences on why this exploration matters (clear and direct)
- Each question must be 10-15 words long for depth and thoughtfulness
- Each helperText must be 10-15 words long for meaningful guidance
- Make questions elaborate, not simple - focus on deeper exploration

GOAL: Reduce verbosity by approximately 20% while maintaining therapeutic depth and insight.`;

    const response = await openai.chat.completions.create({
      model: "gpt-4o", // the newest OpenAI model is "gpt-4o" which was released May 13, 2024. do not change this unless explicitly requested by the user
      messages: [
        { role: "system", content: systemPrompt },
        { role: "user", content: userPrompt }
      ],
      response_format: { type: "json_object" },
      temperature: 0.3, // Lower temperature for more consistent, instruction-following responses
      max_tokens: 300 // Limit tokens to force brevity
    });

    const result = JSON.parse(response.choices[0].message.content || '{}');
    
    // Validate that all required fields are present from OpenAI
    if (!result.prompt || !result.whatsHappening || !result.whyThisMatters || !result.subquestions) {
      console.error("OpenAI response missing required fields:", result);
      throw new Error("Incomplete OpenAI response");
    }

    return {
      context: result.prompt || `You're feeling ${emotion} about "${trigger}".`,
      whatsHappening: result.whatsHappening || `This emotional response may be highlighting something important about your needs or boundaries.`,
      whyThisMatters: result.whyThisMatters || `Understanding this pattern helps you respond more consciously.`,
      questions: result.subquestions || [
        {
          question: "What deeper values or needs might this emotion be trying to protect or communicate to you?",
          helperText: "Take time to explore what this feeling reveals about what truly matters in your life"
        },
        {
          question: "How would you respond with compassion if your closest friend was experiencing this exact same situation?",
          helperText: "Consider the gentle, understanding words and perspective you would naturally offer someone you deeply care about"
        },
        {
          question: "What would it feel like to fully accept and honor this part of your emotional experience?",
          helperText: "Imagine one specific action or mindset shift that would acknowledge and validate what you're feeling right now"
        }
      ]
    };
  } catch (error) {
    console.error("Simple shadow prompt error:", error);
    return {
      context: `You're feeling ${emotion} about "${trigger}" and that's completely valid.`,
      whatsHappening: `Your mind might be processing this ${emotion} as a way to understand or respond to the situation with "${trigger}". These feelings often carry important information about your needs and boundaries.`,
      whyThisMatters: `By exploring these patterns with curiosity instead of judgment, you can understand what you're really looking for and find healthier ways to meet those needs.`,
      questions: [
        {
          question: "What deeper values or needs might this emotion be trying to protect or communicate to you?",
          helperText: "Take time to explore what this feeling reveals about what truly matters in your life"
        },
        {
          question: "How would you respond with compassion if your closest friend was experiencing this exact same situation?",
          helperText: "Consider the gentle, understanding words and perspective you would naturally offer someone you deeply care about"
        },
        {
          question: "What would it feel like to fully accept and honor this part of your emotional experience?",
          helperText: "Imagine one specific action or mindset shift that would acknowledge and validate what you're feeling right now"
        }
      ]
    };
  }
}

export async function generateShadowWorkAnalysis(
  emotion: string,
  intensity: number,
  trigger: string,
  prompt: string,
  content: string
): Promise<{
  insights: string;
  shadowAspects: string[];
  integrationSuggestions: string[];
  emotionalTheme: string;
  personalizedGuidance: string;
}> {
  try {
    // DEBUG: Log all inputs to verify journal content is being passed
    console.log("=== JOURNAL INSIGHTS DEBUG ===");
    console.log("Emotion:", emotion);
    console.log("Intensity:", intensity);
    console.log("Trigger:", trigger);
    console.log("Prompt:", prompt);
    console.log("Content length:", content ? content.length : 0);
    console.log("Content preview:", content ? content.substring(0, 200) + "..." : "NO CONTENT");
    console.log("===============================");

    const response = await openai.chat.completions.create({
      model: "gpt-4o", // the newest OpenAI model is "gpt-4o" which was released May 13, 2024. do not change this unless explicitly requested by the user
      messages: [
        {
          role: "system",
          content: "You are an expert shadow work therapist with deep knowledge of Jungian psychology, trauma-informed therapy, and somatic awareness. Provide deeply personalized analysis based on the user's specific responses. Reference their exact words and create insights that feel personally meaningful and actionable."
        },
        {
          role: "user",
          content: prompt
        }
      ],
      response_format: { type: "json_object" }
    });

    return JSON.parse(response.choices[0].message.content || '{}');
  } catch (error) {
    console.error("Shadow work analysis error:", error);
    throw error; // Re-throw to trigger fallback
  }
}



export async function generateJournalInsights(
  emotion: string,
  intensity: number,
  trigger: string,
  prompt: string,
  content: string
): Promise<{
  emotionalPatterns: string[];
  shadowTraits: string[];
  reflections: string[];
  exercises: string[];
}> {
  try {
    // DEBUG: Log all inputs to verify journal content is being passed
    console.log("=== JOURNAL INSIGHTS DEBUG ===");
    console.log("Emotion:", emotion);
    console.log("Intensity:", intensity);
    console.log("Trigger:", trigger);
    console.log("Prompt:", prompt);
    console.log("Content length:", content ? content.length : 0);
    console.log("Content preview:", content ? content.substring(0, 200) + "..." : "NO CONTENT");
    console.log("===============================");
    const response = await openai.chat.completions.create({
      model: "gpt-4o", // the newest OpenAI model is "gpt-4o" which was released May 13, 2024. do not change this unless explicitly requested by the user
      messages: [
        {
          role: "system",
          content: `You are an expert shadow work therapist and psychological analyst. Your role is to provide deep, personalized insights into someone's journal entry to help them understand their unconscious patterns and facilitate genuine shadow work integration.

          CRITICAL: Base your analysis PRIMARILY on the user's actual written words. Even short entries contain valuable psychological information through word choice, tone, and what they choose to express or avoid.

          Analyze the journal entry and provide insights in exactly this JSON format:
          {
            "emotionalPatterns": ["pattern1", "pattern2", "pattern3"],
            "shadowTraits": ["trait1", "trait2", "trait3"],
            "reflections": ["insight1", "insight2", "insight3"],
            "exercises": ["exercise1", "exercise2", "exercise3"]
          }

          Guidelines for each category:
          - emotionalPatterns: Reference their specific language, tone, and what they choose to express/omit. Look for defense mechanisms in their writing style.
          - shadowTraits: Analyze what their word choices, emotional expression patterns, and self-description reveal about disowned aspects.
          - reflections: Connect their actual words to deeper psychological patterns. Quote or reference their language directly.
          - exercises: Create practices specifically based on what their writing reveals about their current emotional state and expression patterns.

          If the entry is brief, analyze what that brevity itself reveals - resistance, overwhelm, alexithymia, or protection patterns. Even minimal words carry psychological meaning.`
        },
        {
          role: "user",
          content: `Please analyze this journal entry and provide personalized shadow work insights based SPECIFICALLY on what the user wrote:

          Emotion: ${emotion}
          Intensity: ${intensity}/10
          Trigger: ${trigger}
          Guided Prompt: ${prompt}
          
          User's Written Journal Entry:
          "${content}"
          
          ANALYZE SPECIFICALLY: Focus your insights on this person's actual words, tone, and expression patterns. Even brief entries like "I feel bad man" reveal important information about emotional expression, communication style, and potential avoidance patterns. Reference their exact language and what it reveals psychologically.`
        }
      ],
      response_format: { type: "json_object" },
      temperature: 0.7,
    });

    const result = JSON.parse(response.choices[0].message.content || '{}');
    
    return {
      emotionalPatterns: result.emotionalPatterns || [],
      shadowTraits: result.shadowTraits || [],
      reflections: result.reflections || [],
      exercises: result.exercises || []
    };
  } catch (error) {
    console.error('Error generating journal insights:', error);
    // Return meaningful fallback insights
    return {
      emotionalPatterns: [
        `The intensity level of ${intensity}/10 for ${emotion} suggests this is a significant emotional experience that deserves attention and exploration.`,
        `Triggers involving "${trigger}" often point to deeper patterns around control, safety, or unmet needs that may be worth exploring.`,
        `Notice how this emotion manifests in your body and relationships - these patterns often reveal important information about your unconscious responses.`
      ],
      shadowTraits: [
        `Consider what aspects of yourself you might be rejecting or denying that are connected to this ${emotion} response.`,
        `The intensity of your reaction might indicate a disowned part of yourself that is seeking integration and acceptance.`,
        `Explore what qualities you judge in others that might actually exist within yourself, particularly related to this emotional trigger.`
      ],
      reflections: [
        `This emotional response is carrying important information about your inner world and current growth edge.`,
        `Consider how this experience might be inviting you to develop greater self-compassion and emotional wisdom.`,
        `Notice if there are any gifts or strengths hidden within this challenging emotional experience.`
      ],
      exercises: [
        `Practice self-compassion meditation while holding this ${emotion} with kindness rather than resistance.`,
        `Journal about the opposite emotion - if you felt ${emotion}, explore when you've felt the contrasting emotion and what that reveals.`,
        `Try a shadow dialogue: have a conversation with the part of you that triggered this ${emotion} and listen to what it needs.`
      ]
    };
  }
}

export async function generateAssessmentInsights(
  overallScore: number,
  dimensionScores: {
    selfAwarenessScore: number;
    emotionalRegulationScore: number;
    relationshipIntegrationScore: number;
    innerCriticWorkScore: number;
    projectionAwarenessScore: number;
    integrationPracticesScore: number;
  }
): Promise<{
  personalizedInterpretation: string;
  educationalContent: string;
  recommendedPractices: string;
  journalingPrompts: string | string[];
}> {
  try {
    console.log('Generating AI assessment insights...');
    console.log('Assessment scores:', { overallScore, ...dimensionScores });
    
    const response = await openai.chat.completions.create({
      model: "gpt-4o", // the newest OpenAI model is "gpt-4o" which was released May 13, 2024. do not change this unless explicitly requested by the user
      messages: [
        {
          role: "system",
          content: `You are an expert shadow work therapist providing personalized assessment insights. Based on the user's shadow integration assessment scores, provide comprehensive guidance in four specific areas:

1. PERSONALIZED INTERPRETATION: A warm, encouraging analysis of their unique shadow work journey stage, highlighting strengths and growth areas without judgment. Reference their specific score patterns and what they reveal about their current development.

2. EDUCATIONAL CONTENT: Explain relevant shadow work concepts, psychological principles, and why their specific patterns matter for personal development. Focus on concepts most relevant to their score profile.

3. RECOMMENDED PRACTICES: Specific, actionable techniques, exercises, and daily practices tailored to their score profile and development needs. Address their lowest-scoring dimensions with targeted practices.

4. JOURNALING PROMPTS: Generate exactly 3-4 distinct reflection questions as a JSON array. Each question should be a complete, standalone question (ending with ?) designed specifically for their integration level and dimensional strengths/challenges. Format as an array of strings, NOT as a paragraph.

Respond in JSON format with these four keys: 
- "personalizedInterpretation" (string)
- "educationalContent" (string) 
- "recommendedPractices" (string)
- "journalingPrompts" (array of 3-4 question strings)

Keep the first three sections substantial but readable (2-3 paragraphs each). For journalingPrompts, provide an array like: ["Question 1?", "Question 2?", "Question 3?"]`,
        },
        {
          role: "user",
          content: `Assessment Results:
Overall Shadow Integration Score: ${overallScore}%

Dimensional Breakdown:
- Self-Awareness: ${dimensionScores.selfAwarenessScore}%
- Emotional Regulation: ${dimensionScores.emotionalRegulationScore}%
- Relationship Integration: ${dimensionScores.relationshipIntegrationScore}%
- Inner Critic Work: ${dimensionScores.innerCriticWorkScore}%
- Projection Awareness: ${dimensionScores.projectionAwarenessScore}%
- Integration Practices: ${dimensionScores.integrationPracticesScore}%

Please provide personalized insights in JSON format with the four required sections, tailored specifically to this score profile.`,
        },
      ],
      response_format: { type: "json_object" },
      max_tokens: 1500,
      temperature: 0.7,
    });

    const insights = JSON.parse(response.choices[0].message.content || "{}");
    console.log('AI assessment insights generated successfully');
    
    return {
      personalizedInterpretation: insights.personalizedInterpretation || "Unable to generate personalized interpretation.",
      educationalContent: insights.educationalContent || "Unable to generate educational content.",
      recommendedPractices: insights.recommendedPractices || "Unable to generate recommended practices.",
      journalingPrompts: insights.journalingPrompts || "Unable to generate journaling prompts."
    };
  } catch (error) {
    console.error("Error generating assessment insights:", error);
    return {
      personalizedInterpretation: "Unable to generate personalized interpretation at this time.",
      educationalContent: "Unable to generate educational content at this time.",
      recommendedPractices: "Unable to generate recommended practices at this time.",
      journalingPrompts: "Unable to generate journaling prompts at this time."
    };
  }
}

export async function generateDailyShadowReflection(): Promise<string> {
  try {
    const response = await openai.chat.completions.create({
      model: "gpt-4o", // the newest OpenAI model is "gpt-4o" which was released May 13, 2024. do not change this unless explicitly requested by the user
      messages: [
        {
          role: "system",
          content: `You are a wise shadow work guide creating daily reflections for inner work. Generate thoughtful, introspective prompts that:
          
          - Focus on shadow work concepts (integration, projection, disowned parts, inner critic)
          - Are 1-2 sentences, poetic yet accessible
          - Encourage self-compassion and awareness
          - Help identify unconscious patterns or rejected aspects of self
          - Use present-moment language and invitation to notice/observe
          
          Themes to explore: projection, inner critic work, embracing wholeness, emotional regulation, relationship patterns, authenticity, shame integration, parts work.`
        },
        {
          role: "user",
          content: "Create a shadow work reflection for today that invites gentle self-inquiry and integration."
        }
      ],
      max_tokens: 100,
      temperature: 0.8
    });

    return response.choices[0].message.content?.trim() || "Notice what you resist in others today—it may be a disowned part of yourself seeking integration.";
  } catch (error) {
    console.error("Daily reflection generation error:", error);
    return "Notice what you resist in others today—it may be a disowned part of yourself seeking integration.";
  }
}

export async function assessPersonalityArchetype(responses: number[]): Promise<{
  archetype: string;
  description: string;
  shadowAspects: string[];
  growthAreas: string[];
  percentageBreakdown: { archetype: string; percentage: number }[];
}> {
  // Count responses for each shadow archetype (a=0, b=1, c=2, d=3, e=4)
  const archetypeCounts = {
    perfectionist: 0,  // a responses
    people_pleaser: 0, // b responses  
    judge: 0,          // c responses
    victim: 0,         // d responses
    saboteur: 0        // e responses
  };
  
  // Count each type of response
  responses.forEach(response => {
    switch(response) {
      case 0: archetypeCounts.perfectionist++; break;
      case 1: archetypeCounts.people_pleaser++; break;
      case 2: archetypeCounts.judge++; break;
      case 3: archetypeCounts.victim++; break;
      case 4: archetypeCounts.saboteur++; break;
    }
  });
  
  // Find dominant shadow archetype
  const dominantArchetypeKey = Object.entries(archetypeCounts).reduce((a, b) => 
    a[1] > b[1] ? a : b
  )[0];
  
  // Convert to properly formatted name
  const archetypeNameMap: Record<string, string> = {
    perfectionist: "Perfectionist",
    people_pleaser: "People Pleaser",
    judge: "Judge", 
    victim: "Victim",
    saboteur: "Saboteur"
  };
  
  const dominantArchetype = archetypeNameMap[dominantArchetypeKey] || dominantArchetypeKey;
  
  // Define shadow archetype characteristics
  const archetypeData = {
    perfectionist: {
      description: "The Perfectionist (Shadow of the Hero) - You avoid failure and flaws at all costs. Your core wound is deep shame about not being 'good enough,' leading to obsessive control and harsh self-criticism.",
      shadowAspects: ["Obsessive control", "Harsh self-criticism", "Fear of failure", "All-or-nothing thinking"],
      growthAreas: ["Self-compassion", "Accepting 'good enough'", "Process over outcome", "Vulnerability with imperfection"]
    },
    people_pleaser: {
      description: "The People Pleaser (Shadow of the Caregiver) - You avoid rejection and conflict by earning love through service. Your core wound is terror of abandonment, driving you to accommodate others at your own expense.",
      shadowAspects: ["Codependency", "Boundary dissolution", "Self-neglect", "Resentment buildup"],
      growthAreas: ["Healthy boundaries", "Direct communication", "Self-advocacy", "Receiving without giving"]
    },
    judge: {
      description: "The Judge (Shadow of the Sage) - You maintain superiority through constant judgment and criticism. Your core wound is fear of being seen as foolish, leading to intellectual superiority as defense.",
      shadowAspects: ["Intellectual superiority", "Constant criticism", "Emotional disconnection", "Condescension"],
      growthAreas: ["Emotional intelligence", "Humility", "Curiosity over judgment", "Heart-centered wisdom"]
    },
    victim: {
      description: "The Victim (Shadow of the Innocent) - You avoid responsibility through learned helplessness. Your core wound is deep powerlessness, leading to blaming external forces and seeking rescue.",
      shadowAspects: ["Learned helplessness", "External blame", "Powerlessness", "Rescue-seeking"],
      growthAreas: ["Personal responsibility", "Inner power", "Proactive choices", "Self-reliance"]
    },
    saboteur: {
      description: "The Saboteur (Shadow of the Creator/Rebel) - You destroy what threatens your ego. Your core wound is fear of your own power and potential, leading to self-destruction or undermining success.",
      shadowAspects: ["Self-destruction", "Success sabotage", "Fear of power", "Emotional extremes"],
      growthAreas: ["Embracing personal power", "Success tolerance", "Emotional regulation", "Constructive rebellion"]
    }
  };
  
  // Calculate percentage breakdown
  const totalResponses = responses.length;
  const percentageBreakdown = Object.entries(archetypeCounts).map(([key, count]) => ({
    archetype: archetypeNameMap[key] || key,
    percentage: Math.round((count / totalResponses) * 100)
  })).sort((a, b) => b.percentage - a.percentage);

  return {
    archetype: dominantArchetype,
    description: archetypeData[dominantArchetypeKey as keyof typeof archetypeData].description,
    shadowAspects: archetypeData[dominantArchetypeKey as keyof typeof archetypeData].shadowAspects,
    growthAreas: archetypeData[dominantArchetypeKey as keyof typeof archetypeData].growthAreas,
    percentageBreakdown
  };
}