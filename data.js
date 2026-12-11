/* Sample course data. All courses, instructors and quiz content are original demo material.
   To embed a public video in a lesson, add  video: "YOUTUBE_VIDEO_ID"  to that lesson. */
window.COURSES = [
{
  id: "python-basics", title: "Python Basics for Beginners", category: "Programming", level: "Beginner",
  emoji: "🐍", grad: ["#3b82f6", "#1e3a8a"], featured: true,
  instructor: "Priya Nair", role: "Demo instructor, software engineer persona",
  summary: "Write your first Python programs: store data, make decisions, repeat work and package code into functions.",
  lessons: [
    { id: "l1", title: "Variables and data types", min: 6, html:
      "<p>A variable is a name that points to a value. Python works out the type for you.</p><pre>name = \"Asha\"\nage = 29\nprice = 4.5\nis_member = True</pre><p>The four types you will use most are <b>str</b> (text), <b>int</b> (whole numbers), <b>float</b> (decimals) and <b>bool</b> (True or False). Use <code>type(x)</code> to check any value.</p>" },
    { id: "l2", title: "Conditions and loops", min: 7, html:
      "<p>Use <code>if</code>, <code>elif</code> and <code>else</code> to choose between paths, and <code>for</code> to repeat work.</p><pre>for n in range(3):\n    if n == 0:\n        print(\"start\")\n    else:\n        print(n)</pre><p><code>range(3)</code> counts 0, 1, 2. Indentation tells Python which lines belong to each block.</p>" },
    { id: "l3", title: "Writing functions", min: 8, html:
      "<p>A function bundles steps under a name so you can reuse them.</p><pre>def total(price, qty=1):\n    return price * qty\n\nprint(total(4.5, 3))</pre><p><code>return</code> sends a value back to the caller. Parameters can have defaults, like <code>qty=1</code>.</p>" }
  ],
  quiz: [
    { q: "Which value is a string?", o: ["42", "\"42\"", "True"], a: 1, why: "Quotation marks make a value text, even when it looks like a number." },
    { q: "What does range(3) produce?", o: ["0, 1, 2", "1, 2, 3", "0, 1, 2, 3"], a: 0, why: "range(n) starts at 0 and stops before n." },
    { q: "Which keyword sends a value back from a function?", o: ["print", "return", "def"], a: 1, why: "print only shows text; return hands a value to the caller." }
  ]
},
{
  id: "html-css", title: "Web Foundations: HTML and CSS", category: "Programming", level: "Beginner",
  emoji: "🌐", grad: ["#06b6d4", "#1d4ed8"],
  instructor: "Daniel Reyes", role: "Demo instructor, front-end developer persona",
  summary: "Build and style a simple web page that looks good on phones and desktops.",
  lessons: [
    { id: "l1", title: "Structure with HTML", min: 6, html:
      "<p>HTML describes what content <i>is</i>. Use headings (<code>h1</code> to <code>h6</code>), paragraphs, lists and links.</p><pre>&lt;header&gt;&lt;h1&gt;My Page&lt;/h1&gt;&lt;/header&gt;\n&lt;main&gt;&lt;p&gt;Hello!&lt;/p&gt;&lt;/main&gt;</pre><p>Semantic tags such as <code>header</code>, <code>main</code> and <code>footer</code> help screen readers and search engines.</p>" },
    { id: "l2", title: "Styling with CSS", min: 7, html:
      "<p>CSS describes how content <i>looks</i>. A rule has a selector and declarations.</p><pre>.card {\n  padding: 16px;\n  border: 1px solid #ccc;\n}</pre><p>In the box model, <b>padding</b> is space inside the border and <b>margin</b> is space outside it.</p>" },
    { id: "l3", title: "Responsive layouts", min: 8, html:
      "<p>Add the viewport meta tag, then let the layout adapt. Flexbox and grid arrange items; media queries change rules at set widths.</p><pre>@media (max-width: 600px) {\n  .cols { display: block; }\n}</pre>" }
  ],
  quiz: [
    { q: "Which tag marks the main page heading?", o: ["<h1>", "<head>", "<header>"], a: 0, why: "h1 is the top-level heading; head holds metadata." },
    { q: "Which property adds space inside an element's border?", o: ["margin", "padding", "border"], a: 1, why: "Padding is inside the border, margin is outside." },
    { q: "What helps a layout adapt to screen width?", o: ["Media queries", "Inline comments", "Alt text"], a: 0, why: "Media queries apply different CSS at different widths." }
  ]
},
{
  id: "business-strategy", title: "Business Strategy Essentials", category: "Business", level: "Intermediate",
  emoji: "📈", grad: ["#6366f1", "#1e40af"], featured: true,
  instructor: "Helena Brandt", role: "Demo instructor, strategy consultant persona",
  summary: "Define who you serve, understand your market and track the numbers that show whether the plan is working.",
  lessons: [
    { id: "l1", title: "Crafting a value proposition", min: 6, html:
      "<p>A value proposition answers one question: <b>why would this customer choose us?</b> Name the customer, the problem, and what you do better than the alternatives.</p><ul><li>Who is it for?</li><li>What problem do they have?</li><li>Why is your solution better?</li></ul>" },
    { id: "l2", title: "Know your market", min: 7, html:
      "<p>A <b>segment</b> is a group of customers with shared needs. Pick a segment you can serve well, then list direct competitors and substitutes.</p><p>Differentiation means being meaningfully different on something customers care about, not just different.</p>" },
    { id: "l3", title: "Measuring success with KPIs", min: 7, html:
      "<p>A KPI is a number tied to a goal. <b>Lagging</b> indicators report results (last quarter's revenue). <b>Leading</b> indicators predict them (trial sign-ups this week).</p><p>Track a few KPIs you can influence rather than dozens you cannot.</p>" }
  ],
  quiz: [
    { q: "A value proposition explains...", o: ["Why a specific customer would choose us", "How many staff we employ", "Which logo looks best"], a: 0, why: "It links a customer, a problem and your advantage." },
    { q: "What is a customer segment?", o: ["A group of customers with shared needs", "A pricing discount", "A type of office"], a: 0, why: "Segments let you focus on people you can serve well." },
    { q: "Which is a leading indicator?", o: ["Weekly trial sign-ups", "Last year's revenue", "Total staff count"], a: 0, why: "Leading indicators move before results do." }
  ]
},
{
  id: "ui-design", title: "UI Design Principles", category: "Design", level: "Beginner",
  emoji: "🎨", grad: ["#ec4899", "#4338ca"], featured: true,
  instructor: "Sofia Lindqvist", role: "Demo instructor, product designer persona",
  summary: "Learn the core ideas behind interfaces people find clear: hierarchy, colour contrast and readable type.",
  lessons: [
    { id: "l1", title: "Hierarchy and layout", min: 6, html:
      "<p>Hierarchy shows what matters most. Use size, weight and spacing to rank content. <b>Proximity</b> groups related items by placing them close together.</p>" },
    { id: "l2", title: "Colour and contrast", min: 6, html:
      "<p>Text must stand out from its background. WCAG AA asks for a contrast ratio of at least <b>4.5:1</b> for normal body text. Never use colour as the only signal; add an icon or label too.</p>" },
    { id: "l3", title: "Typography basics", min: 7, html:
      "<p>Use one or two typefaces. Keep lines around <b>50 to 75 characters</b> and set line height near 1.5 for body text. Consistent sizes make a page feel calm.</p>" }
  ],
  quiz: [
    { q: "Minimum WCAG AA contrast for normal body text?", o: ["2:1", "4.5:1", "10:1"], a: 1, why: "4.5:1 is the AA threshold for normal-size text." },
    { q: "A comfortable line length is about...", o: ["20 to 30 characters", "50 to 75 characters", "120 to 150 characters"], a: 1, why: "Longer lines make it hard to find the next line." },
    { q: "Proximity means...", o: ["Grouping related items close together", "Using bright colours", "Centring everything"], a: 0, why: "Closeness signals that items belong together." }
  ]
},
{
  id: "focus-time", title: "Focus and Time Management", category: "Productivity", level: "Beginner",
  emoji: "⏱️", grad: ["#10b981", "#1d4ed8"],
  instructor: "Amara Osei", role: "Demo instructor, productivity coach persona",
  summary: "Choose the right work, protect uninterrupted time and review your week so small habits compound.",
  lessons: [
    { id: "l1", title: "Prioritising what matters", min: 5, html:
      "<p>Sort tasks by <b>urgent</b> and <b>important</b>. Urgent and important: do now. Important but not urgent: <b>schedule it</b>. Urgent but not important: delegate. Neither: drop it.</p>" },
    { id: "l2", title: "Deep work blocks", min: 6, html:
      "<p>Plan one block of <b>60 to 90 minutes</b> on a single task. Silence notifications, close extra tabs and decide in advance what \"done\" looks like for the block.</p>" },
    { id: "l3", title: "The weekly review", min: 5, html:
      "<p>Spend 20 minutes each week to look back at what you finished, clear your inbox and notes, and choose your top three priorities for the week ahead.</p>" }
  ],
  quiz: [
    { q: "What should you do with an important but not urgent task?", o: ["Delegate it", "Schedule it", "Delete it"], a: 1, why: "Scheduling protects time for work that matters but has no deadline pressure." },
    { q: "A typical deep work block lasts...", o: ["5 minutes", "60 to 90 minutes", "6 hours"], a: 1, why: "Long enough to make progress, short enough to sustain." },
    { q: "The weekly review is for...", o: ["Planning ahead and checking progress", "Browsing feeds", "Rearranging your desk"], a: 0, why: "It connects last week's results to next week's priorities." }
  ]
},
{
  id: "startup-finance", title: "Startup Finance 101", category: "Business", level: "Beginner",
  emoji: "💰", grad: ["#f59e0b", "#1e3a8a"],
  instructor: "Omar Haddad", role: "Demo instructor, finance lead persona",
  summary: "Understand profit, cash flow and unit economics well enough to read a small company's numbers.",
  lessons: [
    { id: "l1", title: "Revenue versus profit", min: 5, html:
      "<p><b>Revenue</b> is money earned from sales. <b>Profit</b> is revenue minus costs. A company can grow revenue quickly and still lose money.</p>" },
    { id: "l2", title: "Cash flow and runway", min: 6, html:
      "<p>Cash flow is the timing of money in and out. Profitable companies can still run out of cash if customers pay late. <b>Runway</b> = cash in the bank divided by monthly cash burn.</p>" },
    { id: "l3", title: "Unit economics", min: 7, html:
      "<p><b>CAC</b> is the cost of winning one customer. <b>LTV</b> is the profit that customer brings over time. A common rule of thumb looks for LTV at least three times CAC.</p>" }
  ],
  quiz: [
    { q: "Profit equals...", o: ["Revenue minus costs", "Revenue plus costs", "Cash in the bank"], a: 0, why: "Costs are subtracted from what you earned." },
    { q: "How is runway calculated?", o: ["Cash divided by monthly burn", "Revenue times twelve", "Costs minus profit"], a: 0, why: "It tells you how many months you can operate." },
    { q: "What does CAC measure?", o: ["The cost of winning one new customer", "A company's yearly cash", "A type of tax"], a: 0, why: "CAC stands for customer acquisition cost." }
  ]
}
];
