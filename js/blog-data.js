/* ============================================================
   BLOG DATA FILE — edit this file to add or change articles.
   ============================================================
   Each post has:
   id      : short unique name used in the article URL (no spaces)
   title   : article title
   date    : shown on the card, any text like "July 2026"
   tags    : short list of topic labels
   cover   : image shown on the card and at the top of the article
             (use one of the ready drawings: art-turbulence.svg,
              art-cfd.svg, art-fea.svg — or any image you add
              to assets/img/)
   excerpt : 1-2 sentences shown on the card
   content : the article body. Write normal HTML between the
             backticks ` ... `. Allowed tags you will actually
             need: <h2>Section title</h2>, <p>paragraph</p>,
             <ul><li>bullet</li></ul>, <strong>bold</strong>,
             <em>italic</em>, <img src="assets/img/FILE" alt="">
   To add a post: copy one whole block { ... }, (with the comma),
   paste it at the TOP of the list, change the id, and write.
   ============================================================ */

const posts = [
  {
    id: "choosing-turbulence-model",
    title: "How to Choose a Turbulence Model (Without Guessing)",
    date: "July 2026",
    tags: ["CFD", "Turbulence", "Best Practice"],
    cover: "assets/img/art-turbulence.svg",
    excerpt:
      "k-ε, k-ω SST, or LES? A practical decision guide based on the physics of your problem, your mesh budget, and what quantity you actually need to predict.",
    content: `
      <p>Every CFD engineer eventually faces the same dropdown menu: a list of turbulence models, each with a
      reassuring name and no obvious warning label. Picking the wrong one rarely crashes your simulation —
      it just quietly gives you the wrong answer. This guide summarizes how I choose models in real consulting
      work, and why.</p>

      <h2>Start from the question, not the model</h2>
      <p>The right model depends on what you need out of the simulation. Before touching the solver settings,
      answer three things: What quantity must be accurate (pressure drop? separation point? mixing? heat transfer
      coefficient?)? Is the flow attached or separated? And can your mesh resolve the near-wall region
      (y+ &asymp; 1) or only reach wall-function territory (y+ &asymp; 30&ndash;300)?</p>

      <h2>The workhorses: RANS two-equation models</h2>
      <p><strong>Standard k-&epsilon;</strong> is robust and cheap, and it remains a reasonable choice for fully
      turbulent, attached, internal flows — think pipe networks, simple ducts, and far-field mixing. Its known
      weaknesses are adverse pressure gradients and separation: it tends to predict separation too late, and it
      struggles near walls unless paired with wall functions on an appropriate mesh.</p>
      <p><strong>Realizable k-&epsilon;</strong> fixes some of the standard model's bad habits (round-jet anomaly,
      rotation) and is my default upgrade for free jets, mixing tanks, and swirling internal flows at industrial scale.</p>
      <p><strong>k-&omega; SST</strong> is the default recommendation for external aerodynamics and any flow where
      separation matters. It blends k-&omega; near the wall (accurate in the boundary layer, no wall-function crutch
      needed if y+ &asymp; 1) with k-&epsilon; in the free stream (insensitive to inlet turbulence values). If I had
      to pick one model for a client who refuses to discuss the subject further, it would be SST.</p>

      <h2>When RANS is not enough</h2>
      <p>RANS gives you the <em>time-averaged</em> flow. If the unsteadiness itself is the answer — vortex shedding
      loads, aeroacoustics, large-scale mixing structures, combustion instabilities — averaging destroys the very
      thing you are trying to compute. That is when you step up:</p>
      <ul>
        <li><strong>URANS</strong>: transient RANS. Captures large, slow unsteadiness (e.g., von K&aacute;rm&aacute;n
        shedding behind a bluff body) at modest cost. It still filters out the turbulent spectrum.</li>
        <li><strong>LES</strong>: resolves the large eddies directly and models only the smallest scales. Excellent
        for mixing, acoustics, and massively separated flows — but the mesh and time-step requirements are brutal,
        typically 10&ndash;100&times; the cost of RANS, and it needs genuinely 3D domains and long averaging times.</li>
        <li><strong>DES / hybrid models</strong>: a pragmatic compromise — RANS in the boundary layers, LES in the
        separated wake. Good for bluff bodies at high Reynolds numbers when full LES is unaffordable.</li>
      </ul>

      <h2>Free-surface and hydraulics work</h2>
      <p>In my FLOW-3D HYDRO projects (spillways, fountains, intakes), the free surface usually dominates the physics
      and the turbulence model plays a supporting role. RNG k-&epsilon; or k-&omega; variants are the common choices;
      what matters more is mesh resolution at the interface and honest boundary conditions. Do not spend your budget
      on LES if your inflow discharge is only known to &plusmn;10%.</p>

      <h2>A practical decision list</h2>
      <ul>
        <li>Attached internal flow, pressure drop → <strong>realizable k-&epsilon;</strong> with wall functions.</li>
        <li>External flow, separation, lift/drag → <strong>k-&omega; SST</strong>, y+ &asymp; 1 mesh.</li>
        <li>Bluff-body shedding, transient loads → <strong>URANS (SST)</strong> first, <strong>DES</strong> if the wake matters.</li>
        <li>Mixing quality, acoustics, LES-worthy budget → <strong>LES</strong>, with mesh study and long statistics.</li>
        <li>Free-surface hydraulics → <strong>RNG k-&epsilon;</strong> / SST; invest in interface resolution instead.</li>
      </ul>

      <h2>Whatever you pick — verify it</h2>
      <p>Run a mesh independence study, check y+ against what the model expects, and validate against anything you
      can get: an experiment, a correlation, a textbook case. A validated k-&epsilon; result beats an unvalidated
      LES every single time — and it costs a fraction of the CPU hours.</p>

      <p><em>Need help selecting or validating a model for your specific case? Reach me on WhatsApp — the button
      is at the top of the page.</em></p>
    `,
  },
];
