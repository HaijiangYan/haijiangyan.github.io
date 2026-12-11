/*
  EDIT THIS FILE to update almost all site content.
  Keep the same field names; replace placeholder values with your own.
*/

const PROFILE = {
  name: "Haijiang Yan",
  role: "Hi, I am",
  affiliation: "Department of Psychology, University of Warwick",
//   tagline: "I study [your broad research area], with a focus on [topic 1], [topic 2], and [topic 3].",
  photo: "assets/citations.jpg",

  about: [
    "Currently a final-year PhD student in Psychology at the University of Warwick. Here, I work with Adam Sanborn and Nick Chater, studying human cognition and behavior with tools from Bayesian modeling and machine learning. I am particularly interested in the intersection of human cognition and artificial intelligence, exploring how AI can drive theoretical discoveries about human cognition and, conversely, how insights into human decision-making can inform the development of more capable and human-aligned AI systems.",
    // "I am a researcher in [field] at [institution]. My work focuses on [core research question].",
    "Before joining Warwick, I received a BSc degrees from Peking University and a MSc degree from University of Chinese Academy of Sciences. Will soon join the University of Hong Kong as a postdoctoral researcher in the Department of Psychology.",
  ],

  interests: [
    "Cognitive Modeling",
    "Mental Representation Elicitation",
    "Artificial Intelligence",
    "Tools Development",
  ],

  links: [
    { label: "Email", url: "mailto:haijiang.yan@warwick.ac.uk", primary: true },
    { label: "Google Scholar", url: "https://scholar.google.com/citations?user=_ZihdfkAAAAJ&hl=en&oi=ao" },
    // { label: "ORCID", url: "https://orcid.org/" },
    // { label: "GitHub", url: "https://github.com/" },
    // { label: "CV (PDF)", url: "assets/CV_HaijiangYan.pdf" }
  ],

//   news: [
//     { date: "2026-07", text: "Add your latest paper, award, talk, appointment, or project update here." },
//     { date: "2026-05", text: "Presented our recent work at [Conference Name]." },
//     { date: "2026-02", text: "Our paper on [topic] was accepted at [Venue]." }
//   ],

  positions: [
    {
      dates: "4.2026–11.2026",
      title: "Part-time Research Assistant",
      org: "University of Warwick",
      details: "Under an ESRC grant led by Prof. Adam Sanborn."
    }
  ],

  education: [
    {
      dates: "2022–2026",
      title: "PhD in Psychology",
      org: "University of Warwick. Supervised by Prof. Adam Sanborn and Prof. Nick Chater.",
      details: "“A General Cognitive Model based on Sampling and Probabilistic Representations”."
    },
    {
      dates: "2019–2022",
      title: "MSc in Psychology",
      org: "Institute of Psychology, Chinese Academy of Sciences"
    },
    {
      dates: "2015–2019",
      title: "BSc in Medical Experimental Tech. and Psychology",
      org: "Peking University"
    }
  ],











  publications: [
    {
      year: 2026,
      type: "Framework",
      featured: true,
      title: "Sampling from Implicit Bayesian Models: Towards a General Framework for Cognitive Modeling",
      authors: "Haijiang Yan, Jenny Zhou, Yitong Lin, Nick Chater, Adam Sanborn",
      venue: "Under review",
    //   note: " ",
      links: [
        { label: "PsyArXiv", url: "https://doi.org/10.31234/osf.io/m9b2y_v1" },
      ]
    },
    {
      year: 2024,
      type: "Framework",
      featured: true,
      title: "Combining Meta-learned Models with Process Models of Cognition",
      authors: "Adam Sanborn, Haijiang Yan, Christian Tsvetkov",
      venue: "Behavioral and Brain Sciences",
      links: [
        { label: "Paper", url: "https://doi.org/10.1017/S0140525X24000165" }
      ]
    },




    {
      year: 2026,
      type: "Modeling",
      featured: true,
      title: "Understanding Human-like Solutions in Combinatorial Optimization via Learning and Search",
      authors: "Haijiang Yan†, Jian-Qiao Zhu†, Liqiang Huang, Ming Meng",
      venue: "Submitted",
      links: [
        { label: "ArXiv", url: "https://arxiv.org/abs/2607.23854" }
      ]
    },
    {
      year: 2025,
      type: "Modeling",
      featured: true,
      title: "Language Models Trained to do Arithmetic Predict Human Risky and Intertemporal Choice",
      authors: "Jian-Qiao Zhu, Haijiang Yan, Tom Griffiths",
      venue: "International Conference on Learning Representations (ICLR)",
      links: [
        { label: "Paper", url: "https://proceedings.iclr.cc/paper_files/paper/2025/hash/a3372a60f76e0acce756cb24deead020-Abstract-Conference.html" }
      ]
    },





    
    {
      year: 2026,
      type: "Elicitation",
      featured: true,
      title: "Reading Individual Minds from Decisions: Quickly Recovering Complex and Generalizable Mental Representations of Facial Affect",
      authors: "Haijiang Yan, Christian Tsvetkov, Nick Chater, Adam Sanborn",
      venue: "Cognitive Science",
      links: [
        { label: "Paper", url: "https://doi.org/10.1111/cogs.70293" }
      ]
    },
    {
      year: 2026,
      type: "Elicitation",
      featured: true,
      title: "Universality of Facial Affect in Representations but Not Expectations: Block-wise MCMCP",
      authors: "Haijiang Yan, Nick Chater, Adam Sanborn",
      venue: "In preparation",
    }, 
    {
      year: 2026,
      type: "Elicitation",
      featured: true,
      title: "Steering Risk Preferences in Large Language Models by Aligning Behavioral and Neural Representations",
      authors: "Jian-Qiao Zhu†, Haijiang Yan†, Tom Griffiths",
      venue: "Proceedings of the Annual Meeting of the Cognitive Science Society, 48",
      links: [{ label: "Paper", url: "https://arxiv.org/abs/2505.11615" }]
    }, 
    {
      year: 2024,
      type: "Elicitation",
      featured: true,
      title: "Recovering Mental Representations from Large Language Models with Markov Chain Monte Carlo",
      authors: "Jian-Qiao Zhu, Haijiang Yan, Tom Griffiths",
      venue: "Proceedings of the Annual Meeting of the Cognitive Science Society, 46",
      links: [{ label: "Paper", url: "https://escholarship.org/uc/item/4fj2f7br" }]
    }, 



    {
      year: 2021,
      type: "Mental disorder (MSc before 2021)",
      featured: true,
      title: "Large-scale Network Dysfunction in Youths with Internet Gaming Disorder: a Meta-analysis of Resting-state Functional Connectivity Studies",
      authors: "Haijiang Yan, Qi Li, Kai Yu, Guozhen Zhao",
      venue: "Progress in Neuro-Psychopharmacology and Biological Psychiatry",
      links: [{ label: "Paper", url: "https://doi.org/10.1016/j.pnpbp.2021.110242" }]
    }, 
    {
      year: 2021,
      type: "Mental disorder (MSc before 2021)",
      featured: true,
      title: "What Leads Gaming to be Problematically Addictive for Certain People instead of Others? Correlates of Personality, Protective Factors and Biaxial Structure of Internet Gaming Disorder",
      authors: "Haijiang Yan, Guozhen Zhao, Kai Yu, Xianghong Sun",
      venue: "Preprint",
      links: [{ label: "PsyArXiv", url: "https://doi.org/10.31234/osf.io/zdy9j" }]
    }
  ],













  projects: [
    {
      title: "AIOM",
      description: "An automated online behavioral experimentation toolkit, with which researchers can design, configure, deploy and manage online data collection easily.",
      tags: ["Mental Representations Elicitation", "MCMCP", "Online Experimentation"],
      url: "https://github.com/HaijiangYan/AIOM"
    },
    {
      title: "Neuraldensity (under development)",
      description: "A package for modeling density function of complex stimuli, as an add-on to the <a href=\"https://lucas-castillo.github.io/samplr/index.html\" target=\"_blank\" rel=\"noopener noreferrer\">Samplr</a> package.",
      tags: ["Autocorrelated Bayesian Sampler", "Samplr", "Neural Networks", "Human Behavior Modeling"],
      url: "#"
    }
  ],

  footer: {
    startYear: 2026
  }
};
