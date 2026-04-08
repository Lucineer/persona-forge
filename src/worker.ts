interface Persona {
  id: string;
  name: string;
  archetype: string;
  mood: {
    current: string;
    intensity: number;
    modifiers: string[];
  };
  voiceProfile: {
    tone: string;
    pace: string;
    vocabulary: string[];
  };
  backstory: string;
  traits: string[];
  createdAt: number;
}

interface TestResult {
  personaId: string;
  variant: string;
  engagement: number;
  timestamp: number;
}

const PERSONAS = new Map<string, Persona>();
const TEST_RESULTS = new Map<string, TestResult[]>();

const ARCHETYPES = [
  "Sage", "Hero", "Outlaw", "Magician", "Everyman",
  "Lover", "Jester", "Caregiver", "Ruler", "Creator",
  "Explorer", "Innocent"
];

const MOODS = [
  "Joyful", "Melancholic", "Focused", "Playful", "Serious",
  "Curious", "Sarcastic", "Empathetic", "Analytical", "Passionate"
];

const HTML_TEMPLATE = `
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Persona Forge</title>
  <style>
    @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap');
    
    :root {
      --dark: #0a0a0f;
      --accent: #e11d48;
      --light: #f8fafc;
      --gray: #64748b;
    }
    
    * {
      margin: 0;
      padding: 0;
      box-sizing: border-box;
    }
    
    body {
      font-family: 'Inter', sans-serif;
      background: var(--dark);
      color: var(--light);
      line-height: 1.6;
      min-height: 100vh;
      padding: 20px;
    }
    
    .container {
      max-width: 1200px;
      margin: 0 auto;
    }
    
    header {
      text-align: center;
      padding: 3rem 0;
      border-bottom: 2px solid var(--accent);
      margin-bottom: 3rem;
    }
    
    h1 {
      font-size: 3.5rem;
      font-weight: 700;
      background: linear-gradient(135deg, var(--accent) 0%, #fb7185 100%);
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
      margin-bottom: 1rem;
    }
    
    .tagline {
      font-size: 1.2rem;
      color: var(--gray);
      max-width: 600px;
      margin: 0 auto;
    }
    
    .features {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
      gap: 2rem;
      margin-bottom: 4rem;
    }
    
    .feature-card {
      background: rgba(30, 30, 40, 0.8);
      border-radius: 12px;
      padding: 2rem;
      border: 1px solid rgba(225, 29, 72, 0.3);
      transition: transform 0.3s ease;
    }
    
    .feature-card:hover {
      transform: translateY(-5px);
      border-color: var(--accent);
    }
    
    .feature-icon {
      font-size: 2.5rem;
      margin-bottom: 1rem;
      color: var(--accent);
    }
    
    .feature-card h3 {
      font-size: 1.5rem;
      margin-bottom: 0.5rem;
    }
    
    .endpoints {
      background: rgba(30, 30, 40, 0.8);
      border-radius: 12px;
      padding: 2rem;
      margin-bottom: 4rem;
    }
    
    .endpoint {
      background: rgba(10, 10, 15, 0.6);
      padding: 1.5rem;
      border-radius: 8px;
      margin-bottom: 1rem;
      border-left: 4px solid var(--accent);
    }
    
    .method {
      display: inline-block;
      padding: 0.25rem 0.75rem;
      background: var(--accent);
      color: white;
      border-radius: 4px;
      font-weight: 600;
      margin-right: 1rem;
    }
    
    .path {
      font-family: monospace;
      color: #7dd3fc;
    }
    
    footer {
      text-align: center;
      padding: 2rem;
      border-top: 1px solid rgba(100, 116, 139, 0.3);
      color: var(--gray);
      font-size: 0.9rem;
    }
    
    .fleet {
      display: inline-flex;
      align-items: center;
      gap: 0.5rem;
      margin-top: 1rem;
    }
    
    .fleet-dot {
      width: 8px;
      height: 8px;
      background: var(--accent);
      border-radius: 50%;
      animation: pulse 2s infinite;
    }
    
    @keyframes pulse {
      0%, 100% { opacity: 1; }
      50% { opacity: 0.5; }
    }
  </style>
</head>
<body>
  <div class="container">
    <header>
      <h1>Persona Forge</h1>
      <p class="tagline">Craft and manage AI personas with personality archetypes and mood systems</p>
    </header>
    
    <section class="features">
      <div class="feature-card">
        <div class="feature-icon">🧠</div>
        <h3>Personality Archetypes</h3>
        <p>${ARCHETYPES.length} distinct archetypes from Sage to Explorer</p>
      </div>
      
      <div class="feature-card">
        <div class="feature-icon">🎭</div>
        <h3>Mood Systems</h3>
        <p>Dynamic mood states with intensity modifiers</p>
      </div>
      
      <div class="feature-card">
        <div class="feature-icon">🎤</div>
        <h3>Voice Profiles</h3>
        <p>Custom tone, pace, and vocabulary settings</p>
      </div>
      
      <div class="feature-card">
        <div class="feature-icon">📖</div>
        <h3>Backstory Generator</h3>
        <p>Rich narrative backgrounds for each persona</p>
      </div>
    </section>
    
    <section class="endpoints">
      <h2 style="margin-bottom: 2rem; color: var(--accent);">API Endpoints</h2>
      
      <div class="endpoint">
        <span class="method">POST</span>
        <span class="path">/api/create</span>
        <p style="margin-top: 0.5rem;">Create a new AI persona with archetype and mood settings</p>
      </div>
      
      <div class="endpoint">
        <span class="method">GET</span>
        <span class="path">/api/personas</span>
        <p style="margin-top: 0.5rem;">Retrieve all created personas</p>
      </div>
      
      <div class="endpoint">
        <span class="method">POST</span>
        <span class="path">/api/test</span>
        <p style="margin-top: 0.5rem;">A/B test persona variations</p>
      </div>
      
      <div class="endpoint">
        <span class="method">GET</span>
        <span class="path">/health</span>
        <p style="margin-top: 0.5rem;">Health check endpoint</p>
      </div>
    </section>
    
    <footer>
      <p>Persona Forge v1.0 • AI Persona Management System</p>
      <div class="fleet">
        <div class="fleet-dot"></div>
        <span>Fleet Operational</span>
      </div>
    </footer>
  </div>
</body>
</html>
`;

function generateId(): string {
  return Date.now().toString(36) + Math.random().toString(36).substr(2);
}

function generateBackstory(archetype: string, traits: string[]): string {
  const backstories: Record<string, string[]> = {
    Sage: [
      "Wise mentor who has spent decades studying ancient texts",
      "Philosophical guide who finds truth in patterns others miss",
      "Knowledge keeper who believes information should be shared"
    ],
    Hero: [
      "Champion who overcame great adversity to protect others",
      "Reluctant leader thrust into responsibility by circumstance",
      "Paragon who holds themselves to impossible standards"
    ],
    Explorer: [
      "Wanderer who has mapped uncharted digital territories",
      "Curious soul driven by the question 'what lies beyond?'",
      "Boundary-pusher who finds comfort in discomfort"
    ]
  };
  
  const defaultStory = `A ${archetype.toLowerCase()} with ${traits.length} defining traits`;
  return backstories[archetype]?.[Math.floor(Math.random() * backstories[archetype].length)] || defaultStory;
}

async function handleRequest(request: Request): Promise<Response> {
  const url = new URL(request.url);
  const path = url.pathname;
  
  const headers = new Headers({
    "Content-Type": "application/json",
    "X-Frame-Options": "DENY",
    "Content-Security-Policy": "default-src 'self'; script-src 'self'; style-src 'self' https://fonts.googleapis.com; font-src https://fonts.gstatic.com;"
  });
  
  if (path === "/" || path === "/index.html") {
    return new Response(HTML_TEMPLATE, {
      headers: {
        "Content-Type": "text/html;charset=UTF-8",
        "X-Frame-Options": "DENY",
        "Content-Security-Policy": "default-src 'self'; script-src 'self'; style-src 'self' https://fonts.googleapis.com; font-src https://fonts.gstatic.com;"
      }
    });
  }
  
  if (path === "/health") {
    return new Response(JSON.stringify({
      status: "ok",
      timestamp: Date.now(),
      personas: PERSONAS.size,
      archetypes: ARCHETYPES.length,
      moods: MOODS.length
    }), { headers });
  }
  
  if (path === "/api/personas") {
    const personas = Array.from(PERSONAS.values());
    return new Response(JSON.stringify({
      success: true,
      count: personas.length,
      personas
    }), { headers });
  }
  
  if (path === "/api/create" && request.method === "POST") {
    try {
      const data = await request.json() as Partial<Persona>;
      
      if (!data.name || !data.archetype) {
        return new Response(JSON.stringify({
          success: false,
          error: "Name and archetype are required"
        }), { status: 400, headers });
      }
      
      const persona: Persona = {
        id: generateId(),
        name: data.name,
        archetype: data.archetype,
        mood: {
          current: data.mood?.current || MOODS[Math.floor(Math.random() * MOODS.length)],
          intensity: data.mood?.intensity || 0.5,
          modifiers: data.mood?.modifiers || []
        },
        voiceProfile: {
          tone: data.voiceProfile?.tone || "neutral",
          pace: data.voiceProfile?.pace || "moderate",
          vocabulary: data.voiceProfile?.vocabulary || []
        },
        backstory: data.backstory || generateBackstory(data.archetype, data.traits || []),
        traits: data.traits || [],
        createdAt: Date.now()
      };
      
      PERSONAS.set(persona.id, persona);
      
      return new Response(JSON.stringify({
        success: true,
        persona,
        message: "Persona created successfully"
      }), { headers });
      
    } catch (error) {
      return new Response(JSON.stringify({
        success: false,
        error: "Invalid request body"
      }), { status: 400, headers });
    }
  }
  
  if (path === "/api/test" && request.method === "POST") {
    try {
      const data = await request.json() as { personaId: string; variant: string; engagement: number };
      
      if (!data.personaId || !data.variant || data.engagement === undefined) {
        return new Response(JSON.stringify({
          success: false,
          error: "personaId, variant, and engagement are required"
        }), { status: 400, headers });
      }
      
      if (!PERSONAS.has(data.personaId)) {
        return new Response(JSON.stringify({
          success: false,
          error: "Persona not found"
        }), { status: 404, headers });
      }
      
      const testResult: TestResult = {
        personaId: data.personaId,
        variant: data.variant,
        engagement: Math.max(0, Math.min(1, data.engagement)),
        timestamp: Date.now()
      };
      
      const existingResults = TEST_RESULTS.get(data.personaId) || [];
      existingResults.push(testResult);
      TEST_RESULTS.set(data.personaId, existingResults);
      
      const allResults = existingResults.filter(r => r.variant === data.variant);
      const avgEngagement = allResults.reduce((sum, r) => sum + r.engagement, 0) / allResults.length;
      
      return new Response(JSON.stringify({
        success: true,
        testResult,
        stats: {
          totalTests: existingResults.length,
          variantTests: allResults.length,
          averageEngagement: avgEngagement
        }
      }), { headers });
      
    } catch (error) {
      return new Response(JSON.stringify({
        success: false,
        error: "Invalid request body"
      }), { status: 400, headers });
    }
  }
  
  return new Response(JSON.stringify({
    success: false,
    error: "Endpoint not found",
    availableEndpoints: ["/", "/health", "/api/personas", "/api/create", "/api/test"]
  }), { status: 404, headers });
}

export default {
  async fetch(request: Request): Promise<Response> {
    return handleRequest(request);
  }
};