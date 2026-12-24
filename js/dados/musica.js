// Playlists. As faixas com gravação livre tocam no site: ver js/dados/sons.js, gerado por ferramentas/sons.cjs.
// `externas`: playlists mais completas em outros serviços.
const sp = (nome, por, id) => ({ servico: 'Spotify', nome, por, url: `https://open.spotify.com/playlist/${id}` });
const yt = (nome, por, id) => ({ servico: 'YouTube', nome, por, url: `https://www.youtube.com/playlist?list=${id}` });
export const musica = {
  antiguidade: {
    titulo: 'Fragmentos', texto: 'Dos gregos sobraram cerca de sessenta trechos com notação, em pedra e papiro. Tudo o que ouvimos é reconstrução: sabemos as alturas e o ritmo, não o timbre exato.',
    faixas: [
      { id: 'sicilo', titulo: 'Epitáfio de Sícilo', autor: 'Sícilo', data: 'século I ou II', nota: 'A música completa mais antiga do mundo, gravada numa coluna de túmulo: “Enquanto viveres, brilha”.' },
      { id: 'hino-delfico', titulo: 'Primeiro hino délfico a Apolo', autor: 'Ateneu', data: 'c. 128 a.C.', nota: 'Estava entalhado na parede do Tesouro dos Atenienses, em Delfos. Usa intervalos menores que um semitom.' },
      { id: 'mesomedes-sol', titulo: 'Hino ao Sol', autor: 'Mesomedes de Creta', data: 'c. 130', nota: 'O autor foi músico da corte de Adriano, o mesmo imperador do Panteão.' },
      { id: 'mesomedes-musa', titulo: 'Invocação à Musa', autor: 'Mesomedes de Creta', data: 'c. 130', nota: 'Um pedido de inspiração em poucos segundos.' },
      { id: 'orestes', titulo: 'Coro de Orestes', autor: 'Eurípides', data: '408 a.C.', nota: 'Um papiro guarda sete versos do coro, talvez com a melodia do próprio Eurípides.' },
    ],
    externas: [sp('Greece: Ancient Music', 'Carlos Vermeersch, mais de 200 faixas', '7xNAWPe9UVodGtBpW2UlgB'), sp('Ancient Greek Music', 'Andrea Franchi', '3w4EFOousD2X4SteU6JnOO')],
  },
  bizantino: {
    titulo: 'Uma voz e um eco', texto: 'Canto sem instrumentos, em oito modos, com uma nota grave sustentada pelo coro. As melodias foram escritas para arquitetura: espere o eco fazer a harmonia.',
    faixas: [
      { id: 'phos-hilaron', titulo: 'Phos Hilaron (Ó luz jubilosa)', autor: 'Anônimo', data: 'século III', nota: 'Um dos hinos cristãos mais antigos ainda em uso, cantado ao acender das lâmpadas.' },
      { id: 'kassiani', titulo: 'Hino de Kassiani', autor: 'Cássia de Constantinopla', data: 'século IX', nota: 'De uma abadessa que teria recusado o imperador Teófilo. É uma das mais antigas compositoras com música preservada.' },
      { id: 'querubico', titulo: 'Hino dos Querubins', autor: 'Tradição bizantina', data: 'século VI em diante', nota: 'Cantado na procissão das oferendas, desde o tempo de Santa Sofia.' },
      { id: 'axion-estin', titulo: 'Axion Estin', autor: 'Tradição do monte Atos', data: 'século X', nota: 'Diz a tradição que o arcanjo Gabriel ensinou o texto a um monge.' },
      { id: 'demestvenny', titulo: 'Canto demestvenny de Páscoa', autor: 'Tradição russa', data: 'séculos XV a XVII', nota: 'A Rússia recebeu o canto de Bizâncio junto com a fé, em 988. Este é o estilo que ela criou para os dias de grande festa.' },
      { id: 'subbotin', titulo: 'Estiquera de Joaquim e Ana', autor: 'Faddei Subbotin', data: 'século XVII', nota: 'Para a festa do nascimento de Maria, por um coro só de homens.' },
      { id: 'bortnianski', titulo: 'Hino dos Querubins nº 7', autor: 'Dmitri Bortnianski', data: 'c. 1800', nota: 'O mesmo hino, já com harmonia ocidental. Gravação de cerca de 1911, com o chiado do disco e tudo.' },
      { id: 'vesperas', titulo: 'Vésperas, op. 37', autor: 'Serguei Rachmaninoff', data: '1915', nota: 'Muito depois, mas da mesma raiz: melodias antigas em quinze movimentos para coro.' },
    ],
    externas: [sp('Byzantine / Eastern Roman Empire', 'Mauricio Carrasco Fernández', '63FU9tYXFeun7h14DsdVdV'), sp('Byzantine/Orthodox Chant', 'kenjswanson', '0E8GXiYAK5lrROhWAxJI03')],
  },
  romanico: {
    titulo: 'Oito vezes por dia', texto: 'A vida do mosteiro seguia as horas cantadas, das matinas às completas. Uma linha só, sem compasso, no ritmo da respiração e do latim.',
    faixas: [
      { id: 'veni-creator', titulo: 'Veni Creator Spiritus', autor: 'Atribuído a Rábano Mauro', data: 'século IX', nota: 'Cantado em conclaves e coroações. Mahler o usou na abertura da Oitava Sinfonia.' },
      { id: 'hildegard-1', titulo: 'O frondens virga', autor: 'Hildegard von Bingen', data: 'c. 1150', nota: '“Ó ramo verdejante”: a força verde das plantas era, para ela, um sinal de Deus. Veja a visão dela na galeria.' },
      { id: 'hildegard-2', titulo: 'O virtus sapientiae', autor: 'Hildegard von Bingen', data: 'c. 1150', nota: 'A sabedoria tem três asas: uma no alto, uma na terra, uma em toda parte.' },
      { id: 'victimae', titulo: 'Victimae paschali laudes', autor: 'Atribuída a Wipo da Borgonha', data: 'século XI', nota: 'Sequência de Páscoa em forma de diálogo, uma das sementes do teatro medieval.' },
      { id: 'dies-irae', titulo: 'Dies irae', autor: 'Atribuído a Tomás de Celano', data: 'século XIII', nota: 'Quatro notas que você já ouviu em Berlioz, em Liszt e em dezenas de trilhas de cinema.' },
      { id: 'ut-queant', titulo: 'Ut queant laxis', autor: 'Paulo Diácono; uso de Guido d’Arezzo', data: 'século VIII', nota: 'Cada verso começa um grau acima: ut, re, mi, fa, sol, la. Daqui saíram os nomes das notas.' },
      { id: 'salve-regina', titulo: 'Salve Regina', autor: 'Atribuída a Hermann de Reichenau', data: 'século XI', nota: 'A última música do dia no mosteiro.' },
      { id: 'a-chantar', titulo: 'A chantar m’er', autor: 'Condessa de Dia', data: 'fim do século XII', nota: 'Fora do mosteiro, os trovadores. Esta é a única canção de uma trovadora que chegou até nós com a melodia.' },
    ],
    externas: [sp('Best Gregorian Chants', 'rallen519, cerca de 5 horas', '6CHZYelNYLUAWyKjOJZvnq'), sp('Medieval Songs From 5th to 13th Century', 'Victor Antonini', '2ILLXyMd7NEPNp3b6F80hM')],
  },
  gotico: {
    titulo: 'Vozes empilhadas', texto: 'Em Notre-Dame a música ganhou andares, como a catedral. Para combinar várias vozes foi preciso inventar algo novo: escrever o tempo.',
    faixas: [
      { id: 'viderunt', titulo: 'Viderunt omnes', autor: 'Pérotin', data: '1198', nota: 'Quatro vozes, a primeira obra desse tamanho no Ocidente. Uma sílaba do canto antigo pode durar um minuto.' },
      { id: 'breves-dies', titulo: 'Breves dies hominis', autor: 'Léonin ou Pérotin', data: 'c. 1200', nota: '“Breves são os dias do homem”, na linguagem nova da escola de Notre-Dame.' },
      { id: 'machaut-kyrie', titulo: 'Kyrie, da Missa de Notre Dame', autor: 'Guillaume de Machaut', data: 'c. 1365', nota: 'A primeira missa polifônica completa atribuída a um só compositor.' },
      { id: 'douce-dame', titulo: 'Douce dame jolie', autor: 'Guillaume de Machaut', data: 'século XIV', nota: 'O padre também escrevia canções de amor. Esta gruda.' },
      { id: 'sumer', titulo: 'Sumer is icumen in', autor: 'Anônimo inglês', data: 'c. 1260', nota: 'O cânone mais antigo conhecido: chegou o verão, canta alto, cuco.' },
      { id: 'stella-splendens', titulo: 'Stella splendens', autor: 'Livro Vermelho de Montserrat', data: 'fim do século XIV', nota: 'Dança em roda para peregrinos que passavam a noite na igreja.' },
      { id: 'cantiga', titulo: 'Santa Maria, strela do dia (Cantiga nº 100)', autor: 'Corte de Afonso X, o Sábio', data: 'c. 1270', nota: 'Uma das mais de 400 Cantigas de Santa Maria, em galego-português, a língua que virou a nossa.' },
      { id: 'chominciamento', titulo: 'Chominciamento di gioia', autor: 'Anônimo italiano', data: 'século XIV', nota: 'Uma istampitta: dança instrumental longa, cheia de voltas e refrões.' },
      { id: 'landini', titulo: 'Ecco la primavera', autor: 'Francesco Landini', data: 'século XIV', nota: 'O organista cego de Florença, estrela da Ars Nova italiana.' },
    ],
    externas: [yt('Music of the Ars Nova and Ars Subtilior', 'YouTube', 'PLn4Qg2sVKTZlSLBIePJRzR4sx-tXNw4hn'), sp('Medieval', 'London Symphony Orchestra', '2NYGZemTDvvfUpdYEnub45'), sp('Medieval Music: Plainsong to Polyphony', 'Kaptin Barrett', '5FpQC294BD8avyqgAh2Z0J')],
  },
  renascimento: {
    titulo: 'O acorde perfeito', texto: 'Todas as vozes passam a ter a mesma importância e se imitam, como arcos em sequência. A harmonia fica doce, e a palavra, compreensível.',
    faixas: [
      { id: 'nuper', titulo: 'Nuper rosarum flores', autor: 'Guillaume Dufay', data: '1436', nota: 'Escrito para a consagração da cúpula de Florença, com proporções que muitos relacionam às do templo.' },
      { id: 'se-la-face', titulo: 'Se la face ay pale', autor: 'Guillaume Dufay', data: 'c. 1435', nota: '“Se meu rosto está pálido, a causa é o amor.” Mais tarde ele usou a melodia como alicerce de uma missa.' },
      { id: 'ave-josquin', titulo: 'Ave Maria… virgo serena', autor: 'Josquin des Prez', data: 'c. 1485', nota: 'Cada voz entra repetindo a anterior. Abria o primeiro livro impresso de motetos.' },
      { id: 'el-grillo', titulo: 'El grillo', autor: 'Josquin des Prez', data: '1505', nota: 'O grilo é bom cantor e segura a nota longa. As vozes imitam o bicho.' },
      { id: 'palestrina', titulo: 'Kyrie, da Missa do Papa Marcelo', autor: 'Giovanni Pierluigi da Palestrina', data: 'c. 1562', nota: 'Conta a lenda que salvou a polifonia de ser proibida pelo Concílio de Trento.' },
      { id: 'if-ye-love', titulo: 'If ye love me', autor: 'Thomas Tallis', data: 'c. 1547', nota: 'Simplicidade obrigatória: a Reforma inglesa exigia uma nota por sílaba.' },
      { id: 'byrd', titulo: 'Kyrie, da Missa para quatro vozes', autor: 'William Byrd', data: 'c. 1592', nota: 'Música católica clandestina, para missas rezadas em casas inglesas.' },
      { id: 'victoria', titulo: 'O vos omnes', autor: 'Tomás Luis de Victoria', data: 'fim do século XVI', nota: '“Ó vós que passais pelo caminho, olhai se há dor como a minha.” Para a Semana Santa.' },
      { id: 'dowland', titulo: 'Flow my tears', autor: 'John Dowland', data: '1600', nota: 'Voz e alaúde: a melancolia virou moda e gênero.' },
      { id: 'greensleeves', titulo: 'Greensleeves', autor: 'Anônimo inglês', data: 'c. 1580', nota: 'Não é de Henrique VIII, embora a lenda insista.' },
    ],
    externas: [sp('Renaissance Polyphony', 'johnsmith050597, cerca de 12 horas', '600GnPDWqwOKg89r9oJi0Q'), sp('Renaissance Classics', 'Spotify', '37i9dQZF1DX0CM2xT3aAkN'), sp('Josquin des Prez: Best of', 'uDiscover Classical', '1o8OlUxoAJYu5uNwV3Qo51')],
  },
  barroco: {
    titulo: 'Afetos em movimento', texto: 'Cada peça escolhe um afeto (alegria, fúria, luto) e o leva até o fim. Embaixo, o baixo contínuo caminha sem parar; em cima, o ornamento.',
    faixas: [
      { id: 'orfeo', titulo: 'Toccata de L’Orfeo', autor: 'Claudio Monteverdi', data: '1607', nota: 'A fanfarra que abre a primeira grande ópera.' },
      { id: 'dido', titulo: 'Lamento de Dido', autor: 'Henry Purcell', data: 'c. 1689', nota: 'O baixo desce por semitons e recomeça, sempre igual, enquanto ela pede: lembra-te de mim.' },
      { id: 'hear-my-prayer', titulo: 'Hear my prayer, O Lord', autor: 'Henry Purcell', data: 'c. 1682', nota: 'Oito vozes entram uma a uma e se apertam até um único acorde doloroso, pouco antes do fim.' },
      { id: 'inverno', titulo: 'O Inverno, das Quatro Estações', autor: 'Antonio Vivaldi', data: '1725', nota: 'Dentes batendo, vento e lareira, tudo indicado na partitura.' },
      { id: 'tocata', titulo: 'Tocata e fuga em ré menor', autor: 'Johann Sebastian Bach', data: 'c. 1704', nota: 'O órgão usado como arquitetura. Ligue a acústica de Santa Sofia no tocador.' },
      { id: 'suite-cello', titulo: 'Prelúdio da Suíte nº 1 para violoncelo', autor: 'Johann Sebastian Bach', data: 'c. 1720', nota: 'Uma linha só que faz ouvir três vozes. Ficou esquecida até Pablo Casals.' },
      { id: 'aleluia', titulo: 'Aleluia, de O Messias', autor: 'Georg Friedrich Händel', data: '1741', nota: 'Escrito em 24 dias. O costume de ouvir de pé dura até hoje.' },
      { id: 'miserere', titulo: 'Miserere', autor: 'Gregorio Allegri', data: 'c. 1638', nota: 'Só se cantava na Sistina. Mozart, aos 14 anos, copiou de memória.' },
      { id: 'mesquita', titulo: 'Antífona Salve Regina', autor: 'Lobo de Mesquita', data: '1787', nota: 'Filho de uma mulher escravizada, organista em Diamantina e Ouro Preto. É a trilha das igrejas de Aleijadinho.' },
    ],
    externas: [sp('Best of Baroque', 'Warner Classics, cerca de 8 horas', '5NCZimxUjEV6GthQxh7wXx'), sp('Baroque: The 50 Greatest Tracks', 'uDiscover Classical', '4QdkiiiqYqYNHOOGls0caF'), sp('The Sound of Brazilian Classical', 'inclui o barroco mineiro', '3nSUnrG5uxrF31ZNPMJxEc')],
  },
  neoclassico: {
    titulo: 'Pergunta e resposta', texto: 'Frases curtas, equilibradas, que se respondem como as duas metades de uma fachada. O drama agora está na forma: dois temas brigam e fazem as pazes.',
    faixas: [
      { id: 'gluck', titulo: 'Dança dos espíritos abençoados', autor: 'Christoph Willibald Gluck', data: '1774', nota: 'Uma flauta nos Campos Elíseos: Winckelmann em música.' },
      { id: 'relogio', titulo: 'Sinfonia nº 101, “O Relógio”: andante', autor: 'Joseph Haydn', data: '1794', nota: 'Fagotes e cordas dedilhadas fazem o tique-taque embaixo da melodia.' },
      { id: 'nachtmusik', titulo: 'Uma pequena serenata noturna', autor: 'Wolfgang Amadeus Mozart', data: '1787', nota: 'O primeiro tema sobe como um foguete, que era o nome técnico disso.' },
      { id: 'sinfonia40', titulo: 'Sinfonia nº 40 em sol menor: 1º movimento', autor: 'Wolfgang Amadeus Mozart', data: '1788', nota: 'A inquietação já bate à porta do salão.' },
      { id: 'lacrimosa', titulo: 'Lacrimosa, do Réquiem', autor: 'Wolfgang Amadeus Mozart', data: '1791', nota: 'Ele escreveu oito compassos; o aluno Süssmayr completou.' },
      { id: 'luar', titulo: 'Sonata ao luar: 1º movimento', autor: 'Ludwig van Beethoven', data: '1801', nota: '“Quase uma fantasia”: a porta para a sala seguinte.' },
      { id: 'quinta', titulo: 'Sinfonia nº 5: 1º movimento', autor: 'Ludwig van Beethoven', data: '1808', nota: 'Quatro notas geram o edifício inteiro.' },
      { id: 'nunes-garcia', titulo: 'Réquiem de 1816', autor: 'José Maurício Nunes Garcia', data: '1816', nota: 'Neto de escravizados, mestre da capela real no Rio. Regeu a primeira audição do Réquiem de Mozart no Brasil.' },
    ],
    externas: [sp('The Best of the Classical Period', 'Aaron Juliot', '09V0EAsfSkVjGBH8xJjjGI'), sp('Classical Period', 'RYM Ultimate Box Set', '5SGBcuqTTR1ZnoTOjzGzr4'), sp('Orchestral: The 50 Greatest Tracks', 'uDiscover Classical', '1LdKNzOago8ohjaXN0m1Le')],
  },
  romantismo: {
    titulo: 'Noite adentro', texto: 'O piano confessa, a orquestra transborda. A forma continua lá, mas quem manda é a memória, a paisagem e a poesia.',
    faixas: [
      { id: 'noturno', titulo: 'Noturno op. 9 nº 2', autor: 'Frédéric Chopin', data: '1832', nota: 'A mão esquerda é o relógio; a direita se atrasa. Isso é o rubato.' },
      { id: 'erlkonig', titulo: 'O rei dos elfos', autor: 'Franz Schubert', data: '1815', nota: 'Um cantor faz quatro personagens, e o piano é o cavalo.' },
      { id: 'traumerei', titulo: 'Sonho (Träumerei)', autor: 'Robert Schumann', data: '1838', nota: 'Adulto lembrando a infância, em dois minutos e meio.' },
      { id: 'fingal', titulo: 'As Hébridas, ou A gruta de Fingal', autor: 'Felix Mendelssohn', data: '1830', nota: 'Ele anotou o tema no barco, enjoado. Turner pintou a mesma gruta.' },
      { id: 'hungara', titulo: 'Dança húngara nº 5', autor: 'Johannes Brahms', data: '1869', nota: 'O gosto romântico pelas músicas do povo.' },
      { id: 'valquirias', titulo: 'Cavalgada das Valquírias', autor: 'Richard Wagner', data: '1856', nota: 'O som que Luís II queria ouvir em Neuschwanstein.' },
      { id: 'liebestraum', titulo: 'Sonho de amor nº 3', autor: 'Franz Liszt', data: '1850', nota: 'O primeiro astro do piano, em seu momento mais terno.' },
      { id: 'guarani', titulo: 'Abertura de O Guarani', autor: 'Carlos Gomes', data: '1870', nota: 'O brasileiro que conquistou o Scala. Virou o tema do programa A Voz do Brasil.' },
    ],
    externas: [sp('Romantic', 'uDiscover Classical', '5N9pf8O9rnvfbefwo1mTe5'), sp('Romantic era classical piano', 'tiffany', '5icEpjN4GUh3bPOrnjHEf3'), sp('Music History: Romantic Era', 'Annmarie Gregory', '7bn0MLDdsI8ME30CMJlJ85')],
  },
  brutalismo: {
    titulo: 'Som em estado bruto', texto: 'Estas obras ainda têm direitos autorais, por isso não tocam aqui dentro: os links procuram cada uma no YouTube e no Spotify. Vale ouvir alto, com a maquete aberta.',
    faixas: [
      { id: 'metastaseis', titulo: 'Metastaseis', autor: 'Iannis Xenakis', data: '1954', nota: 'Quarenta e seis cordas deslizam em linhas retas que formam curvas, como no Pavilhão Philips.' },
      { id: 'atmospheres', titulo: 'Atmosphères', autor: 'György Ligeti', data: '1961', nota: 'Sem melodia nem ritmo: só textura. Kubrick usou em 2001.' },
      { id: 'lux-aeterna', titulo: 'Lux aeterna', autor: 'György Ligeti', data: '1966', nota: 'Dezesseis vozes tão próximas que viram luz.' },
      { id: 'threnody', titulo: 'Trenodia às vítimas de Hiroshima', autor: 'Krzysztof Penderecki', data: '1961', nota: 'Cinquenta e duas cordas tratadas como sirene, vidro e metal.' },
      { id: 'quarteto-fim', titulo: 'Quarteto para o fim do tempo', autor: 'Olivier Messiaen', data: '1941', nota: 'Estreou num campo de prisioneiros de guerra, com instrumentos em mau estado.' },
      { id: 'fratres', titulo: 'Fratres', autor: 'Arvo Pärt', data: '1977', nota: 'Volta ao canto medieval com meios mínimos. Ouça depois da sala do Românico.' },
      { id: 'gorecki', titulo: 'Sinfonia nº 3, das Lamentações', autor: 'Henryk Górecki', data: '1976', nota: 'Um cânone imenso que sobe do silêncio, como na polifonia antiga.' },
      { id: 'jobim', titulo: 'Sinfonia da Alvorada', autor: 'Tom Jobim e Vinicius de Moraes', data: '1961', nota: 'Encomendada para a inauguração de Brasília: o concreto moderno tem sua sinfonia brasileira.' },
    ],
    externas: [sp('DG The Avantgarde Series', 'Yerr', '5fzJGTGd55Zv6spkLtBhE1'), sp('The Sound of Contemporary Classical', 'The Sounds of Spotify', '3w6Xp6CzaJEhZgCQR6tqGb')],
  },
};
// Rádios contínuas
export const radios = [
  { nome: 'Rádio Cultura FM 103,3', texto: 'São Paulo, música clássica o dia inteiro; abre no Streema', url: 'https://streema.com/radios/Radio_Cultura_FM' },
  { nome: 'Ancient FM', texto: 'Canadá, só música medieval e renascentista', url: 'https://www.ancientfm.com/' },
];
