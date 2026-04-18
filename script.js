const tabButtons = Array.from(document.querySelectorAll(".tab-button"));
const tabPanels = Array.from(document.querySelectorAll(".tab-panel"));
const navButtons = Array.from(document.querySelectorAll("[data-open-tab]"));
const tiltElements = Array.from(document.querySelectorAll("[data-tilt]"));
const reducedMotionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
const tabsSection = document.getElementById("profile-tabs");
const playsList = document.getElementById("plays-list");
const unassignedSourceList = document.getElementById("unassigned-source-list");
const unassignedSourcesCard = document.getElementById("unassigned-sources");
const glitterLayer = document.createElement("div");
const quoteLayer = document.createElement("div");
const cloudLayer = document.createElement("div");

const publicationsData = [
  {
    title: "Methods to Identify Time of Emergence",
    authors:
      "Borowiak, A., King, A., Brown, J., Hawkins, E., Min, S., Maher, N., Sillmann, J., Harrington, L., Joshi, M., Shaw, J., Frame, D., Liu, J.",
    citation: "Nature Reviews Earth and Environment (in review)",
    abstract:
      "A technical review comparing existing methods used to detect the time of emergence of climate change signals from natural variability. The paper synthesises the strengths and limitations of current approaches and offers guidance for future research. (Lead-author review article — abstract to be updated when published.)",
    links: [],
    images: [],
  },
  {
    title: "Revised estimates of temperature changes under net zero CO\u2082 emissions",
    authors: "Borowiak, A., King, A. D., Brown, J. R., & Ziehn, T.",
    citation: "npj Climate and Atmospheric Science, 8(1), 1\u20135 (2025)",
    abstract:
      "It is critical that climate changes beyond net zero are well understood to inform policymaking. Here we present a new estimate of post-abrupt net zero CO\u2082 temperature changes using a method that filters for variability on multiple timescales. Our findings indicate that 50 years after abrupt emission cessation, the multi-model median temperature change is \u22120.19\u00a0\u00b0C, with a range spanning from \u22120.44\u00a0\u00b0C to 0.04\u00a0\u00b0C, which is cooler than previous estimates.",
    links: ["https://doi.org/10.1038/s41612-025-01148-z"],
    images: [
      { src: "images/alex_borowiak_revised_01.webp", caption: "Revised post-net-zero temperature change estimates" },
      { src: "images/zecmip_revised_estime_01.webp", caption: "ZECMIP multi-model response" },
    ],
  },
  {
    title: "Climate Stabilisation Under Net Zero CO\u2082 Emissions",
    authors: "Borowiak, A., King, A. D., Brown, J. R., Jones, C. D., & Grose, M.",
    citation: "Earth's Future, 13(3), e2024EF005678 (2025)",
    abstract:
      "Under the Paris Agreement, signatories aim to limit the global mean temperature increase to well below 2\u00b0C above pre-industrial levels. To achieve this, many countries have made net zero greenhouse gas emissions targets, with the aim of halting global warming and stabilizing the climate. Here, we analyze the stability of global and local temperatures in an ensemble of simulations from the Zero Emissions Commitment Model Intercomparison Project, where CO\u2082 emissions are abruptly ceased. Our findings show that at both the global and local level, stabilization does not occur immediately after net zero CO\u2082 emissions. The multi-model median (mean) global average temperature stabilizes after approximately 90 (124) years, with an inter-model range of 64\u2013330 years. However, for some models, this may underestimate the actual time to become stable, as this is the end of the simulation. Seven models exhibited cooling post-emission cessation, with two of the models warming then after the initial cooling. One model gradually warmed through the entire simulation, while another had alternating cooling and warming. At the local level, responses varied significantly, with many models simulating the reversal of trends in some areas. Changes at the local level, at many locations, continue beyond stabilization of global temperature and are not stable by the end of the simulations.",
    links: ["https://doi.org/10.1029/2024EF005678"],
    images: [],
  },
  {
    title: "Projected Global Temperature Changes After Net Zero Are Small But Significant",
    authors:
      "Borowiak, A., King, A. D., Brown, J. R., Jones, C. D., Ziehn, T., Meinshausen, M., & Cassidy, L.",
    citation: "Geophysical Research Letters, 51(8), e2024GL108654 (2024)",
    abstract:
      "As more countries make net zero greenhouse gas emissions pledges, it is crucial to understand the effects on global climate after achieving net zero emissions. The climate has been found to continue to evolve even after the abrupt cessation of CO\u2082 emissions, with some models simulating a small warming and others simulating a small cooling. In this study, we analyze if the temperature and precipitation changes post abrupt cessation of CO\u2082 emissions are significantly different compared to natural climate variations. We find that the temperature changes are outside of natural variability for most models, whilst the precipitation changes are mostly non-significant. We also demonstrate that post-net zero temperature changes have implications for the remaining carbon budget. The possibility of further global warming post-net zero adds to the evidence supporting more rapid emissions reductions in the near-term.",
    links: ["https://doi.org/10.1029/2024GL108654"],
    images: [],
  },
  {
    title: "The Link Between the Madden\u2013Julian Oscillation and Rainfall Trends in Northwest Australia",
    authors: "Borowiak, A., King, A., & Lane, T.",
    citation: "Geophysical Research Letters, 50(8), e2022GL101799 (2023)",
    abstract:
      "Rainfall during the monsoon in northwest Australia has increased since the 1950s. Previous studies have explored possible causes of the rainfall increase; however, the trend has not been fully explained. Understanding the cause of this trend is important for interpreting climate projections and local water-sensitive services. We explore the role of the Madden\u2013Julian Oscillation (MJO) in explaining the rainfall increase. The MJO, since 1974, has had a longer duration in phases associated with enhanced rainfall in northwest Australia (Phases 5 and 6) during the monsoon. We show that the rainfall trend in northwest Australia is identified only during MJO phases associated with enhanced rainfall, with a change in the daily rainfall distribution in these MJO phases. The increasing occurrence of these MJO phases explains most of the rainfall increase, as opposed to an increase in daily rainfall independent of the MJO, albeit with some sensitivity to MJO definition.",
    links: ["https://doi.org/10.1029/2022GL101799"],
    images: [
      { src: "images/mjo_01.jpg", caption: "MJO and NW Australia rainfall" },
      { src: "images/mjo_02.jpg", caption: "MJO and NW Australia rainfall" },
      { src: "images/mjo_03.jpg", caption: "MJO and NW Australia rainfall" },
    ],
  },
];

const coAuthorPublications = [
  {
    title:
      "Detectability of post-net zero climate changes and the effects of delay in emissions cessation",
    authors:
      "King, A. D., Alastru\u00e9 de Asenjo, E., Maycock, A. C., Ziehn, T., Borowiak, A. R., Clark, S., & Maher, N.",
    citation: "Earth's Future, 13(12), e2025EF006918 (2025)",
    link: "https://doi.org/10.1029/2025EF006918",
  },
  {
    title: "Historical trends of seasonal droughts in Australia",
    authors:
      "Grant, M. O., Ukkola, A. M., Vogel, E., Hobeichi, S., Pitman, A. J., Borowiak, A. R., & Fowler, K.",
    citation: "EGUsphere, 1\u201329 (2025)",
    link: "https://doi.org/10.5194/egusphere-2024-4024",
  },
  {
    title: "Emergence of multivariate climate change signals",
    authors: "King, A., Harrington, L., Hawkins, E., Paik, S., Lieber, R., Min, S.-K., & Borowiak, A.",
    citation: "Environmental Research Letters, 19 (2024)",
    link: "https://doi.org/10.1088/1748-9326/ad677f",
  },
  {
    title: "A Multiscale Evaluation of the Wet 2022 in Eastern Australia",
    authors:
      "Reid, K., Barnes, M., Gillett, Z., Parker, T., Udy, D., Ayat, H., Boschat, G., Bowden, A., Grosfeld, N., King, A., Richardson, D., Shao, Y., Teckentrup, L., Trewin, B., Hope, P., Zhou, L., Borowiak, A., Holgate, C., & Isphording, R.",
    citation: "Journal of Climate, 38 (2024)",
    link: "https://doi.org/10.1175/JCLI-D-24-0224.1",
  },
  {
    title: "Evolution of heat extremes under net-zero CO\u2082 emissions",
    authors: "Cassidy, L., King, A., Brown, J., Ziehn, T., & Borowiak, A.",
    citation: "ESS Open Archive (2024)",
    link: "https://doi.org/10.22541/essoar.172900701.19344141/v1",
  },
  {
    title: "Climate change emergence over people's lifetimes",
    authors: "King, A. D., Douglas, H., Harrington, L. J., Hawkins, E., & Borowiak, A. R.",
    citation: "Environmental Research: Climate, 2, 041002 (2023)",
    link: "https://doi.org/10.1088/2752-5295/aceff2",
  },
  {
    title:
      "Transient and quasi-equilibrium climate states at 1.5\u00b0C and 2\u00b0C global warming",
    authors:
      "King, A. D., Borowiak, A. R., Brown, J. R., Frame, D. J., Harrington, L. J., Min, S.-K., Pendergrass, A., Rugenstein, M., Sniderman, J. M. K., & Stone, D. A.",
    citation: "Earth's Future, 9, e2021EF002274 (2021)",
    link: "https://doi.org/10.1029/2021EF002274",
  },
];

const floatingQuotes = [
  {
    text: "How and when can we detect a changing climate?",
    source: "Time of Emergence",
  },
  {
    text: "Post-net zero temperature changes are small but significant.",
    source: "Borowiak et al. 2024",
  },
  {
    text: "What does climate stabilisation actually look like?",
    source: "Net Zero",
  },
  {
    text: "The MJO drives rainfall trends across northwest Australia.",
    source: "Borowiak et al. 2023",
  },
  {
    text: "Detection emerges from the noise.",
    source: "Detection science",
  },
];

const quotePositions = [
  "quote-box--north-left",
  "quote-box--north-right",
  "quote-box--mid-left",
  "quote-box--mid-right",
  "quote-box--south-left",
  "quote-box--south-right",
];
const activeQuotePositions = new Set();
let quoteCycleId = null;
let lastQuoteIndex = -1;

glitterLayer.className = "glitter-layer";
quoteLayer.className = "quote-layer";
cloudLayer.className = "cloud-layer";
document.body.append(glitterLayer, quoteLayer, cloudLayer);

function createExternalLink(href, text, className) {
  const link = document.createElement("a");

  link.className = className;
  link.href = href;
  link.target = "_blank";
  link.rel = "noreferrer noopener";
  link.textContent = text;

  return link;
}

function createEmptyState(message) {
  const empty = document.createElement("p");

  empty.className = "play-empty";
  empty.textContent = message || "Not yet available.";

  return empty;
}

function createField(title, classNames = []) {
  const field = document.createElement("section");
  const heading = document.createElement("h4");

  field.className = "play-field";
  classNames.forEach((className) => field.classList.add(className));

  heading.className = "play-field__title";
  heading.textContent = title;

  field.append(heading);

  return field;
}

function buildAbstract(text) {
  const wrapper = document.createElement("div");
  wrapper.className = "play-paragraphs";

  const paragraph = document.createElement("p");
  paragraph.className = "play-copy";
  paragraph.textContent = text;
  wrapper.append(paragraph);

  return wrapper;
}

function buildPlainText(text) {
  const paragraph = document.createElement("p");
  paragraph.className = "play-copy";
  paragraph.textContent = text;
  return paragraph;
}

function buildLinkEntries(links) {
  if (!links.length) {
    return createEmptyState("No external link supplied.");
  }

  const list = document.createElement("ul");

  list.className = "play-link-list";

  links.forEach((linkHref) => {
    const item = document.createElement("li");

    item.append(createExternalLink(linkHref, linkHref, "play-link"));
    list.append(item);
  });

  return list;
}

function buildFigures(images) {
  const wrapper = document.createElement("div");
  const scroller = document.createElement("div");

  wrapper.className = "play-media";
  scroller.className = "play-image-scroll";
  wrapper.append(scroller);

  if (Array.isArray(images) && images.length) {
    scroller.setAttribute("aria-label", "Figures from the paper");

    images.forEach((image) => {
      const figure = document.createElement("figure");
      const img = document.createElement("img");

      figure.className = "play-image-figure";
      img.className = "play-image";
      img.src = image.src;
      img.alt = image.caption || "";
      img.loading = "lazy";
      figure.append(img);

      if (image.caption) {
        const caption = document.createElement("figcaption");
        caption.className = "play-image-caption";
        caption.textContent = image.caption;
        figure.append(caption);
      }

      scroller.append(figure);
    });

    return wrapper;
  }

  scroller.setAttribute("aria-label", "Figure placeholder");

  const placeholder = document.createElement("div");
  const title = document.createElement("span");
  const meta = document.createElement("strong");

  placeholder.className = "play-image-placeholder";
  title.className = "play-image-placeholder__label";
  meta.className = "play-image-placeholder__meta";

  title.textContent = "Figure placeholder";
  meta.textContent = "Add a key figure";

  placeholder.append(title, meta);
  scroller.append(placeholder);

  return wrapper;
}

function renderPublicationEntry(publication, index) {
  const article = document.createElement("article");
  const header = document.createElement("div");
  const titleGroup = document.createElement("div");
  const title = document.createElement("h3");
  const indexTag = document.createElement("span");
  const media = buildFigures(publication.images);
  const toggleButton = document.createElement("button");
  const details = document.createElement("div");
  const grid = document.createElement("div");
  const abstractField = createField("Abstract", ["play-field--span"]);
  const authorsField = createField("Authors", ["play-field--span"]);
  const citationField = createField("Citation");
  const linksField = createField("Links");
  const detailsId = `publication-details-${index + 1}`;

  article.className = "play-entry";

  header.className = "play-entry__header";
  titleGroup.className = "play-entry__title-group";
  title.textContent = publication.title;
  indexTag.className = "play-entry__index";
  indexTag.textContent = String(index + 1).padStart(2, "0");
  toggleButton.className = "play-entry__toggle";
  toggleButton.type = "button";
  toggleButton.textContent = "Expand";
  toggleButton.setAttribute("aria-expanded", "false");
  toggleButton.setAttribute("aria-controls", detailsId);

  titleGroup.append(title, indexTag);
  header.append(titleGroup);

  details.className = "play-entry__details";
  details.id = detailsId;
  details.hidden = true;
  grid.className = "play-entry__grid";

  abstractField.append(buildAbstract(publication.abstract));
  authorsField.append(buildPlainText(publication.authors));
  citationField.append(buildPlainText(publication.citation));
  linksField.append(buildLinkEntries(publication.links));

  grid.append(abstractField, authorsField, citationField, linksField);
  details.append(grid);
  article.append(header, media, toggleButton, details);

  toggleButton.addEventListener("click", () => {
    const isExpanded = toggleButton.getAttribute("aria-expanded") === "true";
    const nextExpanded = !isExpanded;

    toggleButton.setAttribute("aria-expanded", String(nextExpanded));
    toggleButton.textContent = nextExpanded ? "Close" : "Expand";
    article.classList.toggle("is-expanded", nextExpanded);
    details.hidden = !nextExpanded;
  });

  return article;
}

function renderPublications() {
  if (!playsList) {
    return;
  }

  publicationsData.forEach((publication, index) => {
    playsList.append(renderPublicationEntry(publication, index));
  });
}

function renderCoAuthorPublications() {
  if (!unassignedSourcesCard || !unassignedSourceList) {
    return;
  }

  if (!coAuthorPublications.length) {
    unassignedSourcesCard.hidden = true;
    return;
  }

  coAuthorPublications.forEach((entry) => {
    const item = document.createElement("li");
    item.className = "play-link-list__item";

    const titleEl = document.createElement("strong");
    titleEl.textContent = entry.title;
    titleEl.style.display = "block";
    titleEl.style.color = "var(--ink)";
    titleEl.style.fontFamily = '"Fraunces", Georgia, serif';
    titleEl.style.fontSize = "1rem";
    titleEl.style.lineHeight = "1.25";
    item.append(titleEl);

    const meta = document.createElement("p");
    meta.className = "play-link-note";
    meta.textContent = `${entry.authors} \u2014 ${entry.citation}`;
    item.append(meta);

    if (entry.link) {
      item.append(createExternalLink(entry.link, entry.link, "play-link"));
    }

    unassignedSourceList.append(item);
  });
}

renderPublications();
renderCoAuthorPublications();

function activateTab(targetId) {
  tabButtons.forEach((button) => {
    const isTarget = button.dataset.tabTarget === targetId;
    button.classList.toggle("is-active", isTarget);
    button.setAttribute("aria-selected", String(isTarget));
    button.tabIndex = isTarget ? 0 : -1;
  });

  navButtons.forEach((button) => {
    button.classList.toggle("is-active", button.dataset.openTab === targetId);
  });

  tabPanels.forEach((panel) => {
    const isTarget = panel.id === targetId;
    panel.classList.toggle("is-active", isTarget);
    panel.hidden = !isTarget;
  });
}

tabButtons.forEach((button, index) => {
  button.addEventListener("click", () => {
    activateTab(button.dataset.tabTarget);
  });

  button.addEventListener("keydown", (event) => {
    const arrowKeys = ["ArrowRight", "ArrowLeft", "Home", "End"];

    if (!arrowKeys.includes(event.key)) {
      return;
    }

    event.preventDefault();

    let nextIndex = index;

    if (event.key === "ArrowRight") {
      nextIndex = (index + 1) % tabButtons.length;
    }

    if (event.key === "ArrowLeft") {
      nextIndex = (index - 1 + tabButtons.length) % tabButtons.length;
    }

    if (event.key === "Home") {
      nextIndex = 0;
    }

    if (event.key === "End") {
      nextIndex = tabButtons.length - 1;
    }

    const nextButton = tabButtons[nextIndex];
    activateTab(nextButton.dataset.tabTarget);
    nextButton.focus();
  });
});

navButtons.forEach((button) => {
  button.addEventListener("click", () => {
    activateTab(button.dataset.openTab);
    tabsSection.scrollIntoView({ behavior: reducedMotionQuery.matches ? "auto" : "smooth", block: "start" });
  });
});

function updateSpotlight(event) {
  document.documentElement.style.setProperty("--pointer-x", `${event.clientX}px`);
  document.documentElement.style.setProperty("--pointer-y", `${event.clientY}px`);
}

function resetTilt(element) {
  element.style.setProperty("--tilt-rotate-x", "0deg");
  element.style.setProperty("--tilt-rotate-y", "0deg");
  element.style.setProperty("--tilt-lift", "0px");
  element.style.setProperty("--tilt-spot-x", "50%");
  element.style.setProperty("--tilt-spot-y", "50%");
}

function handleTilt(event) {
  const element = event.currentTarget;
  const rect = element.getBoundingClientRect();
  const percentX = ((event.clientX - rect.left) / rect.width) * 100;
  const percentY = ((event.clientY - rect.top) / rect.height) * 100;
  const intensity = element.classList.contains("project-card") ? 8 : 5;
  const lift = element.classList.contains("project-card") ? -10 : -6;
  const rotateY = ((percentX - 50) / 50) * intensity;
  const rotateX = ((50 - percentY) / 50) * intensity;

  element.style.setProperty("--tilt-rotate-x", `${rotateX.toFixed(2)}deg`);
  element.style.setProperty("--tilt-rotate-y", `${rotateY.toFixed(2)}deg`);
  element.style.setProperty("--tilt-lift", `${lift}px`);
  element.style.setProperty("--tilt-spot-x", `${percentX.toFixed(2)}%`);
  element.style.setProperty("--tilt-spot-y", `${percentY.toFixed(2)}%`);
}

function spawnGlitterBurst(event) {
  if (event.button !== 0) {
    return;
  }

  const burst = document.createElement("div");
  const particleCount = 90;

  burst.className = "glitter-burst";
  burst.style.left = `${event.clientX}px`;
  burst.style.top = `${event.clientY}px`;

  for (let index = 0; index < particleCount; index += 1) {
    const particle = document.createElement("span");
    const angle = (Math.PI * 2 * index) / particleCount + ((Math.random() - 0.5) * 0.35);
    const distance = 30 + Math.random() * 72;
    const driftX = Math.cos(angle) * distance;
    const driftY = Math.sin(angle) * distance;
    const size = 4 + Math.random() * 10;
    const rotation = -120 + Math.random() * 240;
    const delay = Math.random() * 120;
    const duration = 620 + Math.random() * 420;
    const sparkleType = Math.random() > 0.45 ? "glitter-particle--spark" : "glitter-particle--dust";

    particle.className = `glitter-particle ${sparkleType}`;
    particle.style.setProperty("--glitter-dx", `${driftX.toFixed(2)}px`);
    particle.style.setProperty("--glitter-dy", `${driftY.toFixed(2)}px`);
    particle.style.setProperty("--glitter-size", `${size.toFixed(2)}px`);
    particle.style.setProperty("--glitter-rotate", `${rotation.toFixed(2)}deg`);
    particle.style.setProperty("--glitter-delay", `${delay.toFixed(0)}ms`);
    particle.style.setProperty("--glitter-duration", `${duration.toFixed(0)}ms`);

    burst.append(particle);
  }

  const glow = document.createElement("span");
  glow.className = "glitter-flash";
  burst.append(glow);
  glitterLayer.append(burst);

  window.setTimeout(() => {
    burst.remove();
  }, 1200);
}

function spawnCloudBurst(event) {
  if (event.button !== undefined && event.button !== 0) {
    return;
  }

  const burst = document.createElement("div");
  burst.className = "cloud-burst";
  burst.style.left = `${event.clientX}px`;
  burst.style.top = `${event.clientY}px`;

  const cloudCount = 4 + Math.floor(Math.random() * 2);
  const travelY = -(event.clientY + 160);
  const baseDuration = 2600 + event.clientY * 3;
  const longestLifetime = baseDuration + cloudCount * 140 + 900;

  const shapes = ["cumulus", "stacked", "stretched", "puff"];

  for (let index = 0; index < cloudCount; index += 1) {
    const cloud = document.createElement("span");
    const body = document.createElement("span");
    const driftX = (Math.random() - 0.5) * 160;
    const scale = 0.55 + Math.random() * 0.8;
    const lightness = 78 + Math.random() * 22;
    const delay = index * 120 + Math.random() * 90;
    const duration = baseDuration + Math.random() * 700;
    const hasLightning = Math.random() < 0.3;
    const shape = shapes[Math.floor(Math.random() * shapes.length)];

    cloud.className = `cloud-particle cloud-particle--${shape}`;
    body.className = "cloud-particle__body";

    cloud.style.setProperty("--cloud-dx", `${driftX.toFixed(1)}px`);
    cloud.style.setProperty("--cloud-dy", `${travelY.toFixed(1)}px`);
    cloud.style.setProperty("--cloud-scale", scale.toFixed(2));
    cloud.style.setProperty("--cloud-delay", `${delay.toFixed(0)}ms`);
    cloud.style.setProperty("--cloud-duration", `${duration.toFixed(0)}ms`);
    cloud.style.setProperty("--cloud-color", `hsl(210, 14%, ${lightness.toFixed(0)}%)`);

    cloud.append(body);

    if (hasLightning) {
      const bolt = document.createElement("span");
      bolt.className = "cloud-particle__bolt";
      bolt.style.setProperty("--bolt-delay", `${(Math.random() * 400).toFixed(0)}ms`);
      cloud.append(bolt);
    }

    burst.append(cloud);
  }

  cloudLayer.append(burst);

  window.setTimeout(() => {
    burst.remove();
  }, longestLifetime);
}

function pickFloatingQuote() {
  let nextIndex = Math.floor(Math.random() * floatingQuotes.length);

  if (floatingQuotes.length > 1 && nextIndex === lastQuoteIndex) {
    nextIndex = (nextIndex + 1 + Math.floor(Math.random() * (floatingQuotes.length - 1))) % floatingQuotes.length;
  }

  lastQuoteIndex = nextIndex;
  return floatingQuotes[nextIndex];
}

function pickQuotePosition() {
  const availablePositions = quotePositions.filter((position) => !activeQuotePositions.has(position));

  if (availablePositions.length === 0) {
    return null;
  }

  return availablePositions[Math.floor(Math.random() * availablePositions.length)];
}

function typeQuoteText(element, text, onComplete) {
  let index = 0;
  const typingTimer = window.setInterval(() => {
    index += 1;
    element.textContent = text.slice(0, index);

    if (index >= text.length) {
      window.clearInterval(typingTimer);
      onComplete();
    }
  }, 34);

  return typingTimer;
}

function spawnFloatingQuote() {
  if (document.hidden || window.innerWidth < 1080 || quoteLayer.childElementCount >= 2) {
    return;
  }

  const quote = pickFloatingQuote();
  const positionClass = pickQuotePosition();

  if (!positionClass) {
    return;
  }

  const quoteBox = document.createElement("aside");
  const quoteText = document.createElement("p");
  const quoteSource = document.createElement("span");
  let typingTimer = null;

  activeQuotePositions.add(positionClass);

  quoteBox.className = `quote-box quote-box--typing ${positionClass}`;
  quoteBox.setAttribute("aria-hidden", "true");

  quoteText.className = "quote-box__text";
  quoteSource.className = "quote-box__source";
  quoteSource.textContent = quote.source;

  quoteBox.append(quoteText, quoteSource);
  quoteLayer.append(quoteBox);

  requestAnimationFrame(() => {
    quoteBox.classList.add("is-visible");
  });

  typingTimer = typeQuoteText(quoteText, quote.text, () => {
    quoteBox.classList.remove("quote-box--typing");
    quoteBox.classList.add("quote-box--typed");
  });

  window.setTimeout(() => {
    window.clearInterval(typingTimer);
    quoteBox.classList.add("is-leaving");
  }, 5000);

  window.setTimeout(() => {
    activeQuotePositions.delete(positionClass);
    quoteBox.remove();
  }, 5080);
}

function startFloatingQuotes() {
  if (quoteCycleId || reducedMotionQuery.matches) {
    return;
  }

  window.setTimeout(spawnFloatingQuote, 500);
  quoteCycleId = window.setInterval(spawnFloatingQuote, 5000);
}

if (!reducedMotionQuery.matches) {
  document.addEventListener("pointermove", updateSpotlight, { passive: true });
  document.addEventListener("pointerdown", spawnCloudBurst);

  tiltElements.forEach((element) => {
    element.addEventListener("pointermove", handleTilt);
    element.addEventListener("pointerleave", () => resetTilt(element));
    element.addEventListener("blur", () => resetTilt(element));
  });
}
