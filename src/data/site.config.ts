// Tudo que muda de um User Group para o outro mora aqui.
// Forkou o projeto para o seu grupo? Comece editando este arquivo e trocando
// a logo em public/ — veja o SETUP.md para o passo a passo completo.

export const site = {
  groupName: 'AWS User Group <Cidade>',
  shortName: 'AWS UG <Cidade>',
  tagline: 'Comunidade de nuvem em <Cidade> e região.',

  // Usado em <title>, meta description e compartilhamento em redes sociais.
  description:
    'Comunidade AWS User Group <Cidade>: eventos, troca de conhecimento sobre nuvem e Call for Papers aberto para quem quer palestrar.',

  history: [
    'O AWS User Group <Cidade> nasceu da vontade de reunir quem trabalha ou estuda computação em nuvem na região para trocar experiência, aprender junto e fortalecer a comunidade tech local.',
    'Realizamos encontros periódicos com palestras técnicas, cases reais e espaço para quem está dando os primeiros passos na AWS. Todo mundo é bem-vindo — de quem nunca abriu o console até quem vive de arquitetura na nuvem.',
  ],

  social: {
    instagram: 'https://instagram.com/seu_grupo',
    linkedin: 'https://linkedin.com/company/seu-grupo',
  },

  contactEmail: 'contato@seugrupo.com.br',

  meetup: {
    // urlname do grupo no meetup.com (a parte final da URL do grupo).
    urlname: 'seu-grupo-no-meetup',
    groupUrl: 'https://www.meetup.com/pt-br/seu-grupo-no-meetup/',
  },
} as const;
