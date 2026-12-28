import { NextRequest, NextResponse } from "next/server";

type Mode = "aether" | "forge" | "lumina" | "savor" | "resonance" | "orbit";

function generateReply(mode: Mode, message: string): string {
  const lower = message.toLowerCase().trim();
  const original = message.trim();

  // ========== AETHER (Chat) ==========
  if (mode === "aether") {
    if (/(hello|hi |hey|good morning|good evening|yo |sup)/.test(lower)) {
      return `Welcome to **ZENVIX**.

You are in **Aether** — the intelligent conversation module.

I can help you think clearly, explain topics, give structured advice, and route you to the right specialized module when needed.

**Available modules:**
• **Aether** — Conversation & reasoning
• **Forge** — Code engineering
• **Lumina** — Image prompt studio
• **Savor** — Culinary
• **Resonance** — Music & lyrics
• **Orbit** — Strategy, writing & ideas

What would you like to work on?`;
    }

    if (/(who are you|what are you|about|modules|what can you do)/.test(lower)) {
      return `**ZENVIX** is a professional self-contained AI workspace.

**Modules:**
• **Aether** — Intelligent chat & reasoning
• **Forge** — Code, debugging, architecture
• **Lumina** — High-quality image prompts
• **Savor** — Recipes & cooking technique
• **Resonance** — Lyrics & musical ideas
• **Orbit** — Business, writing, productivity

Everything runs without external API keys. History is stored locally in your browser.

How can I assist you?`;
    }

    if (/(thank|thanks)/.test(lower)) {
      return `You're welcome. Ready when you are.`;
    }

    return `Understood: **"${original}"**

I'm in **Aether** mode. I can give a direct answer, help you structure your thinking, or suggest moving to a specialized module (Forge for code, Savor for cooking, etc.).

How would you like to proceed?`;
  }

  // ========== FORGE (Code) ==========
  if (mode === "forge") {
    if (lower.includes("python") || /\bpy\b/.test(lower)) {
      if (/(class|oop|inheritance|object)/.test(lower)) {
        return `**Forge · Python Classes**

\`\`\`python
class User:
    def __init__(self, name: str, email: str, role: str = "member"):
        self.name = name
        self.email = email
        self.role = role
        self.is_active = True

    def introduce(self) -> str:
        return f"{self.name} ({self.role})"

    def deactivate(self) -> None:
        self.is_active = False

class Admin(User):
    def __init__(self, name: str, email: str):
        super().__init__(name, email, role="admin")

    def ban(self, user: User) -> str:
        user.deactivate()
        return f"{user.name} banned by {self.name}"

admin = Admin("Alex", "alex@zenvix.app")
user = User("Sam", "sam@mail.com")
print(admin.ban(user))
\`\`\`

Need dataclasses, properties, or abstract base classes?`;
      }

      if (/(function|def |lambda)/.test(lower)) {
        return `**Forge · Python Functions**

\`\`\`python
def calculate_discount(price: float, percent: float) -> float:
    if not 0 <= percent <= 100:
        raise ValueError("Percent must be 0–100")
    return round(price * (1 - percent / 100), 2)

def greet(name: str, excited: bool = False) -> str:
    return f"Hey {name}!" + (" 🚀" if excited else "")

total = lambda *nums: sum(nums)
\`\`\`

Want decorators, generators, or async?`;
      }

      if (/(todo|project|cli|app|build)/.test(lower)) {
        return `**Forge · Python Todo CLI**

\`\`\`python
todos = []

while True:
    print("\\n1.Add  2.List  3.Remove  4.Quit")
    choice = input("> ").strip()
    if choice == "1":
        todos.append(input("Task: "))
    elif choice == "2":
        for i, t in enumerate(todos, 1):
            print(f"{i}. {t}")
    elif choice == "3":
        idx = int(input("Number: ")) - 1
        if 0 <= idx < len(todos):
            todos.pop(idx)
    elif choice == "4":
        break
\`\`\`

I can also generate calculators, file organizers, or API clients.`;
      }

      return `**Forge · Python**

I can generate:
• Clean functions & classes
• File / JSON handling
• API requests
• Error handling
• Mini projects
• Algorithms

Tell me the exact task (or paste an error).`;
    }

    if (/(react|typescript|tsx|component|next)/.test(lower)) {
      if (/(component|button|ui)/.test(lower)) {
        return `**Forge · React + TypeScript Button**

\`\`\`tsx
"use client";

interface ButtonProps {
  children: React.ReactNode;
  onClick?: () => void;
  variant?: "primary" | "secondary" | "ghost";
  disabled?: boolean;
}

export default function Button({
  children,
  onClick,
  variant = "primary",
  disabled = false,
}: ButtonProps) {
  const base = "px-5 py-2.5 rounded-xl font-medium transition";
  const styles = {
    primary: "bg-indigo-600 hover:bg-indigo-500 text-white",
    secondary: "bg-slate-800 hover:bg-slate-700 text-slate-200",
    ghost: "bg-transparent hover:bg-slate-800 text-slate-300",
  };

  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className={\`\${base} \${styles[variant]} \${disabled ? "opacity-40" : ""}\`}
    >
      {children}
    </button>
  );
}
\`\`\`

Need a form, modal, or custom hook next?`;
      }

      if (/(api|route|next)/.test(lower)) {
        return `**Forge · Next.js API Route**

\`\`\`ts
// app/api/hello/route.ts
import { NextResponse } from "next/server";

export async function GET() {
  return NextResponse.json({ message: "Hello from ZENVIX Forge" });
}

export async function POST(req: Request) {
  const body = await req.json();
  return NextResponse.json({ received: body }, { status: 201 });
}
\`\`\`

Want server actions, protected routes, or a full page example?`;
      }

      return `**Forge · React / Next.js / TypeScript**

I generate production-style components, hooks, API routes, and patterns.

Describe what you need.`;
    }

    if (/(html|css|tailwind|navbar|layout)/.test(lower)) {
      return `**Forge · Tailwind Navbar**

\`\`\`html
<nav class="flex items-center justify-between px-6 py-4 bg-slate-900 border-b border-slate-800">
  <div class="flex items-center gap-2">
    <div class="w-8 h-8 rounded-lg bg-gradient-to-br from-indigo-500 to-cyan-400"></div>
    <span class="font-bold text-white">ZENVIX</span>
  </div>
  <div class="hidden md:flex gap-6 text-sm text-slate-300">
    <a href="#" class="hover:text-white">Modules</a>
    <a href="#" class="hover:text-white">Docs</a>
  </div>
  <button class="px-4 py-2 rounded-lg bg-indigo-600 text-white text-sm">Launch</button>
</nav>
\`\`\`

Want hero, pricing, or full landing sections?`;
    }

    if (/(sql|database|join|query)/.test(lower)) {
      return `**Forge · SQL**

\`\`\`sql
CREATE TABLE users (
  id SERIAL PRIMARY KEY,
  name VARCHAR(100) NOT NULL,
  email VARCHAR(150) UNIQUE NOT NULL,
  created_at TIMESTAMP DEFAULT NOW()
);

SELECT u.name, o.total
FROM users u
JOIN orders o ON u.id = o.user_id
WHERE o.total > 100
ORDER BY o.total DESC;
\`\`\`

Need indexes, window functions, or migrations?`;
    }

    if (/(debug|error|bug|fix|exception)/.test(lower)) {
      return `**Forge · Debug Assistant**

Paste:
1. Full error message
2. Relevant code
3. Expected vs actual behavior

I’ll diagnose and give a precise fix.`;
    }

    return `**Forge · Code Engineering Module**

You said: **"${original}"**

I specialize in:
• Python (OOP, projects, APIs)
• React + TypeScript
• Next.js (App Router, API routes)
• HTML / Tailwind
• SQL
• Debugging & architecture

Describe the language and the goal. I’ll return clean, ready-to-use code.`;
  }

  // ========== LUMINA (Image) ==========
  if (mode === "lumina") {
    let style = "highly detailed, cinematic lighting, 8k, sharp focus, masterpiece";
    if (/(anime|manga)/.test(lower)) style = "anime style, vibrant, detailed eyes, studio quality";
    else if (/(realistic|photo)/.test(lower)) style = "photorealistic, natural lighting, 85mm, 8k uhd";
    else if (/(cyberpunk|neon)/.test(lower)) style = "cyberpunk, neon, rainy, volumetric light, cinematic";
    else if (/(minimal|logo)/.test(lower)) style = "minimalist, clean, vector, professional, high contrast";
    else if (/(fantasy|dragon)/.test(lower)) style = "epic fantasy, dramatic light, highly detailed, artstation";

    return `**Lumina · Enhanced Prompt**

\`\`\`
${original}, ${style}
\`\`\`

**Negative:** blurry, low quality, distorted, watermark, text

Copy into Flux, Midjourney, SD, Leonardo, etc.

Reply with a style change if needed (anime / photorealistic / cyberpunk / minimal).`;
  }

  // ========== SAVOR (Cooking) ==========
  if (mode === "savor") {
    if (/(pasta|spaghetti)/.test(lower)) {
      return `**Savor · Creamy Garlic Parmesan Pasta** (≈20 min)

**Ingredients (2):** 200g pasta, 3–4 garlic cloves, 2 tbsp butter, 180ml cream, 50g parmesan, salt, pepper, chili.

**Method**
1. Boil pasta in salted water. Reserve 1 cup water.
2. Melt butter, cook garlic 45–60s (do not brown).
3. Add cream, season, simmer 2 min.
4. Toss pasta + splash of pasta water.
5. Off heat → add parmesan → toss until silky.

**Key:** Pasta water creates the emulsion.

Want spicy, vegan, or protein-added version?`;
    }

    if (/(chicken)/.test(lower)) {
      return `**Savor · Pan-Seared Chicken**

Pat dry → season well → medium-high oil → 5–6 min/side to 74°C → rest 3 min.

**Pan sauce:** garlic + lemon/water + butter.

Request curry, stir-fry, or oven version if preferred.`;
    }

    if (/(vegan|vegetarian)/.test(lower)) {
      return `**Savor · Chickpea Spinach Curry** (vegan, 25 min)

Onion + garlic + ginger → spices → tomatoes → chickpeas → spinach → coconut milk.

Serve with rice. More vegan recipes available on request.`;
    }

    return `**Savor · Culinary Module**

You said: **"${original}"**

I deliver complete recipes, technique notes, and dietary adaptations.

Popular: pasta, chicken, eggs, curries, rice, quick meals, vegan.

Give ingredients, time available, or diet preference.`;
  }

  // ========== RESONANCE (Music) ==========
  if (mode === "resonance") {
    if (/(lyric|song|write)/.test(lower)) {
      return `**Resonance · Original Lyrics**

**Title:** Signals  
**Mood:** Reflective

**Verse**  
I’ve been counting quiet hours  
Shadows stretching on the floor  
Every memory feels louder  

**Chorus**  
We are signals in the dark  
Trying to find a place to land  
Even if we break apart  
I still feel you in my hands  

Request a different mood (melancholic / upbeat / dark / romantic) or a rap version.`;
    }

    if (/(rap|hip.?hop)/.test(lower)) {
      return `**Resonance · Rap Verse**

Building in silence, no need for the noise  
Pressure refined into precise poise  
Every setback became part of the choice  
Raising the stakes with deliberate voice  

Want 16 bars or a specific theme?`;
    }

    return `**Resonance · Music Module**

I create original lyrics, structures, and rap verses.

Tell me mood + genre + theme.`;
  }

  // ========== ORBIT (Ideas) ==========
  if (mode === "orbit") {
    if (/(business|startup|hustle|money)/.test(lower)) {
      return `**Orbit · Practical Ventures**

1. Niche newsletter + digital products  
2. Specialized freelance packages  
3. Micro-tools / simple software  
4. Community-focused print-on-demand  
5. Local business digital support  

Ask for a 30-day execution plan on any of these.`;
    }

    if (/(write|post|content|linkedin)/.test(lower)) {
      return `**Orbit · Writing**

I can produce frameworks and drafts for posts, threads, scripts, and essays.

Provide: type · topic · tone · length.`;
    }

    if (/(productivity|plan|routine|habit)/.test(lower)) {
      return `**Orbit · Focus System**

• One high-value morning block (90–120 min)  
• Admin later  
• Short learning session  
• Evening shutdown + next-day top 3  

Want a version tailored to your schedule?`;
    }

    return `**Orbit · Strategy & Ideas**

You said: **"${original}"**

I cover business ideas, writing, study systems, and productivity design.

Share the goal and constraints for a precise response.`;
  }

  return `Module response unavailable for that input. Try rephrasing or switching modules.`;
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const mode = (body.mode || "aether") as Mode;
    const message = body.message || "";

    if (!message.trim()) {
      return NextResponse.json({ reply: "Please enter a message." });
    }

    await new Promise((r) => setTimeout(r, 450 + Math.random() * 800));

    const reply = generateReply(mode, message);
    return NextResponse.json({ reply });
  } catch {
    return NextResponse.json(
      { reply: "Server error. Please try again." },
      { status: 500 }
    );
  }
}
