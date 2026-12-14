const translations = {
  en: {
    langLabel: 'Language:',
    printBtn: 'Print / PDF',
    subtitle: 'Business & Functional Analysis · Agile & Scrum · Computer Engineering',
    secProfile: 'Profile',
    profileText:
      'Computer Engineering graduate from NOVA FCT and Agile & Project Management post-graduate student focused on Business/Functional Analysis and Scrum delivery. Experienced in translating user and business needs into technical specs, UML modeling, and SQL/Power BI analysis, bridging stakeholders and engineering teams.',
    secExperience: 'Relevant Experience',
    exp1Title: 'Software Engineering Project — Project "WorldEdit"',
    exp1Date: 'Sept 2025 – Jan 2026',
    exp1B1:
      'Analyzed and mapped the architecture of an existing open-source system, identifying 15 structural patterns to facilitate functional enhancements.',
    exp1B2:
      'Supported Agile/Scrum execution for a 6-member team, actively maintaining project backlogs and tracking sprint progress through burndown charts.',
    exp1B3:
      'Authored UML documentation and evaluated system metrics to keep technical changes aligned with project requirements.',
    techExpLabel: 'Technical Expertise:',
    exp1TechExp:
      'Object-Oriented Programming and software design principles; Agile/Scrum methodologies; code analysis, design patterns, and refactoring; UML documentation, burndown charts, and unit testing.',
    exp2Title: 'Curricular Development Activity — Project Track',
    exp2Date: 'Feb 2025 – Jul 2025',
    exp2B1:
      'Translated user feedback into actionable functional and technical specifications to align a sustainability and carbon-footprint prototype with end-user needs.',
    exp2B2:
      'Supported data modeling, system integration, and backend/full-stack feature delivery across React (frontend), Node.js (REST APIs), and SQL/Google Cloud Datastore.',
    exp2B3:
      'Collaborated in a multidisciplinary team on code quality reviews, debugging, technical documentation in LaTeX, and final demo deployment.',
    exp2B4:
      'Implemented core features on a prototype focused on sustainability and carbon-footprint: frontend components with React and backend REST APIs with Node.js, integrated with SQL for data storage.',
    exp2TechExp:
      'Back-end focused in Java and Python, with practical SQL experience and server-side development; technical reporting in LaTeX; HTML/JavaScript; debugging and collaborative Git workflows.',
    secEducation: 'Education History',
    edu1Title: 'Post-Graduation in Agile & Project Management',
    edu1Date: 'Sept 2026 – March 2027',
    edu2Title: 'Degree in Computer Engineering',
    edu2Date: 'Sept 2022 – Jan 2026',
    secCerts: 'Courses & Certifications',
    cert1Date: 'Dec 2026',
    cert2Date: 'May 2026 – June 2026',
    cert3Title: 'Leadership & People Management Course',
    cert3Date: 'Sept 2025 – Nov 2025',
    secSkills: 'Skills'
  },
  pt: {
    langLabel: 'Idioma:',
    printBtn: 'Imprimir / PDF',
    subtitle: 'Análise Funcional & de Negócio · Agile & Scrum · Engenharia Informática',
    secProfile: 'Perfil',
    profileText:
      'Licenciado em Engenharia Informática pela NOVA FCT e estudante de Pós-Graduação em Agile & Project Management, focado em Business/Functional Analysis e entrega Scrum. Experiência na tradução de necessidades de utilizadores e do negócio em especificações técnicas, modelação UML e análise em SQL/Power BI, fazendo a ponte entre stakeholders e equipas de engenharia.',
    secExperience: 'Experiência Relevante',
    exp1Title: 'Projeto de Engenharia de Software — Projeto "WorldEdit"',
    exp1Date: 'Set 2025 – Jan 2026',
    exp1B1:
      'Análise e mapeamento da arquitetura de um sistema open-source existente, identificando 15 padrões estruturais para facilitar melhorias funcionais.',
    exp1B2:
      'Apoio à execução Agile/Scrum numa equipa de 6 elementos, mantendo o backlog ativo e acompanhando o progresso das sprints através de burndown charts.',
    exp1B3:
      'Redação de documentação UML e avaliação de métricas do sistema para manter as alterações técnicas alinhadas com os requisitos do projeto.',
    techExpLabel: 'Competências Técnicas:',
    exp1TechExp:
      'Programação Orientada a Objetos e princípios de design de software; metodologias Agile/Scrum; análise de código, design patterns e refatoração; documentação UML, burndown charts e testes unitários.',
    exp2Title: 'Atividade de Desenvolvimento Curricular — Project Track',
    exp2Date: 'Fev 2025 – Jul 2025',
    exp2B1:
      'Tradução de feedback de utilizadores em especificações funcionais e técnicas acionáveis para alinhar um protótipo de sustentabilidade e pegada de carbono com as necessidades do utilizador final.',
    exp2B2:
      'Apoio à modelação de dados, integração de sistemas e entrega de funcionalidades backend/full-stack em React (frontend), Node.js (REST APIs) e SQL/Google Cloud Datastore.',
    exp2B3:
      'Colaboração numa equipa multidisciplinar em revisões de qualidade de código, debugging, documentação técnica em LaTeX e deploy da demo final.',
    exp2B4:
      'Implementação de funcionalidades principais num protótipo focado em sustentabilidade e pegada de carbono: componentes frontend em React e APIs REST backend em Node.js, integrados com SQL para armazenamento de dados.',
    exp2TechExp:
      'Foco em backend em Java e Python, com experiência prática em SQL e desenvolvimento server-side; relatórios técnicos em LaTeX; HTML/JavaScript; debugging e fluxos colaborativos com Git.',
    secEducation: 'Formação Académica',
    edu1Title: 'Pós-Graduação em Agile & Project Management',
    edu1Date: 'Set 2026 – Março 2027',
    edu2Title: 'Licenciatura em Engenharia Informática',
    edu2Date: 'Set 2022 – Jan 2026',
    secCerts: 'Cursos e Certificações',
    cert1Date: 'Dez 2026',
    cert2Date: 'Maio 2026 – Junho 2026',
    cert3Title: 'Curso de Liderança e Gestão de Pessoas',
    cert3Date: 'Setembro 2025 – Novembro 2025',
    secSkills: 'Competências'
  }
};

function setLanguage(lang) {
  const dict = translations[lang] || translations.en;
  document.documentElement.lang = lang;

  document.querySelectorAll('[data-i18n]').forEach((el) => {
    const key = el.getAttribute('data-i18n');
    if (dict[key]) {
      el.textContent = dict[key];
    }
  });

  document.querySelectorAll('.lang-btn').forEach((btn) => {
    const isActive = btn.getAttribute('data-lang') === lang;
    btn.classList.toggle('active', isActive);
    btn.setAttribute('aria-pressed', String(isActive));
  });

  localStorage.setItem('cv_lang', lang);
}

document.addEventListener('DOMContentLoaded', () => {
  const savedLang = localStorage.getItem('cv_lang') || 'en';
  setLanguage(savedLang);

  document.querySelectorAll('.lang-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      setLanguage(btn.getAttribute('data-lang'));
    });
  });

  const printBtn = document.getElementById('print-btn');
  if (printBtn) {
    printBtn.addEventListener('click', () => window.print());
  }
});