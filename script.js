const tools = [
  {
    name: "Visual Studio Code",
    category: "Coding",
    keywords: ["code", "coding", "programming", "java", "python", "html", "css", "javascript", "website", "app"],
    description: "Best all-round editor for writing Java, Python, HTML, CSS, JavaScript, and website projects.",
    links: [
      ["Open website", "https://code.visualstudio.com/"],
      ["Java setup help", "https://code.visualstudio.com/docs/languages/java"]
    ]
  },
  {
    name: "OnlineGDB",
    category: "Coding",
    keywords: ["java compiler", "compiler", "run java", "c compiler", "online code", "practice"],
    description: "Use this when you want to quickly write and run Java or other code in the browser.",
    links: [["Open compiler", "https://www.onlinegdb.com/online_java_compiler"]]
  },
  {
    name: "Replit",
    category: "Coding",
    keywords: ["online ide", "code online", "java", "python", "web app", "share code"],
    description: "Good for coding online, saving projects, and sharing them without setting up a full laptop environment.",
    links: [["Open Replit", "https://replit.com/"]]
  },
  {
    name: "YouTube",
    category: "Video",
    keywords: ["video", "videos", "watch", "learn", "music", "tutorial", "youtube", "movie"],
    description: "Use YouTube for tutorials, entertainment, lectures, music videos, and learning new skills.",
    links: [["Open YouTube", "https://www.youtube.com/"]]
  },
  {
    name: "Google Search",
    category: "Search",
    keywords: ["search", "find", "website", "question", "answer", "information", "anything"],
    description: "Use this when you do not know the exact app or website and want to search the internet.",
    links: [["Open Google", "https://www.google.com/"]]
  },
  {
    name: "Google Docs",
    category: "Documents",
    keywords: ["document", "write", "letter", "notes", "essay", "resume", "doc", "typing"],
    description: "Create documents, notes, school work, letters, and resumes in your browser.",
    links: [["Open Docs", "https://docs.google.com/"]]
  },
  {
    name: "Microsoft Word",
    category: "Documents",
    keywords: ["word", "document", "office", "resume", "letter", "assignment"],
    description: "Use Word for polished documents, reports, printable pages, and school or office work.",
    links: [["Open online", "https://www.microsoft365.com/launch/word"]]
  },
  {
    name: "Google Slides",
    category: "Presentation",
    keywords: ["presentation", "ppt", "slides", "project", "school presentation"],
    description: "Make presentations for school, work, projects, and speaking tasks.",
    links: [["Open Slides", "https://slides.google.com/"]]
  },
  {
    name: "Canva",
    category: "Design",
    keywords: ["poster", "design", "logo", "presentation", "instagram", "thumbnail", "card", "photo"],
    description: "Great for posters, YouTube thumbnails, presentations, social posts, certificates, and simple designs.",
    links: [["Open Canva", "https://www.canva.com/"]]
  },
  {
    name: "Photopea",
    category: "Photo Editing",
    keywords: ["edit photo", "photoshop", "image", "remove background", "banner", "photo"],
    description: "A powerful browser photo editor that feels similar to Photoshop.",
    links: [["Open Photopea", "https://www.photopea.com/"]]
  },
  {
    name: "Remove.bg",
    category: "Photo Editing",
    keywords: ["remove background", "transparent image", "photo background", "cut photo"],
    description: "Use this when you want to remove the background from a photo quickly.",
    links: [["Open Remove.bg", "https://www.remove.bg/"]]
  },
  {
    name: "Google Drive",
    category: "Storage",
    keywords: ["store files", "cloud", "upload", "backup", "share file", "drive"],
    description: "Store files online, share documents, and access them from another device.",
    links: [["Open Drive", "https://drive.google.com/"]]
  },
  {
    name: "OneDrive",
    category: "Storage",
    keywords: ["onedrive", "cloud", "backup", "microsoft", "store files", "sync"],
    description: "Good for Windows users who want files synced with their Microsoft account.",
    links: [["Open OneDrive", "https://onedrive.live.com/"]]
  },
  {
    name: "Gmail",
    category: "Email",
    keywords: ["email", "mail", "send message", "gmail", "attachment"],
    description: "Send and receive emails, attachments, school files, and account messages.",
    links: [["Open Gmail", "https://mail.google.com/"]]
  },
  {
    name: "Google Meet",
    category: "Meeting",
    keywords: ["meeting", "video call", "online class", "call", "meet"],
    description: "Join video calls, online classes, and meetings from the browser.",
    links: [["Open Meet", "https://meet.google.com/"]]
  },
  {
    name: "Zoom",
    category: "Meeting",
    keywords: ["zoom", "meeting", "video call", "class", "webinar"],
    description: "Popular app for online classes, meetings, webinars, and remote discussions.",
    links: [["Open Zoom", "https://zoom.us/"]]
  },
  {
    name: "TypingClub",
    category: "Learning",
    keywords: ["typing", "keyboard", "learn typing", "speed", "practice"],
    description: "Practice keyboard typing speed and accuracy with beginner-friendly lessons.",
    links: [["Open TypingClub", "https://www.typingclub.com/"]]
  },
  {
    name: "Khan Academy",
    category: "Learning",
    keywords: ["learn", "math", "science", "study", "school", "tutorial"],
    description: "Free lessons for math, science, computing, economics, and school subjects.",
    links: [["Open Khan Academy", "https://www.khanacademy.org/"]]
  },
  {
    name: "Stack Overflow",
    category: "Coding Help",
    keywords: ["error", "bug", "programming problem", "java error", "code help"],
    description: "Useful when your code gives an error and you want to understand or fix it.",
    links: [["Open Stack Overflow", "https://stackoverflow.com/"]]
  },
  {
    name: "MDN Web Docs",
    category: "Web Development",
    keywords: ["html", "css", "javascript", "web development", "website", "docs"],
    description: "Reliable reference for HTML, CSS, JavaScript, and browser features.",
    links: [["Open MDN", "https://developer.mozilla.org/"]]
  },
  {
    name: "Java Documentation",
    category: "Java",
    keywords: ["java", "jdk", "java docs", "learn java", "java class"],
    description: "Official Java documentation for learning syntax, libraries, and Java platform features.",
    links: [["Open Java docs", "https://docs.oracle.com/en/java/"]]
  },
  {
    name: "GitHub",
    category: "Developer Tools",
    keywords: ["github", "save code", "project", "git", "portfolio", "repository"],
    description: "Save coding projects, share code, and explore open-source examples.",
    links: [["Open GitHub", "https://github.com/"]]
  },
  {
    name: "Notion",
    category: "Notes",
    keywords: ["notes", "planning", "study plan", "todo", "organize"],
    description: "Organize notes, tasks, study plans, project ideas, and personal dashboards.",
    links: [["Open Notion", "https://www.notion.so/"]]
  },
  {
    name: "ChatGPT",
    category: "AI Helper",
    keywords: ["ai", "explain", "ideas", "help", "write", "debug", "study"],
    description: "Use it for explanations, brainstorming, study help, writing support, and coding guidance.",
    links: [["Open ChatGPT", "https://chatgpt.com/"]]
  },
  {
    name: "Poki",
    category: "Games",
    keywords: ["games", "browser games", "play games", "action", "puzzle", "free games"],
    description: "A large collection of browser games for action, puzzle, sports, and casual play without downloads.",
    links: [["Open Poki", "https://poki.com/"]]
  },
  {
    name: "Coolmath Games",
    category: "Games",
    keywords: ["math games", "brain games", "puzzle games", "strategy", "coolmath"],
    description: "Play fun brain-training games, puzzles, and strategy challenges in a kid-friendly browser environment.",
    links: [["Open Coolmath Games", "https://www.coolmathgames.com/"]]
  },
  {
    name: "CrazyGames",
    category: "Games",
    keywords: ["crazygames", "arcade", "shooter", "racing", "multiplayer", "fun"],
    description: "Discover hundreds of free browser-based games across genres like racing, action, and puzzle.",
    links: [["Open CrazyGames", "https://www.crazygames.com/"]]
  },
  {
    name: "Kongregate",
    category: "Games",
    keywords: ["kongregate", "flash games", "browser games", "strategy", "arcade"],
    description: "Browse thousands of classic and modern browser games with community ratings and achievements.",
    links: [["Open Kongregate", "https://www.kongregate.com/"]]
  },
  {
    name: "Miniclip",
    category: "Games",
    keywords: ["miniclip", "sports games", "multiplayer games", "online games", "fun"],
    description: "Play sports, action, and casual browser games with no downloads required.",
    links: [["Open Miniclip", "https://www.miniclip.com/"]]
  }
];

const searchInput = document.querySelector("#searchInput");
const results = document.querySelector("#results");
const resultTitle = document.querySelector("#resultTitle");
const resultCount = document.querySelector("#resultCount");
const quickButtons = document.querySelectorAll("[data-query]");

function normalize(value) {
  return value.toLowerCase().trim();
}

function scoreTool(tool, query) {
  if (!query) return 1;

  const text = normalize([
    tool.name,
    tool.category,
    tool.description,
    tool.keywords.join(" ")
  ].join(" "));

  const words = normalize(query).split(/\s+/).filter(Boolean);
  return words.reduce((score, word) => score + (text.includes(word) ? 1 : 0), 0);
}

function render(query = "") {
  const cleanQuery = normalize(query);
  const matches = tools
    .map((tool) => ({ ...tool, score: scoreTool(tool, cleanQuery) }))
    .filter((tool) => tool.score > 0)
    .sort((a, b) => b.score - a.score || a.name.localeCompare(b.name));

  resultTitle.textContent = cleanQuery ? `Suggestions for "${query}"` : "Popular suggestions";
  resultCount.textContent = `${matches.length} result${matches.length === 1 ? "" : "s"}`;

  if (matches.length === 0) {
    results.innerHTML = `
      <div class="empty">
        No exact match found. Try words like code, video, Java, photo, presentation, notes, storage, meeting, or learn.
      </div>
    `;
    return;
  }

  results.innerHTML = matches
    .map((tool) => `
      <article class="card">
        <div class="card-top">
          <div>
            <h3>${tool.name}</h3>
            <p>${tool.description}</p>
          </div>
          <span class="badge">${tool.category}</span>
        </div>
        <div class="links">
          ${tool.links.map(([label, url]) => `<a href="${url}" target="_blank" rel="noopener">${label}</a>`).join("")}
        </div>
      </article>
    `)
    .join("");
}

searchInput.addEventListener("input", (event) => {
  render(event.target.value);
});

quickButtons.forEach((button) => {
  button.addEventListener("click", () => {
    searchInput.value = button.dataset.query;
    render(button.dataset.query);
    searchInput.focus();
  });
});

render();
