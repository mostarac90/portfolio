const menuButton = document.querySelector(".menu-button");
const navLinks = document.querySelector(".nav-links");
const languageSelect = document.querySelector("#language-select");

const translations = {
  en: {
    pageTitle: "Jasmin Krhan | Senior .NET Developer",
    metaDescription: "Portfolio of Jasmin Krhan, a senior C#/.NET developer specializing in Azure cloud and full-stack software.",
    navLabel: "Main navigation",
    backToTop: "Jasmin Krhan — back to top",
    menuToggle: "Toggle navigation",
    navAbout: "About",
    navStory: "My story",
    navExperience: "Experience",
    navProjects: "Projects",
    navContact: "Let's talk",
    languageSelectorLabel: "Select language",
    heroRole: "Senior C# / .NET developer · Azure cloud · Full-stack",
    heroTitleFirst: "Engineering reliable systems,",
    heroTitleSecond: "from cloud to AI.",
    heroIntro: "I'm Jasmin, a senior developer with 10+ years of experience building business-critical software, Azure solutions, and AI systems — including RAG applications, agentic workflows, and MCP servers. Based in Mostar, Bosnia and Herzegovina.",
    heroProjects: "Explore my work",
    heroAbout: "More about me",
    heroArtAlt: "Abstract illustration of a mountain trail",
    aboutLabel: "01 / About",
    aboutHeading: "A little about me",
    aboutLead: "I build dependable C#/.NET systems and practical AI experiences — from retrieval-augmented generation (RAG) to agents and MCP servers.",
    aboutBody: "Over 10+ years, I've delivered full-stack systems for enterprise and government clients. More recently, I've built a document-grounded RAG assistant, agentic support-ticket workflows with human approval, and MCP servers that give agents useful tools. I enjoy taking ideas from architecture through to a working product. Outside work, I run ultramarathons and have finished three 100-mile races.",
    summitAlt: "Mountain summit at Visin, 1,842 meters, with a mountain range in the background",
    outsideWork: "Outside work",
    ultraRunning: "Ultrarunning · three 100-mile races finished",
    skillsLabel: "Skills",
    skillAiAgents: "AI Agents",
    skillAgenticWorkflows: "Agentic Workflows",
    skillMcpServers: "MCP Servers",
    languagesLabel: "Languages:",
    languagesList: "Bosnian, English, and Swedish — fluent",
    storyLabel: "02 / My story",
    storyHeading: "From Sweden to Mostar",
    storyBody: "I've spent most of my life in Sweden and later moved to Mostar, Bosnia and Herzegovina.",
    citizenship: "I am an EU citizen.",
    storyImageAlt: "Stari Most bridge spanning the Neretva river in Mostar, Bosnia and Herzegovina",
    experienceLabel: "03 / Experience",
    experienceHeading: "Enterprise software, delivered",
    roleSandvik: "Senior Full-Stack Software Developer",
    placeSandvik: "Sandvik · Contract through Zendev",
    workSandvik: "Delivered and evolved features for a customer-facing web application across the C#/.NET and Angular stack.",
    roleIkea: "Senior Software Developer",
    placeIkea: "Inter IKEA Group · Contract through Zendev",
    workIkea: "Built event-driven integration services with Azure Functions and Service Bus to enable reliable communication between systems.",
    roleConsultant: "Consultant / System Developer",
    workSectra: "Delivered requirements analysis, development, testing, and troubleshooting for cybersecurity and secure-communications products.",
    roleDeveloper: "Software Developer",
    workSiemens: "Owned the architecture and delivery of a system replacing a legacy Excel-based process, including its SQL Server data model, .NET backend, and Angular frontend.",
    roleSystemDeveloper: "System Developer",
    placeTransportstyrelsen: "Transportstyrelsen · Swedish Transport Agency",
    workTransportstyrelsen: "Maintained and developed ASP.NET Core APIs and Blazor applications across multiple production systems, and ran CI/CD automation in Azure DevOps.",
    workGaia: "Built Azure-hosted APIs and data orchestration for BI, and an internal application supporting the vehicle sales workflow.",
    workExsitec: "Developed cloud-hosted compliance systems, REST APIs, and customer integrations using .NET, Angular, and SQL Server.",
    educationDegree: "B.Sc. Computer Science",
    placeUniversity: "Linköping University · Sweden",
    educationDescription: "Studied computer science in Linköping, Sweden.",
    projectsLabel: "04 / Projects",
    projectsHeading: "Selected work",
    viewGithub: "View GitHub",
    knowledgeCopilotAlt: "KnowledgeCopilot ask page, with document upload steps and a question form",
    projectKnowledge: "An AI assistant that answers questions about uploaded PDFs using document search and retrieval-augmented generation.",
    previewGreeting: "Good morning",
    previewReady: "Ready to move?",
    projectElearning: "A course management app where users can sign in, create courses, and browse learning content.",
    projectAgentFlow: "An AI support-ticket investigator that gathers context with MCP tools and pauses for human approval before escalation.",
    tagAgentWorkflows: "Agent workflows",
    contactLabel: "05 / Contact",
    contactHeading: "Have a project in mind?",
    contactEmphasis: "Let's build it together.",
    footerNote: "Built with intention."
  },
  sv: {
    pageTitle: "Jasmin Krhan | Senior .NET-utvecklare",
    metaDescription: "Portfolio för Jasmin Krhan, senior C#/.NET-utvecklare med fokus på Azure och fullstackutveckling.",
    navLabel: "Huvudmeny",
    backToTop: "Jasmin Krhan — tillbaka till toppen",
    menuToggle: "Visa eller dölj navigeringen",
    navAbout: "Om mig",
    navStory: "Min bakgrund",
    navExperience: "Erfarenhet",
    navProjects: "Projekt",
    navContact: "Kontakta mig",
    languageSelectorLabel: "Välj språk",
    heroRole: "Senior C# / .NET-utvecklare · Azure-moln · Fullstack",
    heroTitleFirst: "Bygger tillförlitliga system,",
    heroTitleSecond: "från molnet till AI.",
    heroIntro: "Jag heter Jasmin och är senior utvecklare med över 10 års erfarenhet av att bygga verksamhetskritisk programvara, Azure-lösningar och AI-system — bland annat RAG-applikationer, agentiska arbetsflöden och MCP-servrar. Jag bor i Mostar i Bosnien och Hercegovina.",
    heroProjects: "Se mina projekt",
    heroAbout: "Mer om mig",
    heroArtAlt: "Abstrakt illustration av en bergsstig",
    aboutLabel: "01 / Om mig",
    aboutHeading: "Lite om mig",
    aboutLead: "Jag bygger tillförlitliga C#/.NET-system och praktiska AI-lösningar — från retrieval-augmented generation (RAG) till agenter och MCP-servrar.",
    aboutBody: "Under mer än 10 år har jag levererat fullstacklösningar till företag och myndigheter. På senare tid har jag byggt en dokumentbaserad RAG-assistent, agentiska arbetsflöden för supportärenden med mänskligt godkännande och MCP-servrar som ger agenter användbara verktyg. Jag gillar att ta idéer hela vägen från arkitektur till färdig produkt. På fritiden springer jag ultralopp och har fullföljt tre lopp på 100 miles.",
    summitAlt: "Bergstoppen Visin på 1 842 meter med en bergskedja i bakgrunden",
    outsideWork: "På fritiden",
    ultraRunning: "Ultralöpning · tre genomförda lopp på 100 miles",
    skillsLabel: "Kompetenser",
    skillAiAgents: "AI-agenter",
    skillAgenticWorkflows: "Agentiska arbetsflöden",
    skillMcpServers: "MCP-servrar",
    languagesLabel: "Språk:",
    languagesList: "bosniska, engelska och svenska — flytande",
    storyLabel: "02 / Min bakgrund",
    storyHeading: "Från Sverige till Mostar",
    storyBody: "Jag har bott större delen av mitt liv i Sverige och flyttade senare till Mostar i Bosnien och Hercegovina.",
    citizenship: "Jag är EU-medborgare.",
    storyImageAlt: "Stari Most-bron över floden Neretva i Mostar, Bosnien och Hercegovina",
    experienceLabel: "03 / Erfarenhet",
    experienceHeading: "Verksamhetskritisk programvara",
    roleSandvik: "Senior fullstackutvecklare",
    placeSandvik: "Sandvik · Konsultuppdrag via Zendev",
    workSandvik: "Levererade och vidareutvecklade funktioner i en kundnära webbapplikation med C#/.NET och Angular.",
    roleIkea: "Senior mjukvaruutvecklare",
    placeIkea: "Inter IKEA Group · Konsultuppdrag via Zendev",
    workIkea: "Byggde händelsestyrda integrationstjänster med Azure Functions och Service Bus för tillförlitlig kommunikation mellan system.",
    roleConsultant: "Konsult / systemutvecklare",
    workSectra: "Arbetade med kravanalys, utveckling, testning och felsökning för produkter inom cybersäkerhet och säker kommunikation.",
    roleDeveloper: "Mjukvaruutvecklare",
    workSiemens: "Ansvarade för arkitektur och leverans av ett system som ersatte en äldre Excel-process, inklusive datamodell i SQL Server, .NET-backend och Angular-frontend.",
    roleSystemDeveloper: "Systemutvecklare",
    placeTransportstyrelsen: "Transportstyrelsen · svenska transportmyndigheten",
    workTransportstyrelsen: "Förvaltade och utvecklade ASP.NET Core-API:er och Blazor-applikationer för flera produktionssystem samt automatiserade CI/CD i Azure DevOps.",
    workGaia: "Byggde Azure-hostade API:er och dataflöden för BI samt en intern applikation för bilförsäljningsprocessen.",
    workExsitec: "Utvecklade molnbaserade system för regelefterlevnad, REST-API:er och kundintegrationer med .NET, Angular och SQL Server.",
    educationDegree: "Kandidatexamen i datavetenskap",
    placeUniversity: "Linköpings universitet · Sverige",
    educationDescription: "Studerade datavetenskap vid Linköpings universitet.",
    projectsLabel: "04 / Projekt",
    projectsHeading: "Utvalda projekt",
    viewGithub: "Visa GitHub",
    knowledgeCopilotAlt: "KnowledgeCopilots frågesida med dokumentuppladdning och ett frågeformulär",
    projectKnowledge: "En AI-assistent som besvarar frågor om uppladdade PDF-filer med dokumentsökning och retrieval-augmented generation.",
    previewGreeting: "God morgon",
    previewReady: "Redo att komma igång?",
    projectElearning: "En kursplattform där användare kan logga in, skapa kurser och utforska utbildningsinnehåll.",
    projectAgentFlow: "En AI-agent som utreder supportärenden med MCP-verktyg och inväntar mänskligt godkännande före eskalering.",
    tagAgentWorkflows: "Agentflöden",
    contactLabel: "05 / Kontakt",
    contactHeading: "Har du ett projekt i åtanke?",
    contactEmphasis: "Låt oss bygga det tillsammans.",
    footerNote: "Byggt med omtanke."
  },
  bs: {
    pageTitle: "Jasmin Krhan | Senior .NET developer",
    metaDescription: "Portfolio Jasmina Krhana, senior C#/.NET developera specijaliziranog za Azure i full-stack razvoj.",
    navLabel: "Glavna navigacija",
    backToTop: "Jasmin Krhan — na vrh stranice",
    menuToggle: "Prikaži ili sakrij navigaciju",
    navAbout: "O meni",
    navStory: "Moja priča",
    navExperience: "Iskustvo",
    navProjects: "Projekti",
    navContact: "Kontaktirajte me",
    languageSelectorLabel: "Odaberite jezik",
    heroRole: "Senior C# / .NET developer · Azure cloud · Full-stack",
    heroTitleFirst: "Gradim pouzdane sisteme,",
    heroTitleSecond: "od clouda do AI-ja.",
    heroIntro: "Ja sam Jasmin, senior developer s više od 10 godina iskustva u izgradnji poslovno kritičnog softvera, Azure rješenja i AI sistema — uključujući RAG aplikacije, agentske radne tokove i MCP servere. Živim u Mostaru, Bosna i Hercegovina.",
    heroProjects: "Pogledajte moje projekte",
    heroAbout: "Više o meni",
    heroArtAlt: "Apstraktna ilustracija planinske staze",
    aboutLabel: "01 / O meni",
    aboutHeading: "Ukratko o meni",
    aboutLead: "Razvijam pouzdane C#/.NET sisteme i praktična AI rješenja — od generiranja potpomognutog pretraživanjem (RAG) do agenata i MCP servera.",
    aboutBody: "Tokom više od 10 godina isporučivao sam full-stack sisteme za kompanije i javni sektor. U novije vrijeme izradio sam RAG asistenta koji odgovore zasniva na dokumentima, agentske tokove za obradu zahtjeva za podršku uz ljudsko odobrenje i MCP servere koji agentima pružaju korisne alate. Volim voditi ideje od arhitekture do gotovog proizvoda. U slobodno vrijeme trčim ultramaratone i završio sam tri utrke od 100 milja.",
    summitAlt: "Vrh planine Visin na 1.842 metra s planinskim lancem u pozadini",
    outsideWork: "U slobodno vrijeme",
    ultraRunning: "Ultratrčanje · završene tri utrke od 100 milja",
    skillsLabel: "Vještine",
    skillAiAgents: "AI agenti",
    skillAgenticWorkflows: "Agentski radni tokovi",
    skillMcpServers: "MCP serveri",
    languagesLabel: "Jezici:",
    languagesList: "bosanski, engleski i švedski — tečno",
    storyLabel: "02 / Moja priča",
    storyHeading: "Od Švedske do Mostara",
    storyBody: "Veći dio života proveo sam u Švedskoj, a kasnije sam se preselio u Mostar, Bosna i Hercegovina.",
    citizenship: "Državljanin sam Evropske unije.",
    storyImageAlt: "Stari most iznad rijeke Neretve u Mostaru, Bosna i Hercegovina",
    experienceLabel: "03 / Iskustvo",
    experienceHeading: "Poslovni softver, od ideje do isporuke",
    roleSandvik: "Senior full-stack softverski inženjer",
    placeSandvik: "Sandvik · Ugovorni angažman preko Zendeva",
    workSandvik: "Isporučivao sam i unapređivao funkcionalnosti korisničke web aplikacije koristeći C#/.NET i Angular.",
    roleIkea: "Senior softverski inženjer",
    placeIkea: "Inter IKEA Group · Ugovorni angažman preko Zendeva",
    workIkea: "Razvio sam integracijske servise zasnovane na događajima koristeći Azure Functions i Service Bus za pouzdanu komunikaciju između sistema.",
    roleConsultant: "Konsultant / sistemski inženjer",
    workSectra: "Radio sam na analizi zahtjeva, razvoju, testiranju i otklanjanju problema u proizvodima za cyber sigurnost i sigurnu komunikaciju.",
    roleDeveloper: "Softverski inženjer",
    workSiemens: "Preuzeo sam arhitekturu i isporuku sistema koji je zamijenio naslijeđeni Excel proces, uključujući SQL Server model podataka, .NET backend i Angular frontend.",
    roleSystemDeveloper: "Sistemski inženjer",
    placeTransportstyrelsen: "Transportstyrelsen · Švedska agencija za transport",
    workTransportstyrelsen: "Održavao sam i razvijao ASP.NET Core API-je i Blazor aplikacije za više produkcijskih sistema te automatizirao CI/CD u Azure DevOpsu.",
    workGaia: "Razvio sam API-je hostane na Azureu i orkestraciju podataka za BI, kao i internu aplikaciju za proces prodaje vozila.",
    workExsitec: "Razvio sam cloud sisteme za usklađenost, REST API-je i korisničke integracije koristeći .NET, Angular i SQL Server.",
    educationDegree: "Bachelor računarstva",
    placeUniversity: "Univerzitet u Linköpingu · Švedska",
    educationDescription: "Studirao sam računarstvo na Univerzitetu u Linköpingu.",
    projectsLabel: "04 / Projekti",
    projectsHeading: "Odabrani projekti",
    viewGithub: "Pogledajte GitHub",
    knowledgeCopilotAlt: "KnowledgeCopilot stranica za pitanja s koracima za prijenos dokumenata i obrascem za pitanje",
    projectKnowledge: "AI asistent koji odgovara na pitanja o učitanim PDF dokumentima koristeći pretragu dokumenata i RAG.",
    previewGreeting: "Dobro jutro",
    previewReady: "Spremni za pokret?",
    projectElearning: "Aplikacija za upravljanje kursevima u kojoj se korisnici mogu prijaviti, kreirati kurseve i pregledati sadržaj.",
    projectAgentFlow: "AI agent za analizu zahtjeva za podršku koji prikuplja kontekst pomoću MCP alata i traži ljudsko odobrenje prije eskalacije.",
    tagAgentWorkflows: "Agentski tokovi",
    contactLabel: "05 / Kontakt",
    contactHeading: "Imate li projekt na umu?",
    contactEmphasis: "Hajde da ga zajedno izgradimo.",
    footerNote: "Izrađeno s pažnjom."
  }
};

function getTranslation(language, key) {
  const translation = translations[language][key];
  if (typeof translation !== "string") {
    throw new Error(`Missing ${language} translation for "${key}".`);
  }
  return translation;
}

function setLanguage(language) {
  if (!Object.prototype.hasOwnProperty.call(translations, language)) {
    throw new RangeError(`Unsupported language: ${language}`);
  }

  document.documentElement.lang = language;
  document.title = getTranslation(language, "pageTitle");
  document.querySelector('meta[name="description"]').content = getTranslation(language, "metaDescription");

  document.querySelectorAll("[data-i18n]").forEach((element) => {
    element.textContent = getTranslation(language, element.dataset.i18n);
  });

  document.querySelectorAll("[data-i18n-alt], [data-i18n-aria-label]").forEach((element) => {
    if (element.dataset.i18nAlt) {
      element.alt = getTranslation(language, element.dataset.i18nAlt);
    }
    if (element.dataset.i18nAriaLabel) {
      element.setAttribute("aria-label", getTranslation(language, element.dataset.i18nAriaLabel));
    }
  });
}

menuButton.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("open");
  menuButton.setAttribute("aria-expanded", String(isOpen));
});

navLinks.addEventListener("click", (event) => {
  if (event.target.closest("a")) {
    navLinks.classList.remove("open");
    menuButton.setAttribute("aria-expanded", "false");
  }
});

languageSelect.addEventListener("change", () => {
  setLanguage(languageSelect.value);
  navLinks.classList.remove("open");
  menuButton.setAttribute("aria-expanded", "false");
});

document.querySelector("#year").textContent = new Date().getFullYear();
setLanguage(languageSelect.value);
