// ─── IDIOMAS: português (texto do próprio HTML), inglês e espanhol ─────────────
// Cada linha: [português, inglês, espanhol]. O português tem que ser igual ao texto da página.
// Mudou ou criou um texto no HTML? Atualize a linha aqui; sem tradução, ele aparece em português.
(() => {
  const TEXTOS = [
    // título, descrição e menu
    ['Dalton Neres | Full Stack Developer', 'Dalton Neres | Full Stack Developer', 'Dalton Neres | Desarrollador Full Stack'],
    ['Portfólio de Dalton Neres — Desenvolvedor Full Stack especializado em sites, sistemas web, landing pages e automações.', 'Portfolio of Dalton Neres — Full Stack Developer specialized in websites, web systems, landing pages and automation.', 'Portafolio de Dalton Neres — Desarrollador Full Stack especializado en sitios web, sistemas web, landing pages y automatizaciones.'],
    ['Menu principal', 'Main menu', 'Menú principal'],
    ['Dalton Neres Developer — início', 'Dalton Neres Developer — home', 'Dalton Neres Developer — inicio'],
    ['Abrir menu', 'Open menu', 'Abrir menú'],
    ['Voltar ao início', 'Back to top', 'Volver al inicio'],
    ['Sobre', 'About', 'Sobre mí'],
    ['Filosofia', 'Philosophy', 'Filosofía'],
    ['Resultados', 'Results', 'Resultados'],
    ['Serviços', 'Services', 'Servicios'],
    ['Competências', 'Skills', 'Competencias'],
    ['Projetos', 'Projects', 'Proyectos'],
    ['Contato', 'Contact', 'Contacto'],

    // hero e sobre
    ['Full Stack Developer criando experiências digitais modernas e funcionais.', 'Full Stack Developer creating modern, functional digital experiences.', 'Desarrollador Full Stack que crea experiencias digitales modernas y funcionales.'],
    ['Ver projetos ↓', 'View projects ↓', 'Ver proyectos ↓'],
    ['Meus serviços', 'My services', 'Mis servicios'],
    ['Sobre mim', 'About me', 'Sobre mí'],
    ['Código, sistemas e', 'Code, systems and', 'Código, sistemas y'],
    ['experiência.', 'experience.', 'experiencia.'],
    ['Olá! Meu nome é Dalton José Neres, sou estudante de ADS na UNIPAR e desenvolvedor Full Stack. Tenho paixão por tecnologia e foco na criação de interfaces modernas, acessíveis e com alta performance.', "Hi! My name is Dalton José Neres. I'm a Systems Analysis and Development student at UNIPAR and a Full Stack developer. I'm passionate about technology and focused on building modern, accessible, high-performance interfaces.", '¡Hola! Me llamo Dalton José Neres, estudio Análisis y Desarrollo de Sistemas en UNIPAR y soy desarrollador Full Stack. Me apasiona la tecnología y me enfoco en crear interfaces modernas, accesibles y de alto rendimiento.'],
    ['Conheça o suporte técnico →', 'See tech support →', 'Conoce el soporte técnico →'],
    ['Desenvolvimento', 'Development', 'Desarrollo'],
    ['Sites, sistemas web, dashboards e automações com front-end e back-end.', 'Websites, web systems, dashboards and automation, front-end and back-end.', 'Sitios web, sistemas web, dashboards y automatizaciones con front-end y back-end.'],
    ['Suporte Técnico', 'Tech Support', 'Soporte Técnico'],
    ['Recuperação de aparelhos, remoção de vírus e formatação de computadores.', 'Device recovery, virus removal and computer reinstallation.', 'Recuperación de dispositivos, eliminación de virus y formateo de computadoras.'],

    // perfil profissional
    ['Perfil Profissional', 'Professional Profile', 'Perfil Profesional'],
    ['Atualmente atuo como Desenvolvedor de Software na CISS S.A., contribuindo para o desenvolvimento e evolução de soluções voltadas ao varejo, sempre buscando qualidade, eficiência e inovação tecnológica.', 'I currently work as a Software Developer at CISS S.A., contributing to the development and evolution of retail solutions, always aiming for quality, efficiency and technological innovation.', 'Actualmente trabajo como Desarrollador de Software en CISS S.A., donde contribuyo al desarrollo y la evolución de soluciones para el comercio minorista, siempre en busca de calidad, eficiencia e innovación tecnológica.'],
    ['Possuo experiência no desenvolvimento de aplicações web completas, atuando tanto no front-end quanto no back-end, utilizando tecnologias modernas para construir sistemas seguros, escaláveis e com excelente experiência de usuário.', 'I have experience developing complete web applications, on both the front-end and the back-end, using modern technologies to build secure, scalable systems with an excellent user experience.', 'Tengo experiencia en el desarrollo de aplicaciones web completas, tanto en front-end como en back-end, con tecnologías modernas para construir sistemas seguros, escalables y con una excelente experiencia de usuario.'],
    ['Ao longo da minha trajetória, desenvolvi projetos para empresas, profissionais e instituições, criando sites, sistemas web, landing pages, dashboards administrativos, automações e soluções personalizadas para diferentes necessidades de negócio.', 'Throughout my career, I have developed projects for companies, professionals and institutions, creating websites, web systems, landing pages, admin dashboards, automation and custom solutions for different business needs.', 'A lo largo de mi trayectoria, he desarrollado proyectos para empresas, profesionales e instituciones: sitios web, sistemas web, landing pages, dashboards administrativos, automatizaciones y soluciones a medida para distintas necesidades de negocio.'],
    ['Tenho como objetivo transformar ideias em produtos digitais funcionais, combinando design, tecnologia e estratégia para gerar resultados reais. Estou em constante aprendizado, buscando aperfeiçoar minhas habilidades técnicas e acompanhar as tendências do mercado de tecnologia.', 'My goal is to turn ideas into functional digital products, combining design, technology and strategy to generate real results. I am always learning, improving my technical skills and keeping up with trends in the technology market.', 'Mi objetivo es transformar ideas en productos digitales funcionales, combinando diseño, tecnología y estrategia para generar resultados reales. Estoy en constante aprendizaje, perfeccionando mis habilidades técnicas y siguiendo las tendencias del mercado tecnológico.'],

    // filosofia e resultados
    ['No que acredito, para onde quero ir e o que guia meu trabalho.', 'What I believe in, where I want to go and what guides my work.', 'En qué creo, hacia dónde quiero ir y qué guía mi trabajo.'],
    ['Missão', 'Mission', 'Misión'],
    ['Levar tecnologia e soluções digitais modernas para melhorar a vida de pessoas e empresas.', 'To bring modern technology and digital solutions that improve the lives of people and businesses.', 'Llevar tecnología y soluciones digitales modernas para mejorar la vida de personas y empresas.'],
    ['Visão', 'Vision', 'Visión'],
    ['Ser referência em desenvolvimento Full Stack, criando experiências digitais únicas.', 'To be a reference in Full Stack development, creating unique digital experiences.', 'Ser un referente en desarrollo Full Stack, creando experiencias digitales únicas.'],
    ['Valores', 'Values', 'Valores'],
    ['O que não abro mão em cada entrega:', 'What I never compromise on in each delivery:', 'A lo que no renuncio en cada entrega:'],
    ['Ética', 'Ethics', 'Ética'],
    ['Inovação', 'Innovation', 'Innovación'],
    ['Criatividade', 'Creativity', 'Creatividad'],
    ['Aprendizado contínuo', 'Continuous learning', 'Aprendizaje continuo'],
    ['Impacto real', 'Real impact', 'Impacto real'],
    ['Resultados em Números', 'Results in Numbers', 'Resultados en Números'],
    ['Projetos entregues', 'Projects delivered', 'Proyectos entregados'],
    ['Clientes atendidos', 'Clients served', 'Clientes atendidos'],

    // mapa de atendimento
    ['Onde já atendi', "Where I've worked with clients", 'Dónde he atendido'],
    ['Clientes em 8 estados, de 3 regiões do Brasil.', 'Clients in 8 states, across 3 regions of Brazil.', 'Clientes en 8 estados, de 3 regiones de Brasil.'],
    ['Mapa do Brasil com os estados atendidos em destaque', 'Map of Brazil highlighting the states served', 'Mapa de Brasil con los estados atendidos destacados'],
    ['Sudeste', 'Southeast', 'Sudeste'],
    ['Sul', 'South', 'Sur'],
    ['Nordeste', 'Northeast', 'Nordeste'],

    // idiomas
    ['Idiomas', 'Languages', 'Idiomas'],
    ['Comunicação e leitura técnica em português e inglês.', 'Communication and technical reading in Portuguese and English.', 'Comunicación y lectura técnica en portugués e inglés.'],
    ['Português', 'Portuguese', 'Portugués'],
    ['Nativo', 'Native', 'Nativo'],
    ['Nível 5 de 5', 'Level 5 of 5', 'Nivel 5 de 5'],
    ['Comunicação fluente e escrita profissional.', 'Fluent communication and professional writing.', 'Comunicación fluida y escritura profesional.'],
    ['Inglês', 'English', 'Inglés'],
    ['Intermediário', 'Intermediate', 'Intermedio'],
    ['Nível 3 de 5', 'Level 3 of 5', 'Nivel 3 de 5'],
    ['Leitura de documentação técnica e conteúdos internacionais.', 'Reading technical documentation and international content.', 'Lectura de documentación técnica y contenidos internacionales.'],

    // competências e certificações
    ['Competências Técnicas', 'Technical Skills', 'Competencias Técnicas'],
    ['As tecnologias que uso, organizadas por onde entram em um projeto.', 'The technologies I use, organized by where they fit in a project.', 'Las tecnologías que uso, organizadas según su lugar en un proyecto.'],
    ['Interfaces e experiência', 'Interfaces and experience', 'Interfaces y experiencia'],
    ['Lógica e servidores', 'Logic and servers', 'Lógica y servidores'],
    ['Dados e IA', 'Data and AI', 'Datos e IA'],
    ['Bancos e modelos', 'Databases and models', 'Bases de datos y modelos'],
    ['Cloud e infra', 'Cloud and infra', 'Cloud e infraestructura'],
    ['Publicação e operação', 'Deployment and operations', 'Publicación y operación'],
    ['Ferramentas e mobile', 'Tools and mobile', 'Herramientas y móvil'],
    ['Dia a dia de desenvolvimento', 'Day-to-day development', 'Día a día de desarrollo'],
    ['Áreas de atuação', 'Areas of expertise', 'Áreas de actuación'],
    ['Onde eu atuo dentro de um projeto.', 'Where I work within a project.', 'Dónde actúo dentro de un proyecto.'],
    ['Front-end, back-end e full stack, com mobile, responsividade e UI/UX.', 'Front-end, back-end and full stack, with mobile, responsive design and UI/UX.', 'Front-end, back-end y full stack, con móvil, diseño responsivo y UI/UX.'],
    ['Dados e integrações', 'Data and integrations', 'Datos e integraciones'],
    ['APIs REST, bancos de dados, Firebase, integrações web e automação de processos.', 'REST APIs, databases, Firebase, web integrations and process automation.', 'APIs REST, bases de datos, Firebase, integraciones web y automatización de procesos.'],
    ['Arquitetura e boas práticas', 'Architecture and best practices', 'Arquitectura y buenas prácticas'],
    ['Arquitetura de sistemas, cloud, Git e GitHub e código organizado para crescer.', 'Systems architecture, cloud, Git and GitHub, and code organized to grow.', 'Arquitectura de sistemas, cloud, Git y GitHub, y código organizado para crecer.'],
    ['Certificações', 'Certifications', 'Certificaciones'],
    ['Cursos que complementam minha formação.', 'Courses that complement my education.', 'Cursos que complementan mi formación.'],
    ['Curso de idiomas · Digital Innovation One', 'Language course · Digital Innovation One', 'Curso de idiomas · Digital Innovation One'],
    ['Ver certificado', 'View certificate', 'Ver certificado'],
    ['Projetos - PowerBuilder', 'Projects - PowerBuilder', 'Proyectos - PowerBuilder'],
    ['Desenvolvimento de projetos com PowerBuilder', 'Project development with PowerBuilder', 'Desarrollo de proyectos con PowerBuilder'],
    ['SQL Básico', 'Basic SQL', 'SQL Básico'],
    ['Fundamentos de banco de dados e SQL', 'Database and SQL fundamentals', 'Fundamentos de bases de datos y SQL'],

    // serviços
    ['Do site ao sistema completo: veja o que posso fazer por você.', 'From a website to a complete system: see what I can do for you.', 'Del sitio web al sistema completo: mira lo que puedo hacer por ti.'],
    ['Sites e Landing Pages', 'Websites and Landing Pages', 'Sitios Web y Landing Pages'],
    ['Páginas rápidas e responsivas, do institucional à landing page.', 'Fast, responsive pages, from company websites to landing pages.', 'Páginas rápidas y responsivas, desde el sitio institucional hasta la landing page.'],
    ['Institucional', 'Company website', 'Institucional'],
    ['Portfólio', 'Portfolio', 'Portafolio'],
    ['Domínio e Publicação', 'Domain and Publishing', 'Dominio y Publicación'],
    ['Seu site no ar com endereço próprio, HTTPS e e-mail profissional, mesmo que ele tenha sido feito com IA.', 'Your website online with its own address, HTTPS and professional email, even if it was made with AI.', 'Tu sitio en línea con dirección propia, HTTPS y correo profesional, aunque haya sido hecho con IA.'],
    ['Domínio', 'Domain', 'Dominio'],
    ['E-mail profissional', 'Professional email', 'Correo profesional'],
    ['Loja virtual completa, do catálogo ao pedido entregue.', 'Complete online store, from catalog to delivered order.', 'Tienda virtual completa, del catálogo al pedido entregado.'],
    ['Catálogo', 'Catalog', 'Catálogo'],
    ['Pagamento', 'Payment', 'Pago'],
    ['Frete', 'Shipping', 'Envío'],
    ['Sistemas Web', 'Web Systems', 'Sistemas Web'],
    ['Sistemas sob medida para organizar e controlar o seu negócio.', 'Custom systems to organize and control your business.', 'Sistemas a medida para organizar y controlar tu negocio.'],
    ['Banco de dados', 'Database', 'Base de datos'],
    ['Automação e Chatbots', 'Automation and Chatbots', 'Automatización y Chatbots'],
    ['Atendimento e processos automáticos, integrados ao WhatsApp.', 'Automated customer service and processes, integrated with WhatsApp.', 'Atención y procesos automáticos, integrados con WhatsApp.'],
    ['Integrações', 'Integrations', 'Integraciones'],
    ['Jogos Web', 'Web Games', 'Juegos Web'],
    ['Jogos e experiências interativas direto no navegador.', 'Games and interactive experiences right in the browser.', 'Juegos y experiencias interactivas directamente en el navegador.'],
    ['Gamificação', 'Gamification', 'Gamificación'],
    ['Interativo', 'Interactive', 'Interactivo'],
    ['Atendimento para celulares e computadores, com orçamento pelo WhatsApp.', 'Support for phones and computers, with quotes via WhatsApp.', 'Atención para celulares y computadoras, con presupuesto por WhatsApp.'],
    ['Ver suporte técnico →', 'See tech support →', 'Ver soporte técnico →'],
    ['Tem um projeto em mente? Conte a sua ideia e receba uma proposta.', 'Have a project in mind? Share your idea and get a proposal.', '¿Tienes un proyecto en mente? Cuéntame tu idea y recibe una propuesta.'],
    ['Criar projeto', 'Start a project', 'Crear proyecto'],

    // projetos
    ['Problema', 'Problem', 'Problema'],
    ['Solução', 'Solution', 'Solución'],
    ['Resultado', 'Result', 'Resultado'],
    ['Ver projeto', 'View project', 'Ver proyecto'],
    ['You Can — Escola de Inglês', 'You Can — English School', 'You Can — Escuela de Inglés'],
    ['a escola precisava de uma presença digital bilíngue capaz de engajar alunos e facilitar o agendamento de aulas.', 'the school needed a bilingual digital presence able to engage students and make booking classes easier.', 'la escuela necesitaba una presencia digital bilingüe capaz de atraer alumnos y facilitar la reserva de clases.'],
    ['plataforma web com suporte a dois idiomas, recursos interativos e agendamento integrado.', 'web platform with support for two languages, interactive features and integrated booking.', 'plataforma web con soporte para dos idiomas, recursos interactivos y reservas integradas.'],
    ['mais engajamento dos visitantes e um caminho direto entre interesse e matrícula.', 'more visitor engagement and a direct path from interest to enrollment.', 'mayor interacción de los visitantes y un camino directo entre el interés y la matrícula.'],
    ['Dashboard Multiuso', 'Multipurpose Dashboard', 'Dashboard Multiuso'],
    ['negócios sem uma visão centralizada de suas métricas, dependendo de planilhas soltas.', 'businesses without a centralized view of their metrics, relying on scattered spreadsheets.', 'negocios sin una visión centralizada de sus métricas, dependientes de hojas de cálculo sueltas.'],
    ['sistema de visualização e controle de dados em tempo real, adaptável a diferentes tipos de negócio.', 'real-time data visualization and control system, adaptable to different types of business.', 'sistema de visualización y control de datos en tiempo real, adaptable a distintos tipos de negocio.'],
    ['decisões mais rápidas com dados centralizados em um único painel.', 'faster decisions with data centralized in a single dashboard.', 'decisiones más rápidas con datos centralizados en un único panel.'],
    ['Sistema de Agendamentos', 'Booking System', 'Sistema de Reservas'],
    ['organização manual de horários gerando erros e perda de tempo no dia a dia.', 'manual scheduling causing errors and wasted time every day.', 'organización manual de horarios que generaba errores y pérdida de tiempo en el día a día.'],
    ['solução web com interface intuitiva e gerenciamento centralizado de horários.', 'web solution with an intuitive interface and centralized schedule management.', 'solución web con interfaz intuitiva y gestión centralizada de horarios.'],
    ['menos conflitos de agenda e atendimento mais fluido para o negócio e seus clientes.', 'fewer scheduling conflicts and smoother service for the business and its clients.', 'menos conflictos de agenda y una atención más fluida para el negocio y sus clientes.'],
    ['Doces do Léo — Sistema de Delivery', 'Doces do Léo — Delivery System', 'Doces do Léo — Sistema de Delivery'],
    ['pedidos e controle dos produtos dependiam de processos manuais, dificultando a organização do atendimento, estoque e vendas.', 'orders and product control depended on manual processes, making it hard to organize service, stock and sales.', 'los pedidos y el control de productos dependían de procesos manuales, lo que dificultaba organizar la atención, el stock y las ventas.'],
    ['sistema de delivery completo com cardápio digital, sacola de pedidos, controle de estoque, horários de atendimento, opção de retirada ou delivery e integração do pedido com o WhatsApp.', 'complete delivery system with digital menu, shopping bag, stock control, opening hours, pickup or delivery option and WhatsApp order integration.', 'sistema de delivery completo con menú digital, bolsa de pedidos, control de stock, horarios de atención, opción de retiro o delivery e integración del pedido con WhatsApp.'],
    ['processo de pedidos mais organizado, experiência de compra simplificada para os clientes e maior controle operacional para a confeitaria.', 'a more organized ordering process, a simpler shopping experience for customers and greater operational control for the confectionery.', 'proceso de pedidos más organizado, experiencia de compra simplificada para los clientes y mayor control operativo para la confitería.'],
    ['Quiz Educacional', 'Educational Quiz', 'Quiz Educativo'],
    ['falta de uma ferramenta interativa e divertida para testar conhecimentos em diferentes temas.', 'lack of a fun, interactive tool to test knowledge on different topics.', 'falta de una herramienta interactiva y divertida para poner a prueba conocimientos en distintos temas.'],
    ['aplicação interativa com níveis de dificuldade, avatar personalizado e ranking salvo via LocalStorage.', 'interactive app with difficulty levels, custom avatar and a leaderboard saved via LocalStorage.', 'aplicación interactiva con niveles de dificultad, avatar personalizado y ranking guardado en LocalStorage.'],
    ['maior engajamento e retenção dos usuários através da gamificação.', 'greater user engagement and retention through gamification.', 'mayor interacción y retención de usuarios mediante la gamificación.'],
    ['a loja precisava vender online e gerir a operação sem depender de processos manuais.', 'the store needed to sell online and manage its operation without relying on manual processes.', 'la tienda necesitaba vender en línea y gestionar la operación sin depender de procesos manuales.'],
    ['e-commerce completo com vendas automáticas, controle de estoque, geração de etiquetas, cálculo de frete e gestão de pedidos.', 'complete e-commerce with automated sales, stock control, label generation, shipping calculation and order management.', 'e-commerce completo con ventas automáticas, control de stock, generación de etiquetas, cálculo de envío y gestión de pedidos.'],
    ['operação de vendas automatizada, com menos retrabalho e mais controle sobre pedidos e entregas.', 'automated sales operation, with less rework and more control over orders and deliveries.', 'operación de ventas automatizada, con menos retrabajo y más control sobre pedidos y entregas.'],
    ['Em cada tela', 'On every screen', 'En cada pantalla'],
    ['Os mesmos sites vistos no notebook, no tablet e no celular.', 'The same websites seen on a laptop, tablet and phone.', 'Los mismos sitios vistos en notebook, tablet y celular.'],
    ['Vitrine online de joalheria em ouro 18K, com catálogo por categoria e atendimento direto pelo WhatsApp.', 'Online showcase for an 18K gold jewelry store, with a catalog by category and direct service via WhatsApp.', 'Vitrina en línea de una joyería en oro de 18K, con catálogo por categoría y atención directa por WhatsApp.'],
    ['Site de maquiadora com agendamento online, portfólio, serviços e informações do espaço.', "Makeup artist's website with online booking, portfolio, services and studio information.", 'Sitio de una maquilladora con reservas en línea, portafolio, servicios e información del espacio.'],
    ['Landing page de consultora de consórcios Ademicon, que explica o consórcio e leva o visitante ao contato.', 'Landing page for an Ademicon consórcio (Brazilian group-purchase plan) consultant, explaining how it works and leading visitors to get in touch.', 'Landing page de una consultora de consorcios Ademicon, que explica el consorcio (compra en grupo) y lleva al visitante al contacto.'],
    ['Site institucional da Orvyn, com apresentação da empresa e contato direto.', "Orvyn's company website, with a company overview and direct contact.", 'Sitio institucional de Orvyn, con presentación de la empresa y contacto directo.'],

    // próximos projetos
    ['Próximos projetos', 'Upcoming projects', 'Próximos proyectos'],
    ['O que vou construir a seguir, com novas linguagens e tecnologias.', 'What I will build next, with new languages and technologies.', 'Lo que voy a construir a continuación, con nuevos lenguajes y tecnologías.'],
    ['Planejado', 'Planned', 'Planificado'],
    ['Em desenvolvimento', 'In development', 'En desarrollo'],
    ['Objetivo:', 'Goal:', 'Objetivo:'],
    ['API de Estoque e Vendas', 'Stock and Sales API', 'API de Stock y Ventas'],
    ['API para o varejo com cadastro de produtos, pedidos, controle de estoque, login com permissões e relatórios de vendas.', 'API for retail with product records, orders, stock control, login with permissions and sales reports.', 'API para el comercio minorista con registro de productos, pedidos, control de stock, inicio de sesión con permisos e informes de ventas.'],
    ['construir um back-end corporativo seguro, testado e documentado.', 'to build a secure, tested and documented enterprise back-end.', 'construir un back-end corporativo seguro, probado y documentado.'],
    ['Previsão de Vendas', 'Sales Forecasting', 'Previsión de Ventas'],
    ['Ferramenta que lê o histórico de vendas em planilha, estima a demanda dos próximos meses e sugere a reposição de estoque.', 'Tool that reads sales history from a spreadsheet, estimates demand for the coming months and suggests stock replenishment.', 'Herramienta que lee el historial de ventas en una hoja de cálculo, estima la demanda de los próximos meses y sugiere la reposición de stock.'],
    ['aplicar ciência de dados a uma decisão real do comércio.', 'to apply data science to a real business decision.', 'aplicar ciencia de datos a una decisión real del comercio.'],
    ['Plataforma de Agendamentos', 'Booking Platform', 'Plataforma de Reservas'],
    ['Evolução do meu sistema de agendamentos para atender várias empresas, com planos de assinatura e lembretes automáticos.', 'Evolution of my booking system to serve multiple businesses, with subscription plans and automatic reminders.', 'Evolución de mi sistema de reservas para atender a varias empresas, con planes de suscripción y recordatorios automáticos.'],
    ['transformar um sistema único em um produto que atende muitos clientes.', 'to turn a single system into a product that serves many customers.', 'transformar un sistema único en un producto que atiende a muchos clientes.'],
    ['Leitor de NF-e', 'NF-e Reader', 'Lector de NF-e'],
    ['Aplicação que importa o XML da nota fiscal eletrônica, valida os dados e mostra impostos, itens e totais de forma clara.', 'Application that imports the XML of the Brazilian electronic invoice (NF-e), validates the data and clearly shows taxes, items and totals.', 'Aplicación que importa el XML de la factura electrónica brasileña (NF-e), valida los datos y muestra impuestos, ítems y totales de forma clara.'],
    ['unir conhecimento fiscal e desenvolvimento em .NET.', 'to combine tax knowledge with .NET development.', 'unir conocimiento fiscal y desarrollo en .NET.'],
    ['Assistente de Atendimento com IA', 'AI Customer Service Assistant', 'Asistente de Atención con IA'],
    ['Assistente que responde clientes pelo WhatsApp com base nos documentos da empresa e chama uma pessoa quando não sabe a resposta.', "Assistant that answers customers on WhatsApp based on the company's documents and calls in a person when it doesn't know the answer.", 'Asistente que responde a los clientes por WhatsApp a partir de los documentos de la empresa y llama a una persona cuando no sabe la respuesta.'],
    ['usar IA generativa com respostas confiáveis e integradas ao dia a dia.', 'to use generative AI with reliable answers, integrated into daily work.', 'usar IA generativa con respuestas confiables e integradas al día a día.'],
    ['App de Ordens de Serviço', 'Service Orders App', 'App de Órdenes de Servicio'],
    ['Aplicativo para registrar aparelhos em manutenção, acompanhar cada etapa do serviço e avisar o cliente quando ficar pronto.', 'App to register devices under repair, track each stage of the service and notify the customer when it is ready.', 'Aplicación para registrar dispositivos en reparación, seguir cada etapa del servicio y avisar al cliente cuando esté listo.'],
    ['levar minha experiência em suporte técnico para um aplicativo mobile.', 'to bring my tech support experience to a mobile app.', 'llevar mi experiencia en soporte técnico a una aplicación móvil.'],

    // case de sucesso
    ['Case de sucesso', 'Success story', 'Caso de éxito'],
    ['Um projeto do começo ao fim, com a cliente contando como foi.', 'A project from start to finish, with the client telling how it went.', 'Un proyecto de principio a fin, con la clienta contando cómo fue.'],
    ['Assistir ao vídeo do case Ana Luiza Fernandes', 'Watch the Ana Luiza Fernandes success story video', 'Ver el video del caso Ana Luiza Fernandes'],
    ['Makeup artist · cliente desde outubro de 2025', 'Makeup artist · client since October 2025', 'Maquilladora · clienta desde octubre de 2025'],
    ['Site e sistema de gerenciamento de atendimentos criados para organizar a rotina de trabalho da Ana Luiza e facilitar o contato com novas clientes.', "Website and appointment management system created to organize Ana Luiza's work routine and make it easier to reach new clients.", 'Sitio y sistema de gestión de citas creados para organizar la rutina de trabajo de Ana Luiza y facilitar el contacto con nuevas clientas.'],
    ['Site com serviços, portfólio e informações do espaço', 'Website with services, portfolio and studio information', 'Sitio con servicios, portafolio e información del espacio'],
    ['Agendamento online com controle de agenda', 'Online booking with schedule control', 'Reservas en línea con control de agenda'],
    ['Área administrativa para gerir os atendimentos', 'Admin area to manage appointments', 'Área administrativa para gestionar las citas'],
    ['Dados salvos com persistência, sem perder nenhum horário', 'Data stored persistently, without losing a single appointment', 'Datos guardados de forma persistente, sin perder ninguna cita'],
    ['Quero algo assim', 'I want something like this', 'Quiero algo así'],

    // depoimentos
    ['Depoimentos', 'Testimonials', 'Testimonios'],
    ['O que dizem os clientes.', 'What clients say.', 'Lo que dicen los clientes.'],
    ['Depoimento do cliente Léo', 'Testimonial from client Léo', 'Testimonio del cliente Léo'],
    ['Léo, agradecemos pela confiança em tornar esse sonho realidade! 🤎', 'Léo, thank you for trusting us to make this dream come true! 🤎', 'Léo, ¡gracias por la confianza para hacer realidad este sueño! 🤎'],
    ['“O site evoluiu muito rápido! Achei que levaria semanas para o protótipo ficar pronto, mas o desenvolvimento foi muito mais ágil do que eu imaginava.”', '“The website came together so fast! I thought the prototype would take weeks, but development was much quicker than I imagined.”', '“¡El sitio avanzó muy rápido! Pensé que el prototipo tardaría semanas, pero el desarrollo fue mucho más ágil de lo que imaginaba.”'],
    ['Depoimento do cliente Júlio Cézar', 'Testimonial from client Júlio Cézar', 'Testimonio del cliente Júlio Cézar'],
    ['Agradecemos pela confiança e saiba que será algo de grande impacto! 🫡', 'Thank you for your trust. This is going to have a great impact! 🫡', '¡Gracias por la confianza, será algo de gran impacto! 🫡'],
    ['Depoimento da cliente Ana Luiza', 'Testimonial from client Ana Luiza', 'Testimonio de la clienta Ana Luiza'],
    ['Ana Luiza — Sistema de agendamentos', 'Ana Luiza — Booking system', 'Ana Luiza — Sistema de reservas'],
    ['Conseguiu organizar tudo em menos de 30 minutos. 📅', 'Got everything organized in less than 30 minutes. 📅', 'Logró organizar todo en menos de 30 minutos. 📅'],
    ['Depoimento da cliente Eleandra', 'Testimonial from client Eleandra', 'Testimonio de la clienta Eleandra'],
    ['Aprovado no celular, do jeito que o cliente imaginava. 🚀', 'Approved on mobile, just as the client imagined. 🚀', 'Aprobado en el celular, tal como el cliente lo imaginaba. 🚀'],
    ['Depoimento da cliente Carine Guerra', 'Testimonial from client Carine Guerra', 'Testimonio de la clienta Carine Guerra'],
    ['Carine Guerra — Site interativo', 'Carine Guerra — Interactive website', 'Carine Guerra — Sitio interactivo'],
    ['Elogio ao resultado: bem interativo. 💙', 'Praise for the result: very interactive. 💙', 'Elogio al resultado: muy interactivo. 💙'],

    // contato
    ['Vamos construir algo incrível juntos.', "Let's build something amazing together.", 'Construyamos algo increíble juntos.'],
    ['Currículo (PDF)', 'Résumé (PDF, in Portuguese)', 'Currículum (PDF, en portugués)'],
    ['E-mail', 'Email', 'Correo'],
    ['© 2026 Dalton Neres — Todos os direitos reservados', '© 2026 Dalton Neres — All rights reserved', '© 2026 Dalton Neres — Todos los derechos reservados'],

    // pop-up de orçamento
    ['Fechar', 'Close', 'Cerrar'],
    ['Conte sobre o seu projeto', 'Tell me about your project', 'Cuéntame sobre tu proyecto'],
    ['Quanto mais detalhes, mais rápido e preciso fica o orçamento. Leva cerca de 2 minutos.', 'The more details, the faster and more accurate the quote. It takes about 2 minutes.', 'Cuantos más detalles, más rápido y preciso será el presupuesto. Toma unos 2 minutos.'],
    ['O que você precisa?', 'What do you need?', '¿Qué necesitas?'],
    ['Site ou landing page', 'Website or landing page', 'Sitio web o landing page'],
    ['Sistema web', 'Web system', 'Sistema web'],
    ['Automação e chatbot', 'Automation and chatbot', 'Automatización y chatbot'],
    ['Jogo web', 'Web game', 'Juego web'],
    ['Domínio e publicação', 'Domain and publishing', 'Dominio y publicación'],
    ['Outro', 'Other', 'Otro'],
    ['Outro tipo de projeto', 'Another type of project', 'Otro tipo de proyecto'],
    ['Seu nome', 'Your name', 'Tu nombre'],
    ['Como posso te chamar?', 'What should I call you?', '¿Cómo te llamas?'],
    ['(46) 99999-9999', '+1 555 123 4567', '+54 11 1234 5678'],
    ['Conte a sua ideia', 'Share your idea', 'Cuéntame tu idea'],
    ['O que o projeto precisa fazer? Quem vai usar?', 'What does the project need to do? Who will use it?', '¿Qué debe hacer el proyecto? ¿Quién lo va a usar?'],
    ['Funcionalidades que você imagina', 'Features you have in mind', 'Funcionalidades que imaginas'],
    ['Prazo desejado', 'Desired timeline', 'Plazo deseado'],
    ['Selecione', 'Select', 'Selecciona'],
    ['Urgente (até 7 dias)', 'Urgent (up to 7 days)', 'Urgente (hasta 7 días)'],
    ['Até 15 dias', 'Up to 15 days', 'Hasta 15 días'],
    ['Até 30 dias', 'Up to 30 days', 'Hasta 30 días'],
    ['Sem pressa', 'No rush', 'Sin prisa'],
    ['Investimento previsto', 'Expected budget', 'Inversión prevista'],
    ['Até R$ 1.000', 'Up to R$ 1,000', 'Hasta R$ 1.000'],
    ['R$ 1.000 a R$ 3.000', 'R$ 1,000 to R$ 3,000', 'R$ 1.000 a R$ 3.000'],
    ['R$ 3.000 a R$ 8.000', 'R$ 3,000 to R$ 8,000', 'R$ 3.000 a R$ 8.000'],
    ['Acima de R$ 8.000', 'Over R$ 8,000', 'Más de R$ 8.000'],
    ['Prefiro receber uma proposta', "I'd rather receive a proposal", 'Prefiero recibir una propuesta'],
    ['Identidade visual', 'Visual identity', 'Identidad visual'],
    ['Já tenho logo e cores', 'I already have a logo and colors', 'Ya tengo logo y colores'],
    ['Tenho só o logo', 'I only have a logo', 'Solo tengo el logo'],
    ['Preciso criar do zero', 'I need it created from scratch', 'Necesito crearla desde cero'],
    ['Referência (opcional)', 'Reference (optional)', 'Referencia (opcional)'],
    ['Link de um site que você gosta', 'Link to a website you like', 'Enlace de un sitio que te guste'],
    ['E-mail (opcional)', 'Email (optional)', 'Correo (opcional)'],
    ['voce@email.com', 'you@email.com', 'tu@email.com'],
    ['Enviar pelo WhatsApp', 'Send via WhatsApp', 'Enviar por WhatsApp'],
    ['O WhatsApp abre com a mensagem pronta. Você só confirma o envio.', 'WhatsApp opens with the message ready. You just confirm sending it.', 'WhatsApp se abre con el mensaje listo. Solo confirmas el envío.'],

    // funcionalidades do orçamento
    ['Formulário de contato', 'Contact form', 'Formulario de contacto'],
    ['Botão de WhatsApp', 'WhatsApp button', 'Botón de WhatsApp'],
    ['Galeria ou portfólio', 'Gallery or portfolio', 'Galería o portafolio'],
    ['Mais de um idioma', 'More than one language', 'Más de un idioma'],
    ['SEO (aparecer no Google)', 'SEO (appear on Google)', 'SEO (aparecer en Google)'],
    ['Catálogo de produtos', 'Product catalog', 'Catálogo de productos'],
    ['Pagamento online', 'Online payment', 'Pago en línea'],
    ['Cálculo de frete', 'Shipping calculation', 'Cálculo de envío'],
    ['Controle de estoque', 'Stock control', 'Control de stock'],
    ['Painel administrativo', 'Admin panel', 'Panel administrativo'],
    ['Cupons de desconto', 'Discount coupons', 'Cupones de descuento'],
    ['Login de usuários', 'User login', 'Inicio de sesión de usuarios'],
    ['Dashboard e relatórios', 'Dashboard and reports', 'Dashboard e informes'],
    ['Agendamentos', 'Bookings', 'Reservas'],
    ['Cadastro de clientes', 'Customer records', 'Registro de clientes'],
    ['Integração com outro sistema', 'Integration with another system', 'Integración con otro sistema'],
    ['Chatbot no WhatsApp', 'WhatsApp chatbot', 'Chatbot en WhatsApp'],
    ['Respostas automáticas', 'Automatic replies', 'Respuestas automáticas'],
    ['Integração com planilhas', 'Spreadsheet integration', 'Integración con hojas de cálculo'],
    ['Envio de e-mails', 'Email sending', 'Envío de correos'],
    ['Relatórios automáticos', 'Automatic reports', 'Informes automáticos'],
    ['Quiz ou perguntas', 'Quiz or questions', 'Quiz o preguntas'],
    ['Ranking', 'Leaderboard', 'Ranking'],
    ['Pontuação e conquistas', 'Score and achievements', 'Puntuación y logros'],
    ['Login de jogadores', 'Player login', 'Inicio de sesión de jugadores'],
    ['Registrar um domínio novo', 'Register a new domain', 'Registrar un dominio nuevo'],
    ['Apontar um domínio que já tenho (DNS)', 'Point a domain I already own (DNS)', 'Apuntar un dominio que ya tengo (DNS)'],
    ['Certificado HTTPS (cadeado)', 'HTTPS certificate (padlock)', 'Certificado HTTPS (candado)'],
    ['E-mail profissional (@meudominio)', 'Professional email (@mydomain)', 'Correo profesional (@midominio)'],
    ['Publicar site feito com IA ou outra ferramenta', 'Publish a website made with AI or another tool', 'Publicar un sitio hecho con IA u otra herramienta'],
    ['Migrar de hospedagem', 'Migrate hosting', 'Migrar de hosting'],
    ['Redirecionamentos (www, endereço antigo)', 'Redirects (www, old address)', 'Redirecciones (www, dirección antigua)'],

    // avisos e mensagem do WhatsApp
    ['Escolha o tipo de projeto.', 'Choose the type of project.', 'Elige el tipo de proyecto.'],
    ['Informe seu nome.', 'Enter your name.', 'Escribe tu nombre.'],
    ['Informe um WhatsApp com DDD.', 'Enter a WhatsApp number with country code, e.g. +1 555 123 4567.', 'Escribe un WhatsApp con código de país, p. ej. +54 11 1234 5678.'],
    ['Conte um pouco da sua ideia.', 'Tell me a little about your idea.', 'Cuéntame un poco sobre tu idea.'],
    ['Olá! Quero um orçamento.', "Hi! I'd like a quote.", '¡Hola! Quiero un presupuesto.'],
    ['Projeto', 'Project', 'Proyecto'],
    ['Nome', 'Name', 'Nombre'],
    ['Ideia', 'Idea', 'Idea'],
    ['Funcionalidades', 'Features', 'Funcionalidades'],
    ['Prazo', 'Timeline', 'Plazo'],
    ['Investimento', 'Budget', 'Inversión'],
    ['Referência', 'Reference', 'Referencia'],

    // página de suporte técnico
    ['Suporte Técnico | Dalton Neres', 'Tech Support | Dalton Neres', 'Soporte Técnico | Dalton Neres'],
    ['Suporte técnico rápido e confiável: recuperação de iPhone, remoção de vírus, desbloqueio Android e formatação completa de computadores.', 'Fast, reliable tech support: iPhone recovery, virus removal, Android unlocking and full computer reinstallation.', 'Soporte técnico rápido y confiable: recuperación de iPhone, eliminación de virus, desbloqueo de Android y formateo completo de computadoras.'],
    ['Dúvidas', 'FAQ', 'Preguntas'],
    ['Portfólio Dev', 'Dev Portfolio', 'Portafolio Dev'],
    ['SUPORTE', 'TECHNICAL', 'SOPORTE'],
    ['TÉCNICO', 'SUPPORT', 'TÉCNICO'],
    ['Atendimento rápido e confiável para celulares e computadores. Recuperação de acesso, remoção de vírus e formatação completa.', 'Fast, reliable support for phones and computers. Access recovery, virus removal and full reinstallation.', 'Atención rápida y confiable para celulares y computadoras. Recuperación de acceso, eliminación de virus y formateo completo.'],
    ['Ver serviços ↓', 'View services ↓', 'Ver servicios ↓'],
    ['← Voltar ao portfólio', '← Back to portfolio', '← Volver al portafolio'],
    ['Escolha o que você precisa e vamos conversar pelo WhatsApp.', "Choose what you need and let's talk on WhatsApp.", 'Elige lo que necesitas y hablemos por WhatsApp.'],
    ['Recuperação de iPhone', 'iPhone Recovery', 'Recuperación de iPhone'],
    ['Suporte para desbloqueio, recuperação de acesso e reset com segurança.', 'Help with unlocking, access recovery and safe reset.', 'Soporte para desbloqueo, recuperación de acceso y restablecimiento seguro.'],
    ['Solicitar', 'Request', 'Solicitar'],
    ['Remoção de Vírus', 'Virus Removal', 'Eliminación de Virus'],
    ['Limpeza completa de vírus e malwares com ou sem formatação.', 'Complete virus and malware cleanup, with or without reinstalling.', 'Limpieza completa de virus y malware, con o sin formateo.'],
    ['Desbloqueio Android', 'Android Unlocking', 'Desbloqueo de Android'],
    ['Recuperação de acesso em aparelhos bloqueados por conta Google.', 'Access recovery for devices locked by a Google account.', 'Recuperación de acceso en dispositivos bloqueados por cuenta de Google.'],
    ['Formatação Completa', 'Full Reinstallation', 'Formateo Completo'],
    ['Formatação & Sistema', 'Reinstallation & System', 'Formateo y Sistema'],
    ['Instalação do Windows, drivers, Office e otimização total do sistema.', 'Windows, drivers and Office installation, plus full system optimization.', 'Instalación de Windows, drivers, Office y optimización total del sistema.'],
    ['Dúvidas Frequentes', 'Frequently Asked Questions', 'Preguntas Frecuentes'],
    ['Quanto tempo demora?', 'How long does it take?', '¿Cuánto tiempo tarda?'],
    ['Na maioria dos casos, o diagnóstico é feito no mesmo dia. O prazo de conclusão depende do problema e é combinado com você antes de começar.', 'In most cases, the diagnosis is done on the same day. Completion time depends on the problem and is agreed with you before starting.', 'En la mayoría de los casos, el diagnóstico se hace el mismo día. El plazo de entrega depende del problema y se acuerda contigo antes de empezar.'],
    ['Meus dados ficam seguros?', 'Is my data safe?', '¿Mis datos están seguros?'],
    ['Sim. Sempre que possível, faço backup antes de qualquer intervenção e trato suas informações com confidencialidade.', 'Yes. Whenever possible, I make a backup before any work and treat your information confidentially.', 'Sí. Siempre que es posible, hago una copia de seguridad antes de cualquier intervención y trato tu información con confidencialidad.'],
    ['Como funciona o orçamento?', 'How does the quote work?', '¿Cómo funciona el presupuesto?'],
    ['Você descreve o problema pelo formulário, recebe um retorno rápido no WhatsApp com o valor e só autoriza o serviço depois de aprovar.', 'You describe the problem in the form, get a quick reply on WhatsApp with the price, and the work only starts after you approve it.', 'Describes el problema en el formulario, recibes una respuesta rápida por WhatsApp con el precio y solo autorizas el servicio después de aprobarlo.'],
    ['Precisa de ajuda agora?', 'Need help now?', '¿Necesitas ayuda ahora?'],
    ['Descreva o problema e receba um retorno rápido no WhatsApp.', 'Describe the problem and get a quick reply on WhatsApp.', 'Describe el problema y recibe una respuesta rápida por WhatsApp.'],
    ['Chamar no WhatsApp', 'Message on WhatsApp', 'Escribir por WhatsApp'],
    ['Fechar modal', 'Close window', 'Cerrar ventana'],
    ['Modelo do aparelho ou computador', 'Device or computer model', 'Modelo del dispositivo o computadora'],
    ['Descreva o problema', 'Describe the problem', 'Describe el problema'],
    ['Enviar no WhatsApp', 'Send on WhatsApp', 'Enviar por WhatsApp'],
    ['Por favor, preencha ao menos seu nome e a descrição do problema.', 'Please fill in at least your name and the problem description.', 'Por favor, completa al menos tu nombre y la descripción del problema.'],
    ['Olá, me chamo', 'Hi, my name is', 'Hola, me llamo'],
    ['Serviço', 'Service', 'Servicio'],
    ['Modelo', 'Model', 'Modelo'],
    ['Não informado', 'Not provided', 'No informado'],

    // rodapé, privacidade e termos
    ['Última atualização: 28 de dezembro de 2026', 'Last updated: December 28, 2026', 'Última actualización: 28 de diciembre de 2026'],
    ['Política de Privacidade', 'Privacy Policy', 'Política de Privacidad'],
    ['Termos de Uso', 'Terms of Use', 'Términos de Uso'],
    ['Cookies e armazenamento', 'Cookies and storage', 'Cookies y almacenamiento'],
    ['Navegação', 'Navigation', 'Navegación'],
    ['Institucional e legal', 'Legal', 'Información legal'],
    ['Desenvolvimento de sites, sistemas web e automações, com atendimento em todo o Brasil.', 'Development of websites, web systems and automation, serving clients all over Brazil.', 'Desarrollo de sitios web, sistemas web y automatizaciones, con atención en todo Brasil.'],
    ['Seus dados são usados só para responder ao seu contato.', 'Your data is used only to reply to your contact.', 'Tus datos se usan solo para responder a tu contacto.'],
    ['Voltar ao portfólio', 'Back to portfolio', 'Volver al portafolio'],
    ['1. Quem é o responsável', '1. Who is responsible', '1. Quién es el responsable'],
    ['Este site é mantido por Dalton José Neres, desenvolvedor de software em Dois Vizinhos, Paraná, Brasil. Para qualquer assunto sobre seus dados, use o e-mail no fim desta página.', 'This website is maintained by Dalton José Neres, a software developer in Dois Vizinhos, Paraná, Brazil. For any matter regarding your data, use the email at the end of this page.', 'Este sitio es mantenido por Dalton José Neres, desarrollador de software en Dois Vizinhos, Paraná, Brasil. Para cualquier asunto sobre tus datos, usa el correo al final de esta página.'],
    ['2. Dados que você informa', '2. Data you provide', '2. Datos que proporcionas'],
    ['Nos formulários de orçamento e de suporte você pode informar nome, WhatsApp, e-mail, modelo do aparelho e a descrição do que precisa.', 'In the quote and support forms you may provide your name, WhatsApp number, email, device model and a description of what you need.', 'En los formularios de presupuesto y de soporte puedes indicar tu nombre, WhatsApp, correo, modelo del dispositivo y la descripción de lo que necesitas.'],
    ['O site não grava essas informações. Ele apenas monta uma mensagem e abre o WhatsApp; eu só recebo os dados se você confirmar o envio por lá.', 'The website does not store this information. It only prepares a message and opens WhatsApp; I receive the data only if you confirm sending it there.', 'El sitio no guarda esta información. Solo prepara un mensaje y abre WhatsApp; recibo los datos únicamente si confirmas el envío allí.'],
    ['3. Para que uso seus dados', '3. How I use your data', '3. Para qué uso tus datos'],
    ['Uso os dados recebidos para responder ao seu contato, preparar orçamentos e prestar o serviço combinado. Não vendo seus dados.', 'I use the data received to reply to you, prepare quotes and provide the agreed service. I do not sell your data.', 'Uso los datos recibidos para responder a tu contacto, preparar presupuestos y prestar el servicio acordado. No vendo tus datos.'],
    ['4. Cookies e armazenamento', '4. Cookies and storage', '4. Cookies y almacenamiento'],
    ['Este site não cria cookies próprios e não usa ferramentas de análise de visitas ou de publicidade.', 'This website does not set its own cookies and does not use visit analytics or advertising tools.', 'Este sitio no crea cookies propias ni usa herramientas de análisis de visitas o de publicidad.'],
    ['Ele guarda no seu navegador apenas o idioma escolhido, para abrir do mesmo jeito na próxima visita. Você pode apagar essa informação limpando os dados do navegador.', 'It stores in your browser only the chosen language, so it opens the same way on your next visit. You can delete this information by clearing your browser data.', 'Guarda en tu navegador solo el idioma elegido, para abrirse igual en tu próxima visita. Puedes borrar esta información limpiando los datos del navegador.'],
    ['5. Serviços de terceiros', '5. Third-party services', '5. Servicios de terceros'],
    ['Para funcionar, o site usa serviços de outras empresas, que podem receber dados técnicos, como o endereço IP e o tipo de navegador, e seguem as próprias políticas:', 'To work, the website uses services from other companies, which may receive technical data, such as your IP address and browser type, and follow their own policies:', 'Para funcionar, el sitio usa servicios de otras empresas, que pueden recibir datos técnicos, como la dirección IP y el tipo de navegador, y siguen sus propias políticas:'],
    ['Hospedagem do site, que entrega as páginas ao seu navegador.', 'Website hosting, which delivers the pages to your browser.', 'Alojamiento del sitio, que entrega las páginas a tu navegador.'],
    ['jsDelivr, que fornece os ícones das tecnologias.', 'jsDelivr, which provides the technology icons.', 'jsDelivr, que proporciona los íconos de las tecnologías.'],
    ['YouTube, que fornece a imagem de capa e o vídeo do case. O vídeo só é carregado quando você clica nele e, a partir daí, o YouTube pode usar cookies.', 'YouTube, which provides the cover image and the success story video. The video loads only when you click it and, from then on, YouTube may use cookies.', 'YouTube, que proporciona la imagen de portada y el video del caso de éxito. El video se carga solo cuando haces clic en él y, a partir de ahí, YouTube puede usar cookies.'],
    ['WhatsApp, quando você decide enviar uma mensagem.', 'WhatsApp, when you decide to send a message.', 'WhatsApp, cuando decides enviar un mensaje.'],
    ['6. Suporte técnico', '6. Tech support', '6. Soporte técnico'],
    ['Em serviços de suporte, acesso apenas o necessário para resolver o problema e trato as informações do aparelho com confidencialidade.', 'In support services, I access only what is needed to solve the problem and treat the information on the device confidentially.', 'En los servicios de soporte, accedo solo a lo necesario para resolver el problema y trato la información del dispositivo con confidencialidad.'],
    ['7. Por quanto tempo guardo', '7. How long I keep data', '7. Cuánto tiempo conservo los datos'],
    ['Mantenho as conversas e os dados do serviço pelo tempo necessário para o atendimento, a garantia do que foi combinado e o cumprimento de obrigações legais. Depois disso, ou se você pedir, eles são apagados quando a lei permitir.', 'I keep conversations and service data for as long as needed to assist you, honor what was agreed and comply with legal obligations. After that, or at your request, they are deleted where the law allows.', 'Conservo las conversaciones y los datos del servicio durante el tiempo necesario para la atención, el cumplimiento de lo acordado y las obligaciones legales. Después, o si lo pides, se eliminan cuando la ley lo permita.'],
    ['8. Seus direitos', '8. Your rights', '8. Tus derechos'],
    ['A Lei Geral de Proteção de Dados (Lei nº 13.709/2018) garante a você, entre outros direitos:', "Brazil's General Data Protection Law (LGPD, Law No. 13,709/2018) guarantees you, among other rights:", 'La Ley General de Protección de Datos de Brasil (LGPD, Ley n.º 13.709/2018) te garantiza, entre otros derechos:'],
    ['Confirmar se tenho dados seus e acessá-los.', 'To confirm whether I hold your data and access it.', 'Confirmar si tengo datos tuyos y acceder a ellos.'],
    ['Corrigir dados incompletos ou desatualizados.', 'To correct incomplete or outdated data.', 'Corregir datos incompletos o desactualizados.'],
    ['Pedir a exclusão dos dados ou retirar o seu consentimento.', 'To request deletion of the data or withdraw your consent.', 'Pedir la eliminación de los datos o retirar tu consentimiento.'],
    ['Saber com quem os dados foram compartilhados.', 'To know with whom the data was shared.', 'Saber con quién se compartieron los datos.'],
    ['9. Mudanças nesta política', '9. Changes to this policy', '9. Cambios en esta política'],
    ['Esta política pode ser atualizada. A data no início da página mostra a versão em vigor.', 'This policy may be updated. The date at the top of the page shows the current version.', 'Esta política puede actualizarse. La fecha al inicio de la página muestra la versión vigente.'],
    ['1. Sobre este site', '1. About this website', '1. Sobre este sitio'],
    ['Este site apresenta o portfólio e os serviços de Dalton José Neres. Ao navegar por ele, você concorda com estes termos.', 'This website presents the portfolio and services of Dalton José Neres. By browsing it, you agree to these terms.', 'Este sitio presenta el portafolio y los servicios de Dalton José Neres. Al navegar por él, aceptas estos términos.'],
    ['2. Orçamentos e contratação', '2. Quotes and hiring', '2. Presupuestos y contratación'],
    ['Enviar um pedido de orçamento não gera compromisso para nenhuma das partes. Escopo, preço, prazo e forma de pagamento são combinados por escrito antes do início do serviço.', 'Sending a quote request creates no commitment for either party. Scope, price, timeline and payment terms are agreed in writing before the service begins.', 'Enviar una solicitud de presupuesto no genera compromiso para ninguna de las partes. El alcance, el precio, el plazo y la forma de pago se acuerdan por escrito antes de iniciar el servicio.'],
    ['3. Suporte técnico', '3. Tech support', '3. Soporte técnico'],
    ['Serviços de desbloqueio e recuperação de acesso são feitos apenas para o dono do aparelho ou com autorização dele, e pode ser pedida uma comprovação.', 'Unlocking and access recovery services are provided only to the owner of the device or with their authorization, and proof may be requested.', 'Los servicios de desbloqueo y recuperación de acceso se realizan solo para el dueño del dispositivo o con su autorización, y se puede pedir un comprobante.'],
    ['Sempre que possível, faça uma cópia dos seus arquivos antes de entregar o aparelho.', 'Whenever possible, back up your files before handing over the device.', 'Siempre que sea posible, haz una copia de tus archivos antes de entregar el dispositivo.'],
    ['4. Conteúdo e direitos autorais', '4. Content and copyright', '4. Contenido y derechos de autor'],
    ['Os textos, o logo e o código deste site pertencem a Dalton José Neres e não podem ser copiados para uso comercial sem autorização.', 'The texts, logo and code of this website belong to Dalton José Neres and may not be copied for commercial use without authorization.', 'Los textos, el logo y el código de este sitio pertenecen a Dalton José Neres y no pueden copiarse para uso comercial sin autorización.'],
    ['Marcas, nomes e imagens de clientes e de tecnologias pertencem aos seus donos e aparecem aqui apenas para apresentar os trabalhos.', 'Trademarks, names and images of clients and technologies belong to their owners and appear here only to present the work.', 'Las marcas, los nombres y las imágenes de clientes y tecnologías pertenecen a sus dueños y aparecen aquí solo para presentar los trabajos.'],
    ['5. Projetos planejados', '5. Planned projects', '5. Proyectos planificados'],
    ['Os itens em "Próximos projetos" são planos de estudo e desenvolvimento. Eles podem mudar ou não ser concluídos.', 'The items under "Upcoming projects" are study and development plans. They may change or not be completed.', 'Los elementos de "Próximos proyectos" son planes de estudio y desarrollo. Pueden cambiar o no completarse.'],
    ['6. Links para outros sites', '6. Links to other websites', '6. Enlaces a otros sitios'],
    ['O site tem links para projetos, redes sociais e serviços de terceiros. Cada um segue as próprias regras, e eu não controlo o conteúdo deles.', 'The website has links to projects, social networks and third-party services. Each follows its own rules, and I do not control the content of third parties.', 'El sitio tiene enlaces a proyectos, redes sociales y servicios de terceros. Cada uno sigue sus propias reglas y no controlo el contenido de terceros.'],
    ['7. Uso adequado', '7. Proper use', '7. Uso adecuado'],
    ['Não use o site para enviar informações falsas, tentar invadir sistemas ou prejudicar o funcionamento das páginas.', 'Do not use the website to send false information, attempt to break into systems or disrupt the pages.', 'No uses el sitio para enviar información falsa, intentar vulnerar sistemas o perjudicar el funcionamiento de las páginas.'],
    ['8. Responsabilidade', '8. Liability', '8. Responsabilidad'],
    ['Procuro manter as informações corretas e o site no ar, mas podem ocorrer erros ou interrupções. Nada nestes termos reduz os direitos que a lei garante a você.', 'I try to keep the information correct and the website online, but errors or interruptions may occur. Nothing in these terms reduces the rights the law guarantees you.', 'Procuro mantener la información correcta y el sitio en línea, pero pueden ocurrir errores o interrupciones. Nada en estos términos reduce los derechos que la ley te garantiza.'],
    ['9. Lei aplicável e idioma', '9. Governing law and language', '9. Ley aplicable e idioma'],
    ['Estes termos seguem as leis do Brasil. As versões em inglês e espanhol são traduções; em caso de dúvida, vale o texto em português.', 'These terms follow the laws of Brazil. The English and Spanish versions are translations; in case of doubt, the Portuguese text prevails.', 'Estos términos siguen las leyes de Brasil. Las versiones en inglés y español son traducciones; en caso de duda, prevalece el texto en portugués.'],
    ['Fale comigo', 'Get in touch', 'Habla conmigo'],
    ['Dúvidas ou pedidos sobre este documento? Escreva para:', 'Questions or requests about this document? Write to:', '¿Dudas o solicitudes sobre este documento? Escribe a:'],
    ['Como o site de Dalton Neres trata os dados de quem visita e entra em contato.', "How Dalton Neres's website handles the data of visitors and people who get in touch.", 'Cómo el sitio de Dalton Neres trata los datos de quienes lo visitan y se ponen en contacto.'],
    ['As regras para usar este site e pedir orçamentos.', 'The rules for using this website and requesting quotes.', 'Las reglas para usar este sitio y pedir presupuestos.'],
    ['Política de Privacidade | Dalton Neres', 'Privacy Policy | Dalton Neres', 'Política de Privacidad | Dalton Neres'],
    ['Termos de Uso | Dalton Neres', 'Terms of Use | Dalton Neres', 'Términos de Uso | Dalton Neres'],

    // página 404
    ['404 - Página não encontrada', '404 - Page not found', '404 - Página no encontrada'],
    ['Ooops, parece um fantasma!', 'Oops, looks like a ghost!', '¡Uy, parece un fantasma!'],
    ['A página que você procura não pôde ser encontrada. Volte para o início', 'The page you are looking for could not be found. Return to the home page by', 'No se pudo encontrar la página que buscas. Vuelve al inicio'],
    ['clicando aqui', 'clicking here', 'haciendo clic aquí']
  ];

  // Textos com nome de projeto no meio (descrição das imagens)
  const PADROES = [
    [/^(.+) em notebook, tablet e celular$/, '$1 on laptop, tablet and phone', '$1 en notebook, tablet y celular'],
    [/^(.+) no notebook$/, '$1 on a laptop', '$1 en notebook'],
    [/^(.+) no tablet$/, '$1 on a tablet', '$1 en tablet'],
    [/^(.+) no celular$/, '$1 on a phone', '$1 en celular']
  ];

  const IDIOMAS = { pt: ['pt-br', 'Português'], en: ['en', 'English'], es: ['es', 'Español'] };
  const ATRIBUTOS = ['aria-label', 'title', 'alt', 'placeholder'];
  const mapa = new Map(TEXTOS.map(([pt, en, es]) => [pt, { en, es }]));
  const originais = new WeakMap(); // guarda o português de cada nó para poder voltar
  let atual = 'pt';

  // Traduz um texto solto; os outros scripts usam esta função.
  function t(texto) {
    if (atual === 'pt') return texto;
    const chave = texto.replace(/\s+/g, ' ').trim();
    const achou = mapa.get(chave);
    if (achou) return achou[atual];
    const padrao = PADROES.find(([re]) => re.test(chave));
    return padrao ? chave.replace(padrao[0], padrao[atual === 'en' ? 1 : 2]) : texto;
  }

  function trocar(no, campo, valor, gravar) {
    if (!valor || !valor.trim()) return;
    if (!originais.has(no)) originais.set(no, {});
    const guardados = originais.get(no);
    if (!(campo in guardados)) {
      const chave = valor.replace(/\s+/g, ' ').trim();
      if (!mapa.has(chave) && !PADROES.some(([re]) => re.test(chave))) return;
      guardados[campo] = valor;
    }
    const pt = guardados[campo];
    const novo = t(pt);
    // mantém os espaços das pontas, que separam o texto do elemento vizinho
    gravar(novo === pt ? pt : pt.match(/^\s*/)[0] + novo + pt.match(/\s*$/)[0]);
  }

  function traduzirPagina() {
    const nos = document.createTreeWalker(document.documentElement, NodeFilter.SHOW_TEXT, {
      acceptNode: n => n.parentElement.closest('script, style, .lang-switch') ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT
    });
    while (nos.nextNode()) {
      const no = nos.currentNode;
      trocar(no, 'texto', no.data, v => { no.data = v; });
    }
    document.querySelectorAll(ATRIBUTOS.map(a => `[${a}]`).join(',')).forEach(el => {
      if (el.closest('.lang-switch')) return;
      ATRIBUTOS.forEach(a => trocar(el, a, el.getAttribute(a), v => el.setAttribute(a, v)));
    });
    const desc = document.querySelector('meta[name="description"]');
    if (desc) trocar(desc, 'content', desc.content, v => { desc.content = v; });
  }

  function definirIdioma(idioma) {
    atual = IDIOMAS[idioma] ? idioma : 'pt';
    document.documentElement.lang = IDIOMAS[atual][0];
    traduzirPagina();
    document.querySelectorAll('.lang-switch button').forEach((b, i) => {
      b.setAttribute('aria-pressed', b.dataset.lang === atual);
      if (b.dataset.lang === atual) b.parentElement.style.setProperty('--pos', i);
    });
  }

  function salvar(idioma) {
    try { localStorage.setItem('idioma', idioma); } catch { /* navegação privada */ }
  }

  function escolher(codigo) {
    definirIdioma(codigo);
    salvar(codigo);
    // tira o ?lang= do endereço para não desfazer a escolha ao recarregar
    const url = new URL(location.href);
    if (url.searchParams.has('lang')) {
      url.searchParams.delete('lang');
      history.replaceState(null, '', url);
    }
  }

  // Arrastar a marca azul até o idioma (mouse ou dedo); ao soltar, vale o mais próximo.
  function permitirArrastar(grupo) {
    const botoes = [...grupo.querySelectorAll('button')];
    let inicio = null, pos = null, arrastou = false;

    grupo.addEventListener('pointerdown', e => {
      arrastou = false;
      pos = null;
      inicio = e.isPrimary && e.button === 0 ? e.clientX : null;
    });
    grupo.addEventListener('pointermove', e => {
      if (inicio === null) return;
      if (!arrastou) {
        if (Math.abs(e.clientX - inicio) < 5) return; // ainda é um clique
        arrastou = true;
        grupo.setPointerCapture(e.pointerId);
        grupo.classList.add('arrastando');
      }
      const primeiro = botoes[0].getBoundingClientRect();
      pos = Math.min(botoes.length - 1, Math.max(0, (e.clientX - primeiro.left) / primeiro.width - .5));
      grupo.style.setProperty('--pos', pos);
    });
    const soltar = e => {
      if (inicio === null) return;
      inicio = null;
      grupo.classList.remove('arrastando');
      if (!arrastou) return;
      if (e.type === 'pointerup') escolher(botoes[Math.round(pos)].dataset.lang);
      else definirIdioma(atual); // gesto interrompido: volta para onde estava
    };
    grupo.addEventListener('pointerup', soltar);
    grupo.addEventListener('pointercancel', soltar);
    window.addEventListener('pointerup', soltar); // soltou fora sem ter arrastado
    // o navegador pode disparar um clique no fim do arraste; ele não conta
    grupo.addEventListener('click', e => {
      if (arrastou && e.detail) e.stopPropagation();
      arrastou = false;
    }, true);
  }

  // Botões PT / EN / ES no menu
  const menuToggle = document.getElementById('menuToggle');
  if (menuToggle) {
    const grupo = document.createElement('div');
    grupo.className = 'lang-switch';
    grupo.setAttribute('role', 'group');
    grupo.setAttribute('aria-label', 'Idioma / Language');
    Object.entries(IDIOMAS).forEach(([codigo, [lang, nome]]) => {
      const b = document.createElement('button');
      b.type = 'button';
      b.dataset.lang = codigo;
      b.lang = lang;
      b.title = nome;
      b.setAttribute('aria-label', nome);
      b.textContent = codigo.toUpperCase();
      b.addEventListener('click', () => escolher(codigo));
      grupo.append(b);
    });
    permitirArrastar(grupo);
    menuToggle.before(grupo);
  }

  // Ordem: link com ?lang=en, última escolha do visitante, português
  const doLink = new URLSearchParams(location.search).get('lang');
  let salvo = null;
  try { salvo = localStorage.getItem('idioma'); } catch { /* navegação privada */ }
  if (IDIOMAS[doLink]) salvar(doLink);
  definirIdioma(IDIOMAS[doLink] ? doLink : salvo);

  window.t = t;
})();
