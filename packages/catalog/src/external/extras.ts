import type { ExternalMod } from "./types.ts";

export const EXTRAS: ExternalMod[] = [
  {
    slug: "x3gps",
    title: "x3GPS",
    repo: "Alexr03/x3GPS",
    category: "misc",
    tags: ["interface", "traffic"],
    photo: "map",
    featured: true,
    en: [
      "Makes the GPS choose sensible routes, draws arrows on the road and lets you set the map's zoom.",
      "The game's GPS goes around the block if the pin is on the wrong side of the street. This one doesn't. It has its own menu and asks for nothing else.",
    ],
    "pt-BR": [
      "Faz o GPS escolher caminhos sensatos, desenha setas na pista e deixa ajustar o zoom do mapa.",
      "O GPS do jogo dá a volta no quarteirão se o ponto estiver do outro lado da rua. Este não. Tem menu próprio e não pede mais nada.",
    ],
    es: [
      "Hace que el GPS elija rutas sensatas, dibuja flechas en la carretera y permite ajustar el zoom del mapa.",
      "El GPS del juego da la vuelta a la manzana si el punto está al otro lado de la calle. Este no. Tiene su propio menú y no pide nada más.",
    ],
  },
  {
    slug: "nativequit",
    title: "NativeQuit",
    repo: "0xAuro/NativeQuit",
    category: "misc",
    needs: ["vise"],
    tags: ["interface"],
    photo: "signs",
    en: [
      "Adds a Quit Game option to the pause menu, with a confirmation in the game's style.",
      "Simple and useful: no more closing the window by force to leave the game.",
    ],
    "pt-BR": [
      "Põe a opção de sair do jogo no menu de pausa, com confirmação no estilo do próprio jogo.",
      "Simples e útil: não é mais preciso fechar a janela à força para sair.",
    ],
    es: [
      "Añade la opción de salir del juego al menú de pausa, con una confirmación al estilo del juego.",
      "Sencillo y útil: ya no hace falta cerrar la ventana a la fuerza para salir.",
    ],
  },
  {
    slug: "gta-vi-rich-presence",
    title: "GTA VI Rich Presence",
    repo: "michaelpopi1/GTA-VI-Rich-Presence",
    category: "misc",
    photo: "ferris",
    en: [
      "Shows on your Discord profile what you are doing in the game, without spoilers.",
      "It can even show the radio station that is playing. Works on Windows, Linux and Steam Deck.",
    ],
    "pt-BR": [
      "Mostra no seu perfil do Discord o que você está fazendo no jogo, sem spoilers.",
      "Pode mostrar até a estação de rádio que está tocando. Funciona em Windows, Linux e Steam Deck.",
    ],
    es: [
      "Muestra en tu perfil de Discord lo que haces en el juego, sin spoilers.",
      "Puede mostrar hasta la emisora de radio que suena. Funciona en Windows, Linux y Steam Deck.",
    ],
  },
  {
    slug: "vi-presence",
    title: "VI-Presence",
    repo: "IkBrian/VI-Presence",
    category: "misc",
    photo: "lamps",
    en: [
      "Place, vehicle, character and money on your Discord profile, with a single file.",
      "Choose a ready-made look or write the lines yourself. It can also show the time in the game and your wanted level.",
    ],
    "pt-BR": [
      "Lugar, veículo, personagem e dinheiro no seu perfil do Discord, com um arquivo só.",
      "Escolha um visual pronto ou escreva as linhas. Também pode mostrar a hora do jogo e o nível de procurado.",
    ],
    es: [
      "Lugar, vehículo, personaje y dinero en tu perfil de Discord, con un solo archivo.",
      "Elige un aspecto ya hecho o escribe las líneas. También puede mostrar la hora del juego y tu nivel de búsqueda.",
    ],
  },
  {
    slug: "vi-copblips",
    title: "VI-CopBlips",
    repo: "IkBrian/VI-CopBlips",
    category: "misc",
    tags: ["interface"],
    photo: "night-city",
    en: [
      "Brings the police back to the minimap, as dots that flash red and blue.",
      "Every officer within 200 meters appears, on the small map and on the big one, as in GTA V.",
    ],
    "pt-BR": [
      "Traz a polícia de volta ao minimapa, em pontos que piscam em vermelho e azul.",
      "Todo policial a até 200 metros aparece, no mapa pequeno e no grande, como em GTA V.",
    ],
    es: [
      "Devuelve la policía al minimapa, con puntos que parpadean en rojo y azul.",
      "Aparece cada agente a menos de 200 metros, en el mapa pequeño y en el grande, como en GTA V.",
    ],
  },
  {
    slug: "hud-meters",
    title: "HUD Meters",
    repo: "bwcon/vice-hud-meters",
    category: "misc",
    needs: ["vicehook"],
    tags: ["interface"],
    photo: "desk",
    en: [
      "Shows on the screen two scores the game hides: the relationship and the criminal profile.",
      "Follow both live and, if you want, use a small menu to raise, lower or lock each one.",
    ],
    "pt-BR": [
      "Mostra na tela dois números que o jogo esconde: o relacionamento e o perfil criminal.",
      "Acompanhe os dois na hora e, se quiser, use um menu pequeno para subir, baixar ou travar cada um.",
    ],
    es: [
      "Muestra en pantalla dos valores que el juego esconde: la relación y el perfil criminal.",
      "Sigue los dos en directo y, si quieres, usa un menú pequeño para subir, bajar o bloquear cada uno.",
    ],
  },
  {
    slug: "keepmyhud",
    title: "KeepMyHUD",
    repo: "neocromicon/KeepMyHUD",
    category: "misc",
    needs: ["vicehook"],
    tags: ["interface", "accessibility"],
    photo: "ferry",
    en: [
      "Keeps health, stamina, focus and money always on the screen, each one as you choose.",
      "They are the game's own indicators, with no replacement. Change everything in the game, without restarting.",
    ],
    "pt-BR": [
      "Deixa vida, fôlego, foco e dinheiro sempre à vista, cada um como você escolher.",
      "São os indicadores do próprio jogo, sem trocar nada. Mude tudo com o jogo aberto, sem reiniciar.",
    ],
    es: [
      "Mantiene siempre a la vista la salud, la resistencia, la concentración y el dinero, cada uno como elijas.",
      "Son los indicadores del propio juego, sin cambiar nada. Ajusta todo con el juego abierto, sin reiniciar.",
    ],
  },
  {
    slug: "street-names",
    title: "Street Names",
    repo: "DarthPotato/street-names",
    category: "misc",
    needs: ["vicehook"],
    tags: ["interface", "traffic"],
    photo: "tram",
    en: [
      "The name of the street in the corner of the screen, as in GTA V.",
      "It appears for a few seconds when you get in a vehicle, with the cross street at junctions, and hides while the phone is out.",
    ],
    "pt-BR": [
      "O nome da rua no canto da tela, como em GTA V.",
      "Aparece por alguns segundos quando você entra em um veículo, com a transversal nos cruzamentos, e some quando o celular está na mão.",
    ],
    es: [
      "El nombre de la calle en la esquina de la pantalla, como en GTA V.",
      "Aparece unos segundos al subir a un vehículo, con la calle que cruza en las intersecciones, y se oculta con el móvil en la mano.",
    ],
  },
  {
    slug: "controller-icons",
    title: "Controller Icons",
    repo: "thyaguster/gta-vi-controller-icons-mod",
    category: "misc",
    tags: ["interface", "accessibility"],
    photo: "bakery",
    en: [
      "Changes the button icons to Xbox, PlayStation, Nintendo Switch or keyboard and mouse.",
      "An installer finds the game's folder and makes the change. To go back, just uninstall it.",
    ],
    "pt-BR": [
      "Troca os ícones dos botões para Xbox, PlayStation, Nintendo Switch ou teclado e mouse.",
      "Um instalador acha a pasta do jogo e faz a troca. Para voltar, é só desinstalar.",
    ],
    es: [
      "Cambia los iconos de los botones a Xbox, PlayStation, Nintendo Switch o teclado y ratón.",
      "Un instalador encuentra la carpeta del juego y hace el cambio. Para volver, basta con desinstalarlo.",
    ],
  },
  {
    slug: "load-where-saved",
    title: "Load Where Saved",
    repo: "utachiwana/gta6-load-where-saved",
    category: "misc",
    needs: ["vise"],
    tags: ["gameplay"],
    photo: "road",
    en: [
      "Load the game exactly where you saved, in the same car and with the same weapons.",
      "The base game sends you back to a safehouse. You choose what comes back with you.",
    ],
    "pt-BR": [
      "Carregue o jogo exatamente onde salvou, no mesmo carro e com as mesmas armas.",
      "Sem o mod, você volta para um esconderijo. É você quem escolhe o que volta junto.",
    ],
    es: [
      "Carga la partida justo donde guardaste, en el mismo coche y con las mismas armas.",
      "Sin el mod, vuelves a un refugio. Tú eliges qué vuelve contigo.",
    ],
  },
  {
    slug: "enhanced-triggers",
    title: "Enhanced Triggers",
    repo: "kGierek/enhanced-triggers",
    category: "misc",
    needs: ["vicehook"],
    tags: ["gameplay"],
    photo: "market",
    en: [
      "Triggers that resist and shake with each weapon, for DualSense controllers.",
      "Pistols, rifles and shotguns have their own weight, and the trigger goes loose with no ammo. Only works with DualSense and DualSense Edge.",
    ],
    "pt-BR": [
      "Gatilhos que resistem e tremem conforme a arma, para o controle DualSense.",
      "Pistolas, fuzis e escopetas têm cada um o seu peso, e o gatilho fica solto sem munição. Só funciona com DualSense e DualSense Edge.",
    ],
    es: [
      "Gatillos que resisten y vibran según el arma, para el mando DualSense.",
      "Pistolas, fusiles y escopetas tienen cada uno su peso, y el gatillo queda suelto sin munición. Solo funciona con DualSense y DualSense Edge.",
    ],
  },
  {
    slug: "gta-vi-vr-mod",
    title: "GTA VI VR Mod",
    repo: "jokinclown1/gta6-vr-mod",
    category: "misc",
    tags: ["gameplay"],
    photo: "airboat",
    en: [
      "Puts GTA VI in a virtual reality headset, with head tracking and hands in the game.",
      "Aim by pointing, reload and fight with real movements, through SteamVR. It is experimental and was tested on one computer only.",
    ],
    "pt-BR": [
      "Coloca GTA VI em um óculos de realidade virtual, com movimento da cabeça e as mãos no jogo.",
      "Mire apontando, recarregue e lute com movimentos de verdade, pelo SteamVR. É experimental e foi testado em um computador só.",
    ],
    es: [
      "Lleva GTA VI a un visor de realidad virtual, con seguimiento de la cabeza y las manos en el juego.",
      "Apunta señalando, recarga y pelea con movimientos reales, por SteamVR. Es experimental y se probó en un solo ordenador.",
    ],
  },
  {
    slug: "deep-pockets",
    title: "DeepPockets",
    repo: "tv7/DeepPockets",
    category: "misc",
    tags: ["interface", "clothing"],
    photo: "deck",
    en: [
      "Weapons, clothes and items on one screen, for Jason and Lucia, without going to the trunk.",
      "Search, sort and drag to equip. Save sets of clothes and guns to put on with one press. It only shows what you already have.",
    ],
    "pt-BR": [
      "Armas, roupas e itens em uma tela só, para Jason e Lucia, sem ir até o porta-malas.",
      "Procure, ordene e arraste para equipar. Guarde conjuntos de roupa e arma para usar com um toque. Só mostra o que você já tem.",
    ],
    es: [
      "Armas, ropa y objetos en una sola pantalla, para Jason y Lucia, sin ir al maletero.",
      "Busca, ordena y arrastra para equipar. Guarda conjuntos de ropa y armas para ponértelos con una pulsación. Solo muestra lo que ya tienes.",
    ],
  },
  {
    slug: "increased-stash-bag-size",
    title: "Increased Stash Bag Size",
    repo: "Peron4TheWin/IncreasedStashBagSize",
    category: "misc",
    needs: ["vicehook"],
    tags: ["gameplay"],
    photo: "bottles",
    en: [
      "The robbery bag holds much more before it fills up.",
      "The value of each item stays the same: only the space changes. Nothing to set up, for Jason and Lucia.",
    ],
    "pt-BR": [
      "A bolsa dos assaltos aguenta muito mais antes de encher.",
      "O valor de cada item continua igual: só o espaço muda. Não tem o que configurar, para Jason e Lucia.",
    ],
    es: [
      "La bolsa de los atracos aguanta mucho más antes de llenarse.",
      "El valor de cada objeto sigue igual: solo cambia el espacio. No hay nada que configurar, para Jason y Lucia.",
    ],
  },
  {
    slug: "gta6lens",
    title: "GTA6Lens",
    repo: "DVS-code/GTA6Lens",
    category: "misc",
    tags: ["photo"],
    photo: "ferris",
    en: [
      "Turns your phone into a hand-held camera inside the game.",
      "Point the phone and the camera follows. You watch live on its screen, and the video is saved on the PC with sound.",
    ],
    "pt-BR": [
      "Transforma o seu celular em uma câmera de mão dentro do jogo.",
      "Aponte o celular e a câmera acompanha. A imagem aparece ao vivo na tela dele, e o vídeo fica salvo no PC, com som.",
    ],
    es: [
      "Convierte tu móvil en una cámara de mano dentro del juego.",
      "Apunta el móvil y la cámara lo sigue. Ves la imagen en directo en su pantalla, y el vídeo se guarda en el PC con sonido.",
    ],
  },
  {
    slug: "scuba-anywhere",
    title: "Scuba Anywhere",
    repo: "nilszh/scuba-anywhere",
    category: "misc",
    needs: ["vise"],
    tags: ["water"],
    photo: "boat",
    en: [
      "One key puts on the game's diving gear, wherever you are.",
      "The tank lasts 30 minutes. Press it again and your clothes come back, piece by piece.",
    ],
    "pt-BR": [
      "Uma tecla veste o equipamento de mergulho do jogo, onde você estiver.",
      "O cilindro dura 30 minutos. Aperte de novo e a sua roupa volta, peça por peça.",
    ],
    es: [
      "Una tecla te pone el equipo de buceo del juego, estés donde estés.",
      "La botella dura 30 minutos. Púlsala otra vez y vuelve tu ropa, prenda por prenda.",
    ],
  },
  {
    slug: "larp-spotify-radio",
    title: "WKTT Spotify Radio",
    repo: "alexguale0508/LARP-SpotifyRadio",
    category: "sounds",
    needs: ["either"],
    tags: ["radio"],
    photo: "radio",
    en: [
      "Spotify, YouTube Music or your own files on a station of the radio wheel.",
      "Works in the car, on headphones and on portable radios, with the name of the song in the game's style.",
    ],
    "pt-BR": [
      "Spotify, YouTube Music ou as suas músicas em uma estação da roda do rádio.",
      "Funciona no carro, no fone e no rádio portátil, com o nome da música no estilo do jogo.",
    ],
    es: [
      "Spotify, YouTube Music o tus archivos en una emisora de la rueda de la radio.",
      "Funciona en el coche, en los auriculares y en la radio portátil, con el nombre de la canción al estilo del juego.",
    ],
  },
  {
    slug: "auxvi",
    title: "AuxVI",
    repo: "MenfaMAN/auxvi",
    category: "sounds",
    needs: ["vise"],
    tags: ["radio", "interface"],
    photo: "convertible",
    en: [
      "Your whole Spotify library inside the radio menu, with covers and search.",
      "Change playlists without leaving the game, in the car or on foot with headphones.",
    ],
    "pt-BR": [
      "A sua biblioteca inteira do Spotify dentro do menu do rádio, com capas e busca.",
      "Troque de playlist sem sair do jogo, no carro ou a pé com o fone.",
    ],
    es: [
      "Toda tu biblioteca de Spotify dentro del menú de la radio, con portadas y búsqueda.",
      "Cambia de lista sin salir del juego, en el coche o a pie con auriculares.",
    ],
  },
  {
    slug: "spotify-phone-app",
    title: "Spotify App Mod",
    repo: "LimPack1/Spotify-app-mod-GTVI",
    category: "sounds",
    needs: ["vise"],
    tags: ["radio", "interface"],
    photo: "night-city",
    en: [
      "A Spotify app on the character's phone, with library, search and playlists.",
      "The sound comes from the car or the earbuds and stops when you change station. In English and French.",
    ],
    "pt-BR": [
      "Um aplicativo de Spotify no celular do personagem, com biblioteca, busca e playlists.",
      "O som sai do carro ou do fone e para quando você muda de estação. Em inglês e francês.",
    ],
    es: [
      "Una app de Spotify en el móvil del personaje, con biblioteca, búsqueda y listas.",
      "El sonido sale del coche o de los auriculares y se detiene al cambiar de emisora. En inglés y francés.",
    ],
  },
  {
    slug: "local-radio",
    title: "Local Radio",
    repo: "hech765/GTA6-Local-Radio-Mod",
    category: "sounds",
    tags: ["radio"],
    photo: "bottles",
    en: [
      "Each folder of music on your PC becomes a station on the radio wheel.",
      "It only reads your files and needs no account or internet.",
    ],
    "pt-BR": [
      "Cada pasta de música do seu PC vira uma estação na roda do rádio.",
      "Só lê os seus arquivos e não precisa de conta nem de internet.",
    ],
    es: [
      "Cada carpeta de música de tu PC se convierte en una emisora en la rueda de la radio.",
      "Solo lee tus archivos y no necesita cuenta ni internet.",
    ],
  },
  {
    slug: "free-radio-fm",
    title: "Free Radio FM",
    repo: "corgan2222/pc-free-radio-fm",
    category: "sounds",
    needs: ["vise"],
    tags: ["radio"],
    photo: "cable-bridge",
    en: [
      "SoundCloud, internet radio, MP3 and your home server on a station of your own.",
      "Choose the music on the phone in the game or on a web page open on your real phone.",
    ],
    "pt-BR": [
      "SoundCloud, rádio da internet, MP3 e o servidor da sua casa em uma estação só sua.",
      "Escolha a música no celular do jogo ou em uma página aberta no seu celular de verdade.",
    ],
    es: [
      "SoundCloud, radio por internet, MP3 y el servidor de tu casa en una emisora propia.",
      "Elige la música en el móvil del juego o en una página abierta en tu móvil real.",
    ],
  },
  {
    slug: "gta6-lastfm",
    title: "Last.fm Scrobbler",
    repo: "dumpsabfuck/gta6-lastfm",
    category: "sounds",
    needs: ["vise"],
    tags: ["radio", "interface"],
    photo: "lamps",
    en: [
      "Sends to your Last.fm the songs you hear on the game's radio.",
      "Counts what plays in the car, on headphones or on a radio nearby. You connect the account on the character's phone.",
    ],
    "pt-BR": [
      "Manda para o seu Last.fm as músicas que você ouve no rádio do jogo.",
      "Conta o que toca no carro, no fone ou em um rádio por perto. A conta é ligada pelo celular do personagem.",
    ],
    es: [
      "Envía a tu Last.fm las canciones que escuchas en la radio del juego.",
      "Cuenta lo que suena en el coche, en los auriculares o en una radio cercana. La cuenta se conecta desde el móvil del personaje.",
    ],
  },
  {
    slug: "keep-headphones",
    title: "KeepHeadphones",
    repo: "realdegrees/KeepHeadphones",
    category: "sounds",
    needs: ["vise"],
    tags: ["radio"],
    photo: "sedan",
    en: [
      "Your headphones stay on when you get into a car with a radio.",
      "The music goes on without a cut, and you can switch to the car's radio while you drive.",
    ],
    "pt-BR": [
      "O fone continua no ouvido quando você entra em um carro com rádio.",
      "A música segue sem corte, e dá para passar para o rádio do carro enquanto dirige.",
    ],
    es: [
      "Los auriculares siguen puestos cuando subes a un coche con radio.",
      "La música sigue sin cortes, y puedes pasar a la radio del coche mientras conduces.",
    ],
  },
  {
    slug: "groove-anywhere",
    title: "GrooveAnywhere",
    repo: "realdegrees/GrooveAnywhere",
    category: "sounds",
    tags: ["radio", "gameplay"],
    photo: "marquee",
    en: [
      "Dance wherever there is music: headphones, a parked car, a shop or a speaker on the street.",
      "The reach depends on how loud the music is. The game only lets you dance near a radio you can switch on.",
    ],
    "pt-BR": [
      "Dance onde houver música: no fone, perto de um carro parado, na loja ou de uma caixa de som na rua.",
      "O alcance depende do volume. O jogo só deixa dançar perto de um rádio que você mesmo pode ligar.",
    ],
    es: [
      "Baila donde haya música: con auriculares, junto a un coche parado, en una tienda o cerca de un altavoz.",
      "El alcance depende del volumen. El juego solo te deja bailar cerca de una radio que puedas encender.",
    ],
  },
  {
    slug: "volume-tiers",
    title: "VolumeTiers",
    repo: "realdegrees/VolumeTiers",
    category: "sounds",
    needs: ["vise"],
    tags: ["radio"],
    photo: "port",
    en: [
      "Low, medium and high volume for the car radio and for headphones.",
      "The button is on the radio wheel, and each car remembers its own volume.",
    ],
    "pt-BR": [
      "Volume baixo, médio e alto para o rádio do carro e para o fone.",
      "O botão fica na roda do rádio, e cada carro lembra o seu volume.",
    ],
    es: [
      "Volumen bajo, medio y alto para la radio del coche y para los auriculares.",
      "El botón está en la rueda de la radio, y cada coche recuerda su volumen.",
    ],
  },
  {
    slug: "sumonoir-achievements",
    title: "SumoNoir Achievements",
    repo: "Sumo1433/SumoNoir-Achievements",
    category: "misc",
    tags: ["interface"],
    featured: true,
    photo: "ferris",
    en: [
      "Achievement notices with sound, a list of progress and the checklist for 100%.",
      "Press F11 to see what you have and how far the rest is. Three themes, in English and Russian.",
    ],
    "pt-BR": [
      "Aviso de conquista com som, lista do seu progresso e o que falta para os 100%.",
      "Aperte F11 para ver o que você já tem e quanto falta do resto. Três temas, em inglês e russo.",
    ],
    es: [
      "Avisos de logros con sonido, lista de progreso y lo que falta para el 100%.",
      "Pulsa F11 para ver lo que tienes y cuánto falta del resto. Tres temas, en inglés y ruso.",
    ],
  },
  {
    slug: "leonidacord",
    title: "LeonidaCord",
    repo: "itzdaimy/LeonidaCord",
    category: "misc",
    tags: ["interface"],
    photo: "lighthouse",
    en: [
      "Shows on Discord that you are playing GTA VI, with artwork and time played.",
      "It starts by itself in the background. With an add-on it can also say what you are doing.",
    ],
    "pt-BR": [
      "Mostra no Discord que você está jogando GTA VI, com imagem e tempo de jogo.",
      "Abre sozinho em segundo plano. Com um complemento, também diz o que você está fazendo.",
    ],
    es: [
      "Muestra en Discord que estás jugando a GTA VI, con imagen y tiempo de juego.",
      "Se abre solo en segundo plano. Con un complemento, también dice lo que estás haciendo.",
    ],
  },
  {
    slug: "gta-vi-rpc",
    title: "GTA VI RPC",
    repo: "c4k3ss/GTA-VI-RPC",
    category: "misc",
    tags: ["interface"],
    photo: "signs",
    en: [
      "Your Discord status with the neighbourhood, the building and the street where you are.",
      "It also shows the time in the game. One small file, with nothing to set up.",
    ],
    "pt-BR": [
      "O seu status no Discord com o bairro, o prédio e a rua onde você está.",
      "Mostra também a hora dentro do jogo. Um arquivo pequeno, sem nada para configurar.",
    ],
    es: [
      "Tu estado de Discord con el barrio, el edificio y la calle donde estás.",
      "También muestra la hora del juego. Un archivo pequeño, sin nada que configurar.",
    ],
  },
  {
    slug: "impulse-triggers-vi",
    title: "ImpulseTriggersVI",
    repo: "okone1995/ImpulseTriggersVI",
    category: "misc",
    tags: ["accessibility"],
    photo: "fin",
    en: [
      "The triggers of an Xbox controller shake with braking, wheelspin, drifting and gear changes.",
      "The normal vibration stays as it is. This only adds what was missing on the triggers.",
    ],
    "pt-BR": [
      "Os gatilhos do controle de Xbox tremem com freada, roda patinando, derrapagem e troca de marcha.",
      "A vibração normal continua igual. Ele só acrescenta o que faltava nos gatilhos.",
    ],
    es: [
      "Los gatillos del mando de Xbox vibran con frenadas, ruedas que patinan, derrapes y cambios de marcha.",
      "La vibración normal sigue igual. Solo añade lo que faltaba en los gatillos.",
    ],
  },
  {
    slug: "vice-lights",
    title: "Vice Lights",
    repo: "corgan2222/vice-lights",
    category: "misc",
    needs: ["either"],
    tags: ["lighting", "night"],
    featured: true,
    photo: "neon",
    en: [
      "The lights in your PC and in your room follow the game: police, storm, gunfire and music.",
      "Works with Philips Hue, Home Assistant, Corsair, OpenRGB and the PS5 controller. Each effect has its own switch.",
    ],
    "pt-BR": [
      "As luzes do seu PC e do seu quarto acompanham o jogo: polícia, tempestade, tiros e música.",
      "Funciona com Philips Hue, Home Assistant, Corsair, OpenRGB e o controle do PS5. Cada efeito liga e desliga separado.",
    ],
    es: [
      "Las luces de tu PC y de tu habitación siguen el juego: policía, tormenta, disparos y música.",
      "Funciona con Philips Hue, Home Assistant, Corsair, OpenRGB y el mando de PS5. Cada efecto se enciende por separado.",
    ],
  },
  {
    slug: "better-money-transfer",
    title: "BetterMoneyTransfer",
    repo: "neocromicon/BetterMoneyTransfer",
    category: "misc",
    needs: ["vicehook"],
    tags: ["interface"],
    photo: "market",
    en: [
      "Type the exact amount at the cash machine instead of holding the button.",
      "With a controller, a number pad shows up on screen.",
    ],
    "pt-BR": [
      "Digite o valor exato no caixa eletrônico, em vez de ficar segurando o botão.",
      "No controle, aparece um teclado de números na tela.",
    ],
    es: [
      "Escribe la cantidad exacta en el cajero, en vez de mantener pulsado el botón.",
      "Con mando, aparece un teclado numérico en pantalla.",
    ],
  },
  {
    slug: "pool-plus",
    title: "Pool+",
    repo: "jayem1427/pool-plus",
    category: "misc",
    needs: ["vise"],
    tags: ["gameplay"],
    photo: "bakery",
    en: [
      "See the pool table from above when aiming, and play 9-ball against the computer.",
      "Press the right stick to go up and again to come back. The difficulty of 9-ball is up to you.",
    ],
    "pt-BR": [
      "Veja a mesa de sinuca de cima na hora de mirar, e jogue bola 9 contra o computador.",
      "Aperte o analógico direito para subir e de novo para voltar. A dificuldade da bola 9 é você quem escolhe.",
    ],
    es: [
      "Mira la mesa de billar desde arriba al apuntar, y juega a bola 9 contra la máquina.",
      "Pulsa el stick derecho para subir y otra vez para volver. La dificultad de la bola 9 la eliges tú.",
    ],
  },
  {
    slug: "directional-movement",
    title: "Directional Movement",
    repo: "viper-mods/mod-directional-movement",
    category: "misc",
    needs: ["viper"],
    tags: ["gameplay"],
    photo: "pier",
    en: [
      "Walk sideways and backwards while keeping your eyes on the same spot.",
      "The game already has these moves but almost never uses them. Switch it on and off at any time.",
    ],
    "pt-BR": [
      "Ande de lado e de costas sem tirar os olhos do mesmo ponto.",
      "O jogo já tem esses movimentos e quase nunca usa. Ligue e desligue quando quiser.",
    ],
    es: [
      "Camina de lado y hacia atrás sin perder de vista el mismo punto.",
      "El juego ya tiene esos movimientos y casi nunca los usa. Actívalo y desactívalo cuando quieras.",
    ],
  },
];
