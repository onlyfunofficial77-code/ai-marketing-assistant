
/* ==========================================
   MARKETING STUDIO - COMPLETE TOOL ENGINE
========================================== */

const $ = id => document.getElementById(id);

function getData(key, fallback = []) {
  try {
    return JSON.parse(localStorage.getItem(key)) ?? fallback;
  } catch {
    return fallback;
  }
}

function saveData(key, data) {
  localStorage.setItem(key, JSON.stringify(data));
}

function copyText(text) {
  if (navigator.clipboard && window.isSecureContext) {
    navigator.clipboard.writeText(text)
      .then(() => alert("Copied successfully!"))
      .catch(() => prompt("Copy your result:", text));
  } else {
    prompt("Copy your result:", text);
  }
}

function displayResult(id, title, content) {
  const box = $(id);
  if (!box) return;

  box.innerHTML = "";

  const heading = document.createElement("h3");
  heading.textContent = title;

  const paragraph = document.createElement("p");
  paragraph.textContent = content;

  const button = document.createElement("button");
  button.className = "primary-btn";
  button.textContent = "Copy Result";
  button.onclick = () => copyText(content);

  box.append(heading, paragraph, button);
}

/* TOOL CONFIGURATION */

const marketingTools = [
  ["hashtag", "Hashtag Generator", "Create relevant social media hashtags.", "Brand or topic", "hashtag-tool"],
  ["content", "Content Idea Generator", "Discover creative post and reel ideas.", "Your niche or topic", "content-tool"],
  ["campaign", "Campaign Idea Generator", "Build creative brand campaigns.", "Brand or product", "campaign-tool"],
  ["seo", "SEO Assistant", "Explore keyword and SEO suggestions.", "Website or topic", "seo-tool"],
  ["planner", "Content Planner", "Organise your upcoming content.", "Content title", "planner-tool"],
  ["ad", "Ad Creative Assistant", "Create promotional advertising copy.", "Product or brand", "ad-tool"],
  ["audience", "Target Audience Planner", "Explore potential customer groups.", "Product or service", "audience-tool"],
  ["brand", "Brand Kit", "Save your brand identity.", "Brand name", "brand-tool"],
  ["calendar", "Content Calendar", "Schedule your content.", "Content title", "calendar-tool"],
  ["prompt", "Prompt Library", "Explore marketing prompts.", "Prompt category", "prompt-tool"],
  ["saved", "Saved Projects", "View your saved workspace.", "Workspace", "saved-tool"],
  ["analytics", "Analytics Dashboard", "See your workspace activity.", "Overview", "analytics-tool"]
];

/* CREATE ALL TOOL SECTIONS */

function createAllTools() {
  const main = document.querySelector(".main-content");
  const footer = main?.querySelector("footer");

  if (!main || !footer) return;

  const container = document.createElement("div");
  container.id = "all-marketing-tools";

  marketingTools.forEach(([type, title, description, label, id]) => {
    const section = document.createElement("section");
    section.className = "generator extra-tool";
    section.id = id;

    section.innerHTML = `
      <span class="welcome-tag">MARKETING STUDIO</span>
      <h2>${title}</h2>
      <p>${description}</p>
      <label for="${type}-input">${label}</label>
      <input id="${type}-input" type="text"
        placeholder="Enter ${label.toLowerCase()}...">

      ${type === "calendar" ? `
        <label for="calendar-date">Publishing date</label>
        <input id="calendar-date" type="date">
      ` : ""}

      <button class="primary-btn" id="${type}-button">
        Generate / Save →
      </button>
      <div id="${type}-result" class="tool-result"></div>
    `;

    container.appendChild(section);
  });

  main.insertBefore(container, footer);

  marketingTools.forEach(([type]) => {
    $(`${type}-button`).addEventListener("click", () => {
      runMarketingTool(type);
    });
  });
}

/* CAPTION GENERATOR */

function generateCaption() {
  const topic = $("topic")?.value.trim();

  if (!topic) {
    displayResult("result", "Required", "Please enter a brand or topic.");
    return;
  }

  const captions = [
    `Discover something extraordinary with ${topic}! Make every moment count. ✨`,
    `Your style. Your story. Your ${topic}. Be bold and creative! 🚀`,
    `Something exciting is waiting for you. Experience ${topic}! 🌟`,
    `Make everyday moments special with ${topic}! 💜`,
    `Think different. Create more. Discover ${topic}! 🔥`
  ];

  displayResult("result", "Your Generated Caption",
    captions[Math.floor(Math.random() * captions.length)]);
}

/* TOOL GENERATION ENGINE */

function runMarketingTool(type) {
  const input = $(`${type}-input`);
  const value = input?.value.trim();

  const needsInput = !["saved", "analytics", "prompt"].includes(type);

  if (needsInput && !value) {
    displayResult(`${type}-result`, "Enter a Topic",
      "Please enter the required information first.");
    return;
  }

  let result = "";

  switch (type) {

    case "hashtag": {
      const clean = value.replace(/[^a-zA-Z0-9]/g, "");
      result = [
        `#${clean}`, "#Trending", "#Explore",
        "#BrandLove", "#CreativeContent",
        "#SocialMedia", "#DigitalMarketing",
        "#Inspiration", "#Discover", "#Growth",
        "#ContentCreator", "#Marketing"
      ].join(" ");
      break;
    }

    case "content":
      result = `CONTENT IDEAS FOR ${value.toUpperCase()}

1. Educational carousel: 5 things to know about ${value}.
2. Instagram Reel: A quick introduction.
3. Behind the scenes: Show your process.
4. Myth vs Fact: Share interesting facts.
5. Audience Poll: Ask an engaging question.
6. Tips and Tricks: Share useful advice.
7. Before and After: Show a transformation.
8. Brand Story: Tell your audience your story.
9. Customer Experience: Share a testimonial.
10. Trending Topic: Connect your brand with a trend.`;
      break;

    case "campaign":
      result = `CAMPAIGN PLAN: ${value}

Campaign Theme: Experience More with ${value}

Objective:
Increase brand awareness and engagement.

Creative Concepts:
1. A short-form video campaign.
2. An interactive Instagram Story.
3. A customer experience post.
4. A user-generated content challenge.
5. A product showcase carousel.

Platforms:
Instagram, Facebook and YouTube.

CTA: Discover More. Experience More.

Success Metrics:
Reach, engagement, clicks and conversions.`;
      break;

    case "seo":
      result = `SEO STARTER PLAN: ${value}

Suggested Keyword Ideas:
1. Best ${value}
2. ${value} services
3. ${value} online
4. ${value} solutions
5. How to choose ${value}

SEO Title:
${value} | Ideas, Services and Solutions

Meta Description:
Explore ${value} and discover useful information, ideas and solutions.

SEO Checklist:
- Use a clear page title.
- Write a useful meta description.
- Organise H1, H2 and H3 headings.
- Add descriptive image alt text.
- Include relevant internal links.
- Create helpful original content.

Note: These are sample suggestions, not live keyword research.`;
      break;

    case "planner": {
      const items = getData("marketingPlanner");
      items.push({
        title: value,
        created: new Date().toLocaleDateString()
      });
      saveData("marketingPlanner", items);

      result = `Content saved successfully!

Content: ${value}
Saved on: ${new Date().toLocaleDateString()}
Total planned items: ${items.length}`;
      break;
    }

    case "ad":
      result = `AD CREATIVE: ${value}

Headline:
Make Every Moment Count!

Primary Ad Copy:
Looking for something special? Discover ${value} and experience something new.

Creative Direction:
- Premium product visual.
- Strong headline.
- Clean typography.
- Highlight the main benefit.
- Include a clear call to action.

CTA: Discover More.

Suggested Formats:
Instagram Feed, Story and Reel Ads.`;
      break;

    case "audience":
      result = `AUDIENCE RESEARCH: ${value}

Potential Audience Groups:
1. People interested in ${value}.
2. Young adults and professionals.
3. Relevant hobby communities.
4. Existing customers.
5. People researching similar products.

Research Checklist:
- Customer needs.
- Age and location.
- Interests and lifestyle.
- Buying behaviour.
- Competitor audience.

Note: These are audience hypotheses, not verified customer data.`;
      break;

    case "brand": {
      const brand = {
        name: value,
        date: new Date().toLocaleDateString()
      };

      saveData("marketingBrand", brand);

      result = `BRAND KIT SAVED!

Brand Name: ${value}
Created: ${brand.date}
Status: Saved successfully.

Your brand profile is stored in this browser.`;
      break;
    }

    case "calendar": {
      const date = $("calendar-date")?.value;

      if (!date) {
        displayResult("calendar-result", "Select a Date",
          "Please select a publishing date.");
        return;
      }

      const events = getData("marketingCalendar");
      events.push({ title: value, date });
      saveData("marketingCalendar", events);

      result = `CONTENT SCHEDULED!

Title: ${value}
Publishing Date: ${date}
Total scheduled posts: ${events.length}`;
      break;
    }

    case "prompt": {
      const prompts = [
        "Create 10 engaging Instagram captions for a lifestyle brand.",
        "Develop a 7-day social media content calendar.",
        "Create a brand awareness campaign for a new product.",
        "Write an SEO-friendly blog outline with keyword ideas.",
        "Generate 5 creative Instagram Reel concepts.",
        "Create a customer persona for a digital marketing agency."
      ];

      result = prompts[Math.floor(Math.random() * prompts.length)];
      break;
    }

    case "saved": {
      const brand = getData("marketingBrand", null);
      const planner = getData("marketingPlanner");
      const events = getData("marketingCalendar");

      result = `YOUR SAVED WORKSPACE

Brand: ${brand?.name || "No brand saved"}

Planned Content:
${planner.length
  ? planner.map(x => "• " + x.title).join("\n")
  : "No content saved yet."}

Calendar:
${events.length
  ? events.map(x => `${x.date} — ${x.title}`).join("\n")
  : "No calendar events yet."}`;
      break;
    }

    case "analytics": {
      const planner = getData("marketingPlanner");
      const events = getData("marketingCalendar");
      const brand = getData("marketingBrand", null);

      result = `WORKSPACE ANALYTICS

Saved Brand Profiles: ${brand ? 1 : 0}
Planned Content Items: ${planner.length}
Scheduled Posts: ${events.length}
Available Marketing Tools: ${marketingTools.length + 1}

Status: Workspace Active

Note: These are workspace activity counts, not live social media analytics.`;
      break;
    }
  }

  displayResult(`${type}-result`, "Your Result", result);
}

/* NAVIGATION */

function setupNavigation() {
  document.querySelectorAll(".nav-link").forEach(link => {
    link.addEventListener("click", event => {
      const text = link.textContent.toLowerCase();

      const routes = [
        ["seo", "seo-tool"],
        ["planner", "planner-tool"],
        ["brand", "brand-tool"],
        ["saved", "saved-tool"],
        ["campaign", "campaign-tool"],
        ["content", "content-tool"],
        ["ai tools", "tools"],
        ["dashboard", "tools"]
      ];

      const match = routes.find(([word]) => text.includes(word));
      const target = match ? match[1] : "tools";
      const section = $(target);

      if (section) {
        event.preventDefault();
        section.scrollIntoView({ behavior: "smooth" });
      }

      document.querySelectorAll(".nav-link").forEach(item => {
        item.classList.remove("active");
      });

      link.classList.add("active");
    });
  });
}

/* START APPLICATION */

function startMarketingStudio() {
  if (window.marketingStudioStarted) return;
  window.marketingStudioStarted = true;

  createAllTools();
  setupNavigation();

  document.querySelectorAll(".tool-card").forEach(card => {
    card.addEventListener("click", event => {
      const target = document.querySelector(card.getAttribute("href"));
      if (target) {
        event.preventDefault();
        target.scrollIntoView({ behavior: "smooth" });
      }
    });
  });
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", startMarketingStudio);
} else {
  startMarketingStudio();
}
