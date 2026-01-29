
import { Product, Testimonial, Service, EvolutionCase } from './types';

export const WHATSAPP_NUMBER = "5541997963122";
export const WHATSAPP_URL = "https://wa.me/5541997963122";
export const INSTAGRAM_URL = "https://www.instagram.com/treidormaxteam?igsh=OG12N2ZlNGI5NDFt";

export const PRODUCTS: Product[] = [
  // WHEY & PROTEINAS
  {
    id: '1',
    name: 'Whey Uêvo Albumina – 1kg',
    description: 'A proteína ideal para quem busca pureza e absorção gradual.',
    price: 89.90,
    benefit: 'Ideal para ganho de massa muscular e recuperação pós-treino.',
    image: 'https://i.ibb.co/gMkzQDSn/Whats-App-Image-2026-01-26-at-15-52-56.jpg',
    category: 'whey'
  },
  {
    id: 'w2',
    name: 'Whey 100% Ramon Dino – 900g',
    description: 'A assinatura do campeão. Proteína de alta biodisponibilidade para resultados profissionais.',
    price: 149.90,
    benefit: 'Otimiza a síntese proteica e garante o aporte necessário para construção muscular.',
    image: 'https://i.ibb.co/Y7MMCT1d/Whats-App-Image-2026-01-27-at-10-54-36.jpg',
    category: 'whey'
  },
  {
    id: 'w3',
    name: 'Tasty ISO Adaptogem 900g',
    description: 'Proteína isolada e hidrolisada de altíssima qualidade. O sabor premiado com a pureza que você exige.',
    price: 299.90,
    benefit: 'Altíssimo valor biológico e absorção imediata para o máximo de performance.',
    image: 'https://i.ibb.co/VpBffvwj/Whats-App-Image-2026-01-27-at-11-01-27.jpg',
    category: 'whey'
  },
  {
    id: 'w4',
    name: 'Whey Carnibol Ultraconcentrado Dark 900g',
    description: 'Proteína isolada e hidrolisada de alto impacto. Ideal para quem busca máxima densidade muscular sem lactose.',
    price: 149.90,
    benefit: 'Rica em aminoácidos essenciais e com absorção extremamente rápida.',
    image: 'https://i.ibb.co/ZR04ZbV5/Whats-App-Image-2026-01-27-at-10-57-28.jpg',
    category: 'whey'
  },
  {
    id: 'w5',
    name: 'Whey Concentrado Dux 900G',
    description: 'Proteína de alta qualidade with filtragem avançada. O sabor incomparável da Dux with resultados reais.',
    price: 189.90,
    benefit: 'Aporte proteico completo para construção muscular com pureza superior.',
    image: 'https://i.ibb.co/XrjYmr9Z/Whats-App-Image-2026-01-27-at-11-31-05.jpg',
    category: 'whey'
  },
  {
    id: 'w6',
    name: 'Whey Concentrado Dux 900G',
    description: 'Referência em nutrição esportiva. Proteína com perfil completo de aminoácidos para evolução máxima.',
    price: 189.90,
    benefit: 'Recuperação muscular acelerada e suporte para ganho de massa magra de qualidade.',
    image: 'https://i.ibb.co/S4dZnBXB/Whats-App-Image-2026-01-27-at-11-35-09.jpg',
    category: 'whey'
  },
  {
    id: 'w7',
    name: 'Whey Optimum 100% Gold Standard',
    description: 'O padrão ouro mundial das proteínas. Isolado proteico de fluxo rápido e máxima pureza reconhecida.',
    price: 239.90,
    benefit: 'A proteína mais premiada do mundo para ganho de massa magra e recuperação de elite.',
    image: 'https://i.ibb.co/zV4SFMGT/Whats-App-Image-2026-01-27-at-11-40-03.jpg',
    category: 'whey'
  },
  {
    id: 'w8',
    name: 'Whey 100% Integral REfil 900G',
    description: 'A proteína concentrada mais vendida do Brasil agora em version refil. Máxima praticidade com a qualidade Integral Médica.',
    price: 139.90,
    benefit: 'Alta concentração de BCAA e aminoácidos essenciais para construção e manutenção muscular.',
    image: 'https://i.ibb.co/DH3dLKNy/Whats-App-Image-2026-01-27-at-11-43-51.jpg',
    category: 'whey'
  },
  {
    id: 'w9',
    name: 'Whey 100% Beef Adaptogem 900G',
    description: 'Proteína isolada da carne bovina. Zero lactose e altíssima concentração de aminoácidos naturais.',
    price: 179.90,
    benefit: 'Ideal para quem busca máxima absorção sem os efeitos da lactose.',
    image: 'https://i.ibb.co/n8QVYB9q/Whats-App-Image-2026-01-27-at-14-45-05.jpg',
    category: 'whey'
  },
  {
    id: 'w10',
    name: 'Whey Isolado Xpro 2KG',
    description: 'Pureza extrema em formato econômico. 2kg de proteína isolada com perfil completo de aminoácidos.',
    price: 199.00,
    benefit: 'Máxima definição e recuperação muscular com o melhor custo-benefício por grama.',
    image: 'https://i.ibb.co/3YLkxqn2/Whats-App-Image-2026-01-27-at-14-51-47.jpg',
    category: 'whey'
  },
  {
    id: 'w11',
    name: 'Whey NutrI Integral 900G',
    description: 'Aporte proteico equilibrado com a qualidade Integral Médica. Ideal para suporte diário de aminoácidos.',
    price: 139.90,
    benefit: 'Máxima absorção e suporte para manutenção da massa magra with sabor refinado.',
    image: 'https://i.ibb.co/Y4LWfGWv/Whats-App-Image-2026-01-27-at-14-56-00.jpg',
    category: 'whey'
  },
  {
    id: 'w12',
    name: 'WHEY 100% New Millen 450G',
    description: 'Proteína de alto valor biológico em embalagem compacta e prática. Ideal para quem busca agilidade e pureza.',
    price: 79.90,
    benefit: 'Otimiza a recuperação muscular com praticidade para o seu dia a dia.',
    image: 'https://i.ibb.co/FLGShQ8G/Whats-App-Image-2026-01-27-at-14-55-47.jpg',
    category: 'whey'
  },
  {
    id: 'w13',
    name: 'Whey Fort 3W Vitafor 900G',
    description: 'Combinação estratégica de três tipos de proteínas do soro do leite (WPC, WPI e WPH). Tecnologia avançada Vitafor.',
    price: 199.00,
    benefit: 'Alta concentração de proteínas e aminoácidos essenciais para construção muscular de elite.',
    image: 'https://i.ibb.co/qMnPMv7L/Whats-App-Image-2026-01-27-at-15-01-51.jpg',
    category: 'whey'
  },
  {
    id: 'w14',
    name: 'Whey Tasty Firts 1KG',
    description: 'Sabor incomparável com excelente custo-benefício. Ideal para quem busca bater a meta proteica com prazer.',
    price: 99.90,
    benefit: 'Proteína de alta qualidade with cremosidade única para sua rotina de treinos.',
    image: 'https://i.ibb.co/7dVpZY5b/Whats-App-Image-2026-01-27-at-15-01-30.jpg',
    category: 'whey'
  },
  {
    id: 'w15',
    name: 'Whey Isolado Prime Whey Body Action 900G',
    description: 'Proteína isolada de fluxo rápido com zero açúcar. Pureza absoluta para resultados de alta performance.',
    price: 199.90,
    benefit: 'Rápida absorção pós-treino with perfil completo de aminoácidos para síntese proteica máxima.',
    image: 'https://i.ibb.co/zV3Lp4G5/Whats-App-Image-2026-01-27-at-15-01-08.jpg',
    category: 'whey'
  },
  
  // CREATINAS
  {
    id: '4',
    name: 'Creatina Integral – 300g',
    description: 'Padrão ouro de pureza para treinos de alta intensidade.',
    price: 99.90,
    benefit: 'Aumenta força, resistência e desempenho muscular.',
    image: 'https://i.ibb.co/67FsqQB8/Whats-App-Image-2026-01-26-at-15-44-33.jpg',
    category: 'creatina'
  },
  {
    id: '5',
    name: 'Creatina Nutrify 300g',
    description: 'Creatina monohidratada de altíssima pureza with selo de qualidade superior.',
    price: 129.90,
    benefit: 'Promove o aumento da força e suporte ao desenvolvimento de massa magra.',
    image: 'https://i.ibb.co/35sBGwmB/Whats-App-Image-2026-01-27-at-11-09-11.jpg',
    category: 'creatina'
  },
  {
    id: '6',
    name: 'Creatina Vitafor 300g',
    description: 'Creatina monohidratada de alta performance. Pureza garantida para seus treinos.',
    price: 99.90,
    benefit: 'Aumento de força explosiva e volume muscular consistente.',
    image: 'https://i.ibb.co/1fQnj4kv/Whats-App-Image-2026-01-27-at-11-13-57.jpg',
    category: 'creatina'
  },
  {
    id: 'c7',
    name: 'Creatina Creapure Dux 300G',
    description: 'A creatina com selo de pureza internacional mais respeitado do mundo. Qualidade farmacêutica.',
    price: 149.90,
    benefit: 'Máxima biodisponibilidade e pureza alemã para explosão de força real.',
    image: 'https://i.ibb.co/nswY8Kvg/Whats-App-Image-2026-01-27-at-11-18-24.jpg',
    category: 'creatina'
  },
  {
    id: 'c8',
    name: 'Creatina New Millen',
    description: 'Creatina monohidratada de rápida absorção. Potência e pureza para quem busca o máximo rendimento.',
    price: 79.90,
    benefit: 'Garante a reposição rápida de ATP, elevando sua força física e resistência muscular.',
    image: 'https://i.ibb.co/7MTk4sR/Whats-App-Image-2026-01-27-at-11-22-04.jpg',
    category: 'creatina'
  },
  {
    id: 'c9',
    name: 'Creatina Aura 300G',
    description: 'O melhor custo-benefício do mercado. Pureza monohidratada para resultados reais e explosivos.',
    price: 49.90,
    benefit: 'Potencializa a contração muscular e a força com máxima economia.',
    image: 'https://i.ibb.co/7JzyhwsB/Whats-App-Image-2026-01-27-at-13-54-27.jpg',
    category: 'creatina'
  },
  {
    id: 'c10',
    name: 'Creatina New Corpus 150G',
    description: 'Pureza absoluta em formato econômico. Ideal para levar na mochila e manter seu protocolo em dia.',
    price: 79.90,
    benefit: 'Máxima absorção e rendimento para treinos de alta intensidade em qualquer lugar.',
    image: 'https://i.ibb.co/fdCg5FC5/Whats-App-Image-2026-01-27-at-14-01-04.jpg',
    category: 'creatina'
  },
  {
    id: 'c11',
    name: 'Creatina 1Kg Canibal',
    description: 'O tamanho ideal para quem não para. 1kg de pura creatina monohidratada para meses de alta performance.',
    price: 149.90,
    benefit: 'Bulk de elite: rendimento extremo e suporte contínuo para ganho de força e massa.',
    image: 'https://i.ibb.co/gFXJJpsZ/Whats-App-Image-2026-01-27-at-14-04-09.jpg',
    category: 'creatina'
  },
  {
    id: 'c12',
    name: 'Creatina Max titanium 300G',
    description: 'Referência absoluta em nutrição esportiva. A creatina monohidratada mais premiada e confiável do mercado.',
    price: 99.90,
    benefit: 'Máxima explosão muscular e recuperação acelerada com a qualidade líder da Max Titanium.',
    image: 'https://i.ibb.co/8gKVSGhn/Whats-App-Image-2026-01-27-at-14-06-10.jpg',
    category: 'creatina'
  },
  {
    id: 'c13',
    name: 'Creatina Canibal 300G',
    description: 'Força bruta e explosão. Desenvolvida para atletas que buscam ultrapassar todos os limites físicos.',
    price: 89.90,
    benefit: 'Potencializa a resíntese de ATP para treinos insanos e ganho de volume real.',
    image: 'https://i.ibb.co/js2dJ46/Whats-App-Image-2026-01-27-at-14-10-13.jpg',
    category: 'creatina'
  },
  {
    id: 'c14',
    name: 'Creatina Ocean Drop 300G',
    description: 'A pureza que vem do oceano. Tecnologia de ponta em filtragem para a creatina mais limpa do mercado.',
    price: 119.90,
    benefit: 'Otimização neuro-muscular with pureza monohidratada premium para atletas exigentes.',
    image: 'https://i.ibb.co/vvwkQHcj/Whats-App-Image-2026-01-27-at-14-13-49.jpg',
    category: 'creatina'
  },
  {
    id: 'c15',
    name: 'Creatina New Corpus 150g',
    description: 'Pureza e rendimento em dose concentrada. A escolha ideal para quem busca resultados sólidos em um formato prático.',
    price: 49.90,
    benefit: 'Suporte muscular de alta absorção para treinos intensos e recuperação otimizada.',
    image: 'https://i.ibb.co/TB2MnBHb/Whats-App-Image-2026-01-27-at-14-17-05.jpg',
    category: 'creatina'
  },
  {
    id: 'c16',
    name: 'Creatina XPRO 100G',
    description: 'Potência e pureza concentrada. A XPRO entrega o máximo de rendimento em um formato ideal para quem busca praticidade.',
    price: 29.90,
    benefit: 'Tecnologia avançada de filtragem para explosão de força e volume celular imediato.',
    image: 'https://i.ibb.co/nvYkstR/Whats-App-Image-2026-01-27-at-14-28-07.jpg',
    category: 'creatina'
  },
  {
    id: 'c17',
    name: 'Creatina Canibal 300G',
    description: 'Força bruta e explosão extrema. Desenvolvida para atletas que buscam ultrapassar todos os limites físicos e mentais.',
    price: 89.90,
    benefit: 'Potencializa a resíntese de ATP para treinos insanos e ganho de volume real de alta densidade.',
    image: 'https://i.ibb.co/xq8CkKVn/Whats-App-Image-2026-01-27-at-14-29-30.jpg',
    category: 'creatina'
  },

  // PRÉ-TREINO
  {
    id: 'p1',
    name: 'Pré treino Évora 300G',
    description: 'Energia psicodélica e foco inabalável para destruir seus limites no treino.',
    price: 129.90,
    benefit: 'Vascularização extrema e retardo da fadiga muscular para sessões intensas.',
    image: 'https://i.ibb.co/rRkdVf1t/Whats-App-Image-2026-01-27-at-17-49-08.jpg',
    category: 'pre-treino'
  },
  {
    id: 'p2',
    name: 'Pré treino Bone Crusher 150G',
    description: 'Fórmula ultra concentrada para quem busca explosão máxima e pump duradouro.',
    price: 129.90,
    benefit: 'Aumento imediato de força e foco mental aguçado para treinos pesados.',
    image: 'https://i.ibb.co/qFX62nJC/Whats-App-Image-2026-01-28-at-15-05-04.jpg',
    category: 'pre-treino'
  },
  {
    id: 'p3',
    name: 'Pré Treino Psychotic 500G',
    description: 'Energia limpa e prolongada. O pré-treino ideal para manter a performance do início ao fim.',
    price: 129.90,
    benefit: 'Auxilia na resistência muscular e reduz a percepção de esforço durante a série.',
    image: 'https://i.ibb.co/4wmVdJS9/Whats-App-Image-2026-01-28-at-15-09-47.jpg',
    category: 'pre-treino'
  },
  {
    id: 'p4',
    name: 'Pré treino Warzone 150G',
    description: 'Fórmula explosiva desenvolvida para quem busca o máximo de rendimento e foco total.',
    price: 99.90,
    benefit: 'Energia duradoura e foco inabalável para sessões de treinamento intensas.',
    image: 'https://i.ibb.co/7JMFT3dN/Whats-App-Image-2026-01-28-at-15-15-03.jpg',
    category: 'pre-treino'
  },
  {
    id: 'p5',
    name: 'Pré Treino Psychotic 150G',
    description: 'Um dos pré-treinos mais potentes do mercado. Força, energia e foco em níveis extremos.',
    price: 129.90,
    benefit: 'Psicose no treino: explosão de força e pump muscular de outro mundo.',
    image: 'https://i.ibb.co/1f6PVGP4/Whats-App-Image-2026-01-28-at-15-17-04-1.jpg',
    category: 'pre-treino'
  },
  {
    id: 'p6',
    name: 'Pré Treino Dux Energy Kick 1KG',
    description: 'O combustível ideal para treinos de longa duração e alta intensidade. Energia de rápida absorção.',
    price: 149.90,
    benefit: 'Repositor energético de elite com eletrólitos para máxima performance e resistência.',
    image: 'https://i.ibb.co/ksJXgG3g/Whats-App-Image-2026-01-28-at-15-20-10.jpg',
    category: 'pre-treino'
  },
  {
    id: 'p7',
    name: 'Pré Treino Canibal Valhalla 450G',
    description: 'Potencialize seus ganhos com um blend explosivo de aminoácidos e estimulantes de elite.',
    price: 169.90,
    benefit: 'Pump muscular monstruoso e retardo significativo da fadiga central para guerreiros.',
    image: 'https://i.ibb.co/xtjFw48v/Whats-App-Image-2026-01-28-at-15-25-25.jpg',
    category: 'pre-treino'
  },
  {
    id: 'p8',
    name: 'Pré Treino The Pumpfather Canibal 300G',
    description: 'O pré-treino focado em vascularização e volume que você sempre buscou. Domine a academia.',
    price: 149.90,
    benefit: 'Vascularização insana e pump de longa duração com foco cirúrgico.',
    image: 'https://i.ibb.co/4Z8Y3H8L/Whats-App-Image-2026-01-28-at-15-27-00.jpg',
    category: 'pre-treino'
  },
  {
    id: 'p9',
    name: 'Pré Treino C4',
    description: 'A energia clássica do C4 agora disponível para transformar suas manhãs de treino.',
    price: 99.90,
    benefit: 'Energia explosiva imediata e foco mental para superar qualquer meta.',
    image: 'https://i.ibb.co/SDJbbKYd/Whats-App-Image-2026-01-28-at-15-28-11.jpg',
    category: 'pre-treino'
  },
  {
    id: 'p10',
    name: 'Pré Treino sem cafeína',
    description: 'Ideal para treinos noturnos ou para quem é sensível a estimulantes. Performance pura sem insônia.',
    price: 89.90,
    benefit: 'Aumenta a resistência and o foco sem o impacto da cafeína no seu sistema nervoso.',
    image: 'https://i.ibb.co/6JX9P8LQ/Whats-App-Image-2026-01-28-at-15-29-39.jpg',
    category: 'pre-treino'
  },
  {
    id: 'p11',
    name: 'Pré Treino Nuclear 100G',
    description: 'Fórmula explosiva de alta concentration para energia e foco instantâneos.',
    price: 59.90,
    benefit: 'Impacto nuclear no desempenho: força bruta e disposição extrema para o seu treino.',
    image: 'https://i.ibb.co/8JjrZ0x/Whats-App-Image-2026-01-28-at-15-33-20.jpg',
    category: 'pre-treino'
  },

  // ENCAPSULADOS
  {
    id: '3',
    name: 'Termogênico Ultra CM – 60 cápsulas',
    description: 'Energia extrema e foco na queima calórica.',
    price: 49.90,
    benefit: 'Acelera o metabolismo, auxilia na queima de gordura e aumenta a disposição.',
    image: 'https://i.ibb.co/vvV6bWxx/Whats-App-Image-2026-01-26-at-15-56-18.jpg',
    category: 'encapsulados'
  },
  {
    id: 'e1',
    name: 'Profem Vitafor 60Caps',
    description: 'Blend de óleos de borragem, prímula e linhaça com vitamina E. Ideal para o equilíbrio hormonal feminino.',
    price: 109.90,
    benefit: 'Auxílio no alívio dos sintomas da TPM e bem-estar geral da mulher.',
    image: 'https://i.ibb.co/S4J4vP78/Whats-App-Image-2026-01-27-at-15-27-14.jpg',
    category: 'encapsulados'
  },
  {
    id: 'e2',
    name: 'Ômega 3 EPA /DHA Vitafor 60 Caps',
    description: 'Óleo de peixe de alta qualidade with proporção ideal de EPA e DHA. Pureza garantida Vitafor.',
    price: 99.90,
    benefit: 'Suporte à saúde cardiovascular, cerebral e potente ação anti-inflamatória.',
    image: 'https://i.ibb.co/9mWDcSkk/Whats-App-Image-2026-01-27-at-15-30-07.jpg',
    category: 'encapsulados'
  },
  {
    id: 'e3',
    name: 'Laczine Vitafor Caps',
    description: 'Enzima lactase em alta concentração para digestão eficiente de derivados do leite.',
    price: 109.90,
    benefit: 'Proporciona conforto digestivo imediato para pessoas com intolerância à lactose.',
    image: 'https://i.ibb.co/PZ2Ystfv/Whats-App-Image-2026-01-27-at-15-32-31.jpg',
    category: 'encapsulados'
  },
  {
    id: 'e4',
    name: 'Multivitaminico Dux 90 Caps',
    description: 'Fórmula ultra completa com 22 vitaminas e minerais essenciais para atletas e pessoas ativas.',
    price: 89.90,
    benefit: 'Reforço total da imunidade, energia e vitalidade para o dia a dia e treinos intensos.',
    image: 'https://i.ibb.co/FtTcPjB/Whats-App-Image-2026-01-27-at-15-35-42.jpg',
    category: 'encapsulados'
  },
  {
    id: 'e5',
    name: 'MG Complex Essential 90 Caps',
    description: 'Complexo de magnésio de alta biodisponibilidade. Essencial para mais de 300 reações bioquímicas no corpo.',
    price: 149.90,
    benefit: 'Otimiza a função muscular, reduz a fadiga e melhora a qualidade do relaxamento neuromuscular.',
    image: 'https://i.ibb.co/nNYxMnRd/Whats-App-Image-2026-01-27-at-15-40-11.jpg',
    category: 'encapsulados'
  },
  {
    id: 'e6',
    name: 'HMB Natures Now 90Caps',
    description: 'Beta-hidroxi-beta-metilbutirato de alta pureza. Potente agente anti-catabólico para preservação muscular.',
    price: 129.90,
    benefit: 'Minimiza a quebra de proteína muscular e acelera a recuperação após treinos exaustivos.',
    image: 'https://i.ibb.co/35r6c2Xf/Whats-App-Image-2026-01-27-at-15-42-38.jpg',
    category: 'encapsulados'
  },
  {
    id: 'e7',
    name: 'CÃIBROFF Body Action 60Caps',
    description: 'Fórmula eletrolítica avançada para prevenção e alívio rápido de espasmos e cãibras musculares.',
    price: 59.90,
    benefit: 'Mantém o equilíbrio mineral ideal para contrações musculares fluidas e sem dor durante o exercício.',
    image: 'https://i.ibb.co/7dDjvWMH/Whats-App-Image-2026-01-27-at-15-45-09.jpg',
    category: 'encapsulados'
  },
  {
    id: 'e8',
    name: '5 Magnésios Muniz 60Caps',
    description: 'Mix exclusivo de 5 formas de magnésio para absorção sistêmica completa e suporte fisiológico total.',
    price: 49.90,
    benefit: 'Máxima sinergia mineral para saúde óssea, muscular e melhora do metabolismo energético.',
    image: 'https://i.ibb.co/MkpzW70r/Whats-App-Image-2026-01-27-at-15-49-09.jpg',
    category: 'encapsulados'
  },
  {
    id: 'e9',
    name: 'Zinco Nutrify 60Caps',
    description: 'Zinco quelado de alta absorção. Mineral vital para a síntese proteica e sistema imunológico.',
    price: 89.90,
    benefit: 'Fortalece as defesas do corpo e auxilia na regulação de processos hormonais fundamentais.',
    image: 'https://i.ibb.co/v4spc741/Whats-App-Image-2026-01-27-at-15-52-18.jpg',
    category: 'encapsulados'
  },
  {
    id: 'e10',
    name: 'Vitamina B12 Nutrify',
    description: 'Vitamina B12 de alta pureza. Essencial para a formação de células vermelhas e saúde do sistema nervoso.',
    price: 59.90,
    benefit: 'Aumenta os níveis de energia celular e auxilia na regeneração de tecidos e fibras nervosas.',
    image: 'https://i.ibb.co/7NnWwTfk/Whats-App-Image-2026-01-27-at-15-53-49.jpg',
    category: 'encapsulados'
  },
  {
    id: 'e11',
    name: 'Testo Boro ZMA Body Nutri 30Caps',
    description: 'Aporte otimizado de Boro, Zinco e Magnésio para suporte hormonal natural e recuperação muscular.',
    price: 59.90,
    benefit: 'Aumenta a testosterona livre e melhora a qualidade do sono e recuperação muscular.',
    image: 'https://i.ibb.co/fYqqghFp/Whats-App-Image-2026-01-28-at-15-52-09.jpg',
    category: 'encapsulados'
  },
  {
    id: 'e15',
    name: 'Ultra Coffe 220G',
    description: 'Café funcional de alta performance with TCM e ativos que garantem energia limpa e foco prolongado.',
    price: 109.90,
    benefit: 'Foco cognitivo aguçado e queima de gordura otimizada através da termogênese do café.',
    image: 'https://i.ibb.co/9ky2S6j3/Whats-App-Image-2026-01-28-at-15-54-04.jpg',
    category: 'pre-treino'
  },
  {
    id: 'w17',
    name: 'TROPHIC BASIC 2.07KG',
    description: 'Dieta enteral e oral nutricionalmente completa. Fonte de proteínas de alta qualidade em formato econômico.',
    price: 249.90,
    benefit: 'Suporte nutricional completo para manutenção de massa magra e recuperação sistêmica.',
    image: 'https://i.ibb.co/Z6prrT5R/Whats-App-Image-2026-01-28-at-15-55-57.jpg',
    category: 'whey'
  }
];

export const EVOLUTION_CASES: EvolutionCase[] = [
  {
    id: 1,
    name: "Consultoria Elite #01",
    duration: "Protocolo Intensivo",
    goal: "Recomposição Corporal",
    description: "Transformação focada na redução de percentual de gordura e otimização da densidade muscular através de suplementação estratégica.",
    image: "https://i.ibb.co/2Yk9HTJy/Whats-App-Image-2026-01-26-at-17-24-10.jpg"
  },
  {
    id: 2,
    name: "Consultoria Elite #02",
    duration: "Fase de Transformação",
    goal: "Estética & Performance",
    description: "Alinhamento de suplementação avançada para maximizar a queima de gordura preservando a massa muscular.",
    image: "https://i.ibb.co/Y7jsvwMk/Whats-App-Image-2026-01-26-at-17-23-12.jpg"
  },
  {
    id: 3,
    name: "Consultoria Elite #03",
    duration: "18 Semanas",
    goal: "Hipertrofia & Densidade",
    description: "Foco em ganho de volume limpo e melhora da qualidade muscular with protocolo avançado.",
    image: "https://i.ibb.co/3yY0HXCd/Whats-App-Image-2026-01-26-at-17-22-55.jpg"
  },
  {
    id: 4,
    name: "Consultoria Elite #04",
    duration: "14 Semanas",
    goal: "Definição Extrema",
    description: "Protocolo focado em máxima definição e vascularização através de manipulação estratégica de nutrientes.",
    image: "https://i.ibb.co/5xrBMmy3/Whats-App-Image-2026-01-26-at-17-22-44.jpg"
  },
  {
    id: 5,
    name: "Consultoria Elite #05",
    duration: "16 Semanas",
    goal: "Densidade & Definição",
    description: "Ajuste fino de macronutrientes para atingir o pico de forma física e maturidade muscular.",
    image: "https://i.ibb.co/1GHdXLxv/Whats-App-Image-2026-01-26-at-17-23-47.jpg"
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 1,
    name: "Carlos Eduardo",
    text: "Os suplementos da Max team mudaram meu rendimento. A consultoria deles sobre o que tomar faz toda a diferença.",
    image: "https://i.ibb.co/WWHTZK2c/download-37.jpg"
  },
  {
    id: 2,
    name: "Mariana Silva",
    text: "O suplemento certo faz toda a diferença. Recomendo a Max team pela qualidade e pelo atendimento técnico.",
    image: "https://i.ibb.co/1JZ1sVJP/download-39.jpg"
  },
  {
    id: 3,
    name: "Pedro Souza",
    text: "Melhor preço de Curitiba. A qualidade dos produtos é indiscutível e a entrega foi muito rápida.",
    image: "https://i.pravatar.cc/150?u=pedro"
  },
  {
    id: 4,
    name: "Ana Beatriz",
    text: "Comprei o Triptofano e meu sono melhorou 100%. Atendimento muito humano e técnico, me explicaram tudo.",
    image: "https://i.ibb.co/3YNYN43X/7a14370f74014e46e3a7e1a6d48c3b7f.jpg"
  },
  {
    id: 5,
    name: "Lucas Ferreira",
    text: "A Max Team é minha loja de confiança. Produtos originais e a consultoria deles me ajudou a economizar comprando o que realmente funciona.",
    image: "https://i.ibb.co/PZYb3wX3/8c7c8988f5cd79bceb5fad011b18a535.jpg"
  }
];

export const SERVICES: Service[] = [
  {
    id: 1,
    title: "Consultoria Estratégica",
    description: "Não gaste dinheiro à toa. Indicamos exatamente o que seu corpo precisa de acordo com seu objetivo e biotipo.",
    icon: "ClipboardCheck"
  },
  {
    id: 2,
    title: "Suplementação Aprovada",
    description: "Apenas marcas selecionadas com laudos aprovados e 100% de originalidade garantida em cada pote.",
    icon: "ShieldCheck"
  },
  {
    id: 4,
    title: "Entrega Expressa",
    description: "Receba seus suplementos em tempo recorde em Curitiba e Região, garantindo que sua rotina nunca pare.",
    icon: "Truck"
  }
];
