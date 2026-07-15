/* ============================================================
   SITE DATA FILE — THIS IS THE ONLY FILE YOU NORMALLY EDIT
   ============================================================
   1. "site"     : your personal info and contact links
   2. "projects" : the list of simulation cards on the page
   To add a new simulation: copy one project block { ... },
   paste it at the top of the list, and change the text.
   Full instructions are in the Word guide.
   ============================================================ */

const site = {
  name: "Ibrahim Thabet Allam",
  title: "CFD & FEA Engineer",
  tagline: "Turning complex fluid dynamics problems into clear engineering answers — multiphase flows, hydraulics, thermal systems, and structural analysis.",
  about: [
    "I am a CFD engineer with a BSc in Aerospace Engineering from Cairo University, currently pursuing an MSc specializing in Aerodynamics. I work as a CFD Technical Support Engineer at El Refay for Engineering Services, where I support and train FLOW-3D and FLOW-3D HYDRO users and deliver consulting projects in free-surface flows, hydraulics, and water infrastructure.",
    "Since 2023 I have also worked as a freelance CFD engineer, helping researchers and companies with heat transfer, multiphase flow, HVAC, and mass transfer simulations — primarily in OpenFOAM and ANSYS Fluent — plus FEA and modal analysis for product troubleshooting. I automate post-processing with Python and prepare clean, watertight CAD geometry in SolidWorks, SpaceClaim, FreeCAD, and Rhino.",
  ],
  // Contact — WhatsApp number must be digits only, with country code, no + sign
  whatsapp: "201152395268",
  whatsappDisplay: "+20 115 239 5268",
  email: "ibrahimallam087@gmail.com",
  linkedin: "https://www.linkedin.com/in/ibrahim-thabet-774308177",
  github: "https://github.com/ibrahimallam087",
  location: "Giza, Egypt",
  cvFile: "assets/cv.pdf", // put your CV file here (or "" to hide the button)
  skills: {
    "Simulation Tools": ["FLOW-3D HYDRO", "FLOW-3D (X)", "FLOW-3D POST", "OpenFOAM", "ANSYS Fluent", "ANSYS CFX", "ANSYS Modal"],
    "CFD Expertise": ["Multiphase / VOF", "Free-surface & hydraulics", "Heat & mass transfer", "Turbulence modeling", "HVAC & thermal comfort", "Mesh generation"],
    "CAD": ["SolidWorks", "SpaceClaim", "FreeCAD", "Rhino"],
    "Programming": ["Python (post-processing & automation)", "MATLAB", "C++"],
  },
};

/* ============================================================
   PROJECTS
   Each project has:
   title    : name shown on the card
   category : "CFD", "FEA", or "Hydraulics"  (used by filter buttons)
   tools    : short list of software used
   summary  : 1-3 sentences shown on the card
   media    : list of images and/or videos shown in the pop-up viewer
              image  -> { type: "image", src: "assets/img/FILE.jpg" }
              video  -> { type: "video", src: "assets/video/FILE.mp4", poster: "assets/img/FILE-poster.jpg" }
   price    : OPTIONAL, e.g. "From $150" — shows a price badge on the card.
              Delete the line (or leave "") to hide it.
   ============================================================ */

const projects = [
  {
    title: "Spot Radiant Cooling in Buildings — CFD & Thermal Comfort Study",
    category: "CFD",
    tools: ["ANSYS Fluent"],
    summary:
      "CFD study of ceiling radiant cooling panels (CRCP) for spot cooling of occupied zones in hot climates. The model was validated against the experiments of Shin et al. — air temperature profile errors below 3.5% and cooling capacity within 0.34% — then used for parametric studies of panel height, geometry and thermal comfort (PMV).",
    media: [
      { type: "image", src: "assets/img/radiant-validation.png" },
      { type: "image", src: "assets/img/radiant-temperature.png" },
    ],
    price: "",
  },
  {
    title: "Cavitation Drag Reduction Study",
    category: "CFD",
    tools: ["ANSYS Fluent"],
    summary:
      "Multiphase simulation of supercavitation around an underwater body to quantify drag reduction. The study captures cavity formation, pressure fields and drag coefficients, comparing the cavitating and non-cavitating regimes.",
    media: [
      { type: "image", src: "assets/img/cavitation-hull.jpg" },
      { type: "image", src: "assets/img/cavitation-cavity.jpg" },
      { type: "image", src: "assets/img/cavitation-pressure.jpg" },
    ],
    price: "",
  },
  {
    title: "Condensation in Horizontal Tubes",
    category: "CFD",
    tools: ["ANSYS Fluent"],
    summary:
      "VOF simulation of film condensation inside horizontal tubes, tracking the liquid film distribution around the tube circumference. Results were validated against published experimental and numerical data for heat transfer coefficients.",
    media: [
      { type: "image", src: "assets/img/condensation-vof1.jpg" },
      { type: "image", src: "assets/img/condensation-vof2.jpg" },
    ],
    price: "",
  },
  {
    title: "Three-Phase Oil Separator",
    category: "CFD",
    tools: ["FLOW-3D"],
    summary:
      "Transient three-phase (oil / water / gas) separator simulation, tracking phase interfaces and separation efficiency through the vessel internals.",
    media: [
      { type: "video", src: "assets/video/oil-separator.mp4", poster: "assets/img/oil-separator-poster.jpg" },
      { type: "image", src: "assets/img/oilsep-cad.jpg" },
    ],
    price: "",
  },
  {
    title: "River Flow — 6,000,000 kg/s Discharge Study",
    category: "Hydraulics",
    tools: ["FLOW-3D HYDRO"],
    summary:
      "Comparison of river flow cases at a 6×10⁶ kg/s discharge, mapping bed shear stress and velocity fields on planes 4 m and 5 m above the bed to compare design alternatives.",
    media: [
      { type: "image", src: "assets/img/river-shear.jpg" },
      { type: "image", src: "assets/img/river-velocity.jpg" },
    ],
    price: "",
  },
];
