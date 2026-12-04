export const clinic = {
  name: 'Clínica Carla Cavalcante',
  phone: '5591980840383',
  city: 'Castanhal, PA',
  site: 'https://clinicacarlacavalcante.com/',
  instagram: 'https://www.instagram.com/clinicacarlacavalcante/',
  google: 'https://www.google.com/maps/?cid=11895897691212379392',
  visit: {
    address: 'Alameda São José - Estrela, Castanhal - PA, 68743-130',
    hours: [['Segunda a sábado', '09:00 às 20:00']],
    mapEmbed: 'https://www.google.com/maps?q=Alameda%20S%C3%A3o%20Jos%C3%A9%20-%20Estrela%2C%20Castanhal%20-%20PA%2C%2068743-130&output=embed',
  },
  reviews: { rating: '5,0', total: 37, distribution: [100, 0, 0, 0, 0], preview: false, quotes: [] },
};

export const messages = {
  appointment: 'Olá! Gostaria de agendar uma consulta estética com a Carla Cavalcante.',
  training: 'Olá! Gostaria de conhecer as formações da Carla Cavalcante e saber sobre as próximas turmas.',
  products: 'Olá! Gostaria de saber mais sobre os produtos Bioage disponíveis na clínica.',
  directions: 'Olá! Gostaria de confirmar informações para chegar à Clínica Carla Cavalcante.',
};

export const treatments = [
  { id: 'consulta', name: 'Consulta estética', entries: [['Consulta estética', 'Uma conversa para entender sua pele, sua rotina e suas necessidades antes de conhecer as possibilidades de cuidado.']] },
  { id: 'faciais', name: 'Estética facial', entries: [
    ['Limpeza de pele', 'Opções Sublime, Premium, Antiacne e para Gestantes. A consulta ajuda a escolher o cuidado mais adequado para sua pele.'],
    ['Peeling Hollywood', 'Protocolo de esfoliação voltado à textura e à luminosidade da pele.'],
    ['Microagulhamento', 'Procedimento que pode integrar protocolos para textura e aparência da pele, conforme avaliação.'],
    ['Hidragloss Labial', 'Cuidado estético voltado à hidratação e ao brilho natural dos lábios.'],
    ['Revitalização com Fototerapia LED', 'Uso de luz LED como parte de um protocolo de revitalização da pele.'],
  ] },
  { id: 'corporais', name: 'Estética corporal', entries: [
    ['Banho de Lua', 'Cuidado estético corporal para quem busca clareamento suave dos pelos, hidratação e luminosidade.'],
    ['Banho de Lua para Gestantes', 'Cuidado corporal adaptado à gestação, mediante avaliação individual.'],
  ] },
  { id: 'remocoes', name: 'Remoções', entries: [
    ['Remoção de Micropigmentação de Sobrancelhas', 'Procedimento voltado ao clareamento de pigmentos de micropigmentação.'],
    ['Remoção de Tatuagem a Laser', 'Procedimento a laser voltado à remoção progressiva de pigmentos da tatuagem.'],
  ] },
];

export const courses = [
  {
    id: 'curso-metodo-sublime', number: '01', mark: 'S', audience: 'Para profissionais da estética', name: 'Método Sublime',
    description: 'Aprenda a adaptar protocolos estéticos às características e necessidades de cada pele.',
    action: 'Conhecer o Método Sublime',
  },
  {
    id: 'curso-banho-de-lua', number: '02', mark: 'BL', audience: 'Para profissionais da estética', name: 'Banho de Lua Profissional',
    description: 'Formação prática para profissionais da estética que desejam oferecer o Banho de Lua com técnica e padronização.',
    action: 'Conhecer Banho de Lua Profissional',
  },
];
