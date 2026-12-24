// The order here controls both the index and the stories. See README.md to add more.
window.projects = [
  {
    id: "harness-shift", category: "Coding agents", title: "Harness Shift", color: "#377fd3", ink: "#080c16", accent: "#fff",
    lead: "I built", focus: "Harness Shift", tail: "for coding agents.",
    story: "An agent might need to explore a codebase, make a change, then check its own work. I wanted it to switch approaches without losing the context it had built up.",
    detail: "In Python, I used rules and hooks to control those transitions. The agent can pick up a new way of working at each phase while keeping the task state intact.",
    image: "assets/shift.webp", alt: "A continuous chrome knot with three interlocking loops",
    layout: "shift", link: "https://github.com/AllyNav/multi-harness-transition",
    paper: "https://doi.org/10.5281/zenodo.24918702"
  },
  {
    id: "data-chat", category: "Conversational AI", title: "Data Chat", color: "#d3c4c0", ink: "#191619", accent: "#fffaf6",
    lead: "I made", focus: "Data Chat", tail: "so you can ask questions in your own words.",
    story: "What if you could bring a dataset to a conversation? I built a Python chatbot that uses the material you supply as context for its answers.",
    detail: "I connected a Gradio chat interface to an OpenAI model. The project gave me a way to explore how the same question changes when you give the model different information.",
    image: "assets/response.webp", alt: "Two intersecting waves of pink and blue points",
    link: "https://github.com/AllyNav/Data-based-AI-chat-bot", layout: "wide"
  },
  {
    id: "bashyasarthi", category: "Translation", title: "BashyaSarthi", color: "#f2dfb5", ink: "#251d18", accent: "#b73918",
    lead: "I built", focus: "BashyaSarthi", tail: "to translate PDFs into Indian languages.",
    story: "A PDF can be easy to share and hard to read if it’s in the wrong language. I wrote a Python utility that extracts the text, translates it, and saves the result as a text file.",
    detail: "I used PyPDF2 to read the document and googletrans to translate it. Saving the words separately lets a reader reuse the translation outside the original page layout.",
    layout: "translation", link: "https://github.com/AllyNav/BashyaSarthi"
  },
  {
    id: "auto-analysis", category: "Data science", title: "Auto Analysis", color: "#103d39", ink: "#fcf6e7", accent: "#aee4be",
    lead: "For", focus: "Auto Analysis,", tail: "I turned a CSV into charts and a written report.",
    story: "At IIT Madras, I built a Python pipeline that takes a dataset, summarizes it with pandas and plots the distributions. A language model then drafts a narrative from the analysis.",
    detail: "On the Goodreads dataset, the distribution shows where book ratings cluster. A correlation matrix lets you compare those ratings with counts of reviews, editions and other features.",
    layout: "charts", image: "assets/correlation.webp", alt: "Correlation matrix from the Goodreads analysis",
    link: "https://github.com/AllyNav/tds-project_2"
  },
  {
    id: "peer-review", category: "IIT Ropar internship", title: "Peer Review", color: "#c3b6ef", ink: "#241836", accent: "#5227af",
    lead: "At IIT Ropar, I worked on", focus: "peer review", tail: "with language models.",
    story: "Two students can reach the same answer using very different reasoning. As an LLM intern, I worked on models to evaluate student answers and explored incentives for taking part in peer assessment.",
    detail: "I also taught more than 500 students as a teaching assistant at IIT Ropar. My classes covered the mathematics behind generative AI, computer vision and model deployment.",
    layout: "review"
  },
  {
    id: "spam-filter", category: "Yal.AI internship", title: "Spam Filter", color: "#f75b36", ink: "#211713", accent: "#fff5e4",
    lead: "At Yal.AI, I trained a", focus: "spam filter", tail: "to read messages in context.",
    story: "I fine-tuned BERT, DistilBERT and RoBERTa for spam detection. I also experimented with word embeddings, short word sequences and TF-IDF features.",
    detail: "Missing spam and hiding a real message are different mistakes. I tracked precision and recall alongside F1 while tuning the models and testing ensembles.",
    image: "assets/mail.webp", alt: "One cream envelope among rows of red mail"
  },
  {
    id: "gesture-vision", category: "Computer vision", title: "Gesture Vision", color: "#cfe193", ink: "#162111", accent: "#39562c",
    lead: "I paired", focus: "hand tracking", tail: "with a live check for camera blur.",
    story: "A hand can be in the frame while its edges are too soft to read. I built a browser prototype that checks both the hand position and the sharpness of the image.",
    detail: "MediaPipe finds hand landmarks. A second pass measures the variance of the Laplacian in a grayscale frame. When the edges lose contrast, that value tends to fall.",
    layout: "vision", image: "assets/hands.webp", alt: "Two hands framing a face, from the MediaPipe sample image",
    link: "https://github.com/AllyNav/cal_frontend_detection"
  },
  {
    id: "pixel-studio", category: "Creative coding", title: "Pixel Studio", color: "#17152a", ink: "#f5ede5", accent: "#ffab88",
    lead: "I turned my GitHub profile into", focus: "Pixel Studio.", tail: "",
    story: "I wanted visitors to see what I’d been working on lately. So I put my activity inside a pixel-art desk scene, with a monitor for recent commits and a clock set to Indian time.",
    detail: "A Python script generates the SVG artwork. GitHub Actions refreshes the profile over time. This page shows a snapshot of the room.",
    image: "assets/studio.svg", alt: "Arunav’s pixel-art workspace with a computer, shelves and a wall clock",
    link: "https://github.com/AllyNav/AllyNav", layout: "wide"
  }
];
