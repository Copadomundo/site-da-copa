const countries = [
  {
    name: "Brasil", iso: "br", confederation: "CONMEBOL – Américas",
    region: "americas", firstCup: 1930, titles: 5,
    titleYears: [1958, 1962, 1970, 1994, 2002], participations: 22,
    description: "O maior vencedor da história da Copa do Mundo. O Brasil é o único país a ter participado de todas as edições do torneio. Com um futebol vibrante e jogadores lendários como Pelé, Ronaldo e Ronaldinho, a Seleção Canarinho é sinônimo de futebol arte.",
    players: [
      { name: "Neymar Jr.", pos: "MEI" }, { name: "Vinicius Jr.", pos: "ATA" },
      { name: "Éderson", pos: "VOL" }, { name: "Raphinha", pos: "ATA" },
      { name: "Endrick", pos: "ATA" }, { name: "Bruno Guimarães", pos: "MEI" },
      { name: "Lucas Paquetá", pos: "MEI" }, { name: "Marquinhos", pos: "ZAG" },
      { name: "Igor Thiago", pos: "ATA" }, { name: "Alisson", pos: "GOL" }
    ]
  },
  {
    name: "Alemanha", iso: "de", confederation: "UEFA – Europa",
    region: "europa", firstCup: 1934, titles: 4,
    titleYears: [1954, 1974, 1990, 2014], participations: 20,
    description: "Uma das seleções mais consistentes da história. A Alemanha é conhecida pela disciplina tática e pela capacidade de vencer nos momentos decisivos. Em 2014, goleou o Brasil por 7x1 na semifinal e conquistou o tetracampeonato.",
    players: [
      { name: "Florian Wirtz", pos: "MEI" }, { name: "Jamal Musiala", pos: "MEI" },
      { name: "Kai Havertz", pos: "ATA" }, { name: "Leroy Sané", pos: "ATA" },
      { name: "Joshua Kimmich", pos: "VOL" }, { name: "Toni Kroos", pos: "MEI" },
      { name: "Antonio Rüdiger", pos: "ZAG" }, { name: "Manuel Neuer", pos: "GOL" },
      { name: "Thomas Müller", pos: "ATA" }, { name: "Robert Andrich", pos: "VOL" }
    ]
  },
  {
    name: "Argentina", iso: "ar", confederation: "CONMEBOL – Américas",
    region: "americas", firstCup: 1930, titles: 3,
    titleYears: [1978, 1986, 2022], participations: 18,
    description: "Terra de Maradona e Messi, a Argentina é tricampeã mundial. Em 2022, no Qatar, Lionel Messi finalmente conquistou o título que faltava em sua carreira, encerrando um jejum de 36 anos.",
    players: [
      { name: "Lionel Messi", pos: "ATA" }, { name: "Julián Álvarez", pos: "ATA" },
      { name: "Lautaro Martínez", pos: "ATA" }, { name: "Enzo Fernández", pos: "MEI" },
      { name: "Rodrigo De Paul", pos: "MEI" }, { name: "Alexis Mac Allister", pos: "MEI" },
      { name: "Cristian Romero", pos: "ZAG" }, { name: "Nicolás Otamendi", pos: "ZAG" },
      { name: "Emiliano Martínez", pos: "GOL" }, { name: "Nicolás González", pos: "ATA" }
    ]
  },
  {
    name: "França", iso: "fr", confederation: "UEFA – Europa",
    region: "europa", firstCup: 1930, titles: 2,
    titleYears: [1998, 2018], participations: 16,
    description: "Os Bleus são bicampeões mundiais. Em 1998, venceram em casa com Zidane como protagonista. Em 2018, na Rússia, uma geração talentosa liderada por Mbappé conquistou o segundo título.",
    players: [
      { name: "Kylian Mbappé", pos: "ATA" }, { name: "Antoine Griezmann", pos: "ATA" },
      { name: "Ousmane Dembélé", pos: "ATA" }, { name: "Marcus Thuram", pos: "ATA" },
      { name: "N'Golo Kanté", pos: "VOL" }, { name: "Aurélien Tchouaméni", pos: "VOL" },
      { name: "Adrien Rabiot", pos: "MEI" }, { name: "Raphaël Varane", pos: "ZAG" },
      { name: "William Saliba", pos: "ZAG" }, { name: "Mike Maignan", pos: "GOL" }
    ]
  },
  {
    name: "Uruguai", iso: "uy", confederation: "CONMEBOL – Américas",
    region: "americas", firstCup: 1930, titles: 2,
    titleYears: [1930, 1950], participations: 14,
    description: "O Uruguai foi o primeiro campeão mundial, em 1930, em casa. Em 1950, protagonizou o 'Maracanazo', vencendo o Brasil no Maracanã e conquistando o segundo título.",
    players: [
      { name: "Darwin Núñez", pos: "ATA" }, { name: "Luis Suárez", pos: "ATA" },
      { name: "Facundo Pellistri", pos: "ATA" }, { name: "Federico Valverde", pos: "MEI" },
      { name: "Rodrigo Bentancur", pos: "MEI" }, { name: "Matías Vecino", pos: "MEI" },
      { name: "Ronald Araújo", pos: "ZAG" }, { name: "José María Giménez", pos: "ZAG" },
      { name: "Sergio Rochet", pos: "GOL" }, { name: "Nahitan Nández", pos: "VOL" }
    ]
  },
  {
    name: "Inglaterra", iso: "gb-eng", confederation: "UEFA – Europa",
    region: "europa", firstCup: 1950, titles: 1,
    titleYears: [1966], participations: 16,
    description: "A pátria do futebol conquistou seu único título em 1966, em casa, com Bobby Moore levantando a taça. Com a Premier League sendo o campeonato mais assistido do mundo, o futebol inglês influencia o esporte globalmente.",
    players: [
      { name: "Jude Bellingham", pos: "MEI" }, { name: "Harry Kane", pos: "ATA" },
      { name: "Bukayo Saka", pos: "ATA" }, { name: "Phil Foden", pos: "MEI" },
      { name: "Marcus Rashford", pos: "ATA" }, { name: "Declan Rice", pos: "VOL" },
      { name: "Kyle Walker", pos: "LAT" }, { name: "John Stones", pos: "ZAG" },
      { name: "Jordan Pickford", pos: "GOL" }, { name: "Trent Alexander-Arnold", pos: "LAT" }
    ]
  },
  {
    name: "Espanha", iso: "es", confederation: "UEFA – Europa",
    region: "europa", firstCup: 1934, titles: 1,
    titleYears: [2010], participations: 16,
    description: "A Espanha conquistou seu único título em 2010, na África do Sul, com o famoso 'tiki-taka'. Com jogadores como Xavi, Iniesta e Villa, a Roja dominou o futebol mundial entre 2008 e 2012.",
    players: [
      { name: "Pedri", pos: "MEI" }, { name: "Gavi", pos: "MEI" },
      { name: "Lamine Yamal", pos: "ATA" }, { name: "Nico Williams", pos: "ATA" },
      { name: "Álvaro Morata", pos: "ATA" }, { name: "Rodri", pos: "VOL" },
      { name: "Fabian Ruiz", pos: "MEI" }, { name: "Aymeric Laporte", pos: "ZAG" },
      { name: "Dani Carvajal", pos: "LAT" }, { name: "Unai Simón", pos: "GOL" }
    ]
  },
  {
    name: "Portugal", iso: "pt", confederation: "UEFA – Europa",
    region: "europa", firstCup: 1966, titles: 0,
    titleYears: [], participations: 8,
    description: "Portugal estreou na Copa em 1966, chegando ao 3º lugar com Eusébio como artilheiro. Com Cristiano Ronaldo, a seleção lusitana se tornou uma das mais temidas do mundo.",
    players: [
      { name: "Cristiano Ronaldo", pos: "ATA" }, { name: "Bruno Fernandes", pos: "MEI" },
      { name: "Bernardo Silva", pos: "MEI" }, { name: "Rafael Leão", pos: "ATA" },
      { name: "João Félix", pos: "ATA" }, { name: "Rúben Neves", pos: "VOL" },
      { name: "Vitinha", pos: "MEI" }, { name: "Rúben Dias", pos: "ZAG" },
      { name: "Diogo Costa", pos: "GOL" }, { name: "João Cancelo", pos: "LAT" }
    ]
  },
  {
    name: "Holanda", iso: "nl", confederation: "UEFA – Europa",
    region: "europa", firstCup: 1934, titles: 0,
    titleYears: [], participations: 11,
    description: "A Holanda é famosa pelo 'Futebol Total' dos anos 70, com Johan Cruyff. Apesar de nunca ter vencido, chegou à final em 1974, 1978 e 2010.",
    players: [
      { name: "Virgil van Dijk", pos: "ZAG" }, { name: "Memphis Depay", pos: "ATA" },
      { name: "Cody Gakpo", pos: "ATA" }, { name: "Xavi Simons", pos: "MEI" },
      { name: "Frenkie de Jong", pos: "VOL" }, { name: "Tijjani Reijnders", pos: "MEI" },
      { name: "Denzel Dumfries", pos: "LAT" }, { name: "Nathan Aké", pos: "ZAG" },
      { name: "Bart Verbruggen", pos: "GOL" }, { name: "Donyell Malen", pos: "ATA" }
    ]
  },
  {
    name: "Bélgica", iso: "be", confederation: "UEFA – Europa",
    region: "europa", firstCup: 1930, titles: 0,
    titleYears: [], participations: 14,
    description: "A Bélgica viveu sua 'geração dourada' nos anos 2010, com De Bruyne, Hazard e Lukaku. Chegou ao 3º lugar em 2018, na Rússia, sendo considerada uma das melhores seleções a nunca ter vencido a Copa.",
    players: [
      { name: "Kevin De Bruyne", pos: "MEI" }, { name: "Romelu Lukaku", pos: "ATA" },
      { name: "Dodi Lukebakio", pos: "ATA" }, { name: "Leandro Trossard", pos: "ATA" },
      { name: "Youri Tielemans", pos: "MEI" }, { name: "Axel Witsel", pos: "VOL" },
      { name: "Toby Alderweireld", pos: "ZAG" }, { name: "Jan Vertonghen", pos: "ZAG" },
      { name: "Thibaut Courtois", pos: "GOL" }, { name: "Timothy Castagne", pos: "LAT" }
    ]
  },
  {
    name: "Croácia", iso: "hr", confederation: "UEFA – Europa",
    region: "europa", firstCup: 1998, titles: 0,
    titleYears: [], participations: 6,
    description: "Apesar de jovem na Copa, a Croácia surpreendeu chegando à final em 2018 e ao 3º lugar em 2022. Com Luka Modrić como capitão, os croatas mostraram que determinação supera qualquer adversidade.",
    players: [
      { name: "Luka Modrić", pos: "MEI" }, { name: "Ivan Perišić", pos: "ATA" },
      { name: "Andrej Kramarić", pos: "ATA" }, { name: "Mateo Kovačić", pos: "MEI" },
      { name: "Marcelo Brozović", pos: "VOL" }, { name: "Mario Pašalić", pos: "MEI" },
      { name: "Joško Gvardiol", pos: "ZAG" }, { name: "Dejan Lovren", pos: "ZAG" },
      { name: "Dominik Livaković", pos: "GOL" }, { name: "Josip Juranović", pos: "LAT" }
    ]
  },
  {
    name: "México", iso: "mx", confederation: "CONCACAF – Américas",
    region: "americas", firstCup: 1930, titles: 0,
    titleYears: [], participations: 17,
    description: "O México é a seleção mais participante da CONCACAF. Sediou a Copa em 1970 e 1986. Famoso pela 'maldição das oitavas', o El Tri nunca avançou além dessa fase nas edições modernas.",
    players: [
      { name: "Hirving Lozano", pos: "ATA" }, { name: "Raúl Jiménez", pos: "ATA" },
      { name: "Santiago Giménez", pos: "ATA" }, { name: "Edson Álvarez", pos: "VOL" },
      { name: "Héctor Herrera", pos: "MEI" }, { name: "Andrés Guardado", pos: "MEI" },
      { name: "César Montes", pos: "ZAG" }, { name: "Jorge Sánchez", pos: "LAT" },
      { name: "Guillermo Ochoa", pos: "GOL" }, { name: "Roberto Alvarado", pos: "MEI" }
    ]
  },
  {
    name: "Estados Unidos", iso: "us", confederation: "CONCACAF – Américas",
    region: "americas", firstCup: 1930, titles: 0,
    titleYears: [], participations: 11,
    description: "Os EUA sediaram a Copa em 1994 e co-sediarão em 2026. Com o crescimento da MLS e a chegada de estrelas mundiais, o futebol americano vive um momento de expansão histórica.",
    players: [
      { name: "Christian Pulisic", pos: "ATA" }, { name: "Weston McKennie", pos: "MEI" },
      { name: "Tyler Adams", pos: "VOL" }, { name: "Gio Reyna", pos: "MEI" },
      { name: "Ricardo Pepi", pos: "ATA" }, { name: "Yunus Musah", pos: "MEI" },
      { name: "Sergiño Dest", pos: "LAT" }, { name: "Tim Ream", pos: "ZAG" },
      { name: "Matt Turner", pos: "GOL" }, { name: "Folarin Balogun", pos: "ATA" }
    ]
  },
  {
    name: "Japão", iso: "jp", confederation: "AFC – Ásia",
    region: "asia", firstCup: 1998, titles: 0,
    titleYears: [], participations: 7,
    description: "O Japão é a maior potência do futebol asiático. Em 2022, surpreendeu ao eliminar Alemanha e Espanha na fase de grupos, mostrando a evolução do futebol japonês.",
    players: [
      { name: "Takehiro Tomiyasu", pos: "ZAG" }, { name: "Takumi Minamino", pos: "ATA" },
      { name: "Ritsu Doan", pos: "ATA" }, { name: "Kaoru Mitoma", pos: "ATA" },
      { name: "Wataru Endo", pos: "VOL" }, { name: "Junya Ito", pos: "ATA" },
      { name: "Daichi Kamada", pos: "MEI" }, { name: "Maya Yoshida", pos: "ZAG" },
      { name: "Shuichi Gonda", pos: "GOL" }, { name: "Hidemasa Morita", pos: "MEI" }
    ]
  },
  {
    name: "Coreia do Sul", iso: "kr", confederation: "AFC – Ásia",
    region: "asia", firstCup: 1954, titles: 0,
    titleYears: [], participations: 11,
    description: "A Coreia do Sul protagonizou a maior surpresa da história da Copa em 2002, chegando às semifinais ao eliminar Portugal, Espanha e Itália. Uma façanha histórica para o futebol asiático.",
    players: [
      { name: "Son Heung-min", pos: "ATA" }, { name: "Hwang Hee-chan", pos: "ATA" },
      { name: "Lee Kang-in", pos: "MEI" }, { name: "Hwang In-beom", pos: "MEI" },
      { name: "Jung Woo-young", pos: "VOL" }, { name: "Kim Min-jae", pos: "ZAG" },
      { name: "Kim Young-gwon", pos: "ZAG" }, { name: "Kim Jin-su", pos: "LAT" },
      { name: "Kim Seung-gyu", pos: "GOL" }, { name: "Cho Gue-sung", pos: "ATA" }
    ]
  },
  {
    name: "Austrália", iso: "au", confederation: "AFC – Ásia/Oceania",
    region: "asia", firstCup: 1974, titles: 0,
    titleYears: [], participations: 6,
    description: "Os Socceroos tiveram seu melhor desempenho em 2006, chegando às oitavas. Em 2022, chegaram às quartas, sendo eliminados pela Argentina. O futebol australiano cresce a cada Copa.",
    players: [
      { name: "Mathew Ryan", pos: "GOL" }, { name: "Mat Leckie", pos: "ATA" },
      { name: "Mitchell Duke", pos: "ATA" }, { name: "Martin Boyle", pos: "ATA" },
      { name: "Aaron Mooy", pos: "MEI" }, { name: "Riley McGree", pos: "MEI" },
      { name: "Ajdin Hrustic", pos: "MEI" }, { name: "Harry Souttar", pos: "ZAG" },
      { name: "Miloš Degenek", pos: "ZAG" }, { name: "Aziz Behich", pos: "LAT" }
    ]
  },
  {
    name: "Senegal", iso: "sn", confederation: "CAF – África",
    region: "africa", firstCup: 2002, titles: 0,
    titleYears: [], participations: 4,
    description: "O Senegal estreou em 2002 eliminando a França campeã e chegando às quartas. Em 2022, venceu a Copa Africana de Nações e chegou às oitavas da Copa do Mundo.",
    players: [
      { name: "Sadio Mané", pos: "ATA" }, { name: "Édouard Mendy", pos: "GOL" },
      { name: "Kalidou Koulibaly", pos: "ZAG" }, { name: "Idrissa Gueye", pos: "VOL" },
      { name: "Nampalys Mendy", pos: "VOL" }, { name: "Ismaïla Sarr", pos: "ATA" },
      { name: "Boulaye Dia", pos: "ATA" }, { name: "Cheikhou Kouyaté", pos: "MEI" },
      { name: "Abdou Diallo", pos: "ZAG" }, { name: "Pape Matar Sarr", pos: "MEI" }
    ]
  },
  {
    name: "Marrocos", iso: "ma", confederation: "CAF – África",
    region: "africa", firstCup: 1970, titles: 0,
    titleYears: [], participations: 6,
    description: "Marrocos escreveu história em 2022 ao se tornar a primeira seleção africana a chegar às semifinais de uma Copa do Mundo, eliminando Espanha e Portugal.",
    players: [
      { name: "Hakim Ziyech", pos: "ATA" }, { name: "Youssef En-Nesyri", pos: "ATA" },
      { name: "Sofiane Boufal", pos: "ATA" }, { name: "Azzedine Ounahi", pos: "MEI" },
      { name: "Sofyan Amrabat", pos: "VOL" }, { name: "Selim Amallah", pos: "MEI" },
      { name: "Nayef Aguerd", pos: "ZAG" }, { name: "Romain Saïss", pos: "ZAG" },
      { name: "Yassine Bounou", pos: "GOL" }, { name: "Noussair Mazraoui", pos: "LAT" }
    ]
  },
  {
    name: "Gana", iso: "gh", confederation: "CAF – África",
    region: "africa", firstCup: 2006, titles: 0,
    titleYears: [], participations: 4,
    description: "Gana chegou às quartas de final em 2010, sendo eliminada pelo Uruguai em uma polêmica partida. Os Black Stars revelaram talentos como Michael Essien e Asamoah Gyan.",
    players: [
      { name: "Jordan Ayew", pos: "ATA" }, { name: "André Ayew", pos: "ATA" },
      { name: "Mohammed Kudus", pos: "MEI" }, { name: "Thomas Partey", pos: "VOL" },
      { name: "Mubarak Wakaso", pos: "VOL" }, { name: "Daniel-Kofi Kyereh", pos: "MEI" },
      { name: "Alexander Djiku", pos: "ZAG" }, { name: "Daniel Amartey", pos: "ZAG" },
      { name: "Lawrence Ati-Zigi", pos: "GOL" }, { name: "Tariq Lamptey", pos: "LAT" }
    ]
  },
  {
    name: "Suíça", iso: "ch", confederation: "UEFA – Europa",
    region: "europa", firstCup: 1934, titles: 0,
    titleYears: [], participations: 12,
    description: "A Suíça é uma presença constante nas Copas do Mundo. Sediou o torneio em 1954 e é conhecida pela solidez defensiva e pela multiculturalidade de seus jogadores.",
    players: [
      { name: "Xherdan Shaqiri", pos: "ATA" }, { name: "Granit Xhaka", pos: "MEI" },
      { name: "Breel Embolo", pos: "ATA" }, { name: "Ruben Vargas", pos: "ATA" },
      { name: "Remo Freuler", pos: "MEI" }, { name: "Denis Zakaria", pos: "VOL" },
      { name: "Manuel Akanji", pos: "ZAG" }, { name: "Nico Elvedi", pos: "ZAG" },
      { name: "Yann Sommer", pos: "GOL" }, { name: "Silvan Widmer", pos: "LAT" }
    ]
  },
  {
    name: "Suécia", iso: "se", confederation: "UEFA – Europa",
    region: "europa", firstCup: 1934, titles: 0,
    titleYears: [], participations: 12,
    description: "A Suécia sediou a Copa em 1958, chegando à final. Com Zlatan Ibrahimović como maior ídolo moderno, os suecos são conhecidos pela organização tática e pela capacidade de revelar grandes atacantes.",
    players: [
      { name: "Viktor Gyökeres", pos: "ATA" }, { name: "Alexander Isak", pos: "ATA" },
      { name: "Dejan Kulusevski", pos: "ATA" }, { name: "Emil Forsberg", pos: "MEI" },
      { name: "Mattias Svanberg", pos: "MEI" }, { name: "Jens Cajuste", pos: "VOL" },
      { name: "Victor Lindelöf", pos: "ZAG" }, { name: "Isak Hien", pos: "ZAG" },
      { name: "Robin Olsen", pos: "GOL" }, { name: "Mikael Lustig", pos: "LAT" }
    ]
  },
  {
    name: "Irã", iso: "ir", confederation: "AFC – Ásia",
    region: "asia", firstCup: 1978, titles: 0,
    titleYears: [], participations: 6,
    description: "O Irã é uma das seleções mais tradicionais da Ásia. Em 2022, surpreendeu ao vencer o País de Gales, mas foi eliminado na fase de grupos.",
    players: [
      { name: "Sardar Azmoun", pos: "ATA" }, { name: "Mehdi Taremi", pos: "ATA" },
      { name: "Alireza Jahanbakhsh", pos: "ATA" }, { name: "Ali Gholizadeh", pos: "ATA" },
      { name: "Saeid Ezatolahi", pos: "MEI" }, { name: "Ahmad Noorollahi", pos: "VOL" },
      { name: "Ehsan Hajsafi", pos: "LAT" }, { name: "Majid Hosseini", pos: "ZAG" },
      { name: "Alireza Beiranvand", pos: "GOL" }, { name: "Ramin Rezaeian", pos: "LAT" }
    ]
  },
  {
    name: "Arábia Saudita", iso: "sa", confederation: "AFC – Ásia",
    region: "asia", firstCup: 1994, titles: 0,
    titleYears: [], participations: 6,
    description: "A Arábia Saudita protagonizou uma das maiores surpresas de 2022 ao vencer a Argentina de Messi por 2x1 na fase de grupos. Com investimentos massivos, o país busca se tornar uma potência esportiva.",
    players: [
      { name: "Salem Al-Dawsari", pos: "ATA" }, { name: "Firas Al-Buraikan", pos: "ATA" },
      { name: "Mohammed Al-Owais", pos: "GOL" }, { name: "Ali Al-Bulayhi", pos: "LAT" },
      { name: "Salman Al-Faraj", pos: "MEI" }, { name: "Mohamed Kanno", pos: "VOL" },
      { name: "Abdulelah Al-Malki", pos: "MEI" }, { name: "Ali Al-Hassan", pos: "MEI" },
      { name: "Hassan Tambakti", pos: "ZAG" }, { name: "Sultan Al-Ghannam", pos: "ZAG" }
    ]
  },
  {
    name: "Equador", iso: "ec", confederation: "CONMEBOL – Américas",
    region: "americas", firstCup: 2002, titles: 0,
    titleYears: [], participations: 4,
    description: "O Equador estreou na Copa em 2002 e chegou às oitavas em 2006. Em 2022, abriu o torneio vencendo o Qatar na partida inaugural com Enner Valencia como destaque.",
    players: [
      { name: "Enner Valencia", pos: "ATA" }, { name: "Michael Estrada", pos: "ATA" },
      { name: "Gonzalo Plata", pos: "ATA" }, { name: "Carlos Gruezo", pos: "VOL" },
      { name: "Moisés Caicedo", pos: "VOL" }, { name: "Romário Ibarra", pos: "ATA" },
      { name: "Piero Hincapié", pos: "ZAG" }, { name: "Robert Arboleda", pos: "ZAG" },
      { name: "Hernán Galíndez", pos: "GOL" }, { name: "Pervis Estupiñán", pos: "LAT" }
    ]
  },
  {
    name: "Colômbia", iso: "co", confederation: "CONMEBOL – Américas",
    region: "americas", firstCup: 1962, titles: 0,
    titleYears: [], participations: 6,
    description: "A Colômbia teve sua melhor Copa em 2014, chegando às quartas com James Rodríguez como artilheiro e vencedor do prêmio de melhor jogador jovem.",
    players: [
      { name: "James Rodríguez", pos: "MEI" }, { name: "Falcao García", pos: "ATA" },
      { name: "Luis Díaz", pos: "ATA" }, { name: "Cucho Hernández", pos: "ATA" },
      { name: "Wilmar Barrios", pos: "VOL" }, { name: "Juan Cuadrado", pos: "LAT" },
      { name: "Davinson Sánchez", pos: "ZAG" }, { name: "Yerry Mina", pos: "ZAG" },
      { name: "David Ospina", pos: "GOL" }, { name: "Richard Ríos", pos: "MEI" }
    ]
  },
  {
    name: "Paraguai", iso: "py", confederation: "CONMEBOL – Américas",
    region: "americas", firstCup: 1930, titles: 0,
    titleYears: [], participations: 8,
    description: "O Paraguai chegou às quartas de final em 2010, eliminando o Japão nos pênaltis. Conhecido pela garra e pela solidez defensiva, a Albirroja é sempre competitiva nas eliminatórias.",
    players: [
      { name: "Miguel Almirón", pos: "MEI" }, { name: "Óscar Romero", pos: "MEI" },
      { name: "Álex Arce", pos: "ATA" }, { name: "Julio Enciso", pos: "ATA" },
      { name: "Mathías Villasanti", pos: "VOL" }, { name: "Richard Sánchez", pos: "MEI" },
      { name: "Omar Alderete", pos: "ZAG" }, { name: "Gustavo Gómez", pos: "ZAG" },
      { name: "Antony Silva", pos: "GOL" }, { name: "Fabián Balbuena", pos: "ZAG" }
    ]
  },
  {
    name: "Turquia", iso: "tr", confederation: "UEFA – Europa",
    region: "europa", firstCup: 1954, titles: 0,
    titleYears: [], participations: 2,
    description: "A Turquia surpreendeu o mundo em 2002, chegando ao 3º lugar com Hakan Şükür marcando o gol mais rápido da história da Copa (11 segundos).",
    players: [
      { name: "Hakan Çalhanoğlu", pos: "MEI" }, { name: "Arda Güler", pos: "MEI" },
      { name: "Kenan Yıldız", pos: "ATA" }, { name: "Cenk Tosun", pos: "ATA" },
      { name: "Samet Akaydın", pos: "ZAG" }, { name: "Kaan Ayhan", pos: "ZAG" },
      { name: "Orkun Kökçü", pos: "MEI" }, { name: "Ferdi Kadıoğlu", pos: "LAT" },
      { name: "Altay Bayındır", pos: "GOL" }, { name: "Zeki Çelik", pos: "LAT" }
    ]
  },
  {
    name: "República Tcheca", iso: "cz", confederation: "UEFA – Europa",
    region: "europa", firstCup: 1934, titles: 0,
    titleYears: [], participations: 9,
    description: "A Tchecoslováquia chegou à final em 1934 e 1962. Como República Tcheca, participou de três Copas, revelando talentos como Pavel Nedvěd e Petr Čech.",
    players: [
      { name: "Tomáš Souček", pos: "MEI" }, { name: "Patrik Schick", pos: "ATA" },
      { name: "Vladimír Coufal", pos: "LAT" }, { name: "Antonín Barák", pos: "MEI" },
      { name: "Alex Král", pos: "VOL" }, { name: "Ondřej Souček", pos: "VOL" },
      { name: "Tomáš Holeš", pos: "ZAG" }, { name: "David Zima", pos: "ZAG" },
      { name: "Jindřich Staněk", pos: "GOL" }, { name: "Jan Kuchta", pos: "ATA" }
    ]
  },
  {
    name: "Noruega", iso: "no", confederation: "UEFA – Europa",
    region: "europa", firstCup: 1938, titles: 0,
    titleYears: [], participations: 3,
    description: "A Noruega participou de três Copas. Em 1998, com Ole Gunnar Solskjær, eliminou o Brasil na fase de grupos. Com Erling Haaland, a seleção norueguesa busca voltar ao cenário mundial.",
    players: [
      { name: "Erling Haaland", pos: "ATA" }, { name: "Martin Ødegaard", pos: "MEI" },
      { name: "Alexander Sørloth", pos: "ATA" }, { name: "Sander Berge", pos: "VOL" },
      { name: "Kristian Thorstvedt", pos: "MEI" }, { name: "Morten Thorsby", pos: "MEI" },
      { name: "Leo Skiri Østigård", pos: "ZAG" }, { name: "Andreas Christensen", pos: "ZAG" },
      { name: "Ørjan Nyland", pos: "GOL" }, { name: "Birger Meling", pos: "LAT" }
    ]
  },
  {
    name: "Escócia", iso: "gb-sct", confederation: "UEFA – Europa",
    region: "europa", firstCup: 1954, titles: 0,
    titleYears: [], participations: 8,
    description: "A Escócia participou de oito Copas do Mundo, mas nunca avançou da fase de grupos. Conhecida pela paixão de sua torcida e pela rivalidade histórica com a Inglaterra.",
    players: [
      { name: "Andrew Robertson", pos: "LAT" }, { name: "Kieran Tierney", pos: "LAT" },
      { name: "Scott McTominay", pos: "MEI" }, { name: "Callum McGregor", pos: "MEI" },
      { name: "Ryan Christie", pos: "MEI" }, { name: "John McGinn", pos: "MEI" },
      { name: "Lyndon Dykes", pos: "ATA" }, { name: "Che Adams", pos: "ATA" },
      { name: "Grant Hanley", pos: "ZAG" }, { name: "Craig Gordon", pos: "GOL" }
    ]
  },
  {
    name: "Tunísia", iso: "tn", confederation: "CAF – África",
    region: "africa", firstCup: 1978, titles: 0,
    titleYears: [], participations: 6,
    description: "A Tunísia foi a primeira seleção africana a vencer uma partida de Copa do Mundo, em 1978. Em 2022, venceu a França na última rodada da fase de grupos.",
    players: [
      { name: "Wahbi Khazri", pos: "ATA" }, { name: "Youssef Msakni", pos: "ATA" },
      { name: "Seifeddine Jaziri", pos: "ATA" }, { name: "Ellyes Skhiri", pos: "MEI" },
      { name: "Anis Ben Slimane", pos: "MEI" }, { name: "Mohamed Ali Ben Romdhane", pos: "VOL" },
      { name: "Montassar Talbi", pos: "ZAG" }, { name: "Yassine Meriah", pos: "ZAG" },
      { name: "Aymen Dahmen", pos: "GOL" }, { name: "Ali Maaloul", pos: "LAT" }
    ]
  },
  {
    name: "Argélia", iso: "dz", confederation: "CAF – África",
    region: "africa", firstCup: 1982, titles: 0,
    titleYears: [], participations: 4,
    description: "A Argélia protagonizou uma das maiores surpresas de 1982, vencendo a Alemanha Ocidental. Em 2014, chegou às oitavas de final. Riyad Mahrez é o maior nome moderno do futebol argelino.",
    players: [
      { name: "Riyad Mahrez", pos: "ATA" }, { name: "Islam Slimani", pos: "ATA" },
      { name: "Baghdad Bounedjah", pos: "ATA" }, { name: "Sofiane Feghouli", pos: "MEI" },
      { name: "Nabil Bentaleb", pos: "VOL" }, { name: "Ismaël Bennacer", pos: "MEI" },
      { name: "Djamel Benlamri", pos: "ZAG" }, { name: "Aissa Mandi", pos: "ZAG" },
      { name: "Raïs M'Bolhi", pos: "GOL" }, { name: "Youcef Atal", pos: "LAT" }
    ]
  },
  {
    name: "Egito", iso: "eg", confederation: "CAF – África",
    region: "africa", firstCup: 1934, titles: 0,
    titleYears: [], participations: 3,
    description: "O Egito foi a primeira seleção africana a participar de uma Copa do Mundo, em 1934. Com Mohamed Salah, os Faraós voltaram à Copa em 2018 após 28 anos de ausência.",
    players: [
      { name: "Mohamed Salah", pos: "ATA" }, { name: "Mostafa Mohamed", pos: "ATA" },
      { name: "Omar Marmoush", pos: "ATA" }, { name: "Tarek Hamed", pos: "VOL" },
      { name: "Amr El Sulaya", pos: "MEI" }, { name: "Mohamed Elneny", pos: "MEI" },
      { name: "Ahmed Hegazi", pos: "ZAG" }, { name: "Omar Kamal", pos: "ZAG" },
      { name: "Mohamed El-Shenawy", pos: "GOL" }, { name: "Ahmed El Fotouh", pos: "LAT" }
    ]
  },
  {
    name: "Qatar", iso: "qa", confederation: "AFC – Ásia",
    region: "asia", firstCup: 2022, titles: 0,
    titleYears: [], participations: 1,
    description: "O Qatar estreou na Copa em 2022 como país-sede, sendo a primeira Copa no Oriente Médio. Tornou-se a primeira nação anfitriã eliminada na fase de grupos.",
    players: [
      { name: "Almoez Ali", pos: "ATA" }, { name: "Hassan Al-Haydos", pos: "ATA" },
      { name: "Akram Afif", pos: "ATA" }, { name: "Karim Boudiaf", pos: "VOL" },
      { name: "Abdelkarim Hassan", pos: "LAT" }, { name: "Assim Madibo", pos: "VOL" },
      { name: "Bassam Al-Rawi", pos: "ZAG" }, { name: "Tarek Salman", pos: "ZAG" },
      { name: "Meshaal Barsham", pos: "GOL" }, { name: "Pedro Miguel", pos: "LAT" }
    ]
  },
  {
    name: "Costa do Marfim", iso: "ci", confederation: "CAF – África",
    region: "africa", firstCup: 2006, titles: 0,
    titleYears: [], participations: 3,
    description: "A Costa do Marfim participou das Copas de 2006, 2010 e 2014, sempre com Didier Drogba como grande estrela. Os Elefantes são bicampeões africanos e uma das seleções mais fortes do continente.",
    players: [
      { name: "Didier Drogba", pos: "ATA" }, { name: "Wilfried Zaha", pos: "ATA" },
      { name: "Sébastien Haller", pos: "ATA" }, { name: "Franck Kessié", pos: "MEI" },
      { name: "Jean Michaël Seri", pos: "MEI" }, { name: "Serge Aurier", pos: "LAT" },
      { name: "Eric Bailly", pos: "ZAG" }, { name: "Willy Boly", pos: "ZAG" },
      { name: "Sylvain Gbohouo", pos: "GOL" }, { name: "Max Gradel", pos: "ATA" }
    ]
  },
  {
    name: "Canadá", iso: "ca", confederation: "CONCACAF – Américas",
    region: "americas", firstCup: 1986, titles: 0,
    titleYears: [], participations: 2,
    description: "O Canadá voltou à Copa em 2022 após 36 anos de ausência, com Alphonso Davies como destaque. O país co-sediará a Copa de 2026 junto com EUA e México.",
    players: [
      { name: "Alphonso Davies", pos: "LAT" }, { name: "Jonathan David", pos: "ATA" },
      { name: "Cyle Larin", pos: "ATA" }, { name: "Tajon Buchanan", pos: "ATA" },
      { name: "Stephen Eustáquio", pos: "MEI" }, { name: "Atiba Hutchinson", pos: "VOL" },
      { name: "Liam Millar", pos: "ATA" }, { name: "Kamal Miller", pos: "ZAG" },
      { name: "Milan Borjan", pos: "GOL" }, { name: "Richie Laryea", pos: "LAT" }
    ]
  },
  {
    name: "Áustria", iso: "at", confederation: "UEFA – Europa",
    region: "europa", firstCup: 1934, titles: 0,
    titleYears: [], participations: 7,
    description: "A Áustria chegou ao 3º lugar em 1954 com o famoso 'Wunderteam'. David Alaba é o maior nome moderno do futebol austríaco.",
    players: [
      { name: "David Alaba", pos: "ZAG" }, { name: "Marko Arnautović", pos: "ATA" },
      { name: "Marcel Sabitzer", pos: "MEI" }, { name: "Christoph Baumgartner", pos: "MEI" },
      { name: "Konrad Laimer", pos: "VOL" }, { name: "Nicolas Seiwald", pos: "VOL" },
      { name: "Florian Grillitsch", pos: "MEI" }, { name: "Stefan Posch", pos: "ZAG" },
      { name: "Patrick Pentz", pos: "GOL" }, { name: "Philipp Mwene", pos: "LAT" }
    ]
  },
  {
    name: "África do Sul", iso: "za", confederation: "CAF – África",
    region: "africa", firstCup: 1998, titles: 0,
    titleYears: [], participations: 3,
    description: "A África do Sul foi o primeiro país africano a sediar a Copa do Mundo, em 2010, levando o futebol ao continente com a icônica vuvuzela. Em 2026, voltará ao torneio após 16 anos de ausência.",
    players: [
      { name: "Percy Tau", pos: "ATA" }, { name: "Bongani Zungu", pos: "VOL" },
      { name: "Themba Zwane", pos: "ATA" }, { name: "Lyle Foster", pos: "ATA" },
      { name: "Keagan Dolly", pos: "ATA" }, { name: "Teboho Mokoena", pos: "MEI" },
      { name: "Siyanda Xulu", pos: "ZAG" }, { name: "Rushine de Reuck", pos: "ZAG" },
      { name: "Ronwen Williams", pos: "GOL" }, { name: "Reeve Frosler", pos: "LAT" }
    ]
  },
  {
    name: "Cabo Verde", iso: "cv", confederation: "CAF – África",
    region: "africa", firstCup: 2026, titles: 0,
    titleYears: [], participations: 1,
    description: "Cabo Verde faz sua estreia histórica na Copa do Mundo de 2026, representando o futebol das ilhas africanas. Os Tubarões Azuis chegaram ao torneio após superar gigantes africanos nas eliminatórias.",
    players: [
      { name: "Ryan Mendes", pos: "ATA" }, { name: "Garry Rodrigues", pos: "ATA" },
      { name: "Bebé", pos: "ATA" }, { name: "Kenny Rocha", pos: "MEI" },
      { name: "Jamiro Monteiro", pos: "MEI" }, { name: "Stopira", pos: "ZAG" },
      { name: "Bastos", pos: "ZAG" }, { name: "Diney", pos: "LAT" },
      { name: "Vozinha", pos: "GOL" }, { name: "Willy Semedo", pos: "LAT" }
    ]
  },
  {
    name: "Nova Zelândia", iso: "nz", confederation: "OFC – Oceania",
    region: "asia", firstCup: 1982, titles: 0,
    titleYears: [], participations: 3,
    description: "A Nova Zelândia representa a Oceania no futebol mundial. Os All Whites participaram das Copas de 1982 e 2010, e voltam em 2026 como representantes da OFC, classificando-se sobre a Nova Caledônia.",
    players: [
      { name: "Chris Wood", pos: "ATA" }, { name: "Liberato Cacace", pos: "LAT" },
      { name: "Clayton Lewis", pos: "MEI" }, { name: "Joe Bell", pos: "VOL" },
      { name: "Olivier Colloty", pos: "MEI" }, { name: "Marko Stamenic", pos: "MEI" },
      { name: "Winston Reid", pos: "ZAG" }, { name: "Nando Pijnaker", pos: "ZAG" },
      { name: "Stefan Marinovic", pos: "GOL" }, { name: "Callan Elliot", pos: "ATA" }
    ]
  },
  {
    name: "Bósnia e Herzegovina", iso: "ba", confederation: "UEFA – Europa",
    region: "europa", firstCup: 2014, titles: 0,
    titleYears: [], participations: 2,
    description: "A Bósnia estreou na Copa em 2014, com Edin Džeko como grande estrela. Em 2026, volta ao torneio após eliminar a Itália nos pênaltis no playoff europeu, em um resultado histórico.",
    players: [
      { name: "Edin Džeko", pos: "ATA" }, { name: "Ermedin Demirović", pos: "ATA" },
      { name: "Miralem Pjanić", pos: "MEI" }, { name: "Sead Kolašinac", pos: "LAT" },
      { name: "Haris Duljevic", pos: "MEI" }, { name: "Amer Gojak", pos: "MEI" },
      { name: "Ognjen Vranješ", pos: "ZAG" }, { name: "Nermin Zolotić", pos: "ZAG" },
      { name: "Ibrahim Šehić", pos: "GOL" }, { name: "Amar Dedić", pos: "LAT" }
    ]
  },
  {
    name: "Jordânia", iso: "jo", confederation: "AFC – Ásia",
    region: "asia", firstCup: 2026, titles: 0,
    titleYears: [], participations: 1,
    description: "A Jordânia faz sua estreia histórica na Copa do Mundo de 2026. Os Nashama superaram a difícil fase asiática de classificação, representando pela primeira vez o país árabe no maior torneio do mundo.",
    players: [
      { name: "Yazan Al-Naimat", pos: "ATA" }, { name: "Mousa Suleiman", pos: "ATA" },
      { name: "Ahmad Awawdeh", pos: "ZAG" }, { name: "Baha' Abdelrahman", pos: "MEI" },
      { name: "Nour Mansour", pos: "MEI" }, { name: "Mu'tasim Al-Shawabkeh", pos: "VOL" },
      { name: "Anas Bani Yaseen", pos: "ZAG" }, { name: "Rami Hamadeh", pos: "LAT" },
      { name: "Yazeed Abu Layla", pos: "GOL" }, { name: "Al-Haj Bani Attiyeh", pos: "LAT" }
    ]
  },
  {
    name: "Uzbequistão", iso: "uz", confederation: "AFC – Ásia",
    region: "asia", firstCup: 2026, titles: 0,
    titleYears: [], participations: 1,
    description: "O Uzbequistão faz sua estreia na Copa do Mundo de 2026, marcando um momento histórico para o futebol da Ásia Central. A seleção se classificou de forma convincente na fase asiática de eliminatórias.",
    players: [
      { name: "Eldor Shomurodov", pos: "ATA" }, { name: "Jasur Yakhshiboev", pos: "ATA" },
      { name: "Otabek Shukurov", pos: "MEI" }, { name: "Jaloliddin Masharipov", pos: "ATA" },
      { name: "Bobur Abdixoliqov", pos: "MEI" }, { name: "Sanjar Tursunov", pos: "VOL" },
      { name: "Sherzod Nasimov", pos: "ZAG" }, { name: "Dostonbek Khamdamov", pos: "ZAG" },
      { name: "Abduvohid Nishonov", pos: "GOL" }, { name: "Shamsiddin Shoijabborov", pos: "LAT" }
    ]
  },
  {
    name: "Panamá", iso: "pa", confederation: "CONCACAF – Américas",
    region: "americas", firstCup: 2018, titles: 0,
    titleYears: [], participations: 2,
    description: "O Panamá estreou na Copa em 2018 e voltou a se classificar para 2026 pela CONCACAF. Os canaleros são conhecidos pela dedicação e crescimento constante do futebol no país.",
    players: [
      { name: "Ismael Díaz", pos: "ATA" }, { name: "Cecilio Waterman", pos: "ATA" },
      { name: "Rolando Blackburn", pos: "ATA" }, { name: "Adalberto Carrasquilla", pos: "MEI" },
      { name: "Anibal Godoy", pos: "VOL" }, { name: "Cristian Martínez", pos: "MEI" },
      { name: "Harold Cummings", pos: "ZAG" }, { name: "Fidel Escobar", pos: "ZAG" },
      { name: "Luis Mejía", pos: "GOL" }, { name: "Michael Amir Murillo", pos: "LAT" }
    ]
  },
  {
    name: "Curaçao", iso: "cw", confederation: "CONCACAF – Américas",
    region: "americas", firstCup: 2026, titles: 0,
    titleYears: [], participations: 1,
    description: "Curaçao faz sua estreia histórica na Copa de 2026, representando as ilhas do Caribe. A pequena nação holandesa surpreendeu nas eliminatórias da CONCACAF e garantiu seu lugar inédito no torneio.",
    players: [
      { name: "Jarchinio Antonia", pos: "ATA" }, { name: "Cuco Martina", pos: "LAT" },
      { name: "Leandro Bacuna", pos: "MEI" }, { name: "Rangelo Janga", pos: "ATA" },
      { name: "Elson Hooi", pos: "ATA" }, { name: "Jamiro Monteiro", pos: "MEI" },
      { name: "Gilson Tavares", pos: "ZAG" }, { name: "Etienne Reijnen", pos: "ZAG" },
      { name: "Eloy Room", pos: "GOL" }, { name: "Mickel Rienstra", pos: "MEI" }
    ]
  },
  {
    name: "Haiti", iso: "ht", confederation: "CONCACAF – Américas",
    region: "americas", firstCup: 1974, titles: 0,
    titleYears: [], participations: 2,
    description: "O Haiti participou da Copa de 1974 e volta ao torneio em 2026 após mais de 50 anos de ausência. Os Grena são conhecidos pela paixão pelo futebol mesmo diante das adversidades do país.",
    players: [
      { name: "Duckens Nazon", pos: "ATA" }, { name: "Frantzdy Pierrot", pos: "ATA" },
      { name: "Kevin Lafrance", pos: "ATA" }, { name: "Wilde-Donald Guerrier", pos: "MEI" },
      { name: "Steeven Saba", pos: "MEI" }, { name: "Derrick Etienne Jr.", pos: "ATA" },
      { name: "Andrew Jean-Baptiste", pos: "ZAG" }, { name: "Mechack Jérôme", pos: "ZAG" },
      { name: "Jonathan Mathurin", pos: "GOL" }, { name: "Joakim Arcantel", pos: "LAT" }
    ]
  },
  {
    name: "Congo DR", iso: "cd", confederation: "CAF – África",
    region: "africa", firstCup: 1974, titles: 0,
    titleYears: [], participations: 2,
    description: "O Congo DR (ex-Zaire) participou da Copa de 1974 e volta ao torneio em 2026 após vencer o playoff intercontinental. Os Leopardos representam a paixão pelo futebol em um dos maiores países da África.",
    players: [
      { name: "Cédric Bakambu", pos: "ATA" }, { name: "Yannick Bolasie", pos: "ATA" },
      { name: "Chancel Mbemba", pos: "ZAG" }, { name: "Neeskens Kebano", pos: "MEI" },
      { name: "Youssouf Mulumbu", pos: "VOL" }, { name: "Théo Bongonda", pos: "ATA" },
      { name: "Machlas Diambou", pos: "ZAG" }, { name: "Issama Mpeko", pos: "LAT" },
      { name: "Ley Matampi", pos: "GOL" }, { name: "Arthur Masuaku", pos: "LAT" }
    ]
  },
  {
    name: "Iraque", iso: "iq", confederation: "AFC – Ásia",
    region: "asia", firstCup: 1986, titles: 0,
    titleYears: [], participations: 2,
    description: "O Iraque participou da Copa de 1986 e volta ao torneio em 2026 após vencer o playoff intercontinental, eliminando a Bolívia. Os Leões da Mesopotâmia encerram um jejum de 40 anos no Mundial.",
    players: [
      { name: "Mohanad Ali", pos: "ATA" }, { name: "Amjad Atwan", pos: "ATA" },
      { name: "Aymen Hussein", pos: "ATA" }, { name: "Nashat Akram", pos: "MEI" },
      { name: "Ali Faez", pos: "MEI" }, { name: "Ahmed Ibrahim", pos: "VOL" },
      { name: "Saman Radif", pos: "ZAG" }, { name: "Hassan Abdulkarim", pos: "ZAG" },
      { name: "Fahad Talib", pos: "GOL" }, { name: "Ibrahim Bayesh", pos: "LAT" }
    ]
  }
];

const allQuestions = [
  {
    question: "Qual país venceu a primeira Copa do Mundo da FIFA, em 1930?",
    answers: [
      { text: "Brasil", correct: false },
      { text: "Uruguai", correct: true },
      { text: "Argentina", correct: false },
      { text: "Alemanha", correct: false },
    ],
  },
  {
    question: "Qual jogador é o maior artilheiro da história das Copas do Mundo?",
    answers: [
      { text: "Pelé", correct: false },
      { text: "Lionel Messi", correct: false },
      { text: "Miroslav Klose", correct: true },
      { text: "Ronaldo Fenômeno", correct: false },
    ],
  },
  {
    question: "Qual seleção eliminou o Brasil nas quartas de final da Copa de 2022?",
    answers: [
      { text: "França", correct: false },
      { text: "Croácia", correct: true },
      { text: "Argentina", correct: false },
      { text: "Holanda", correct: false },
    ],
  },
  {
    question: "Em qual Copa do Mundo o VAR (árbitro de vídeo) foi usado pela primeira vez?",
    answers: [
      { text: "2018", correct: true },
      { text: "2022", correct: false },
      { text: "2014", correct: false },
      { text: "2010", correct: false },
    ],
  },
  {
    question: "Quantas vezes o Brasil venceu a Copa do Mundo?",
    answers: [
      { text: "4 vezes", correct: false },
      { text: "5 vezes", correct: true },
      { text: "6 vezes", correct: false },
      { text: "3 vezes", correct: false },
    ],
  },
  {
    question: "Em que ano a Alemanha goleou o Brasil por 7x1 na Copa do Mundo?",
    answers: [
      { text: "2010", correct: false },
      { text: "2018", correct: false },
      { text: "2014", correct: true },
      { text: "2006", correct: false },
    ],
  },
  {
    question: "Qual país sediou a Copa do Mundo de 2022?",
    answers: [
      { text: "Emirados Árabes", correct: false },
      { text: "Arábia Saudita", correct: false },
      { text: "Qatar", correct: true },
      { text: "Egito", correct: false },
    ],
  },
  {
    question: "Quem marcou o gol mais rápido da história das Copas do Mundo (11 segundos)?",
    answers: [
      { text: "Ronaldo", correct: false },
      { text: "Hakan Şükür", correct: true },
      { text: "Inzaghi", correct: false },
      { text: "Owen", correct: false },
    ],
  },
  {
    question: "Qual seleção africana chegou às semifinais pela primeira vez na Copa de 2022?",
    answers: [
      { text: "Senegal", correct: false },
      { text: "Gana", correct: false },
      { text: "Camarões", correct: false },
      { text: "Marrocos", correct: true },
    ],
  },
  {
    question: "Quantas edições da Copa do Mundo já foram realizadas até 2022?",
    answers: [
      { text: "20", correct: false },
      { text: "21", correct: false },
      { text: "22", correct: true },
      { text: "23", correct: false },
    ],
  },
  {
    question: "Em qual país foi realizada a Copa do Mundo de 2010?",
    answers: [
      { text: "Brasil", correct: false },
      { text: "África do Sul", correct: true },
      { text: "Nigéria", correct: false },
      { text: "Egito", correct: false },
    ],
  },
  {
    question: "Qual jogador ganhou a Bola de Ouro (melhor jogador) na Copa de 2022?",
    answers: [
      { text: "Kylian Mbappé", correct: false },
      { text: "Julián Álvarez", correct: false },
      { text: "Lionel Messi", correct: true },
      { text: "Luka Modrić", correct: false },
    ],
  },
  {
    question: "Qual foi o resultado da final da Copa do Mundo de 2022 (após a prorrogação)?",
    answers: [
      { text: "Argentina 3x3 França", correct: true },
      { text: "Argentina 2x0 França", correct: false },
      { text: "França 3x2 Argentina", correct: false },
      { text: "Argentina 4x2 França", correct: false },
    ],
  },
  {
    question: "Qual time venceu a Copa de 1998, sediada na França?",
    answers: [
      { text: "Brasil", correct: false },
      { text: "Alemanha", correct: false },
      { text: "França", correct: true },
      { text: "Itália", correct: false },
    ],
  },
  {
    question: "Qual país estreou na Copa e foi sede do torneio em 2022, sendo eliminado na fase de grupos?",
    answers: [
      { text: "Irã", correct: false },
      { text: "Arábia Saudita", correct: false },
      { text: "Qatar", correct: true },
      { text: "Equador", correct: false },
    ],
  },
  {
    question: "Qual é o único país a ter participado de TODAS as edições da Copa do Mundo?",
    answers: [
      { text: "Alemanha", correct: false },
      { text: "Argentina", correct: false },
      { text: "Brasil", correct: true },
      { text: "Itália", correct: false },
    ],
  },
  {
    question: "Em qual Copa do Mundo Pelé se tornou campeão pela primeira vez?",
    answers: [
      { text: "1950", correct: false },
      { text: "1954", correct: false },
      { text: "1958", correct: true },
      { text: "1962", correct: false },
    ],
  },
  {
    question: "Qual seleção surpreendeu ao vencer a Argentina de Messi na fase de grupos de 2022?",
    answers: [
      { text: "Irã", correct: false },
      { text: "Arábia Saudita", correct: true },
      { text: "Marrocos", correct: false },
      { text: "Japão", correct: false },
    ],
  },
  {
    question: "Qual time japonês eliminou Alemanha e Espanha na fase de grupos de 2022?",
    answers: [
      { text: "Coreia do Sul", correct: false },
      { text: "China", correct: false },
      { text: "Austrália", correct: false },
      { text: "Japão", correct: true },
    ],
  },
  {
    question: "Qual artilheiro foi o destaque da Copa de 2014, pela Colômbia?",
    answers: [
      { text: "Falcao García", correct: false },
      { text: "James Rodríguez", correct: true },
      { text: "Cuadrado", correct: false },
      { text: "Luis Díaz", correct: false },
    ],
  },
  {
    question: "Onde será realizada a Copa do Mundo de 2026?",
    answers: [
      { text: "Europa", correct: false },
      { text: "América do Sul", correct: false },
      { text: "EUA, Canadá e México", correct: true },
      { text: "Ásia", correct: false },
    ],
  },
  {
    question: "Quantos países vão participar da Copa do Mundo de 2026?",
    answers: [
      { text: "32", correct: false },
      { text: "40", correct: false },
      { text: "48", correct: true },
      { text: "36", correct: false },
    ],
  },
  {
    question: "Qual país da Coreia do Sul chegou às semifinais em 2002, co-sediando a Copa?",
    answers: [
      { text: "China", correct: false },
      { text: "Japão", correct: false },
      { text: "Coreia do Sul", correct: true },
      { text: "Austrália", correct: false },
    ],
  },
  {
    question: "Qual instrumento musical ficou famoso na Copa de 2010?",
    answers: [
      { text: "Tambor", correct: false },
      { text: "Corneta", correct: false },
      { text: "Vuvuzela", correct: true },
      { text: "Apito", correct: false },
    ],
  },
  {
    question: "Qual Copa do Mundo ficou conhecida pelo 'Maracanazo'?",
    answers: [
      { text: "1930", correct: false },
      { text: "1950", correct: true },
      { text: "1958", correct: false },
      { text: "1970", correct: false },
    ],
  },
  {
    question: "Qual jogador foi eleito melhor do mundo pela FIFA em 2018, após vencer a Copa?",
    answers: [
      { text: "Antoine Griezmann", correct: false },
      { text: "Kylian Mbappé", correct: false },
      { text: "Luka Modrić", correct: true },
      { text: "Cristiano Ronaldo", correct: false },
    ],
  },
  {
    question: "Qual foi a primeira seleção africana a vencer uma partida na Copa do Mundo (1978)?",
    answers: [
      { text: "Marrocos", correct: false },
      { text: "Camarões", correct: false },
      { text: "Tunísia", correct: true },
      { text: "Senegal", correct: false },
    ],
  },
  {
    question: "Em qual Copa do Mundo a Argentina venceu o título com Maradona em destaque?",
    answers: [
      { text: "1978", correct: false },
      { text: "1982", correct: false },
      { text: "1986", correct: true },
      { text: "1990", correct: false },
    ],
  },
  {
    question: "Qual seleção ganhou a Copa de 2010, na África do Sul?",
    answers: [
      { text: "Brasil", correct: false },
      { text: "Alemanha", correct: false },
      { text: "Holanda", correct: false },
      { text: "Espanha", correct: true },
    ],
  },
  {
    question: "Qual foi o placar da final da Copa de 2014 entre Alemanha e Argentina?",
    answers: [
      { text: "2x0", correct: false },
      { text: "1x0", correct: true },
      { text: "2x1", correct: false },
      { text: "3x1", correct: false },
    ],
  },
];

// Embaralha um array (Fisher-Yates)
function shuffle(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

// Sorteia 6 perguntas aleatórias do banco
function getRandomQuestions(count = 6) {
  return shuffle(allQuestions).slice(0, count).map(q => ({
    ...q,
    answers: shuffle(q.answers)
  }));
}

let questions = getRandomQuestions();

const questionElement = document.getElementById("question");
const answerButtons = document.getElementById("answer-buttons");
const nextButton = document.getElementById("next-btn");

let currentQuestionIndex = 0;
let score = 0;

function startQuiz() {
  questions = getRandomQuestions();
  currentQuestionIndex = 0;
  score = 0;
  nextButton.innerHTML = "Próxima";
  showQuestion();
}

function showQuestion() {
  resetState();
  let currentQuestion = questions[currentQuestionIndex];
  let questionNo = currentQuestionIndex + 1;
  questionElement.innerHTML = questionNo + "/" + questions.length + " — " + currentQuestion.question;

  currentQuestion.answers.forEach((answer) => {
    const button = document.createElement("button");
    button.innerHTML = answer.text;
    button.classList.add("btn");
    button.dataset.correct = answer.correct;
    answerButtons.appendChild(button);
    button.addEventListener("click", selectAnswer);
  });
}

function resetState() {
  nextButton.style.display = "none";
  while (answerButtons.firstChild) {
    answerButtons.removeChild(answerButtons.firstChild);
  }
}

function selectAnswer(e) {
  const selectedBtn = e.target;
  const isCorrect = selectedBtn.dataset.correct === "true";
  if (isCorrect) {
    selectedBtn.classList.add("correct");
    score++;
  } else {
    selectedBtn.classList.add("incorrect");
  }
  Array.from(answerButtons.children).forEach((button) => {
    if (button.dataset.correct === "true") {
      button.classList.add("correct");
    }
    button.disabled = true;
  });
  nextButton.style.display = "block";
}

function showScore() {
  resetState();
  const pct = Math.round((score / questions.length) * 100);
  let emoji = pct === 100 ? "🏆" : pct >= 75 ? "⚽" : pct >= 50 ? "🥈" : "📚";
  questionElement.innerHTML = `${emoji} Você acertou <strong>${score}</strong> de <strong>${questions.length}</strong>!`;
  nextButton.innerHTML = "Jogar Novamente";
  nextButton.style.display = "block";
}

function handleNextButton() {
  currentQuestionIndex++;
  if (currentQuestionIndex < questions.length) {
    showQuestion();
  } else {
    showScore();
  }
}

nextButton.addEventListener("click", () => {
  if (currentQuestionIndex < questions.length) {
    handleNextButton();
  } else {
    startQuiz();
  }
});

startQuiz();

function flagUrl(iso) {
  return `https://flagcdn.com/w320/${iso}.png`;
}

let currentFilter = 'all';
let currentSearch = '';

function createParticles() {
  const container = document.getElementById('particles');
  const colors = ['#FFD700', '#FFA500', '#ffffff', '#2979ff', '#aa00ff'];
  for (let i = 0; i < 40; i++) {
    const p = document.createElement('div');
    p.className = 'particle';
    const size = Math.random() * 8 + 3;
    p.style.cssText = `
      width:${size}px;height:${size}px;
      left:${Math.random()*100}%;
      background:${colors[Math.floor(Math.random()*colors.length)]};
      animation-duration:${Math.random()*10+8}s;
      animation-delay:${Math.random()*10}s;
    `;
    container.appendChild(p);
  }
}

function getFilteredCountries() {
  return countries.filter(c => {
    const matchFilter =
      currentFilter === 'all' ||
      (currentFilter === 'campeao'  && c.titles > 0) ||
      (currentFilter === 'americas' && c.region === 'americas') ||
      (currentFilter === 'europa'   && c.region === 'europa') ||
      (currentFilter === 'africa'   && c.region === 'africa') ||
      (currentFilter === 'asia'     && c.region === 'asia');
    const matchSearch = c.name.toLowerCase().includes(currentSearch.toLowerCase());
    return matchFilter && matchSearch;
  });
}

function renderCards() {
  const grid = document.getElementById('countriesGrid');
  const filtered = getFilteredCountries();
  grid.innerHTML = '';

  if (filtered.length === 0) {
    grid.innerHTML = `
      <div class="empty-state">
        <div class="empty-icon">🔍</div>
        <p>Nenhum país encontrado para "<strong>${currentSearch}</strong>"</p>
      </div>`;
    return;
  }

  filtered.forEach((country, i) => {
    const card = document.createElement('div');
    card.className = 'country-card' + (country.titles > 0 ? ' champion' : '');
    card.style.animationDelay = `${i * 0.04}s`;
    card.innerHTML = `
      ${country.titles > 0 ? '<div class="champion-badge">CAMPEÃO</div>' : ''}
      <div class="card-flag-wrap">
        <img
          class="card-flag-img"
          src="${flagUrl(country.iso)}"
          alt="Bandeira ${country.name}"
          loading="lazy"
          onerror="this.style.display='none';this.nextElementSibling.style.display='flex'"
        />
        <div class="card-flag-fallback" style="display:none">🏳️</div>
      </div>
      <div class="card-body">
        <div class="card-country-name">${country.name}</div>
        <div class="card-confederation">${country.confederation}</div>
        <div class="card-stats">
          <div class="card-stat">⚽ Estreia: <span>${country.firstCup}</span></div>
          <div class="card-stat">🎯 Copas: <span>${country.participations}</span></div>
        </div>
        <div class="card-titles">
          ${country.titles > 0
            ? `<span class="title-trophy">🏆</span>
               <span class="title-count">${country.titles}</span>
               <span class="title-label">${country.titles === 1 ? 'título' : 'títulos'}</span>`
            : `<span class="no-title">Sem títulos mundiais</span>`}
        </div>
      </div>`;
    card.addEventListener('click', () => openModal(country));
    grid.appendChild(card);
  });
}

function openModal(country) {
  const overlay = document.getElementById('modalOverlay');
  const content = document.getElementById('modalContent');

  const trophiesHTML = country.titles > 0
    ? `<div class="modal-titles-section">
        <div class="modal-titles-header">🏆 Anos de Conquista</div>
        <div class="modal-titles-years">
          ${country.titleYears.map(y => `<span class="year-badge">${y}</span>`).join('')}
        </div>
       </div>`
    : '';

  const regionIcon = { americas:'🌎', europa:'🌍', africa:'🌍', asia:'🌏' }[country.region] || '🌐';

  content.innerHTML = `
    <div class="modal-flag-wrap">
      <img
        class="modal-flag-img"
        src="${flagUrl(country.iso)}"
        alt="Bandeira ${country.name}"
        onerror="this.style.display='none';this.nextElementSibling.style.display='flex'"
      />
      <div class="modal-flag-fallback" style="display:none">🏳️</div>
    </div>
    <div class="modal-body">
      <div class="modal-country-name">${country.name}</div>
      <div class="modal-confederation">${country.confederation}</div>
      <div class="modal-info-grid">
        <div class="modal-info-item">
          <div class="modal-info-icon">📅</div>
          <div class="modal-info-value">${country.firstCup}</div>
          <div class="modal-info-label">Primeira Copa</div>
        </div>
        <div class="modal-info-item">
          <div class="modal-info-icon">🎯</div>
          <div class="modal-info-value">${country.participations}</div>
          <div class="modal-info-label">Participações</div>
        </div>
        <div class="modal-info-item">
          <div class="modal-info-icon">🏆</div>
          <div class="modal-info-value">${country.titles}</div>
          <div class="modal-info-label">Títulos Mundiais</div>
        </div>
        <div class="modal-info-item">
          <div class="modal-info-icon">${regionIcon}</div>
          <div class="modal-info-value" style="font-size:1.2rem">${country.region.charAt(0).toUpperCase()+country.region.slice(1)}</div>
          <div class="modal-info-label">Região</div>
        </div>
      </div>
      ${trophiesHTML}
      <p class="modal-description">${country.description}</p>
      ${country.players && country.players.length > 0 ? `
      <div class="modal-players-section">
        <div class="modal-players-header">Jogadores em Destaque</div>
        <div class="modal-players-list">
          ${country.players.map(p => `
            <div class="player-badge">
              <span class="player-pos">${p.pos}</span>
              <span class="player-name">${p.name}</span>
            </div>`).join('')}
        </div>
      </div>` : ''}
    </div>`;

  overlay.classList.add('active');
  document.body.style.overflow = 'hidden';
}

function closeModal() {
  document.getElementById('modalOverlay').classList.remove('active');
  document.body.style.overflow = '';
}

document.getElementById('modalClose').addEventListener('click', closeModal);
document.getElementById('modalOverlay').addEventListener('click', function(e) {
  if (e.target === this) closeModal();
});
document.querySelectorAll('.filter-btn').forEach(btn => {
  btn.addEventListener('click', function() {
    document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
    this.classList.add('active');
    currentFilter = this.dataset.filter;
    renderCards();
  });
});
document.getElementById('searchInput').addEventListener('input', function() {
  currentSearch = this.value;
  renderCards();
});
document.querySelector('.scroll-down').addEventListener('click', () => {
  document.querySelector('.filters-section').scrollIntoView({ behavior: 'smooth' });
});
document.addEventListener('keydown', e => { if (e.key === 'Escape') closeModal(); });

createParticles();
renderCards();
