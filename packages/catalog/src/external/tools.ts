import type { ExternalMod } from "./types.ts";

export const TOOLS: ExternalMod[] = [
  {
    slug: "vise",
    title: "VISE",
    repo: "letilav0/VISE",
    category: "tools",
    photo: "night-city",
    featured: true,
    en: [
      "Script extender and mod loader for GTA VI, with Luau scripts, .asi plugins and its own menu.",
      "Many GTA VI mods ask for VISE first. It reloads Luau scripts while you play, loads C++ plugins and also runs mods made for ViceHook and ScriptHook VI. For offline story mode.",
    ],
    "pt-BR": [
      "Extensor de scripts e carregador de mods para GTA VI, com scripts em Luau, plugins .asi e menu próprio.",
      "Muitos mods de GTA VI pedem o VISE antes. Ele recarrega scripts em Luau com o jogo aberto, carrega plugins em C++ e também roda mods feitos para ViceHook e ScriptHook VI. Só no modo história, sem internet.",
    ],
    es: [
      "Extensor de scripts y cargador de mods para GTA VI, con scripts en Luau, plugins .asi y menú propio.",
      "Muchos mods de GTA VI piden VISE antes. Recarga scripts en Luau con el juego abierto, carga plugins en C++ y también ejecuta mods hechos para ViceHook y ScriptHook VI. Solo en el modo historia, sin conexión.",
    ],
  },
  {
    slug: "vicehook",
    title: "ViceHook",
    repo: "0x000NULL/vicehook",
    category: "tools",
    photo: "crane",
    featured: true,
    en: [
      "Script hook for GTA VI that loads .asi plugins and Lua mods. Comes with ViceMenu.",
      "ViceHook does for GTA VI what Script Hook V does for GTA V: it opens the game's functions to mod makers. Kerosene and many plugins run on it, and so do scripts made for VISE.",
    ],
    "pt-BR": [
      "Script hook para GTA VI que carrega plugins .asi e mods em Lua. Vem com o ViceMenu.",
      "O ViceHook faz no GTA VI o que o Script Hook V faz no GTA V: abre as funções do jogo para quem cria mods. O Kerosene e muitos plugins rodam nele, assim como scripts feitos para VISE.",
    ],
    es: [
      "Script hook para GTA VI que carga plugins .asi y mods en Lua. Incluye ViceMenu.",
      "ViceHook hace en GTA VI lo que Script Hook V hace en GTA V: abre las funciones del juego a quienes crean mods. Kerosene y muchos plugins funcionan con él, igual que los scripts hechos para VISE.",
    ],
  },
  {
    slug: "save-garage",
    title: "Save Garage",
    repo: "NotHGM/save-garage",
    category: "tools",
    compat: "standalone",
    photo: "garage",
    featured: true,
    en: [
      "Edits your GTA VI story save on the computer: money, guns, cars, clothes and the 100% checklist.",
      "Works with saves from PS5 and Xbox, with nothing installed on the console. It says how well each change was tested and makes a backup of the original save before touching anything.",
    ],
    "pt-BR": [
      "Edita no computador o seu jogo salvo de GTA VI: dinheiro, armas, carros, roupas e a lista dos 100%.",
      "Funciona com jogos salvos de PS5 e Xbox, sem instalar nada no console. Ele diz o quanto cada mudança foi testada e guarda uma cópia do original antes de mexer em qualquer coisa.",
    ],
    es: [
      "Edita en el ordenador tu partida guardada de GTA VI: dinero, armas, coches, ropa y la lista del 100 %.",
      "Funciona con partidas de PS5 y Xbox, sin instalar nada en la consola. Indica cuánto se ha probado cada cambio y guarda una copia de la original antes de tocar nada.",
    ],
  },
  {
    slug: "vicerpf",
    title: "vicerpf",
    repo: "0x000NULL/vicerpf",
    category: "tools",
    compat: "standalone",
    photo: "desk",
    en: [
      "Opens, searches, converts and repacks the archives of your own copy of GTA VI.",
      "A desktop window and a command line for people who make mods. It shows 3D models and map files, and writes changed copies of the archives. It brings nothing from the game: it reads the copy you own.",
    ],
    "pt-BR": [
      "Abre, procura, converte e remonta os arquivos da sua própria cópia de GTA VI.",
      "Uma janela e uma linha de comando para quem faz mods. Mostra modelos em 3D e arquivos de mapa, e grava cópias alteradas. Não traz nada do jogo: lê a cópia que você tem.",
    ],
    es: [
      "Abre, busca, convierte y vuelve a empaquetar los archivos de tu propia copia de GTA VI.",
      "Una ventana y una línea de comandos para quien hace mods. Muestra modelos 3D y archivos de mapa, y guarda copias modificadas. No trae nada del juego: lee la copia que tú tienes.",
    ],
  },
  {
    slug: "openvi",
    title: "OpenVI",
    repo: "TheoBIET/OpenVI",
    category: "tools",
    compat: "standalone",
    photo: "mailboxes",
    en: [
      "File explorer for the folders and archives of your own GTA VI install.",
      "A folder tree, a list sorted by type and a search box, in the spirit of OpenIV. It only reads: nothing in the game is changed or sent anywhere. Still in early development.",
    ],
    "pt-BR": [
      "Explorador para as pastas e os pacotes do GTA VI instalado no seu computador.",
      "Árvore de pastas, lista separada por tipo e busca, no espírito do OpenIV. Ele só lê: nada do jogo é alterado nem enviado. Ainda está no começo do desenvolvimento.",
    ],
    es: [
      "Explorador para las carpetas y los paquetes del GTA VI instalado en tu ordenador.",
      "Árbol de carpetas, lista ordenada por tipo y buscador, en el espíritu de OpenIV. Solo lee: no cambia nada del juego ni lo envía. Todavía está en una fase temprana.",
    ],
  },
  {
    slug: "aviary",
    title: "aVIary",
    repo: "CrumbleCode/aVIary",
    category: "tools",
    photo: "flamingos",
    en: [
      "Mod manager for Windows: browse, install, switch on and off, and remove GTA VI mods with one click.",
      "It reads a checked list, and each mod still comes from its author's page. Before installing, it confirms that the file is exactly the one that was checked. No game files inside.",
    ],
    "pt-BR": [
      "Gerenciador para Windows: procura, instala, liga, desliga e remove mods de GTA VI com um clique.",
      "Ele lê uma lista conferida, e cada mod continua vindo da página do autor. Antes de instalar, confirma que o arquivo é exatamente o que foi conferido. Não traz arquivo do jogo.",
    ],
    es: [
      "Gestor para Windows: busca, instala, activa, desactiva y quita mods de GTA VI con un clic.",
      "Lee una lista revisada, y cada mod sigue viniendo de la página de su autor. Antes de instalar, confirma que el archivo es exactamente el que se revisó. No trae archivos del juego.",
    ],
  },
  {
    slug: "gta6-save-editor",
    title: "GTA VI Save Editor",
    repo: "0x000NULL/gta6-save-editor",
    category: "tools",
    compat: "standalone",
    photo: "bottles",
    en: [
      "Save editor that runs in the browser, for story saves from Xbox Series.",
      "Open the save, change what you want and download a new one that the game loads. Everything happens on your computer: the file is not uploaded.",
    ],
    "pt-BR": [
      "Editor de jogo salvo que roda no navegador, para o modo história do Xbox Series.",
      "Abra o jogo salvo, mude o que quiser e baixe um novo, que o jogo carrega. Tudo acontece no seu computador: o arquivo não é enviado.",
    ],
    es: [
      "Editor de partidas que funciona en el navegador, para el modo historia de Xbox Series.",
      "Abre la partida, cambia lo que quieras y descarga una nueva que el juego carga. Todo ocurre en tu ordenador: el archivo no se sube.",
    ],
  },
  {
    slug: "phone-kit",
    title: "phone-kit",
    repo: "dazacode/phone-kit",
    category: "tools",
    tags: ["interface"],
    photo: "lamps",
    en: [
      "Lets mod makers add their own apps to the in-game phone, written in HTML, CSS and JavaScript.",
      "Each app gets a tile on the phone's home screen and draws on the screen in the character's hand. The rest of the phone stays as it is.",
    ],
    "pt-BR": [
      "Permite criar aplicativos para o celular do jogo, escritos em HTML, CSS e JavaScript.",
      "Cada aplicativo ganha um ícone na tela inicial e aparece na tela do aparelho, na mão do personagem. O resto do celular continua igual.",
    ],
    es: [
      "Permite crear aplicaciones para el móvil del juego, escritas en HTML, CSS y JavaScript.",
      "Cada aplicación tiene su icono en la pantalla de inicio y se ve en el aparato, en la mano del personaje. El resto del móvil sigue igual.",
    ],
  },
  {
    slug: "viper",
    title: "VIper",
    repo: "viper-community/viper",
    category: "tools",
    photo: "neon",
    en: [
      "Loads mods written in Rust and native plugins, with a store and a trainer inside the game.",
      "It is another base, separate from VISE and ViceHook. Several mods in this list are made for it and install from its own store.",
    ],
    "pt-BR": [
      "Carrega mods feitos em Rust e plugins nativos, com loja e menu dentro do jogo.",
      "É outra base, separada do VISE e do ViceHook. Vários mods desta lista são feitos para ele e se instalam pela loja dele.",
    ],
    es: [
      "Carga mods hechos en Rust y plugins nativos, con tienda y menú dentro del juego.",
      "Es otra base, aparte de VISE y ViceHook. Varios mods de esta lista están hechos para él y se instalan desde su propia tienda.",
    ],
  },
  {
    slug: "vehicle-forge",
    title: "Vehicle Forge",
    repo: "zexrox/vehicle-forge",
    category: "tools",
    needs: ["vise"],
    photo: "garage",
    en: [
      "A 3D workshop for turning your own car model into a new vehicle, without replacing any from the game.",
      "You set wheels, seats, handling and lights on screen. It is an early version, for people who make mods, and you build it from the source code.",
    ],
    "pt-BR": [
      "Oficina 3D para transformar o seu modelo de carro em um veículo novo, sem trocar nenhum do jogo.",
      "Você ajusta rodas, bancos, direção e luzes na tela. É uma versão inicial, para quem cria mods, e precisa ser montada a partir do código.",
    ],
    es: [
      "Un taller 3D para convertir tu modelo de coche en un vehículo nuevo, sin reemplazar ninguno del juego.",
      "Ajustas ruedas, asientos, manejo y luces en pantalla. Es una versión inicial, para quienes crean mods, y hay que compilarla desde el código.",
    ],
  },
  {
    slug: "vice-city-studio",
    title: "Vice City Studio",
    repo: "DVS-code/Vice-City-Studio",
    category: "tools",
    photo: "desk",
    en: [
      "One Windows app for editing vehicles, paint jobs, characters, animations and lighting for your mods.",
      "It shows everything in 3D while you work, and it can tune a car and preview the result. Made for people who create mods.",
    ],
    "pt-BR": [
      "Um só programa de Windows para editar veículos, pinturas, personagens, animações e luz dos seus mods.",
      "Mostra tudo em 3D enquanto você mexe, e dá para preparar um carro e ver o resultado antes. Feito para quem cria mods.",
    ],
    es: [
      "Un solo programa de Windows para editar vehículos, pinturas, personajes, animaciones y luces de tus mods.",
      "Muestra todo en 3D mientras trabajas, y permite preparar un coche y ver el resultado antes. Hecho para quienes crean mods.",
    ],
  },
  {
    slug: "palm",
    title: "Palm",
    repo: "signup098ezxs/Palm",
    category: "tools",
    photo: "tiki-dock",
    en: [
      "Mod manager that finds, checks, installs and updates mods with one click.",
      "Before installing, it looks for files another mod already uses and for loaders you don't have yet.",
    ],
    "pt-BR": [
      "Gerenciador que encontra, confere, instala e atualiza mods com um clique.",
      "Antes de instalar, procura arquivos que outro mod já usa e avisa se falta algum carregador.",
    ],
    es: [
      "Gestor que encuentra, revisa, instala y actualiza mods con un clic.",
      "Antes de instalar, busca archivos que ya usa otro mod y avisa si falta algún cargador.",
    ],
  },
  {
    slug: "vital",
    title: "VItal",
    repo: "properrrr/VItal",
    category: "tools",
    photo: "signs",
    en: [
      "Looks at the mods you have installed and tells you which ones have a new version.",
      "It only checks and shows the link. Nothing is installed by itself, and the program doesn't need installing either.",
    ],
    "pt-BR": [
      "Olha os mods que você tem instalados e diz quais ganharam versão nova.",
      "Ele só confere e mostra o link. Nada é instalado sozinho, e o próprio programa não precisa de instalação.",
    ],
    es: [
      "Mira los mods que tienes instalados y te dice cuáles tienen versión nueva.",
      "Solo revisa y muestra el enlace. Nada se instala solo, y el propio programa tampoco necesita instalación.",
    ],
  },
  {
    slug: "scripthook-vi",
    title: "ScriptHookVI",
    repo: "nanoeray/ScriptHookVI",
    category: "tools",
    photo: "crane",
    en: [
      "Script hook with the same kind of C++ commands that GTA V modders already know.",
      "Comes with a simple trainer, written in Lua, that also works as an example for your first mod.",
    ],
    "pt-BR": [
      "Carregador de scripts com o mesmo tipo de comando em C++ que os modders de GTA V já conhecem.",
      "Vem com um menu simples, feito em Lua, que também serve de exemplo para o seu primeiro mod.",
    ],
    es: [
      "Cargador de scripts con el mismo tipo de comandos en C++ que ya conocen los modders de GTA V.",
      "Incluye un menú sencillo, hecho en Lua, que también sirve de ejemplo para tu primer mod.",
    ],
  },
];
