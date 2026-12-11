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
    "I'm a master's student in Computer Science and Engineering at UC San Diego. Before this I studied Computer Science and Data Science at UW–Madison, with a certificate in Mathematics.",
    "Lately I've been building hardware accelerators in HLS, distributed systems in Rust, and tools for measuring how ML systems use energy.",
    "I'm looking for Summer 2027 internships in hardware, systems and ML."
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
      id: "bnn", file: "bnn_accelerator", title: "BNN accelerator", color: "#b9a3e3",
      meta: "UC San Diego · CSE 237C · group project",
      tags: ["Vitis HLS", "C++", "Python", "FPGA"],
      text: [
        "A binarized neural network that classifies MNIST digits, translated from a Python model into HLS C++ and targeted to an AMD AUP-ZU3 FPGA.",
        "Most of the work was optimization: pipelining, array partitioning and narrower bit widths to bring the latency down."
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
      id: "flop", file: "energy_per_flop", title: "Energy-per-FLOP", color: "#f5d77a",
      meta: "UW–Madison · research with Prof. Remzi Arpaci-Dusseau",
      tags: ["vLLM", "PyTorch", "NVML", "CloudLab"],
      text: [
        "Research on how LLM inference should be priced. I ran experiments with vLLM and Qwen2.5-0.5B on NVIDIA V100S GPUs, using a profiling toolkit I built that pairs NVML energy readings with FLOP counts.",
        "Energy-per-FLOP was much more consistent than per-token pricing: mispayment ratios stayed between 0.75 and 1.04, against 0.21 to 1.67 for tokens."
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
      id: "retrieval", file: "speculative_retrieval", title: "Speculative Retrieval", color: "#f6a65a",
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
      id: "lecture", file: "lecture_assistant", title: "Lecture assistant: fine-tuning vs. RAG", color: "#bcd08c",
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
  },

  // A favorite track, shown as a default. This is not a live "now playing" feed.
  track: { title: "Buzzcut Season", artist: "Lorde", url: "https://open.spotify.com/search/Buzzcut%20Season%20Lorde" }
};
