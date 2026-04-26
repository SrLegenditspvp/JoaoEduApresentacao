/* ═══════════════════════════════════════════════════════════════
   SrJohn Portfolio · script.js
   Módulos: i18n · Theme · Nav · Scroll Reveal · Hamburger
   ═══════════════════════════════════════════════════════════════ */

'use strict';

/* ─── 1. DICIONÁRIO DE TRADUÇÕES ────────────────────────────────── */
const translations = {
  pt: {
    /* Navegação */
    'nav.about':    'Sobre',
    'nav.tech':     'Tecnologias',
    'nav.projects': 'Projetos',
    'nav.contact':  'Contato',

    /* Hero */
    'hero.tag':             'Disponível para projetos',
    'hero.codename':        'alias: SrJohn',
    'hero.subtitle':        'Desenvolvedor Full-Stack & Engenheiro de Robótica. Construo sistemas robustos com .NET e automatizo o mundo real com Arduino.',
    'hero.cta.projects':    'Ver Projetos',
    'hero.cta.contact':     'Falar Comigo',
    'hero.stats.projects':  'Projetos',
    'hero.stats.techs':     'Tecnologias',

    /* Sobre */
    'about.label': 'Sobre mim',
    'about.title': 'De código\na circuito.',
    'about.p1':    'Sou João Eduardo, desenvolvedor apaixonado por criar soluções que vivem tanto em servidores quanto no mundo físico. Minha jornada começou com curiosidade por eletrônica e evoluiu para dominar o ecossistema .NET.',
    'about.p2':    'Trabalho com C#, ASP.NET Core e SQL Server para construir APIs escaláveis e sistemas corporativos que realmente performam. Do banco de dados à interface, controlo cada camada.',
    'about.p3':    'No lado de hardware, programo microcontroladores Arduino para projetos de robótica, automação e IoT — conectando o digital ao físico de forma elegante e funcional.',
    'about.card1.title': 'Backend & APIs',
    'about.card1.desc':  'C#, .NET Core, ASP.NET, REST, SQL Server',
    'about.card2.title': 'Robótica & Automação',
    'about.card2.desc':  'Arduino, sensores, atuadores e protocolos de comunicação',
    'about.card3.title': 'Frontend Moderno',
    'about.card3.desc':  'JavaScript vanilla, CSS avançado e experiências web interativas',

    /* Tech */
    'tech.label':       'Stack técnica',
    'tech.title':       'Ferramentas\ndo arsenal.',
    'tech.primary':     'Principal',
    'tech.css.sub':     'Avançado · Animations · Grid',
    'tech.robotics':    'Robótica',
    'tech.robotics.sub':'Sensores · Atuadores · IoT',

    /* Projetos */
    'projects.label':    'Trabalhos',
    'projects.title':    'Projetos\nem destaque.',
    'projects.originalSports.name':   'Original Sports (TCC SENAI)',
    'projects.originalSports.desc':   'Mapeamento e avaliação de quadras esportivas (Futebol, Basquete, Vôlei). Foco em utilidade pública e geolocalização.',
    'projects.originalSports.btn':    'Ver',
    'projects.originalSports.status': 'Full Stack',

    'projects.futebolRobos.name':   'Futebol de Robôs',
    'projects.futebolRobos.desc':   'Projeto de robótica competitiva focado em hardware e estratégia. Controle de motores, sensores e lógica de movimentação em tempo real.',
    'projects.futebolRobos.btn':    'Ver',
    'projects.futebolRobos.status': 'Robótica',

    'projects.camaleaoRgb.name':   'Camaleão RGB',
    'projects.camaleaoRgb.desc':   'Projeto interativo onde um camaleão muda de cor baseado na leitura de um sensor de cor RGB. Sincronizando o físico com o digital.',
    'projects.camaleaoRgb.btn':    'Ver',
    'projects.camaleaoRgb.status': 'Robótica',

    'projects.eduCompartilha.name':   'EduCompartilha',
    'projects.eduCompartilha.desc':   'Plataforma educacional para conectar mentores e alunos dentro do ambiente do SENAI. Gestão de conteúdo e comunicação.',
    'projects.eduCompartilha.btn':    'Ver',
    'projects.eduCompartilha.status': 'Full Stack',

    'projects.damacenoOutlet.name':   'DamacenoOutlet',
    'projects.damacenoOutlet.desc':   'E-commerce de moda de alto padrão desenvolvido em C# e .NET Core, com foco em performance e UI refinada.',
    'projects.damacenoOutlet.btn':    'Ver',
    'projects.damacenoOutlet.status': 'Backend',

    'projects.buscaCep.name':   'Busca CEP',
    'projects.buscaCep.desc':   'Aplicação pioneira em integração de serviços. Usuário insere o CEP e o sistema retorna o endereço completo via consumo de API externa.',
    'projects.buscaCep.btn':    'Ver',
    'projects.buscaCep.status': 'Backend',

    'modal.close':      'Fechar modal',
    'modal.techstack':  'Tech Stack',
    'modal.docs':       'Documentação',
    'modal.components': 'Componentes',
    'modal.backend':    'Backend',

    'meta.description': 'SrJohn — João Eduardo · Desenvolvedor Full-Stack & Engenheiro de Robótica. Especialista em .NET, C#, ASP.NET Core, SQL Server, Arduino e IoT.',

    /* Contato */
    'contact.label':    'Contato',
    'contact.title':    'Vamos\nconstruir algo.',
    'contact.subtitle': 'Aberto a projetos freelance, oportunidades de emprego ou só para trocar uma ideia sobre tecnologia.',

    /* Footer */
    'footer.copy': '© 2025 João Eduardo (SrJohn) · Construído com HTML, CSS & JS puro.',
  },

  en: {
    /* Nav */
    'nav.about':    'About',
    'nav.tech':     'Tech',
    'nav.projects': 'Projects',
    'nav.contact':  'Contact',

    /* Hero */
    'hero.tag':             'Available for projects',
    'hero.codename':        'alias: SrJohn',
    'hero.subtitle':        'Full-Stack Developer & Robotics Engineer. I build robust systems with .NET and automate the real world with Arduino.',
    'hero.cta.projects':    'See Projects',
    'hero.cta.contact':     'Get In Touch',
    'hero.stats.projects':  'Projects',
    'hero.stats.techs':     'Technologies',

    /* About */
    'about.label': 'About me',
    'about.title': 'From code\nto circuit.',
    'about.p1':    "I'm João Eduardo, a developer passionate about creating solutions that live on both servers and the physical world. My journey started with curiosity about electronics and evolved into mastering the .NET ecosystem.",
    'about.p2':    'I work with C#, ASP.NET Core, and SQL Server to build scalable APIs and corporate systems that truly perform. From database to interface, I control every layer.',
    'about.p3':    'On the hardware side, I program Arduino microcontrollers for robotics, automation, and IoT projects — connecting the digital to the physical in an elegant and functional way.',
    'about.card1.title': 'Backend & APIs',
    'about.card1.desc':  'C#, .NET Core, ASP.NET, REST, SQL Server',
    'about.card2.title': 'Robotics & Automation',
    'about.card2.desc':  'Arduino, sensors, actuators and communication protocols',
    'about.card3.title': 'Modern Frontend',
    'about.card3.desc':  'Vanilla JavaScript, advanced CSS and interactive web experiences',

    /* Tech */
    'tech.label':       'Tech stack',
    'tech.title':       'Tools of\nthe arsenal.',
    'tech.primary':     'Primary',
    'tech.css.sub':     'Advanced · Animations · Grid',
    'tech.robotics':    'Robotics',
    'tech.robotics.sub':'Sensors · Actuators · IoT',

    /* Projects */
    'projects.label':    'Work',
    'projects.title':    'Featured\nprojects.',
    'projects.originalSports.name':   'Original Sports (SENAI Capstone)',
    'projects.originalSports.desc':   'Mapping and rating of sports courts (Football, Basketball, Volleyball). Focus on public utility and geolocation.',
    'projects.originalSports.btn':    'View',
    'projects.originalSports.status': 'Full Stack',

    'projects.futebolRobos.name':   'Robot Soccer',
    'projects.futebolRobos.desc':   'Competitive robotics project focused on hardware and strategy. Motor control, sensors and real-time movement logic.',
    'projects.futebolRobos.btn':    'View',
    'projects.futebolRobos.status': 'Robotics',

    'projects.camaleaoRgb.name':   'RGB Chameleon',
    'projects.camaleaoRgb.desc':   'Interactive project where a chameleon changes color based on an RGB color sensor reading. Syncing the physical with the digital.',
    'projects.camaleaoRgb.btn':    'View',
    'projects.camaleaoRgb.status': 'Robotics',

    'projects.eduCompartilha.name':   'EduCompartilha',
    'projects.eduCompartilha.desc':   'Educational platform to connect mentors and students within the SENAI environment. Content management and communication.',
    'projects.eduCompartilha.btn':    'View',
    'projects.eduCompartilha.status': 'Full Stack',

    'projects.damacenoOutlet.name':   'DamacenoOutlet',
    'projects.damacenoOutlet.desc':   'High-end fashion e-commerce developed in C# and .NET Core, with a focus on performance and refined UI.',
    'projects.damacenoOutlet.btn':    'View',
    'projects.damacenoOutlet.status': 'Backend',

    'projects.buscaCep.name':   'Zip Code Search',
    'projects.buscaCep.desc':   'Pioneering application in service integration. User enters a ZIP code and the system returns the full address via external API consumption.',
    'projects.buscaCep.btn':    'View',
    'projects.buscaCep.status': 'Backend',

    'modal.close':      'Close modal',
    'modal.techstack':  'Tech Stack',
    'modal.docs':       'Documentation',
    'modal.components': 'Components',
    'modal.backend':    'Backend',

    'meta.description': 'SrJohn — João Eduardo · Full-Stack Developer & Robotics Engineer. Specialist in .NET, C#, ASP.NET Core, SQL Server, Arduino and IoT.',

    /* Contact */
    'contact.label':    'Contact',
    'contact.title':    "Let's build\nsomething.",
    'contact.subtitle': 'Open to freelance projects, job opportunities, or just to chat about technology.',

    /* Footer */
    'footer.copy': '© 2025 João Eduardo (SrJohn) · Built with pure HTML, CSS & JS.',
  }
};

/* ─── 2. MÓDULO i18n ────────────────────────────────────────────── */
const i18n = (() => {
  let currentLang = 'pt';

  /**
   * Aplica o idioma a todos os elementos [data-i18n]
   * @param {string} lang - 'pt' | 'en'
   */
  function apply(lang) {
    if (!translations[lang]) return;
    currentLang = lang;

    document.documentElement.setAttribute('data-lang', lang);
    document.documentElement.setAttribute('lang', lang === 'pt' ? 'pt-BR' : 'en');

    const dict = translations[lang];
    document.querySelectorAll('[data-i18n]').forEach(el => {
      const key = el.getAttribute('data-i18n');
      if (dict[key] !== undefined) {
        // Preserva quebra de linha com \n em section-titles
        el.innerHTML = dict[key].replace(/\n/g, '<br>');
      }
    });

    // Atualiza atributos aria-label via data-i18n-aria
    document.querySelectorAll('[data-i18n-aria]').forEach(el => {
      const key = el.getAttribute('data-i18n-aria');
      if (dict[key] !== undefined) {
        el.setAttribute('aria-label', dict[key]);
      }
    });

    // Atualiza meta description
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc && dict['meta.description']) {
      metaDesc.setAttribute('content', dict['meta.description']);
    }

    // Atualiza label do botão de idioma (mostra o idioma alternativo)
    const label = document.getElementById('langLabel');
    if (label) label.textContent = lang === 'pt' ? 'EN' : 'PT';

    // Persiste preferência
    try { localStorage.setItem('srjohn_lang', lang); } catch (_) {}
  }

  function toggle() {
    apply(currentLang === 'pt' ? 'en' : 'pt');
  }

  function init() {
    let saved = 'pt';
    try { saved = localStorage.getItem('srjohn_lang') || 'pt'; } catch (_) {}
    apply(saved);
  }

  return { init, toggle, apply, get current() { return currentLang; } };
})();

/* ─── 3. MÓDULO THEME ───────────────────────────────────────────── */
const theme = (() => {
  let current = 'dark';

  function apply(t) {
    current = t;
    document.documentElement.setAttribute('data-theme', t);
    try { localStorage.setItem('srjohn_theme', t); } catch (_) {}
  }

  function toggle() {
    apply(current === 'dark' ? 'light' : 'dark');
  }

  function init() {
    let saved = 'dark';
    try {
      saved = localStorage.getItem('srjohn_theme') ||
        (window.matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark');
    } catch (_) {}
    apply(saved);
  }

  return { init, toggle, get current() { return current; } };
})();

/* ─── 4. MÓDULO NAV SCROLL ──────────────────────────────────────── */
const nav = (() => {
  const el = document.getElementById('navbar');

  function update() {
    if (!el) return;
    if (window.scrollY > 40) {
      el.classList.add('scrolled');
    } else {
      el.classList.remove('scrolled');
    }
  }

  function init() {
    window.addEventListener('scroll', update, { passive: true });
    update();
  }

  return { init };
})();

/* ─── 5. MÓDULO HAMBURGER (MOBILE MENU) ─────────────────────────── */
const mobileMenu = (() => {
  const btn  = document.getElementById('hamburger');
  const menu = document.getElementById('mobileMenu');

  function open()  {
    btn.classList.add('open');
    btn.setAttribute('aria-expanded', 'true');
    menu.classList.add('open');
    document.body.style.overflow = 'hidden';
  }
  function close() {
    btn.classList.remove('open');
    btn.setAttribute('aria-expanded', 'false');
    menu.classList.remove('open');
    document.body.style.overflow = '';
  }
  function toggle() {
    menu.classList.contains('open') ? close() : open();
  }

  function init() {
    if (!btn || !menu) return;
    btn.addEventListener('click', toggle);
    // Fecha ao clicar em link
    menu.querySelectorAll('a').forEach(a => a.addEventListener('click', close));
    // Fecha ao pressionar ESC
    document.addEventListener('keydown', e => { if (e.key === 'Escape') close(); });
  }

  return { init };
})();

/* ─── 6. MÓDULO SCROLL REVEAL ───────────────────────────────────── */
const scrollReveal = (() => {
  let observer;

  function init() {
    // Adiciona data-reveal nos elementos das seções
    const targets = document.querySelectorAll(
      '#about .info-card, #about .about-text p, ' +
      '#tech .bento-card, ' +
      '#projects .project-card, ' +
      '#contact .contact-card'
    );
    targets.forEach((el, i) => {
      el.setAttribute('data-reveal', '');
      // Delay escalonado por grupo de 3
      el.style.transitionDelay = `${(i % 6) * 80}ms`;
    });

    observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('revealed');
          observer.unobserve(entry.target); // Só anima uma vez
        }
      });
    }, { threshold: 0.12 });

    targets.forEach(el => observer.observe(el));
  }

  return { init };
})();

/* ─── 7. SMOOTH SCROLL para links âncora ────────────────────────── */
function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener('click', e => {
      const target = document.querySelector(link.getAttribute('href'));
      if (!target) return;
      e.preventDefault();
      const offset = parseInt(getComputedStyle(document.documentElement)
        .getPropertyValue('--nav-h')) || 64;
      const top = target.getBoundingClientRect().top + window.scrollY - offset;
      window.scrollTo({ top, behavior: 'smooth' });
    });
  });
}

/* ─── 8. MODAL GLASSMORPHISM ───────────────────────────────────── */
const projectModal = (() => {
  const overlay   = document.getElementById('projectModal');
  const closeBtn  = document.getElementById('modalClose');

  const modalType   = document.getElementById('modalType');
  const modalTitle  = document.getElementById('modalTitle');
  const modalDesc   = document.getElementById('modalDesc');
  const modalTags   = document.getElementById('modalTags');
  const modalDetailsSection = document.getElementById('modalDetailsSection');
  const modalDetailsTitle   = document.getElementById('modalDetailsTitle');
  const modalDetailsList    = document.getElementById('modalDetailsList');
  const modalGitHub = document.getElementById('modalGitHub');
  const modalDocs   = document.getElementById('modalDocs');

  const projectsData = {
    'original-sports': {
      title: 'Original Sports (TCC SENAI)',
      type: 'Full Stack',
      pt: {
        title: 'Original Sports (TCC SENAI)',
        description: 'Sistema de mapeamento e avaliação de quadras esportivas desenvolvido como Trabalho de Conclusão de Curso no SENAI. A plataforma permite localizar quadras de Futebol, Basquete e Vôlei em tempo real, com foco em utilidade pública e geolocalização precisa. Usuários podem avaliar estruturas, adicionar fotos e compartilhar feedback com a comunidade.',
        details: ['C# 10 com ASP.NET Core MVC', 'SQL Server com Entity Framework Core', 'Identity para autenticação JWT', 'RESTful API com documentação Swagger', 'Integração com Google Maps API', 'Deploy em IIS / Azure']
      },
      en: {
        title: 'Original Sports (SENAI Capstone)',
        description: 'Sports court mapping and rating system developed as a SENAI Capstone Project. The platform allows users to locate Football, Basketball, and Volleyball courts in real time, focusing on public utility and precise geolocation. Users can rate structures, add photos, and share feedback with the community.',
        details: ['C# 10 with ASP.NET Core MVC', 'SQL Server with Entity Framework Core', 'Identity for JWT authentication', 'RESTful API with Swagger documentation', 'Google Maps API integration', 'Deploy on IIS / Azure']
      },
      techStack: ['C#', 'ASP.NET Core', 'SQL Server', 'JavaScript', 'Maps API', 'Bootstrap', 'Entity Framework'],
      category: 'web',
      links: {
        github: 'https://github.com/srjohn/original-sports',
        docs: 'https://github.com/srjohn/original-sports/blob/main/README.md'
      }
    },
    'futebol-robos': {
      title: 'Futebol de Robôs (Peso Leve)',
      type: 'Robótica',
      pt: {
        title: 'Futebol de Robôs (Peso Leve)',
        description: 'Projeto de robótica competitiva na categoria Peso Leve, focado em hardware customizado e estratégia de jogo. O robô é equipado com controle de motores de alta rotação, sensores ultrassônicos para detecção de obstáculos e bola, e lógica de movimentação em tempo real programada em C++. Desenvolvido para competições regionais de robótica.',
        details: ['Arduino Mega 2560 (processamento central)', 'Sensores Ultrassônicos HC-SR04 (4 unidades)', 'Motor Shield / Ponte H L298N', 'Motores DC com redução 6V 250RPM', 'Módulo Bluetooth HC-05 (comunicação)', 'Chassi em acrílico 3mm com rodas de silicone']
      },
      en: {
        title: 'Robot Soccer (Lightweight)',
        description: 'Competitive robotics project in the Lightweight category, focused on custom hardware and game strategy. The robot is equipped with high-speed motor control, ultrasonic sensors for obstacle and ball detection, and real-time movement logic programmed in C++. Developed for regional robotics competitions.',
        details: ['Arduino Mega 2560 (central processing)', 'HC-SR04 Ultrasonic Sensors (4 units)', 'Motor Shield / L298N H-Bridge', 'DC motors with 6V 250RPM reduction', 'HC-05 Bluetooth module (communication)', '3mm acrylic chassis with silicone wheels']
      },
      techStack: ['Arduino Mega', 'C++', 'Ultrasonic Sensors', 'DC Motors', 'H-Bridge', 'Bluetooth HC-05'],
      category: 'robotics',
      links: {
        github: 'https://github.com/srjohn/futebol-robos',
        docs: 'https://github.com/srjohn/futebol-robos/blob/main/docs/README.md'
      }
    },
    'camaleao-rgb': {
      title: 'Camaleão RGB',
      type: 'Robótica',
      pt: {
        title: 'Camaleão RGB',
        description: 'Projeto interativo de Hardware/IoT onde um camaleão robótico muda de cor baseado na leitura de um sensor de cor RGB. Quando o sensor detecta vermelho, os LEDs acendem em vermelho; quando detecta azul, acendem em azul — sincronizando perfeitamente o físico com o digital. Uma demonstração elegante de como sensores e atuadores podem criar experiências imersivas.',
        details: ['Arduino Nano (compatível ATmega328P)', 'Sensor de Cor TCS3200 com filtro IR', 'Fita de LEDs RGB WS2812B (endereçáveis)', 'Resistores de pull-down e capacitores de filtro', 'Protoboard e jumpers de conexão', 'Case impresso em 3D (PLA)']
      },
      en: {
        title: 'RGB Chameleon',
        description: 'Interactive Hardware/IoT project where a robotic chameleon changes color based on an RGB color sensor reading. When the sensor detects red, the LEDs light up red; when it detects blue, they light up blue — perfectly syncing the physical with the digital. An elegant demonstration of how sensors and actuators can create immersive experiences.',
        details: ['Arduino Nano (ATmega328P compatible)', 'TCS3200 Color Sensor with IR filter', 'WS2812B RGB LED strip (addressable)', 'Pull-down resistors and filter capacitors', 'Breadboard and connection jumpers', '3D printed case (PLA)']
      },
      techStack: ['Arduino Nano', 'TCS3200 Color Sensor', 'WS2812B RGB LEDs', 'C++', 'IoT', '3D Prototyping'],
      category: 'robotics',
      links: {
        github: 'https://github.com/srjohn/camaleao-rgb',
        docs: 'https://github.com/srjohn/camaleao-rgb/blob/main/docs/README.md'
      }
    },
    'edu-compartilha': {
      title: 'EduCompartilha',
      type: 'Full Stack',
      pt: {
        title: 'EduCompartilha',
        description: 'Plataforma educacional desenvolvida para conectar mentores e alunos dentro do ambiente do SENAI. O sistema permite criar turmas virtuais, compartilhar materiais didáticos, agendar mentorias e acompanhar o progresso dos estudantes. Interface moderna e responsiva com painel administrativo completo.',
        details: ['C# com ASP.NET Core Razor Pages', 'SQL Server com procedimentos armazenados', 'Identity Framework para roles (Aluno/Mentor/Admin)', 'Sistema de upload de arquivos com validação', 'Cache distribuído com Response Caching', 'Logging estruturado com Serilog']
      },
      en: {
        title: 'EduCompartilha',
        description: 'Educational platform developed to connect mentors and students within the SENAI environment. The system allows creating virtual classrooms, sharing teaching materials, scheduling mentoring sessions, and tracking student progress. Modern and responsive interface with a complete admin dashboard.',
        details: ['C# with ASP.NET Core Razor Pages', 'SQL Server with stored procedures', 'Identity Framework for roles (Student/Mentor/Admin)', 'File upload system with validation', 'Distributed cache with Response Caching', 'Structured logging with Serilog']
      },
      techStack: ['C#', 'ASP.NET Core', 'SQL Server', 'JavaScript', 'HTML5', 'CSS3', 'Bootstrap'],
      category: 'web',
      links: {
        github: 'https://github.com/srjohn/edu-compartilha',
        docs: 'https://github.com/srjohn/edu-compartilha/blob/main/README.md'
      }
    },
    'damaceno-outlet': {
      title: 'DamacenoOutlet',
      type: 'Backend',
      pt: {
        title: 'DamacenoOutlet',
        description: 'E-commerce de moda de alto padrão desenvolvido em C# e .NET Core, com foco absoluto em performance, escalabilidade e UI refinada. O backend gerencia catálogo de produtos, carrinho de compras, pagamentos integrados, estoque em tempo real e painel administrativo completo para gestão de pedidos.',
        details: ['C# 11 com .NET 7 Web API', 'SQL Server com Dapper (alta performance)', 'Redis para cache de sessão e catálogo', 'Stripe API para processamento de pagamentos', 'JWT + Refresh Token com rotacionamento', 'CI/CD com Azure DevOps e Docker containers']
      },
      en: {
        title: 'DamacenoOutlet',
        description: 'High-end fashion e-commerce developed in C# and .NET Core, with absolute focus on performance, scalability, and refined UI. The backend manages product catalog, shopping cart, integrated payments, real-time inventory, and a complete admin panel for order management.',
        details: ['C# 11 with .NET 7 Web API', 'SQL Server with Dapper (high performance)', 'Redis for session and catalog caching', 'Stripe API for payment processing', 'JWT + Refresh Token with rotation', 'CI/CD with Azure DevOps and Docker containers']
      },
      techStack: ['C#', '.NET Core', 'SQL Server', 'Redis', 'Docker', 'Azure DevOps'],
      category: 'web',
      links: {
        github: 'https://github.com/srjohn/damaceno-outlet',
        docs: 'https://github.com/srjohn/damaceno-outlet/blob/main/README.md'
      }
    },
    'busca-cep': {
      title: 'Busca CEP (Primeiro Projeto API)',
      type: 'Backend',
      pt: {
        title: 'Busca CEP (Primeiro Projeto API)',
        description: 'Aplicação pioneira em integração de serviços e consumo de APIs externas. O usuário insere um CEP e o sistema consulta a API ViaCEP, retornando o endereço completo formatado (logradouro, bairro, cidade, estado). Projeto que marcou o início da jornada com APIs REST e tratamento assíncrono de dados.',
        details: ['JavaScript vanilla com Fetch API assíncrono', 'Consumo da API ViaCEP (REST pública)', 'Tratamento de erros HTTP (404, 500, timeout)', 'Parsing e validação de JSON', 'Regex para validação de formato de CEP', 'LocalStorage para histórico de consultas']
      },
      en: {
        title: 'Zip Code Search (First API Project)',
        description: 'Pioneering application in service integration and external API consumption. The user enters a ZIP code and the system queries the ViaCEP API, returning the complete formatted address (street, neighborhood, city, state). Project that marked the beginning of the journey with REST APIs and asynchronous data handling.',
        details: ['Vanilla JavaScript with asynchronous Fetch API', 'ViaCEP API consumption (public REST)', 'HTTP error handling (404, 500, timeout)', 'JSON parsing and validation', 'Regex for ZIP code format validation', 'LocalStorage for query history']
      },
      techStack: ['JavaScript', 'REST API', 'JSON', 'Fetch API', 'HTML5', 'CSS3'],
      category: 'web',
      links: {
        github: 'https://github.com/srjohn/busca-cep',
        docs: 'https://github.com/srjohn/busca-cep/blob/main/README.md'
      }
    }
  };

  function open(projectKey) {
    const data = projectsData[projectKey];
    if (!data) return;

    const lang = i18n.current;
    const loc = data[lang] || data.pt;

    // Preenche conteúdo básico
    modalType.textContent = data.type;
    modalTitle.textContent = loc.title;
    modalDesc.textContent = loc.description;

    // Tech Stack badges
    modalTags.innerHTML = data.techStack
      .map(t => `<span class="modal-tag">${t}</span>`)
      .join('');

    // Seção dinâmica: Componentes (robótica) ou Backend (web)
    const dict = translations[lang];
    if (data.category === 'robotics' && loc.details) {
      modalDetailsSection.style.display = 'block';
      modalDetailsTitle.textContent = dict['modal.components'] || 'Componentes';
      modalDetailsList.innerHTML = loc.details
        .map(c => `<li>${c}</li>`)
        .join('');
    } else if (data.category === 'web' && loc.details) {
      modalDetailsSection.style.display = 'block';
      modalDetailsTitle.textContent = dict['modal.backend'] || 'Backend';
      modalDetailsList.innerHTML = loc.details
        .map(b => `<li>${b}</li>`)
        .join('');
    } else {
      modalDetailsSection.style.display = 'none';
    }

    // Links (só atualiza se os elementos existirem)
    if (modalGitHub) modalGitHub.href = data.links?.github || '#';
    if (modalDocs)   modalDocs.href   = data.links?.docs   || '#';

    // Abre modal
    overlay.classList.add('open');
    overlay.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }

  function close() {
    overlay.classList.remove('open');
    overlay.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }

  function init() {
    if (!overlay) return;

    // Botões "Ver" nos cards
    document.querySelectorAll('.project-view-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const key = btn.getAttribute('data-project');
        open(key);
      });
    });

    // Fechar botão X
    if (closeBtn) closeBtn.addEventListener('click', close);

    // Fechar clicando no overlay (fora da modal)
    overlay.addEventListener('click', e => {
      if (e.target === overlay) close();
    });

    // Fechar com ESC
    document.addEventListener('keydown', e => {
      if (e.key === 'Escape' && overlay.classList.contains('open')) {
        close();
      }
    });
  }

  return { init, open, close };
})();

/* ─── 9. INICIALIZAÇÃO GERAL ────────────────────────────────────── */
document.addEventListener('DOMContentLoaded', () => {

  /* Aplica temas e idioma salvos */
  theme.init();
  i18n.init();

  /* Nav scroll efeito */
  nav.init();

  /* Menu mobile */
  mobileMenu.init();

  /* Scroll reveal com Intersection Observer */
  if ('IntersectionObserver' in window) {
    scrollReveal.init();
  }

  /* Smooth scroll */
  initSmoothScroll();

  /* Botão de tema */
  const themeBtn = document.getElementById('themeToggle');
  if (themeBtn) themeBtn.addEventListener('click', () => theme.toggle());

  /* Botão de idioma */
  const langBtn = document.getElementById('langToggle');
  if (langBtn) langBtn.addEventListener('click', () => i18n.toggle());

  /* Modal Glassmorphism */
  projectModal.init();

});
