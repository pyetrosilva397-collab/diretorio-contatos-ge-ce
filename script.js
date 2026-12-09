
const contacts = [
  {category:"Mestres Conselheiros Estaduais (MCEs)",name:"Salomão Freitas Torres de Melo",role:"Mestre Conselheiro Estadual",phone:"(88) 8127-1269",ddd:"88",number:"81271269"},
  {category:"Mestres Conselheiros Estaduais (MCEs)",name:"Enzo Hariel Ferreira Gaspar",role:"Mestre Conselheiro Estadual Adjunto",phone:"(88) 9799-7491",ddd:"88",number:"97997491"},

  {category:"Secretário Geral",name:"Erick de Oliveira Moura",phone:"(88) 9708-0342",ddd:"88",number:"97080342"},

  {category:"Secretários de Projetos",name:"Davi Alves Moreira",phone:"(88) 9718-5427",ddd:"88",number:"97185427"},
  {category:"Secretários de Projetos",name:"João Manoel Viana Vasconcelos",phone:"(88) 8149-5593",ddd:"88",number:"81495593"},

  {category:"Secretários de Ritualística",name:"Iuly Kaik Carvalho de Oliveira",phone:"(88) 92158-1232",ddd:"88",number:"921581232"},
  {category:"Secretários de Ritualística",name:"José Enzo Soares Rosa de Carvalho",phone:"(88) 8169-6218",ddd:"88",number:"81696218"},

  {category:"Secretários de Organizações Afiliadas",name:"Gabriel Leite Medeiros",phone:"(88) 8185-0656",ddd:"88",number:"81850656"},
  {category:"Secretários de Organizações Afiliadas",name:"Pedro Cauã Mota Sales",phone:"(85) 9634-5334",ddd:"85",number:"96345334"},

  {category:"Secretários de Ação Social",name:"Ayslan de Araújo Ferreira",phone:"(88) 9279-8770",ddd:"88",number:"92798770"},
  {category:"Secretários de Ação Social",name:"João Felipe Freitas Melo",phone:"(88) 9694-4516",ddd:"88",number:"96944516"},

  {category:"Secretários de Comunicação e Marketing",name:"Erick Sousa das Virgens",phone:"(88) 8848-0652",ddd:"88",number:"88480652"},
  {category:"Secretários de Comunicação e Marketing",name:"Ibrahim de Matos Souza",phone:"(88) 9714-8948",ddd:"88",number:"97148948"},
  {category:"Secretários de Comunicação e Marketing",name:"João Pedro Ferreira Dias",phone:"(88) 8882-5809",ddd:"88",number:"88825809"},
  {category:"Secretários de Comunicação e Marketing",name:"Wallace de Araújo Lima",phone:"(88) 8178-8667",ddd:"88",number:"81788667"},

  {category:"Coordenadores da ADM de Ouro",name:"José Jocélio da Silva Oliveira",phone:"(88) 9236-6150",ddd:"88",number:"92366150"},
  {category:"Coordenadores da ADM de Ouro",name:"Mario Henrique da Silva Araújo",phone:"(88) 9688-0108",ddd:"88",number:"96880108"},

  {category:"Coordenadores dos CREs",name:"Antônio Carlos da Silva Prudente",phone:"(88) 8227-2644",ddd:"88",number:"82272644"},
  {category:"Coordenadores dos CREs",name:"Kauã da Silva Moreira de Moura",phone:"(88) 9996-7353",ddd:"88",number:"99967353"},

  {category:"Assessores das Campanhas Nacionais",name:"Gabriel Silva Oliveira",phone:"(88) 9660-2319",ddd:"88",number:"96602319"},
  {category:"Assessores das Campanhas Nacionais",name:"Kalil Gonçalves Figueirôa",phone:"(88) 9645-0751",ddd:"88",number:"96450751"},

  {category:"Mestres Conselheiros Regionais (MCRs)",name:"João Kalleb Luna da Silva",role:"Mestre Conselheiro Regional",phone:"(85) 8124-1385",ddd:"85",number:"81241385"},
  {category:"Mestres Conselheiros Regionais (MCRs)",name:"Tiago Renan Uchôa",role:"Mestre Conselheiro Regional",phone:"(88) 9848-4150",ddd:"88",number:"98484150"},
  {category:"Mestres Conselheiros Regionais (MCRs)",name:"Pyêtro Silva Santana",role:"Mestre Conselheiro Regional da 3ª Região",phone:"(88) 9717-7363",ddd:"88",number:"97177363"},
  {category:"Mestres Conselheiros Regionais (MCRs)",name:"Davi Nikadson Ridla",role:"Mestre Conselheiro Regional",phone:"(88) 8818-2969",ddd:"88",number:"88182969"},
  {category:"Mestres Conselheiros Regionais (MCRs)",name:"Rômulo Eduardo Cardeal Chaves Maia",role:"Mestre Conselheiro Regional",phone:"(88) 9748-2945",ddd:"88",number:"97482945"},
  {category:"Mestres Conselheiros Regionais (MCRs)",name:"Murilo Enzo Rodrigues Pinto",role:"Mestre Conselheiro Regional",phone:"(88) 8843-9347",ddd:"88",number:"88439347"},
  {category:"Mestres Conselheiros Regionais (MCRs)",name:"Ian Oliveira de Lima",role:"Mestre Conselheiro Regional",phone:"(88) 9938-0543",ddd:"88",number:"99380543"}
];

const categories = [
  "Mestres Conselheiros Estaduais (MCEs)",
  "Secretário Geral",
  "Secretários de Projetos",
  "Secretários de Ritualística",
  "Secretários de Organizações Afiliadas",
  "Secretários de Ação Social",
  "Secretários de Comunicação e Marketing",
  "Coordenadores da ADM de Ouro",
  "Coordenadores dos CREs",
  "Assessores das Campanhas Nacionais",
  "Mestres Conselheiros Regionais (MCRs)"
];

const directory = document.getElementById("directory");
const nav = document.getElementById("categoryNav");
const search = document.getElementById("searchInput");
const empty = document.getElementById("emptyState");
const resultsText = document.getElementById("resultsText");
const totalCount = document.getElementById("totalCount");
const clearBtn = document.getElementById("clearBtn");

let activeCategory = "Todas";

const norm = value =>
  String(value)
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase();

const initials = name =>
  name.split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map(word => word[0])
    .join("")
    .toUpperCase();

const escapeHTML = value =>
  String(value).replace(/[&<>"']/g, char => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#039;"
  })[char]);

/* FILTROS DE CATEGORIA */

function buildFilters() {
  const allCategories = ["Todas", ...categories];

  nav.innerHTML = allCategories.map((category, index) => {
    const count = category === "Todas"
      ? contacts.length
      : contacts.filter(person => person.category === category).length;

    return `
      <button
        class="filter-chip ${index === 0 ? "active" : ""}"
        type="button"
        data-category="${escapeHTML(category)}"
        aria-pressed="${index === 0}"
      >
        <span>${category === "Todas" ? "Todas as áreas" : escapeHTML(category)}</span>
        <small>${count}</small>
      </button>
    `;
  }).join("");
}

/* CARTÃO INDIVIDUAL */

function card(person) {
  const wa = `https://wa.me/55${person.ddd}${person.number}?text=${encodeURIComponent("Olá, tudo bem?")}`;
  const tel = `tel:+55${person.ddd}${person.number}`;

  // Se não houver cargo individual, utiliza a categoria do contato.
  const role = person.role || person.category;

  return `
    <article class="contact-card">

      <div class="avatar" aria-hidden="true">
        ${escapeHTML(initials(person.name))}
      </div>

      <div class="person">
        <strong>${escapeHTML(person.name)}</strong>

        <span class="person-role">
          ${escapeHTML(role)}
        </span>

        <span class="person-phone">
          ${escapeHTML(person.phone)}
        </span>
      </div>

      <div class="actions">

        <a
          class="action whatsapp"
          href="${wa}"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Conversar com ${escapeHTML(person.name)} pelo WhatsApp"
          title="Conversar pelo WhatsApp"
        >
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M20.5 11.8a8.5 8.5 0 0 1-12.6 7.4L3 20l.9-4.7a8.5 8.5 0 1 1 16.6-3.5Z"/>
            <path d="M8.7 8.2c.3-.6.6-.6.9-.6h.4c.2 0 .4.1.5.4l.7 1.6c.1.2.1.4 0 .6l-.5.7c-.1.2-.2.3 0 .6.3.5 1 1.4 2.1 1.9.3.2.5.2.7-.1l.7-.8c.2-.2.4-.2.6-.1l1.5.7c.2.1.4.2.4.4 0 .3-.2 1.1-.7 1.5-.5.4-1 .6-1.7.5-.7-.1-1.6-.4-2.8-1.1-1.5-.9-2.5-2.2-2.8-2.6-.3-.4-.8-1.1-.8-2.1 0-.9.5-1.4.8-1.6Z"/>
          </svg>
        </a>

        <a
          class="action phone"
          href="${tel}"
          aria-label="Ligar para ${escapeHTML(person.name)}"
          title="Ligar"
        >
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M7 3H5a2 2 0 0 0-2 2c0 8.8 7.2 16 16 16a2 2 0 0 0 2-2v-2l-5-2-2 3a14 14 0 0 1-6-6l3-2-2-5Z"/>
          </svg>
        </a>

      </div>
    </article>
  `;
}

/* EXIBIÇÃO DOS CONTATOS */

function render() {
  const term = norm(search.value.trim());

  const filtered = contacts.filter(person => {
    const matchCategory =
      activeCategory === "Todas" ||
      person.category === activeCategory;

    const searchable = norm(
      `${person.name} ${person.category} ${person.role || ""} ${person.phone}`
    );

    return matchCategory && searchable.includes(term);
  });

  directory.innerHTML = categories.map((category, index) => {
    const people = filtered.filter(
      person => person.category === category
    );

    if (!people.length) return "";

    return `
      <section class="category-section">

        <div class="category-heading">

          <span class="number">
            ${String(index + 1).padStart(2, "0")}
          </span>

          <h3>${escapeHTML(category)}</h3>

          <span class="count">
            ${people.length}
            ${people.length === 1 ? "integrante" : "integrantes"}
          </span>

        </div>

        <div class="contact-grid">
          ${people.map(card).join("")}
        </div>

      </section>
    `;
  }).join("");

  empty.hidden = filtered.length > 0;
  directory.hidden = filtered.length === 0;

  totalCount.textContent = filtered.length;

  resultsText.textContent =
    term || activeCategory !== "Todas"
      ? `${filtered.length} ${filtered.length === 1 ? "integrante encontrado" : "integrantes encontrados"}`
      : "Exibindo todos os integrantes";

  nav.querySelectorAll("button").forEach(button => {
    const selected = button.dataset.category === activeCategory;

    button.classList.toggle("active", selected);
    button.setAttribute("aria-pressed", String(selected));
  });
}

/* CLIQUE NOS FILTROS */

nav.addEventListener("click", event => {
  const button = event.target.closest("button[data-category]");

  if (!button) return;

  activeCategory = button.dataset.category;
  render();
});

/* PESQUISA */

search.addEventListener("input", render);

/* LIMPAR PESQUISA */

clearBtn.addEventListener("click", () => {
  search.value = "";
  activeCategory = "Todas";
  render();
  search.focus();
});

/* ATALHOS DE TECLADO */

document.addEventListener("keydown", event => {
  const typing = ["INPUT", "TEXTAREA"].includes(
    document.activeElement.tagName
  );

  if (event.key === "/" && !typing) {
    event.preventDefault();
    search.focus();
  }

  if (event.key === "Escape" && document.activeElement === search) {
    search.value = "";
    render();
    search.blur();
  }
});

/* INICIALIZAÇÃO */

buildFilters();
render();
