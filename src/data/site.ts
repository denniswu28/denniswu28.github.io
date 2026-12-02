// Shared profile facts. Research and academic wording follows the academic CV
// (December 2026). Quant wording follows the quantitative research resume.

export const site = {
  name: 'Tianrui (Dennis) Wu',
  shortName: 'Tianrui Wu',
  title: 'Cosmology and Quantitative Research',
  description: 'Tianrui (Dennis) Wu studies physics at the University of Arizona, works on cosmology in the Arizona Cosmology Lab, and conducts quantitative research on financial markets.',
  url: 'https://tianruiwu.com',
  email: 'denniswu501@gmail.com',
  github: 'https://github.com/denniswu28',
  linkedin: 'https://www.linkedin.com/in/dennis-tianrui-wu',
  scholar: 'https://scholar.google.com/citations?user=AJWoBlgAAAAJ',
  orcid: 'https://orcid.org/0009-0008-4185-8798',
  ads: 'https://ui.adsabs.harvard.edu/search/fq=%7B!type%3Daqp%20v%3D%24fq_database%7D&fq_database=(database%3Aastronomy%20OR%20database%3Aphysics)&q=((%20author%3A%22Tianrui%20Wu%22%20%20aff%3A%22Duke%22)%20AND%20year%3A2021-2037)&sort=date%20desc%2C%20bibcode%20desc&p_=0',
  socialImage: '/images/social-preview.png',
  socialImageWidth: 1200,
  socialImageHeight: 630,
  socialImageAlt: 'Tianrui (Dennis) Wu: cosmology and quantitative research',
  resume: '/files/Wu,%20Tianrui_Resume_v2.pdf',
  cv: '/files/Wu,%20Tianrui_CV.pdf'
} as const;

export const navigation = [
  { label: 'Home', href: '/' },
  { label: 'Research', href: '/academic/' },
  { label: 'Quant', href: '/quant/' },
  { label: 'Writing', href: '/blog/' },
  { label: 'CV', href: '/documents/' }
] as const;

export const homePaths = [
  {
    id: 'research',
    title: 'Cosmology research',
    text: 'Cosmology projects, publications, talks, software, teaching and outreach.',
    href: '/academic/',
    linkLabel: 'View page',
    document: { label: 'CV (PDF)', href: site.cv }
  },
  {
    id: 'quant',
    title: 'Quantitative finance',
    text: 'Trading experience, market-making and execution research, and code.',
    href: '/quant/',
    linkLabel: 'View page',
    document: { label: 'Resume (PDF)', href: site.resume }
  }
] as const;

export const interests = [
  'Large-scale structure and BAO',
  'Photometric redshifts',
  'Statistical inference and simulation',
  'Market microstructure and forecasting'
] as const;

export const education = [
  {
<<<<<<< HEAD
    degree: 'B.S. in Physics, minor in Mathematics (expected Dec. 2026)',
    school: 'University of Arizona',
    dates: '2026',
    note: 'Advisors: Prof. Tim Eifler, Arizona Cosmology Lab, and Dr. Chi-kwan Chan, EHT Collaboration'
=======
    degree: 'B.S. in Physics, minor in Mathematics (expected December 2026)',
    school: 'University of Arizona',
    dates: '2026',
    note: 'Advisors: Prof. Tim Eifler, Arizona Cosmology Lab, and Prof. Chi-kwan Chan, EHT Collaboration'
>>>>>>> b0ea431b577de6c3574f71f03dfb3d6840a40357
  },
  {
    degree: 'Physics and Mathematics',
    school: 'Duke University',
    dates: '2021–2024',
    note: 'Advisors: Prof. Michael A. Troxel and Prof. Daniel Scolnic'
  }
] as const;

type NewsItem = {
  date: string;
  text: string;
  links?: readonly { label: string; href: string; external?: boolean }[];
};

// Newest first. Dates follow the CV.
export const news: readonly NewsItem[] = [
  {
    date: 'Dec 2026',
    text: 'Submitted first-author paper "BAO Reconstruction in the Presence of Photometric Redshift Uncertainty" to Physical Review D (arXiv:2612.01072).',
    links: [
      { label: 'arXiv:2612.01072', href: 'https://arxiv.org/abs/2612.01072', external: true },
      { label: 'Summary', href: '/academic/publications/bao-reconstruction-photo-z/' },
      { label: 'Research note', href: '/blog/physics/bao-reconstruction-photo-z/' }
    ]
  },
  { date: 'Nov 2026', text: 'Gave a contributed talk on BAO reconstruction in the presence of photometric-redshift uncertainty at Arizona Lensing Day at Arizona State University.' },
  { date: 'Oct 2026', text: 'Gave a talk on BAO reconstruction with photometric-redshift smearing at the Arizona Cosmology Lab TACOS seminar for a Steward-wide audience.' },
  { date: 'Oct 2026', text: 'Gave a talk at the Steward Astronomy Symposium on sharpening the BAO standard ruler with photometric redshifts.' },
  { date: 'Oct 2026', text: 'Gave a talk on SPHEREx BAO reconstruction gains and sample-selection limits in the cosmology session of the SPHEREx face-to-face meeting at IPAC, Caltech.' },
  { date: 'Aug 2026', text: 'Started the TIMESTEP astronomical software engineering internship with Dr. Chi-kwan Chan, working on Event Horizon Telescope data tools.' },
  { date: 'Jun 2026', text: 'Attended Code/Astro, a software engineering workshop for astronomy, at UC Santa Cruz.' },
  { date: 'Jun 2026', text: 'Gave a remote talk on photometric BAO reconstruction for SPHEREx in the cosmology session of the SPHEREx face-to-face meeting (E4) at IPAC, Caltech.' },
  { date: 'Feb 2026', text: 'Joined the Arizona Cosmology Lab at Steward Observatory to work with Prof. Tim Eifler.' }
];

export const researchProjects = [
  {
    id: 'arizona-bao',
    title: 'BAO reconstruction in the presence of photometric-redshift uncertainty',
    group: 'Arizona Cosmology Lab, Steward Observatory, University of Arizona',
    dates: 'Feb 2026–present',
    advisor: 'Prof. Tim Eifler',
    paragraphs: [
      'Reconstruction sharpens the baryon acoustic oscillation (BAO) feature by partially reversing the galaxy motions that blur it. Photometric redshifts smear galaxy positions along the line of sight. I test when standard reconstruction still improves BAO distance measurements for samples with SPHEREx-like redshift errors and number densities.',
      'I developed photo-bao, a Python package for transverse BAO reconstruction on photometric galaxy samples that mirrors the community pyrecon interface, and it is now being tested for SPHEREx at low redshift. I also identified and corrected a systematic bias in the BAO analysis pipeline by cross-validating two covariance estimators over a 250-cell sensitivity grid, cutting the bias sixfold.',
      'Post-reconstruction, the 2D BAO figure of merit increased by 26 to 271 percent and the input distances were recovered within 1.3σ. I identified the operating range where standard reconstruction remains effective, σz/(1 + z) below about 0.003 and shot noise below about 2.5 times the BAO-scale clustering power, to guide SPHEREx sample selection. Our first-author paper is submitted to Physical Review D (arXiv:2612.01072), and I will continue in the group as a postbaccalaureate research assistant starting in January 2027.'
    ],
    links: [
      { label: 'arXiv:2612.01072', href: 'https://arxiv.org/abs/2612.01072' },
      { label: 'Publication summary', href: '/academic/publications/bao-reconstruction-photo-z/' },
      { label: 'Research note', href: '/blog/physics/bao-reconstruction-photo-z/' }
    ],
    figure: undefined as undefined | { src: string; alt: string; caption: string }
  },
  {
    id: 'timestep-hallmark',
    title: 'Hallmark: data management for simulation libraries',
    group: 'TIMESTEP Program, Steward Observatory, University of Arizona',
    dates: 'Aug 2026–present',
    advisor: 'Dr. Chi-kwan Chan',
    paragraphs: [
      'Event Horizon Telescope simulation libraries hold large numbers of files whose simulation parameters are encoded in their file paths. Hallmark is an open-source Python package that decodes those paths into structured parameter data frames so a library can be searched and reused. I contributed metadata extraction, built the remote-server backend, and added Git-based version control and parameter-driven downloads of public data such as DESI.'
    ],
    links: [{ label: 'lanisrc/hallmark', href: 'https://github.com/lanisrc/hallmark' }],
    figure: undefined
  },
  {
    id: 'caltech-spherex',
    title: 'Neural-network window functions for SPHEREx',
    group: 'SPHEREx Team, Summer Undergraduate Research Fellowship (SURF), Caltech',
    dates: 'Jun–Aug 2024',
    advisor: 'Dr. Olivier Doré',
    paragraphs: [
      'A survey window mixes Fourier modes in the measured galaxy power spectrum. The effect is largest on the scales that carry the signal of local primordial non-Gaussianity. I built a ResUNet in PyTorch that predicts window-function effects quickly, reaching sub-percent error on validation data.',
      'I owned the full pipeline: lognormal mock catalogs with realistic SPHEREx survey masks, distributed training on a Linux HPC cluster, and validation against analytic baselines.'
    ],
    links: [],
    figure: {
      src: '/images/academic/spherex-first-light.webp',
      alt: 'Six infrared detector views from a SPHEREx first-light exposure',
      caption: 'A SPHEREx first-light exposure. Image: NASA/JPL-Caltech.'
    }
  },
  {
    id: 'duke-surveys',
    title: 'Roman and Rubin weak-lensing synergies',
    group: 'Cosmology Group, Department of Physics, Duke University',
    dates: 'May 2022–Dec 2024',
    advisor: 'Prof. Michael A. Troxel',
    paragraphs: [
      'Roman observes from space and Rubin from the ground. The project tested how a joint analysis can improve photometric-redshift calibration and cosmological constraints. I built a Python pipeline for joint analysis of 120 TB of Roman and Rubin simulations, with two-point correlation functions and MCMC inference of cosmological parameters.',
      'Combined Roman and Rubin redshifts raised the Figure of Merit by 20 percent, and a Fisher analysis identified the few redshift eigenmodes driving the constraints. I contributed simulation and analysis work to OpenUniverse2024 (MNRAS, 2025).'
    ],
    links: [],
    figure: {
      src: '/images/academic/openuniverse-roman.webp',
      alt: 'A simulated Roman Space Telescope field from OpenUniverse2024',
      caption: 'A simulated Roman field from OpenUniverse2024. Image: NASA Goddard and M. Troxel.'
    }
  },
  {
    id: 'duke-distance-ladder',
    title: 'Calibrating the distance ladder with synthetic stars',
    group: 'Cosmology Group, Department of Physics, Duke University',
    dates: 'Sep 2023–Aug 2024',
    advisor: 'Prof. Daniel Scolnic',
    paragraphs: [
      'The goal was a common framework for comparing distance-calibration methods across teams, and a test of the JWST and HST distances behind the local Hubble constant. I built a Python pipeline for synthetic stellar catalogs and for extracting features from Hertzsprung-Russell diagrams. I also compared JWST distance measurements across the literature and measured galaxy-dust correlations in SDSS data. This work contributed to Riess et al. (2024).'
    ],
    links: [],
    figure: undefined
  }
] as const;

export const inPreparation = [
  {
    authors: 'Wu, T. et al.',
    title: 'Hallmark: Git-style version control for scientific data catalogues',
    status: 'Manuscript in preparation, submission to the Journal of Open Source Software expected Dec. 2026'
  }
] as const;

export const talks = [
  { date: 'Nov 2026', title: 'BAO Reconstruction in the Presence of Photometric Redshift Uncertainty', venue: 'Contributed talk, Arizona Lensing Day, Arizona State University' },
  { date: 'Oct 2026', title: 'BAO Reconstruction with Photometric Redshift Smearing', venue: 'TACOS seminar, Arizona Cosmology Lab, Steward Observatory (Steward-wide audience)' },
  { date: 'Oct 2026', title: 'Sharpening the BAO Standard Ruler with Photometric Redshifts', venue: 'Steward Astronomy Symposium, University of Arizona' },
  { date: 'Oct 2026', title: 'SPHEREx BAO: Reconstruction Gains and Sample-Selection Limits', venue: 'In-person talk, Cosmology Session, SPHEREx F2F Meeting, IPAC, Caltech' },
  { date: 'Jun 2026', title: 'Code/Astro: A Software Engineering Workshop for Astronomy', venue: 'Workshop, University of California, Santa Cruz' },
  { date: 'Jun 2026', title: 'Photometric BAO Reconstruction for SPHEREx', venue: 'Remote talk, Cosmology Session, SPHEREx F2F Meeting (E4), IPAC, Caltech' },
  { date: 'Apr 2026', title: 'BAO analysis segment of the SPHEREx team colloquium', venue: 'SO and NSF NOIRLab Joint Colloquium, Steward Observatory' },
  { date: 'Aug 2024', title: 'Predicting Power Spectrum Window Function with Neural Networks', venue: 'SURF Final Presentation, SPHEREx Team, Caltech' }
] as const;

export const software = [
  {
    name: 'cosmock',
    role: 'Co-developer',
    text: 'Tomographic weak-lensing convergence maps from input maps and angular power spectra, using point-transformed Gaussian fields.',
    href: 'https://github.com/ivan96eb/cosmock'
  },
  {
    name: 'hallmark',
    role: 'Contributor',
    text: 'Reproducible data management for simulation libraries, motivated by Event Horizon Telescope calibration and simulation workflows.',
    href: 'https://github.com/lanisrc/hallmark'
  }
] as const;

export const teaching = [
  { dates: '2022–2024', role: 'Assistant, Department of Mathematics, Duke University', text: 'Help Room shifts and SAGE discussion sections for multivariable calculus, linear algebra and probability.' },
  { dates: '2025', role: 'Physics and mathematics tutor, PalmDrive Academy', text: 'AP Physics, AP Calculus and Cambridge A-Level Physics.' },
  { dates: '2026–present', role: 'Peer mentor for incoming freshmen, University of Arizona', text: 'Mentoring incoming first-year students through their transition to university study.' }
] as const;

export const outreach = [
  { dates: '2021–2024', role: 'Founder and President, Stargazing Devils', text: 'Founded Duke’s first astronomy club. Ran weekly observatory open houses and secured funding for 14 students to attend the 2023 and 2024 solar eclipses.' },
  { dates: '2022–2024', role: 'President and Co-President, Society of Physics Students, Duke', text: 'Rebuilt the chapter with research panels, student and faculty seminars, and a mentorship program for women in physics.' },
  { dates: '2022–2024', role: 'Student Ambassador, American Physical Society', text: 'Organized study sessions and manuscript workshops, served as Technology Chair for the PULSE webinar series, and advocated for physics on U.S. Congressional Visits Day.' }
] as const;

export const awards = [
  { year: '2026', text: 'First Place, U.S. Physicists’ Tournament' },
  { year: '2026', text: 'Global Wildcat Scholarship, University of Arizona' },
  { year: '2024', text: 'Faculty Scholars Finalist, Duke University' },
  { year: '2024', text: 'Jocelyn Bell Burnell Outstanding Leadership Scholarship, Society of Physics Students' },
  { year: '2024', text: 'Inductee, Sigma Pi Sigma' },
  { year: '2023', text: 'Outstanding Chapter Award, Society of Physics Students (Duke Chapter)' },
  { year: '2021', text: 'Third Grand Award in Physics and Astronomy, Regeneron ISEF' },
  { year: '2021', text: 'Top Gold Medalist, British Physics Olympiad' }
] as const;

export const experiences = [
  {
    id: 'qrigin',
    role: 'Quantitative Researcher and Systematic Trader',
    organization: 'Qrigin Capital · startup proprietary trading firm, $35M',
    dates: 'Aug 2025–present (full-time until May 2026, part-time since)',
    location: 'Remote',
    accomplishments: [
      'Alpha discovery: built an LSTM forecasting engine on phase-space features with full MLOps in MLflow, and integrated more than 200 multi-frequency factors with decay analysis and cross-sectional ranking, lifting win rates by 3.1 percent.',
      'Directional strategy: developed a high-frequency taker strategy on tick data that captures short-horizon reversions with a confidence signal, deployed live with a post-fee Sharpe ratio of 8.2 over three months on Coinbase International.',
      'Optimal execution: architected TWAP, VWAP and implementation-shortfall algorithms for CTA books, with microstructure timing overlays on child-order aggressiveness, cutting slippage by about 2 bps against TWAP across major exchanges.',
      'Market making: built a dual-engine tick backtest stack with vectorized L2 queue-position fills, and developed and validated a grid-based market-making strategy with an out-of-sample Sharpe ratio of 9 over three months.',
      'Trading and risk: ran CTA books on OKX, Binance and Coinbase, owning P&L, TCA and fee analysis. Managed live risk on $35M with leverage, position and beta limits, and trimmed exposure ahead of the October 2025 crash.',
      'Led a two-person research team, mentored junior researchers, and reviewed methodology and code before deployment.'
    ],
    technologies: ['Python (PyTorch, MLflow, Polars, pandas, NumPy)', 'CEX APIs (REST and WebSocket)', 'Grafana', 'Linux', 'Git']
  },
  {
    id: 'insightcheck',
    role: 'Quantitative Researcher',
    organization: 'InsightCheck Investments · systematic equity fund with CTA desk, $300M AUM',
    dates: 'Feb 2025–Aug 2025',
    location: 'Shenzhen, China',
    accomplishments: [
      'Statistical arbitrage: developed a market-neutral long-short equity strategy combining PCA statistical factors and machine-learning signals with a covariance-based risk model, backtested with a post-cost Sharpe ratio of 2.4.',
      'Factor research: researched fundamental and microstructure alpha factors for Chinese A-shares, validating more than 62 intraday factors with daily IC above 0.01, and ran cross-sectional portfolio optimization in Polars.',
      'Order-book engine and infrastructure: solely engineered an L3 market-by-order reconstruction engine, prototyped in Python and migrated to C++, that processes the full A-share universe in about one second per day. Built a Dask backtester that cut evaluation cycles tenfold.'
    ],
    technologies: ['Python (Polars, Dask)', 'C++', 'SQL', 'Linux', 'Git']
  }
] as const;

export const independentProjects = [
  {
    id: 'imc-prosperity',
    title: 'IMC Prosperity 4 Trading Competition',
    dates: '2026',
    text: 'Ranked in the top 3 percent of more than 6,000 teams using market making and cross-asset arbitrage driven by counterparty fingerprinting. Python (PyTorch) and Rust.'
  },
  {
    id: 'market-making-research',
    title: 'Crypto market maker with backtest engine',
    dates: '2025',
    text: 'Built and deployed a live ETH market-making framework on OKX, combining EWMA flow alphas with a CNN that captures order-book patterns through phase-space features. It averaged a 0.5 to 1 percent daily return, and the project led to my recruitment by Qrigin.'
  }
] as const;

export const quantCode = [
  {
    name: 'market-making-lab',
    href: 'https://github.com/denniswu28/market-making-lab',
    text: 'Event-driven market-making research lab for testing order-book signals, latency, queue assumptions, inventory controls and execution costs with reproducible synthetic examples.'
  }
] as const;

export const quantMethods = 'Python (PyTorch, Polars, pandas, NumPy, Numba, Dask, MLflow), Rust, C and C++, SQL and Unix. Markets: digital assets, commodity futures, global equities, options (Akuna 101 and 201) and prediction markets.';
