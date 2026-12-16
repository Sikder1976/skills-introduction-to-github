const records = [
  {
    title: "Charter of the United Nations",
    year: "1945",
    creator: "United Nations",
    type: "Founding treaty",
    themes: ["institutions", "rights"],
    themeLabels: ["International institutions", "Peace and security"],
    region: "Global",
    description: "The founding treaty establishing the United Nations and setting out its purposes, principles, and institutional framework.",
    sourceName: "United Nations",
    sourceUrl: "https://www.un.org/en/about-us/un-charter/full-text"
  },
  {
    title: "Universal Declaration of Human Rights",
    year: "1948",
    creator: "UN General Assembly",
    type: "Declaration",
    themes: ["rights"],
    themeLabels: ["Human rights", "Civil and political rights"],
    region: "Global",
    description: "A landmark statement of rights and freedoms adopted after the Second World War. It is a declaration, not a treaty.",
    sourceName: "United Nations",
    sourceUrl: "https://www.un.org/en/about-us/universal-declaration-of-human-rights"
  },
  {
    title: "Genocide Convention",
    year: "1948",
    creator: "United Nations",
    type: "International treaty",
    themes: ["rights", "institutions"],
    themeLabels: ["Human rights", "International criminal law"],
    region: "Global",
    description: "Defines genocide in international law and commits states parties to prevent and punish the crime.",
    sourceName: "OHCHR",
    sourceUrl: "https://www.ohchr.org/en/instruments-mechanisms/instruments/convention-prevention-and-punishment-crime-genocide"
  },
  {
    title: "Geneva Conventions",
    year: "1949",
    creator: "Diplomatic Conference, Geneva",
    type: "Humanitarian treaties",
    themes: ["humanitarian", "rights"],
    themeLabels: ["Humanitarian law", "Armed conflict"],
    region: "Global",
    description: "Four conventions that establish protections for wounded and sick forces, prisoners of war, and civilians during war.",
    sourceName: "International Committee of the Red Cross",
    sourceUrl: "https://ihl-databases.icrc.org/en/ihl-treaties/geneva-conventions-1949"
  },
  {
    title: "International Covenant on Civil and Political Rights",
    year: "1966",
    creator: "UN General Assembly",
    type: "International treaty",
    themes: ["rights", "institutions"],
    themeLabels: ["Human rights", "Civil and political rights"],
    region: "Global",
    description: "Sets out treaty obligations concerning civil and political rights, including expression, participation, and fair trial.",
    sourceName: "OHCHR",
    sourceUrl: "https://www.ohchr.org/en/instruments-mechanisms/instruments/international-covenant-civil-and-political-rights"
  },
  {
    title: "Convention on the Elimination of All Forms of Discrimination against Women",
    year: "1979",
    creator: "United Nations",
    type: "International treaty",
    themes: ["rights", "gender"],
    themeLabels: ["Human rights", "Women and gender"],
    region: "Global",
    description: "An international treaty addressing discrimination against women and setting obligations for states parties.",
    sourceName: "OHCHR",
    sourceUrl: "https://www.ohchr.org/en/instruments-mechanisms/instruments/convention-elimination-all-forms-discrimination-against-women"
  },
  {
    title: "Convention on the Rights of the Child",
    year: "1989",
    creator: "United Nations",
    type: "International treaty",
    themes: ["rights", "children"],
    themeLabels: ["Human rights", "Children"],
    region: "Global",
    description: "A comprehensive treaty recognizing children as rights-holders and addressing protection, development, and participation.",
    sourceName: "OHCHR",
    sourceUrl: "https://www.ohchr.org/en/instruments-mechanisms/instruments/convention-rights-child"
  },
  {
    title: "Rome Statute of the International Criminal Court",
    year: "1998",
    creator: "United Nations Diplomatic Conference",
    type: "Founding treaty",
    themes: ["institutions", "humanitarian"],
    themeLabels: ["International criminal law", "Courts"],
    region: "Global",
    description: "The treaty establishing the International Criminal Court and defining its jurisdiction over specified crimes.",
    sourceName: "International Criminal Court",
    sourceUrl: "https://www.icc-cpi.int/sites/default/files/Publications/Rome-Statute.pdf"
  },
  {
    title: "UN Declaration on the Rights of Indigenous Peoples",
    year: "2007",
    creator: "UN General Assembly",
    type: "Declaration",
    themes: ["rights", "indigenous"],
    themeLabels: ["Human rights", "Indigenous peoples"],
    region: "Global",
    description: "A declaration addressing Indigenous peoples’ individual and collective rights, culture, lands, and self-determination.",
    sourceName: "United Nations",
    sourceUrl: "https://www.un.org/development/desa/indigenouspeoples/declaration-on-the-rights-of-indigenous-peoples.html"
  },
  {
    title: "Paris Agreement",
    year: "2015",
    creator: "UN Framework Convention on Climate Change",
    type: "Climate treaty",
    themes: ["climate", "institutions"],
    themeLabels: ["Climate change", "International cooperation"],
    region: "Global",
    description: "An international agreement on climate action, including nationally determined contributions and adaptation.",
    sourceName: "UNFCCC",
    sourceUrl: "https://unfccc.int/process-and-meetings/the-paris-agreement/the-paris-agreement"
  },
  {
    title: "Constitution of the People’s Republic of Bangladesh",
    year: "1972",
    creator: "Constituent Assembly of Bangladesh",
    type: "Constitution",
    themes: ["bangladesh", "democracy", "rights"],
    themeLabels: ["Bangladesh", "Constitutional history", "Fundamental rights"],
    region: "Bangladesh",
    description: "The foundational constitutional text of Bangladesh, adopted on 4 November 1972 and effective from 16 December 1972.",
    sourceName: "Bangladesh Laws",
    sourceUrl: "https://bdlaws.minlaw.gov.bd/act-367.html"
  },
  {
    title: "The 7 March Speech",
    year: "1971",
    creator: "Sheikh Mujibur Rahman",
    type: "Political speech",
    themes: ["bangladesh", "democracy"],
    themeLabels: ["Bangladesh", "Self-determination", "Political speech"],
    region: "Bangladesh",
    description: "A pivotal address delivered in Dhaka during the political crisis preceding Bangladesh’s Liberation War. Consult the recording and compare transcript editions.",
    sourceName: "UNESCO Memory of the World",
    sourceUrl: "https://www.unesco.org/en/memory-world/speech-sheikh-mujibur-rahman-7th-march-1971"
  },
  {
    title: "Declaration of Sentiments",
    year: "1848",
    creator: "Women’s Rights Convention, Seneca Falls",
    type: "Declaration",
    themes: ["rights", "gender", "democracy"],
    themeLabels: ["Women and gender", "Equality", "Political history"],
    region: "United States",
    description: "A foundational US women’s-rights document that adapted the language of political declaration to challenge women’s exclusion.",
    sourceName: "National Park Service",
    sourceUrl: "https://www.nps.gov/wori/learn/historyculture/declaration-of-sentiments.htm"
  }
];

const themeNames = {
  rights: "Human rights",
  humanitarian: "Humanitarian law",
  institutions: "International institutions",
  gender: "Women and gender",
  children: "Children",
  indigenous: "Indigenous peoples",
  climate: "Climate and environment",
  bangladesh: "Bangladesh and South Asia",
  democracy: "Democracy and constitutionalism"
};

const grid = document.querySelector("#record-grid");
const searchInput = document.querySelector("#search-input");
const themeFilter = document.querySelector("#theme-filter");
const count = document.querySelector("#collection-count");
const emptyState = document.querySelector("#empty-state");
const activeFilter = document.querySelector("#active-filter");
const activeFilterLabel = document.querySelector("#active-filter-label");

function makeTag(label) {
  const tag = document.createElement("span");
  tag.className = "record-tag";
  tag.textContent = label;
  return tag;
}

function makeRecordCard(record) {
  const card = document.createElement("article");
  card.className = "record-card";

  const meta = document.createElement("div");
  meta.className = "record-meta";
  const type = document.createElement("span");
  type.className = "record-type";
  type.textContent = record.type;
  const year = document.createElement("span");
  year.textContent = record.year;
  meta.append(type, year);

  const title = document.createElement("h3");
  title.textContent = record.title;
  const creator = document.createElement("p");
  creator.className = "record-creator";
  creator.textContent = record.creator;
  const description = document.createElement("p");
  description.className = "record-description";
  description.textContent = record.description;

  const tags = document.createElement("div");
  tags.className = "record-tags";
  record.themeLabels.forEach((label) => tags.append(makeTag(label)));

  const footer = document.createElement("div");
  footer.className = "record-footer";
  const source = document.createElement("span");
  source.className = "record-location";
  source.textContent = `SOURCE · ${record.sourceName}`;
  const link = document.createElement("a");
  link.className = "record-link";
  link.href = record.sourceUrl;
  link.target = "_blank";
  link.rel = "noopener noreferrer";
  link.textContent = "Open source ↗";
  link.setAttribute("aria-label", `Open ${record.title} at ${record.sourceName} (opens in a new tab)`);
  footer.append(source, link);

  card.append(meta, title, creator, description, tags, footer);
  return card;
}

function getVisibleRecords() {
  const query = searchInput.value.trim().toLocaleLowerCase();
  const selectedTheme = themeFilter.value;

  return records.filter((record) => {
    const searchable = [
      record.title,
      record.creator,
      record.type,
      record.region,
      record.description,
      record.sourceName,
      ...record.themeLabels
    ].join(" ").toLocaleLowerCase();
    const matchesQuery = !query || searchable.includes(query);
    const matchesTheme = selectedTheme === "all" || record.themes.includes(selectedTheme);
    return matchesQuery && matchesTheme;
  });
}

function render() {
  const visibleRecords = getVisibleRecords();
  grid.replaceChildren(...visibleRecords.map(makeRecordCard));
  emptyState.hidden = visibleRecords.length > 0;
  count.textContent = `Showing ${visibleRecords.length} of ${records.length} records`;

  const selectedTheme = themeFilter.value;
  const query = searchInput.value.trim();
  const filterParts = [];
  if (selectedTheme !== "all") filterParts.push(themeNames[selectedTheme]);
  if (query) filterParts.push(`“${query}”`);
  activeFilter.hidden = filterParts.length === 0;
  activeFilterLabel.textContent = filterParts.join(" · ");
}

function setPathway(theme) {
  const pathwayThemes = { rights: "rights", bangladesh: "bangladesh", planet: "climate" };
  themeFilter.value = pathwayThemes[theme];
  searchInput.value = "";
  render();
  document.querySelector("#archive").scrollIntoView({ behavior: "smooth" });
}

searchInput.addEventListener("input", render);
themeFilter.addEventListener("change", render);
document.querySelector("#reset-filters").addEventListener("click", () => {
  searchInput.value = "";
  themeFilter.value = "all";
  render();
  searchInput.focus();
});
document.querySelector("#clear-filter").addEventListener("click", () => {
  searchInput.value = "";
  themeFilter.value = "all";
  render();
});
document.querySelectorAll("[data-pathway]").forEach((button) => {
  button.addEventListener("click", () => setPathway(button.dataset.pathway));
});
document.addEventListener("keydown", (event) => {
  if (event.key === "/" && !["INPUT", "TEXTAREA", "SELECT"].includes(document.activeElement.tagName)) {
    event.preventDefault();
    searchInput.focus();
  }
});

render();
