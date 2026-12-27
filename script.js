
/* =====================================
   AI MARKETING ASSISTANT
   Marketing Studio - Main JavaScript
===================================== */

const $ = (id) => document.getElementById(id);

const escapeHTML = (value) =>
  String(value).replace(/[&<>"']/g, char => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;",
    '"': "&quot;", "'": "&#39;"
  })[char]);

function randomItem(items) {
  return items[Math.floor(Math.random() * items.length)];
}

function copyText(text) {
  if (!text) return;
  navigator.clipboard.writeText(text)
    .then(() => alert("Copied successfully!"))
    .catch(() => alert("Please copy the text manually."));
}

function showResult(id, heading, content) {
  const box = $(id);
  if (!box) return;

  box.innerHTML = `
    <h3>${escapeHTML(heading)}</h3>
    <p id="${id}-text">${escapeHTML(content)}</p>
    <button class="primary-btn" onclick="copyText(document.getElementById('${id}-text').innerText)">
      Copy Result
    </button>
  `;
}

/* Create missing tools automatically */

const tools = [
  {
    id: "hashtag-tool",
    title: "Hashtag Generator",
    description: "Create relevant hashtags for your brand and social media posts.",
    label: "Brand or Topic",
    placeholder: "e.g. boAt, Fashion, Food",
    button: "Generate Hashtags",
    type: "hashtag"
  },
  {
    id: "campaign-tool",
    title: "Campaign Idea Generator",
    description: "Discover creative marketing campaign concepts for your brand.",
    label: "Brand or Product",
    placeholder: "e.g. boAt, Mio Amore",
    button: "Generate Campaign",
    type: "campaign"
  },
  {
    id: "content-tool",
    title: "Content Idea Generator",
    description: "Find creative ideas for Instagram posts, reels and videos.",
    label: "Your Niche or Topic",
    placeholder: "e.g. Digital Marketing, Travel",
    button: "Generate Ideas",
    type: "content"
  },
  {
    id: "seo-tool",
    title: "SEO Assistant",
    description: "Get keyword ideas, SEO titles and meta descriptions.",
    label: "Website or Topic",
    placeholder: "e.g. Digital Marketing Agency",
    button: "Generate SEO Ideas",
    type: "seo"
  },
  {
    id: "planner-tool",
    title: "Content Planner",
    description: "Plan and save your upcoming social media content.",
    label: "Content to Schedule",
    placeholder: "e.g. Instagram product launch post",
    button: "Save to Planner",
    type: "planner"
  },
  {
    id: "ad-tool",
    title: "Ad Creative Assistant",
    description: "Create advertising headlines and promotional copy.",
    label: "Product or Brand",
    placeholder: "Enter your product name",
    button: "Create Ad Copy",
    type: "ad"
  },
  {
    id: "audience-tool",
    title: "Target Audience Planner",
    description: "Explore potential customer groups for your brand.",
    label: "Product or Service",
    placeholder: "e.g. Online fashion store",
    button: "Find Audience",
    type: "audience"
  },
  {
    id: "brand-tool",
    title: "Brand Kit",
    description: "Save your brand name, personality and colour preferences.",
    label: "Brand Name",
    placeholder: "Enter your brand name",
    button: "Save Brand Kit",
    type: "brand"
  },
  {
    id: "calendar-tool",
    title: "Content Calendar",
    description: "Save content ideas with their planned publishing dates.",
    label: "Content Title",
    placeholder: "Enter post or reel title",
    button: "Add to Calendar",
    type: "calendar"
  },
  {
    id: "prompt-tool",
    title: "Prompt Library",
    description: "Explore ready-to-use prompts for marketing tasks.",
    label: "Choose a Prompt Category",
    placeholder: "e.g. Social Media",
    button: "Get Prompt",
    type: "prompt"
  },
  {
    id: "saved-tool",
    title: "Saved Projects",
    description: "View your saved content and marketing ideas.",
    label: "Saved Workspace",
    placeholder: "Your saved projects",
    button: "View Saved Projects",
    type: "saved"
  },
  {
    id: "analytics-tool",
    title: "Analytics Dashboard",
    description: "View a simple overview of your workspace activity.",
    label: "Workspace Overview",
    placeholder: "Your activity",
    button: "Refresh Analytics",
    type: "analytics"
  }
];

function createToolSections() {
  const main = document.querySelector(".main-content");
  if (!main) return;

  const footer = main.querySelector("footer");

  tools.forEach(tool => {
    if ($(tool.id)) return;

    const section = document.createElement("section");
    section.className = "generator extra-tool";
    section.id = tool.id;

    section.innerHTML = `
      <span class="welcome-tag">✦ MARKETING STUDIO</span>
      <h2>${tool.title}</h2>
      <p>${tool.description}</p>
      <label>${tool.label}</label>
      <input type="text" id="${tool.type}-input"
        placeholder="${tool.placeholder}">
      ${tool.type === "calendar" ? `
        <label for="calendar-date">Publishing Date</label>
        <input type="date" id="calendar-date">
      ` : ""}
      <button class="primary-btn" onclick="runTool('${tool.type}')">
        ${tool.button} →
      </button>
      <div id="${tool.type}-result" class="tool-result"></div>
    `;

    main.insertBefore(section, footer);
  });

  const style = document.createElement("style");
  style.textContent = `
    .extra-tool { margin-top: 25px; scroll-margin-top: 25px; }
    .extra-tool input { display:block; width:100%; padding:13px;
      margin:10px 0 15px; border:1px solid #e6e4ef;
      border-radius:10px; outline:none; }
    .extra-tool input:focus { border-color:#7967e8; }
    .tool-result { margin-top:18px; line-height:1.8; }
    .tool-result h3 { margin-bottom:10px; }
    .tool-result p { white-space:pre-wrap; margin-bottom:12px; }
    .tool-result button { margin-top:10px; }
    .extra-tool { scroll-margin-top:30px; }
  `;
  document.head.appendChild(style);
}

/* Caption Generator */

function generateCaption() {
  const topic = $("topic")?.value.trim();
  if (!topic) {
    showResult("result", "Required", "Please enter a brand or topic first.");
    return;
  }

  const captions = [
    `Discover something extraordinary with ${topic}! Make every moment count. ✨`,
    `Your style. Your story. Your ${topic}. Be bold, be creative! 🚀`,
    `It's time to experience something fresh with ${topic}! 💜`,
    `Big ideas, great experiences and unforgettable moments. That's ${topic}! 🌟`,
    `Make your everyday moments more exciting with ${topic}! 🔥`
  ];

  showResult("result", "Your Generated Caption",
    randomItem(captions));
}

/* Main Tool Engine */

function runTool(type) {
  const input = $(`${type}-input`);
  const value = input?.value.trim();

  if (["hashtag", "campaign", "content", "seo", "ad", "audience", "brand", "calendar"].includes(type) && !value) {
    showResult(`${type}-result`, "Required",
      "Please enter a topic or brand name first.");
    return;
  }

  let output = "";

  switch (type) {

    case "hashtag":
      output = [
        `#${value.replace(/\s+/g, "")}`,
        "#Trending", "#Explore", "#BrandLove",
        "#Inspiration", "#CreativeContent",
        "#SocialMedia", "#DigitalMarketing",
        "#Discover", "#ContentCreator",
        "#MarketingStrategy", "#Growth"
      ].join(" ");
      break;

    case "campaign":
      output = `CAMPAIGN CONCEPT: ${value} — Make It Memorable

Campaign Theme: "Experience More with ${value}"

Objective: Increase brand awareness and audience engagement.

Creative Idea:
Create a short video campaign showing how ${value} fits into everyday life.

Content Ideas:
1. A creative Instagram Reel.
2. A customer experience post.
3. An interactive Story poll.
4. A user-generated content challenge.

Call to Action: Discover, Experience and Share!

Suggested Platforms: Instagram, Facebook and YouTube.`;
      break;

    case "content":
      output = `CONTENT IDEAS FOR ${value.toUpperCase()}

1. Educational carousel: 5 things people should know about ${value}.
2. Instagram Reel: A quick introduction to ${value}.
3. Behind the scenes: Show the creative process.
4. Myth vs Fact: Share interesting facts.
5. Story Poll: Ask your audience a question.
6. Tips & Tricks: Share useful advice.
7. Before & After: Show a transformation.
8. Brand Story: Explain what makes ${value} special.`;
      break;

    case "seo":
      output = `SEO STARTER PLAN FOR ${value}

Primary Keyword: ${value}
Suggested Long-tail Keywords:
1. Best ${value}
2. ${value} services
3. ${value} near me
4. How to choose ${value}

SEO Title:
Discover ${value} | Services, Ideas & Solutions

Meta Description:
Explore ${value} and discover useful information, services and solutions. Find the right option for your needs.

Suggestions:
- Use your primary keyword naturally.
- Add descriptive headings.
- Write helpful original content.
- Optimise image alt text.
- Add relevant internal links.

Note: These are starter suggestions, not live keyword research.`;
      break;

    case "ad":
      output = `AD CREATIVE CONCEPT FOR ${value}

Headline: Make Every Moment Count!

Primary Text:
Looking for something special? Discover ${value} and experience something new.

Creative Direction:
- Use a clean and premium visual.
- Highlight the product's main benefit.
- Keep the headline short.
- Use a strong product photograph.

CTA: Discover More

Suggested Format: Instagram Feed Ad / Story Ad.`;
      break;

    case "audience":
      output = `TARGET AUDIENCE IDEAS FOR ${value}

Potential Audience:
- People interested in ${value}.
- Young adults and working professionals.
- Relevant hobby and lifestyle communities.

Audience Research:
1. Understand customer needs.
2. Identify common problems.
3. Explore purchasing behaviour.
4. Research competitor audiences.
5. Test different content and ad creatives.

Note: These are initial hypotheses, not verified audience data.`;
      break;

    case "brand": {
      const brand = {
        name: value,
        savedAt: new Date().toLocaleDateString()
      };
      localStorage.setItem("marketingBrand", JSON.stringify(brand));
      output = `Brand Kit Saved!

Brand Name: ${value}
Brand Profile: Created
Workspace: Marketing Studio

Your brand information is saved in this browser.`;
      break;
    }

    case "calendar": {
      const date = $("calendar-date")?.value;
      if (!date) {
        showResult("calendar-result", "Select a Date",
          "Please choose a publishing date.");
        return;
      }

      const items = JSON.parse(
        localStorage.getItem("marketingCalendar") || "[]"
      );

      items.push({ title: value, date });
      localStorage.setItem("marketingCalendar", JSON.stringify(items));

      output = `Content successfully added!

Title: ${value}
Publishing Date: ${date}

You can view your saved content calendar below.`;
      break;
    }

    case "prompt": {
      const prompts = [
        "Create 10 engaging Instagram captions for a modern lifestyle brand. Include hooks and calls to action.",
        "Develop a 7-day social media content calendar for a growing business.",
        "Create a creative brand awareness campaign for a new product launch.",
        "Write an SEO-friendly blog outline with headings and keyword ideas.",
        "Develop 5 Instagram Reel concepts for a digital marketing brand."
      ];
      output = randomItem(prompts);
      break;
    }

    case "saved": {
      const brand = JSON.parse(localStorage.getItem("marketingBrand") || "null");
      const calendar = JSON.parse(localStorage.getItem("marketingCalendar") || "[]");

      output = `YOUR SAVED WORKSPACE

Brand: ${brand ? brand.name : "No brand saved yet"}

Scheduled Content:
${calendar.length
  ? calendar.map(item => `${item.date} — ${item.title}`).join("\n")
  : "No scheduled content yet."}

Saved data is stored in this browser.`;
      break;
    }

    case "analytics": {
      const calendar = JSON.parse(localStorage.getItem("marketingCalendar") || "[]");
      const brand = JSON.parse(localStorage.getItem("marketingBrand") || "null");

      output = `WORKSPACE OVERVIEW

Brand Profiles: ${brand ? 1 : 0}
Scheduled Content: ${calendar.length}
Available Marketing Tools: ${tools.length + 1}
Workspace Status: Active

Note: These are workspace activity counts, not actual social media performance metrics.`;
      break;
    }
  }

  showResult(`${type}-result`, "Your Result", output);
}

/* Navigation */

function setupNavigation() {
  const links = document.querySelectorAll(".nav-link");

  links.forEach(link => {
    link.addEventListener("click", event => {
      const text = link.textContent.toLowerCase();
      let target = "tools";

      if (text.includes("dashboard")) target = "tools";
      else if (text.includes("seo")) target = "seo-tool";
      else if (text.includes("planner")) target = "planner-tool";
      else if (text.includes("brand")) target = "brand-tool";
      else if (text.includes("saved")) target = "saved-tool";
      else if (text.includes("campaign")) target = "campaign-tool";
      else if (text.includes("content")) target = "content-tool";

      const section = $(target);
      if (section) {
        event.preventDefault();
        section.scrollIntoView({ behavior: "smooth" });
      }

      links.forEach(item => item.classList.remove("active"));
      link.classList.add("active");
    });
  });
}

/* Initialize */

document.addEventListener("DOMContentLoaded", () => {
  createToolSections();
  setupNavigation();
});
