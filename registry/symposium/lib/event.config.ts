import type { EventConfig } from "@/registry/default/lib/eventcn/types"

/**
 * Tudo o que aparece no site sai daqui. Este evento é fictício: troque os
 * dados pelos do seu.
 */
export const event: EventConfig = {
  name: "Estuário 2027",
  description:
    "Três dias de artigos, oficinas e robótica para quem estuda e faz computação na Amazônia.",
  locale: "pt-BR",
  timeZone: "America/Belem",
  start: "2027-05-19T08:30:00-03:00",
  end: "2027-05-21T18:00:00-03:00",
  basePath: "",
  contact: {
    label: "ola@estuario.example",
    href: "mailto:ola@estuario.example",
  },
  register: { label: "Fazer inscrição", href: "https://example.com/inscricao" },
  venue: {
    name: "Centro de Convenções do Estuário",
    address: "Avenida das Mangueiras, 1200, Campus II",
    city: "Belém, Pará",
    mapUrl: "https://www.openstreetmap.org/#map=14/-1.4558/-48.4902",
    directions: [
      {
        title: "De ônibus",
        description:
          "As linhas que passam pelo terminal do campus param a 200 metros da entrada principal.",
      },
      {
        title: "De barco",
        description:
          "Do trapiche municipal, siga a pé pela orla por cerca de 15 minutos.",
      },
      {
        title: "De avião",
        description:
          "O aeroporto fica a 11 km. Reserve 40 minutos no fim da tarde.",
      },
    ],
    accessibility: [
      "Entrada em nível e elevador para todos os andares",
      "Intérprete de Libras nas palestras do auditório",
      "Sala silenciosa aberta durante todo o evento",
    ],
  },
  tracks: [
    { id: "ia", name: "Inteligência artificial" },
    { id: "sistemas", name: "Sistemas" },
    { id: "educacao", name: "Educação" },
  ],
  speakers: [
    {
      id: "lucia",
      name: "Lúcia Tavares",
      role: "Professora",
      organization: "Universidade do Estuário",
      bio: "Pesquisa modelos de linguagem para línguas indígenas com poucos dados escritos.",
    },
    {
      id: "davi",
      name: "Davi Monteiro",
      role: "Engenheiro de dados",
      organization: "Rede Maré",
      bio: "Mantém sensores de nível de rio em comunidades sem conexão estável.",
    },
    {
      id: "iara",
      name: "Iara Nascimento",
      role: "Pesquisadora",
      organization: "Instituto Várzea",
      bio: "Estuda visão computacional para contagem de fauna em áreas alagadas.",
    },
    {
      id: "caio",
      name: "Caio Brandão",
      role: "Desenvolvedor",
      organization: "Coletivo Trapiche",
      bio: "Ensina programação em escolas ribeirinhas com material impresso.",
    },
    {
      id: "marina",
      name: "Marina Queiroz",
      role: "Professora",
      organization: "Escola Técnica do Guamá",
      bio: "Coordena a equipe de robótica e escreve sobre avaliação em laboratório.",
    },
    {
      id: "otavio",
      name: "Otávio Reis",
      role: "Doutorando",
      organization: "Universidade do Estuário",
      bio: "Trabalha com redes tolerantes a atraso em embarcações.",
    },
  ],
  sessions: [
    {
      id: "credenciamento",
      title: "Credenciamento e café",
      kind: "break",
      start: "2027-05-19T08:30:00-03:00",
      end: "2027-05-19T09:30:00-03:00",
    },
    {
      id: "abertura",
      title: "Modelos de linguagem para quem tem pouco texto",
      start: "2027-05-19T09:30:00-03:00",
      end: "2027-05-19T10:30:00-03:00",
      format: "Palestra",
      trackId: "ia",
      room: "Auditório",
      speakerIds: ["lucia"],
      abstract:
        "Boa parte das línguas da Amazônia tem poucas páginas digitalizadas. A palestra mostra o que dá para treinar com esse volume, o que não dá e como combinar gravações de campo com revisão de falantes.\n\nNo fim, Lúcia abre os dados e os erros do projeto que coordena desde 2023.",
      links: [{ label: "Dados do projeto", href: "https://example.com/dados" }],
    },
    {
      id: "fauna",
      title: "Contar aves em área alagada com câmeras baratas",
      start: "2027-05-19T11:00:00-03:00",
      end: "2027-05-19T12:00:00-03:00",
      format: "Artigo",
      trackId: "ia",
      room: "Sala 1",
      speakerIds: ["iara"],
      abstract:
        "Comparação de três detectores rodando em placas de baixo consumo, com oito meses de imagens de uma reserva de várzea.",
    },
    {
      id: "rios",
      title: "Sensores de rio que funcionam sem internet",
      start: "2027-05-19T11:00:00-03:00",
      end: "2027-05-19T12:00:00-03:00",
      format: "Artigo",
      trackId: "sistemas",
      room: "Sala 2",
      speakerIds: ["davi"],
      abstract:
        "Como a Rede Maré guarda, comprime e sincroniza medições quando a conexão volta por poucos minutos ao dia.",
    },
    {
      id: "almoco-1",
      title: "Almoço",
      kind: "break",
      start: "2027-05-19T12:00:00-03:00",
      end: "2027-05-19T14:00:00-03:00",
    },
    {
      id: "oficina-chat",
      title: "Oficina: um assistente que cita a fonte",
      start: "2027-05-19T14:00:00-03:00",
      end: "2027-05-19T17:00:00-03:00",
      format: "Oficina",
      level: "Intermediário",
      trackId: "ia",
      room: "Laboratório 3",
      speakerIds: ["lucia", "otavio"],
      abstract:
        "Você sai com um assistente que responde sobre documentos da sua escolha e mostra de onde tirou cada resposta. Traga um computador com Node.js instalado.",
    },
    {
      id: "oficina-papel",
      title: "Oficina: pensamento computacional sem computador",
      start: "2027-05-19T14:00:00-03:00",
      end: "2027-05-19T16:00:00-03:00",
      format: "Oficina",
      level: "Iniciante",
      trackId: "educacao",
      room: "Sala 1",
      speakerIds: ["caio"],
      abstract:
        "Atividades com papel, corda e cartas para professores que não têm laboratório. O material fica com os participantes.",
    },
    {
      id: "posteres",
      title: "Sessão de pôsteres",
      start: "2027-05-19T16:30:00-03:00",
      end: "2027-05-19T18:00:00-03:00",
      format: "Pôsteres",
      room: "Saguão",
      abstract:
        "Resumos expandidos apresentados pelos autores. A votação do público fecha às 17h45.",
    },
    {
      id: "redes",
      title: "Redes que esperam o barco chegar",
      start: "2027-05-20T09:00:00-03:00",
      end: "2027-05-20T10:00:00-03:00",
      format: "Palestra",
      trackId: "sistemas",
      room: "Auditório",
      speakerIds: ["otavio"],
      abstract:
        "Embarcações de linha carregam mensagens entre comunidades. Otávio mostra o protocolo, os atrasos medidos e o que acontece na seca.",
    },
    {
      id: "cafe-2",
      title: "Café",
      kind: "break",
      start: "2027-05-20T10:00:00-03:00",
      end: "2027-05-20T10:30:00-03:00",
    },
    {
      id: "avaliacao",
      title: "Avaliar laboratório sem decorar comando",
      start: "2027-05-20T10:30:00-03:00",
      end: "2027-05-20T11:30:00-03:00",
      format: "Relato",
      trackId: "educacao",
      room: "Sala 1",
      speakerIds: ["marina"],
      abstract:
        "Quatro semestres de rubricas abertas em disciplinas de robótica, com o que os estudantes acharam delas.",
    },
    {
      id: "bancos",
      title: "Bancos de dados pequenos em máquinas antigas",
      start: "2027-05-20T10:30:00-03:00",
      end: "2027-05-20T11:30:00-03:00",
      format: "Artigo",
      trackId: "sistemas",
      room: "Sala 2",
      speakerIds: ["davi"],
      abstract:
        "Medições de leitura e escrita em computadores de dez anos doados a escolas públicas.",
    },
    {
      id: "seguidor",
      title: "Competição de robôs seguidores de linha",
      start: "2027-05-20T14:00:00-03:00",
      end: "2027-05-20T17:00:00-03:00",
      format: "Competição",
      room: "Quadra coberta",
      speakerIds: ["marina"],
      abstract:
        "Equipes de até quatro pessoas. São duas baterias por equipe, e vale o melhor tempo.",
      links: [{ label: "Edital", href: "https://example.com/edital" }],
    },
    {
      id: "roda",
      title: "Roda de conversa: trabalhar com tecnologia morando no Norte",
      start: "2027-05-21T09:00:00-03:00",
      end: "2027-05-21T10:30:00-03:00",
      format: "Conversa",
      room: "Auditório",
      speakerIds: ["caio", "iara", "davi"],
      abstract:
        "Três trajetórias diferentes, com tempo para perguntas do público sobre trabalho remoto, pesquisa e serviço público.",
    },
    {
      id: "sumo",
      title: "Competição de robôs sumô",
      start: "2027-05-21T14:00:00-03:00",
      end: "2027-05-21T16:30:00-03:00",
      format: "Competição",
      room: "Quadra coberta",
      speakerIds: ["marina"],
      abstract: "Robôs de até 3 kg. A pesagem começa às 13h.",
      links: [{ label: "Edital", href: "https://example.com/edital" }],
    },
    {
      id: "encerramento",
      title: "Premiação e encerramento",
      start: "2027-05-21T17:00:00-03:00",
      end: "2027-05-21T18:00:00-03:00",
      format: "Cerimônia",
      room: "Auditório",
      abstract:
        "Entrega dos prêmios de melhor artigo, pôster e das competições.",
    },
  ],
  deadlines: [
    {
      id: "abertura-submissao",
      title: "Abertura das submissões",
      date: "2026-12-01T00:00:00-03:00",
    },
    {
      id: "submissao",
      title: "Envio de trabalhos",
      date: "2027-03-01T23:59:00-03:00",
      previousDate: "2027-02-15T23:59:00-03:00",
      description: "Artigos completos, resumos expandidos e oficinas.",
    },
    {
      id: "resultado",
      title: "Resultado da avaliação",
      date: "2027-04-05T18:00:00-03:00",
      description: "Os pareceres chegam por e-mail a todos os autores.",
    },
    {
      id: "versao-final",
      title: "Versão final",
      date: "2027-04-23T23:59:00-03:00",
      description: "Arquivo com autores identificados, pronto para os anais.",
    },
    {
      id: "evento",
      title: "Início do evento",
      date: "2027-05-19T08:30:00-03:00",
    },
  ],
  submission: {
    description:
      "Recebemos pesquisa concluída, trabalho em andamento e relato de experiência. A avaliação é duplo-cega.",
    href: "https://example.com/submissao",
    deadline: "2027-03-01T23:59:00-03:00",
    topics: [
      "Inteligência artificial e dados",
      "Sistemas embarcados e robótica",
      "Redes e computação em áreas remotas",
      "Ensino de computação",
      "Interação humano-computador",
      "Computação e meio ambiente",
      "Engenharia de software",
      "Acessibilidade",
    ],
    types: [
      {
        title: "Artigo completo",
        description: "Pesquisa concluída, com resultados e discussão.",
        length: "De 8 a 12 páginas, com 20 minutos de apresentação",
      },
      {
        title: "Resumo expandido",
        description: "Trabalho em andamento, apresentado como pôster.",
        length: "De 3 a 5 páginas",
      },
      {
        title: "Oficina",
        description: "Atividade prática para até 30 pessoas.",
        length: "Proposta de 1 página, com 2 ou 3 horas de duração",
      },
    ],
    resources: [
      { label: "Modelo em LaTeX", href: "https://example.com/latex" },
      { label: "Modelo em Word", href: "https://example.com/word" },
      { label: "Normas de submissão", href: "https://example.com/normas" },
    ],
  },
  committee: [
    {
      title: "Coordenação geral",
      members: [
        { name: "Helena Prado", affiliation: "Universidade do Estuário" },
        { name: "Rui Cardoso", affiliation: "Escola Técnica do Guamá" },
      ],
    },
    {
      title: "Comitê científico",
      members: [
        {
          name: "Lúcia Tavares",
          role: "Presidência",
          affiliation: "Universidade do Estuário",
        },
        { name: "Benedito Lemos", affiliation: "Instituto Várzea" },
        { name: "Sofia Amaral", affiliation: "Universidade da Foz" },
        { name: "Tomé Figueira", affiliation: "Universidade da Foz" },
      ],
    },
    {
      title: "Organização estudantil",
      members: [
        { name: "Bia Santana", role: "Comunicação" },
        { name: "Jonas Pinheiro", role: "Robótica" },
        { name: "Nara Oliveira", role: "Credenciamento" },
        { name: "Vitor Assis", role: "Site" },
      ],
    },
  ],
  tickets: {
    currency: "BRL",
    items: [
      {
        id: "estudante",
        name: "Estudante",
        price: 0,
        description: "Graduação, técnico e ensino médio.",
        includes: [
          "Todas as palestras e sessões",
          "Uma oficina",
          "Certificado",
        ],
        href: "https://example.com/inscricao/estudante",
        note: "Leve o comprovante de matrícula no credenciamento.",
      },
      {
        id: "profissional",
        name: "Profissional",
        price: 80,
        description: "Docentes, pós-graduação e público em geral.",
        includes: [
          "Todas as palestras e sessões",
          "Duas oficinas",
          "Certificado",
        ],
        href: "https://example.com/inscricao/profissional",
      },
      {
        id: "equipe",
        name: "Equipe de robótica",
        price: 120,
        description: "Até quatro pessoas, nas duas competições.",
        includes: ["Inscrição dos integrantes", "Bancada no laboratório"],
        status: "soon",
        note: "Abre em 5 de abril, junto com o edital.",
      },
    ],
  },
  sponsors: [
    {
      title: "Realização",
      size: "lg",
      sponsors: [
        { name: "Universidade do Estuário", href: "https://example.com" },
        { name: "Escola Técnica do Guamá", href: "https://example.com" },
      ],
    },
    {
      title: "Apoio",
      size: "sm",
      sponsors: [
        { name: "Rede Maré" },
        { name: "Instituto Várzea" },
        { name: "Coletivo Trapiche" },
        { name: "Livraria Foz" },
        { name: "Café do Porto" },
      ],
    },
  ],
  questions: [
    {
      question: "Preciso apresentar trabalho para participar?",
      answer:
        "Não. A inscrição de ouvinte dá acesso a todas as palestras, sessões e competições.",
    },
    {
      question: "O evento emite certificado?",
      answer:
        "Sim, para quem registrar presença em pelo menos 75% das atividades. Autores recebem também o certificado de apresentação.",
    },
    {
      question: "Os artigos são publicados?",
      answer:
        "Artigos completos e resumos expandidos aceitos entram nos anais, com acesso aberto.",
    },
    {
      question: "Posso participar a distância?",
      answer:
        "As palestras do auditório têm transmissão ao vivo. Oficinas e pôsteres são só presenciais.",
    },
  ],
  photos: [
    {
      id: "posteres",
      album: "2026",
      src: "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6a/ICCV_2011_Poster_Session%2C_Barcelona.jpg/960px-ICCV_2011_Poster_Session%2C_Barcelona.jpg",
      width: 960,
      height: 720,
      alt: "Vista de cima de uma sessão de pôsteres lotada",
      caption: "Sessão de pôsteres",
      credit: {
        label: "Tim Sheerman-Chase (CC BY 2.0)",
        href: "https://commons.wikimedia.org/wiki/File:ICCV_2011_Poster_Session,_Barcelona.jpg",
      },
    },
    {
      id: "sala",
      album: "2025",
      src: "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d8/UWindsor_Human_Kinetics_Classroom.jpg/960px-UWindsor_Human_Kinetics_Classroom.jpg",
      width: 960,
      height: 1280,
      alt: "Púlpito de madeira e carteiras em uma sala de aula vazia",
      caption: "Sala antes da primeira oficina",
      credit: {
        label: "Timothygetsschooled (domínio público)",
        href: "https://commons.wikimedia.org/wiki/File:UWindsor_Human_Kinetics_Classroom.jpg",
      },
    },
    {
      id: "quadro",
      album: "2026",
      src: "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f2/Hackathon_Participant_from_ETH_Z%C3%BCrich_picture_number_3.jpg/960px-Hackathon_Participant_from_ETH_Z%C3%BCrich_picture_number_3.jpg",
      width: 960,
      height: 639,
      alt: "Silhueta de uma pessoa digitando em frente a um quadro branco",
      caption: "Oficina no laboratório",
      credit: {
        label: "Arthur Gamsa (CC BY 4.0)",
        href: "https://commons.wikimedia.org/wiki/File:Hackathon_Participant_from_ETH_Z%C3%BCrich_picture_number_3.jpg",
      },
    },
    {
      id: "teatro",
      album: "2025",
      src: "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5f/FOSDEM_2008_Main_lecture_theatre.jpg/960px-FOSDEM_2008_Main_lecture_theatre.jpg",
      width: 960,
      height: 638,
      alt: "Auditório em rampa com público sentado",
      caption: "Abertura",
      credit: {
        label: "Stevenfruitsmaak (CC BY 2.5)",
        href: "https://commons.wikimedia.org/wiki/File:FOSDEM_2008_Main_lecture_theatre.jpg",
      },
    },
    {
      id: "plateia",
      album: "2025",
      src: "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/50/Audience_-_Strategic_Transformations_-_Museums_in_21st_Century_-_International_Conference_and_Seminar_-_Science_City_-_Kolkata_2014-02-13_2295.JPG/960px-Audience_-_Strategic_Transformations_-_Museums_in_21st_Century_-_International_Conference_and_Seminar_-_Science_City_-_Kolkata_2014-02-13_2295.JPG",
      width: 960,
      height: 638,
      alt: "Plateia em poltronas azuis esperando a palestra",
      caption: "Plateia do auditório",
      credit: {
        label: "Biswarup Ganguly (CC BY 3.0)",
        href: "https://commons.wikimedia.org/wiki/File:Audience_-_Strategic_Transformations_-_Museums_in_21st_Century_-_International_Conference_and_Seminar_-_Science_City_-_Kolkata_2014-02-13_2295.JPG",
      },
    },
    {
      id: "mesa",
      album: "2026",
      src: "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f0/Hackathon_Participant_from_ETH_Z%C3%BCrich.jpg/960px-Hackathon_Participant_from_ETH_Z%C3%BCrich.jpg",
      width: 960,
      height: 639,
      alt: "Pessoa de óculos conversando diante de um notebook",
      caption: "Maratona de programação",
      credit: {
        label: "Arthur Gamsa (CC BY 4.0)",
        href: "https://commons.wikimedia.org/wiki/File:Hackathon_Participant_from_ETH_Z%C3%BCrich.jpg",
      },
    },
    {
      id: "teatro-2",
      album: "2025",
      src: "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/76/FOSDEM_2008_Main_lecture_theatre_2.jpg/960px-FOSDEM_2008_Main_lecture_theatre_2.jpg",
      width: 960,
      height: 638,
      alt: "Auditório visto do alto durante uma palestra",
      caption: "Palestra de encerramento",
      credit: {
        label: "Stevenfruitsmaak (CC BY 2.5)",
        href: "https://commons.wikimedia.org/wiki/File:FOSDEM_2008_Main_lecture_theatre_2.jpg",
      },
    },
    {
      id: "palco",
      album: "2026",
      src: "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4d/Audience_-_Strategic_Transformations_-_Museums_in_21st_Century_-_International_Conference_and_Seminar_-_Science_City_-_Kolkata_2014-02-13_2296.JPG/960px-Audience_-_Strategic_Transformations_-_Museums_in_21st_Century_-_International_Conference_and_Seminar_-_Science_City_-_Kolkata_2014-02-13_2296.JPG",
      width: 960,
      height: 638,
      alt: "Auditório amplo visto do palco",
      caption: "Auditório",
      credit: {
        label: "Biswarup Ganguly (CC BY 3.0)",
        href: "https://commons.wikimedia.org/wiki/File:Audience_-_Strategic_Transformations_-_Museums_in_21st_Century_-_International_Conference_and_Seminar_-_Science_City_-_Kolkata_2014-02-13_2296.JPG",
      },
    },
  ],
}
