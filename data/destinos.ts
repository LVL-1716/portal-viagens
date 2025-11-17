export interface Destino {
  id: string;
  nome: string;
  imagem: string;
  descricao: string;
  detalhes: string;
  pais: string;
}

export const destinos: Destino[] = [
  {
    id: "paris",
    nome: "Paris",
    imagem: "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?w=800&q=80",
    descricao: "A Cidade Luz encanta com sua arquitetura icônica, museus renomados e gastronomia excepcional.",
    detalhes: "Paris, capital da França, é conhecida mundialmente por seus monumentos históricos como a Torre Eiffel, o Arco do Triunfo e a Catedral de Notre-Dame. A cidade oferece uma experiência única com seus museus de classe mundial, incluindo o Louvre e o Musée d'Orsay. Passeie pelos Campos Elísios, explore o charmoso bairro de Montmartre e saboreie croissants frescos em cafés parisienses. Paris é perfeita para amantes de arte, história, moda e gastronomia.",
    pais: "França"
  },
  {
    id: "toquio",
    nome: "Tóquio",
    imagem: "https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?w=800&q=80",
    descricao: "Uma metrópole vibrante que une tradição milenar e inovação tecnológica de forma única.",
    detalhes: "Tóquio, capital do Japão, é uma megalópole fascinante onde o antigo e o moderno coexistem harmoniosamente. Visite templos históricos como o Senso-ji em Asakusa, explore os bairros futuristas de Shibuya e Shinjuku, e experimente a culinária japonesa autêntica em mercados de peixe e restaurantes tradicionais. A cidade oferece desde jardins zen tranquilos até a agitação das áreas de entretenimento. Não perca o cruzamento mais movimentado do mundo e a vista do topo da Tokyo Tower.",
    pais: "Japão"
  },
  {
    id: "nova-york",
    nome: "Nova York",
    imagem: "https://images.unsplash.com/photo-1496442226666-8d4d0e62e6e9?w=800&q=80",
    descricao: "A cidade que nunca dorme oferece cultura, entretenimento e diversidade em cada esquina.",
    detalhes: "Nova York, a Big Apple, é um dos destinos mais icônicos do mundo. Explore a Estátua da Liberdade, caminhe pela Times Square iluminada, visite museus de renome como o MoMA e o Metropolitan Museum of Art. Relaxe no Central Park, faça compras na Fifth Avenue e assista a um espetáculo da Broadway. Cada bairro tem seu próprio caráter: de Manhattan a Brooklyn, do Bronx ao Queens. A cidade oferece uma experiência cosmopolita incomparável com sua diversidade cultural e gastronômica.",
    pais: "Estados Unidos"
  },
  {
    id: "barcelona",
    nome: "Barcelona",
    imagem: "https://images.unsplash.com/photo-1583422409516-2895a77efded?w=800&q=80",
    descricao: "Arte, arquitetura modernista de Gaudí e praias mediterrâneas fazem desta cidade um destino imperdível.",
    detalhes: "Barcelona, situada na costa mediterrânea da Espanha, é famosa por sua arquitetura única de Antoni Gaudí, incluindo a impressionante Sagrada Família e o colorido Park Güell. Passeie pela famosa avenida La Rambla, explore o Bairro Gótico medieval e relaxe nas praias urbanas da Barceloneta. A cidade oferece uma rica vida cultural com museus de arte moderna, gastronomia catalã excepcional com tapas e paella, e uma animada vida noturna. Barcelona combina perfeitamente história, arte, praia e modernidade.",
    pais: "Espanha"
  },
  {
    id: "rio-de-janeiro",
    nome: "Rio de Janeiro",
    imagem: "https://images.unsplash.com/photo-1483729558449-99ef09a8c325?w=800&q=80",
    descricao: "Praias paradisíacas, natureza exuberante e o espírito carioca fazem do Rio uma cidade maravilhosa.",
    detalhes: "O Rio de Janeiro é uma das cidades mais bonitas do mundo, cercada por montanhas, floresta tropical e praias de areias brancas. Visite o icônico Cristo Redentor no topo do Corcovado, suba o Pão de Açúcar de bondinho, e relaxe nas famosas praias de Copacabana e Ipanema. A cidade é conhecida por seu Carnaval vibrante, samba, bossa nova e a hospitalidade calorosa dos cariocas. Explore o centro histórico, o boêmio bairro de Santa Teresa e a natureza exuberante do Jardim Botânico.",
    pais: "Brasil"
  },
  {
    id: "dubai",
    nome: "Dubai",
    imagem: "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?w=800&q=80",
    descricao: "Luxo, inovação e arquitetura futurista no coração do deserto árabe.",
    detalhes: "Dubai, nos Emirados Árabes Unidos, é uma cidade de superlativos e inovação. Visite o Burj Khalifa, o edifício mais alto do mundo, explore o luxuoso hotel Burj Al Arab, e faça compras nos modernos shopping centers como o Dubai Mall. Experimente um safári no deserto, visite as tradicionais souks de especiarias e ouro, e relaxe nas praias artificiais como Palm Jumeirah. Dubai oferece uma mistura fascinante de tradição árabe e modernidade extrema, com entretenimento de classe mundial e uma vida noturna sofisticada.",
    pais: "Emirados Árabes Unidos"
  }
];
