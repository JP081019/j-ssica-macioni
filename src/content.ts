export const instagram = 'https://www.instagram.com/psicojessicamacioni/'
export const whatsapp = 'https://wa.me/5519997083076?text=' + encodeURIComponent('Olá, Jéssica! Conheci seu site e gostaria de saber mais sobre o atendimento psicológico.')
export const portrait = import.meta.env.BASE_URL + 'Imagens/Foto pessoal.jpg'
export const nav = [
  ['inicio', 'Início'], ['psicoterapia', 'Psicoterapia'], ['sobre', 'Sobre Jéssica'], ['reflexoes', 'Reflexões'], ['duvidas', 'Dúvidas'],
] as const

export const conversation = [
  { q: 'Psicoterapia é receber conselhos?', t: 'Escutar não é decidir pelo outro.', a: 'Não se trata de alguém decidir por você. A psicoterapia é um espaço de escuta e reflexão sobre experiências, sentimentos e escolhas.' },
  { q: 'E se eu não encontrar as palavras?', t: 'Nem tudo precisa chegar com um nome.', a: 'Você não precisa ter tudo organizado para começar. A dificuldade de colocar em palavras o que sentimos também pode fazer parte da conversa.' },
  { q: 'Preciso saber exatamente o que me incomoda?', t: 'A conversa pode começar com uma dúvida.', a: 'Nem sempre aquilo que sentimos tem uma explicação imediata. A psicoterapia pode oferecer espaço para explorar essas experiências com mais atenção.' },
  { q: 'Como posso dar o primeiro passo?', t: 'Um começo pode ser simples.', a: 'Você pode entrar em contato para saber mais sobre o atendimento, esclarecer dúvidas práticas e consultar a disponibilidade.' },
] as const

export const steps = [
  { icon: 'camera-video', title: 'Atendimento online', text: 'A modalidade de atendimento apresentada por Jéssica é online.' },
  { icon: 'people', title: 'Adultos e adolescentes', text: 'Entre em contato para saber como o atendimento funciona para cada faixa etária.' },
  { icon: 'chat-dots', title: 'Primeiro contato', text: 'O WhatsApp é um canal para esclarecer dúvidas práticas e consultar a disponibilidade, sem compromisso de agendamento.' },
]

export const articles = [
  { id: 'psicoterapia-nao-e-conselho', category: 'Escuta', title: 'Psicoterapia não é conselho.', excerpt: 'O que muda quando a conversa não procura uma resposta pronta?',
    paragraphs: ['Em uma conversa cotidiana, conselhos às vezes nos ajudam a escolher entre caminhos conhecidos. Mas nem sempre é uma resposta que está faltando. Pode ser que ainda não tenhamos encontrado espaço para pensar no que está em jogo.', 'A escuta pode abrir lugar para perguntas que não cabem em um conselho: o que importa para mim nesta escolha? O que eu consigo nomear hoje? A reflexão tem outro ritmo. Não exige que a decisão já esteja tomada.'] },
  { id: 'culpa-e-responsabilidade', category: 'Escolhas', title: 'Culpa e responsabilidade.', excerpt: 'Uma diferença pequena nas palavras, grande no modo de olhar.',
    paragraphs: ['A culpa costuma olhar para o que aconteceu e perguntar como poderia ter sido diferente. A responsabilidade também pode perguntar o que, de fato, está ao nosso alcance agora.', 'As duas não são opostos simples. Às vezes, aparecem juntas. Distingui-las pode abrir uma conversa sobre limites, consequências e escolhas, sem reduzir toda a história a uma única explicação.'] },
  { id: 'presenca-e-consciencia', category: 'Presença', title: 'Presença e consciência.', excerpt: 'Dar atenção ao que costuma passar depressa.',
    paragraphs: ['Há momentos em que as duas coisas parecem diferentes: estar em uma situação e perceber como a estamos vivendo. O corpo, o silêncio e a maneira de falar podem oferecer pistas, sem precisar formar de imediato uma conclusão.', 'Prestar atenção não é encontrar respostas em todo detalhe. Às vezes é só dar tempo para que uma pergunta apareça e observar como ela muda a conversa.'] },
] as const

export const faq = [
  ['Como posso consultar a disponibilidade de horários?', 'Entre em contato para consultar a disponibilidade. O site não oferece uma agenda em tempo real.'],
  ['Como funciona o primeiro contato?', 'Você pode enviar uma mensagem para esclarecer dúvidas práticas sobre a modalidade. O envio da mensagem não confirma um agendamento.'],
  ['O atendimento é realizado online?', 'Sim. O perfil profissional apresenta atendimento online. Confirme com Jéssica os detalhes para a sua situação.'],
  ['Como obtenho informações sobre duração e valores?', 'Essas informações podem ser consultadas diretamente com a profissional antes de decidir sobre o atendimento.'],
] as const
