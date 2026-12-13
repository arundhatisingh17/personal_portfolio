/*
  All the words on the site live in this file.
  To change text, a link, or a project, edit it here. Nothing else needs to change.
  Facts here come from the master resume (Desktop/Resume/Arundhati_Singh_Resume_Full.tex).
*/
window.SITE = {
  name: "Arundhati Singh",
  first: "Arundhati",
  tagline: "M.S. in Computer Science and Engineering at UC San Diego",
  photo: "assets/profile.jpg",

  about: [
    "I build distributed systems that work offline and measure how much energy AI models use on GPUs.",
    "I'm studying computer science and engineering at UC San Diego after studying computer science and data science at UW–Madison.",
    "I'm looking for Summer 2027 internships in systems, ML and hardware."
  ],

  // The short list shown in about_me.txt.
  skills: ["Python", "C/C++", "Rust", "Java", "Go", "SQL", "Vitis HLS", "PyTorch", "gRPC", "Docker", "Spark", "Kafka"],

  // Everything in skills.exe. Same groups and order as the Skills section of the master resume.
  skillGroups: [
    { label: "Programming", items: ["Python", "Java", "JavaScript/TypeScript", "Go", "C/C++", "Rust", "R", "SQL"] },
    { label: "Web & Systems", items: ["React", "React Native", "HTML/CSS", "Flask", "FastAPI", "Node.js/Express", "Spring Boot", "REST", "gRPC", "RS-232/USB-Serial"] },
    { label: "AI & ML", items: ["PyTorch", "vLLM", "LLM Inference", "RAG (LangGraph/LangChain)", "LLM Tool Use/Agent Design", "Prompt Engineering", "GPU/NVML Profiling", "Haystack", "Elasticsearch", "PEFT/LoRA", "Wit.ai"] },
    { label: "Data & Storage", items: ["PostgreSQL", "MySQL", "Redis", "MongoDB", "Cassandra", "Elasticsearch", "BigQuery", "HDFS"] },
    { label: "Data Science", items: ["Pandas", "NumPy", "Scikit-learn", "XGBoost", "LightGBM"] },
    { label: "Scientific Computing", items: ["BLAS/LAPACK", "Intel MKL", "PARDISO", "CUDA", "OpenMP"] },
    { label: "Tools & Cloud", items: ["Git", "Docker", "Vitis HLS", "JIRA", "AWS", "Google Cloud", "Hugging Face", "Spark", "Kafka", "Dataform", "Claude Code", "Aider"] }
  ],

  // The PDF behind resume.pdf. Set to null to hide the button.
  resume: "assets/resume.pdf",

  // Each project becomes a folder in projects/ and a block in the chip viewer.
  // links: only public pages. Class project code stays private, so those have no link.
  projects: [
    {
      id: "edge", file: "edge_raft", title: "Edge Raft Store", color: "#b8e3c4",
      summary: "Offline writes on a Raspberry Pi · Rust",
      meta: "Distributed systems",
      tags: ["Rust", "SQLite", "Docker", "Python"],
      text: [
        "What happens if a Raspberry Pi loses its connection just as a write succeeds? I built a client that saves edits in SQLite and replays them through a three-node Raft cluster. A request ID keeps retries from applying the same edit twice.",
        "I stopped nodes in Python tests to force leader changes and quorum loss, then checked that replicas caught up after a restart.",
        "In the same repository I built a separate in-memory allocator for transformer KV cache pages. Generation counters prevent old handles from freeing pages that now belong to a new request."
      ],
      links: [{ label: "GitHub", url: "https://github.com/arundhatisingh17/Expert-Aware-Distributed-KV-Cache-Allocation-for-Fault-Tolerant-Mixture-of-Experts-Inference" }]
    },
    {
      id: "telebot", file: "telebot", title: "TeleBot", color: "#a9d4e8",
      summary: "A multimodal agent with memory · TypeScript",
      meta: "Applied AI",
      tags: ["TypeScript", "Node.js", "Kimi K2.5", "FFmpeg"],
      text: [
        "I built a Telegram agent that reads messages, photos and GIFs. A second model pulls out facts worth remembering and retires completed plans, so the agent can drop old messages without losing track of the conversation.",
        "I enforce state changes in code. If the model asks for an invalid transition, the tool returns the allowed choices so the model can try again. Time limits and a reply cap keep failures from turning into loops."
      ],
      links: [{ label: "GitHub", url: "https://github.com/arundhatisingh17/TeleBot" }]
    },
    {
      id: "bnn", file: "bnn_accelerator", title: "BNN Accelerator", color: "#c6b0f2",
      summary: "146 → 81 cycles between images · FPGA",
      meta: "UC San Diego · CSE 237C",
      tags: ["Vitis HLS", "C++", "Python", "FPGA"],
      text: [
        "I built a three-layer binary neural network for handwritten digits. A C++ testbench compares every layer with Python reference outputs for 100 images, so a mismatch points to the layer where it started.",
        "Processing two neurons per cycle and packing both results into a single 64-bit write cut the interval between images from 146 to 81 cycles in synthesis. The tradeoff was higher memory use."
      ],
      links: []
    },
    {
      id: "flop", file: "energy_per_flop", title: "Energy-per-FLOP", color: "#f5d77a",
      summary: "Measuring the cost of LLM inference · GPUs",
      meta: "UW–Madison · research with Prof. Remzi Arpaci-Dusseau",
      tags: ["vLLM", "PyTorch", "NVML", "CloudLab"],
      text: [
        "Research on how LLM inference should be priced. I ran experiments with vLLM and Qwen2.5-0.5B on NVIDIA V100S GPUs, using a profiling toolkit I built that pairs NVML energy readings with FLOP counts.",
        "Energy-per-FLOP was much more consistent than per-token pricing: mispayment ratios stayed between 0.75 and 1.04, against 0.21 to 1.67 for tokens."
      ],
      links: []
    },
    {
      id: "fir", file: "fir_filters", title: "FIR filters in HLS", color: "#f4b6c2",
      meta: "UC San Diego · CSE 237C · group of four",
      tags: ["Vitis HLS", "C++"],
      text: [
        "11-tap and 128-tap FIR filters written in Vitis HLS.",
        "We explored bit widths, pipelining, loop unrolling and array partitioning to trade resources against throughput."
      ],
      links: []
    },
    {
      id: "mapreduce", file: "mapreduce", title: "Custom MapReduce engine", color: "#a9d4e8",
      meta: "",
      tags: ["Python", "gRPC", "Docker", "HDFS"],
      text: [
        "A distributed computing engine with a master–worker design, gRPC between nodes and HDFS for Parquet datasets.",
        "A heartbeat monitor detects failed workers and reassigns their tasks, and map-side combiners cut network I/O during the shuffle."
      ],
      links: [{ label: "GitHub", url: "https://github.com/arundhatisingh17/MapReduceImpl" }]
    },
    {
      id: "rust", file: "distributed_rust", title: "Distributed systems in Rust", color: "#b8e3c4",
      meta: "",
      tags: ["Rust", "tokio", "tonic (gRPC)", "Protobuf"],
      text: [
        "Three systems that build on each other: a key-value store over RPC, a microblog on partitioned storage that scales by adding back-ends, and a replicated store.",
        "The replicated store keeps its data through crashes while at least three back-ends are online. A test harness spawns and kills processes to check that."
      ],
      links: [{ label: "GitHub", url: "https://github.com/arundhatisingh17/distributed-systems" }]
    },
    {
      id: "retrieval", archived: true, file: "speculative_retrieval", title: "Speculative Retrieval", color: "#f6a65a",
      meta: "",
      tags: ["LangGraph", "LangChain", "PyTorch"],
      text: [
        "A retrieval pipeline for research papers. It breaks a complex question into steps and searches with two encoders, SPECTER2 and BGE.",
        "Results are merged with reciprocal-rank fusion and reranked with a cross-encoder."
      ],
      links: [{ label: "GitHub", url: "https://github.com/arundhatisingh17/speculative-retrieval" }]
    },
    {
      id: "whale", file: "whalewatch", title: "WhaleWatch", color: "#cfa8c4",
      meta: "",
      tags: ["FastAPI", "web3.py", "PostgreSQL"],
      text: [
        "Monitors large ERC-20 transfers on Ethereum in real time.",
        "It confirms blocks by hash so it survives chain reorganizations, and processes events idempotently so duplicates and late arrivals don't cause errors."
      ],
      links: [{ label: "GitHub", url: "https://github.com/arundhatisingh17/Whale-Watch" }]
    },
    {
      id: "lecture", archived: true, file: "lecture_assistant", title: "Lecture assistant: fine-tuning vs. RAG", color: "#bcd08c",
      meta: "",
      tags: ["PyTorch", "PEFT/LoRA", "Haystack", "Elasticsearch", "Streamlit"],
      text: [
        "Two ways to answer questions about a course, compared side by side: Llama-3.2-1B fine-tuned with LoRA on 23 lecture transcripts, and a RAG pipeline over the same transcripts.",
        "Retrieval gave the more grounded answers."
      ],
      links: []
    },
    {
      id: "tradeview", file: "tradeview", title: "TradeView", color: "#f29b85",
      meta: "",
      tags: ["Python", "Streamlit", "Elasticsearch", "Hugging Face"],
      text: [
        "An interactive dashboard for twelve large tech companies, built with Streamlit.",
        "It combines financial data and historical analysis with an LLM report summarizer that uses RAG over Elasticsearch."
      ],
      links: [{ label: "GitHub", url: "https://github.com/arundhatisingh17/TradeView" }]
    }
  ],

  experience: [
    {
      role: "AI Systems and Infrastructure Research",
      where: "UW–Madison · advisor: Prof. Remzi Arpaci-Dusseau", when: "Jul 2025 – May 2026",
      what: "Measured LLM inference on real GPUs and tested Energy-per-FLOP as a pricing metric. It was far more consistent than per-token pricing."
    },
    {
      role: "Software Developer",
      where: "Traffic Operations and Safety Laboratory, UW–Madison", when: "Sep 2025 – May 2026",
      what: "Built API endpoints on a Spring Boot backend and extended a statewide analytics platform."
    },
    {
      role: "Research Assistant",
      where: "FabLab, UW–Madison · advisor: Prof. Kevin Eliceiri", when: "Sep 2024 – Sep 2025",
      what: "Built a web app that monitors electron-beam manufacturing equipment in real time, including a Python driver for the machine's RS-232 protocol."
    },
    {
      role: "Peer Mentor",
      where: "UW–Madison · CS 320, CS 564, CS 574", when: "Jun 2024 – May 2026",
      what: "Supported 700+ students through code reviews and tutorials."
    },
    {
      role: "Web Development Team",
      where: "Triton Droids, UC San Diego", when: "Oct 2026 – present",
      what: ""
    },
    {
      role: "MLH Fellowship",
      where: "Selected for the Fall 2026 cohort", when: "",
      what: ""
    },
    {
      role: "Open-source contribution",
      where: "Superduper", when: "",
      what: "Proposed a fix for an unsafe deserialization vulnerability.",
      link: { label: "Pull request", url: "https://github.com/superduper-io/superduper/pull/2942" }
    }
  ],

  education: [
    { role: "M.S. in Computer Science and Engineering", where: "University of California, San Diego", when: "Sep 2026 – Jun 2028" },
    { role: "B.S. in Computer Science and Data Science, Mathematics certificate", where: "University of Wisconsin–Madison", when: "Aug 2022 – May 2026" }
  ],

  contact: {
    emails: ["ars063@ucsd.edu", "arundhatisingh171003@gmail.com"],
    // Kept in pieces so simple scrapers don't pick it up. Shown only after a visitor clicks "Yes!".
    phone: ["+1", "(608)", "421", "2946"],
    links: [
      { label: "LinkedIn", url: "https://www.linkedin.com/in/arundhati-singh171003/" },
      { label: "GitHub", url: "https://github.com/arundhatisingh17" },
      { label: "Medium", url: "https://medium.com/@arundhatisingh171003" }
    ]
  }
};
