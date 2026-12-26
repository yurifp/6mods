import type { ExternalMod } from "./types.ts";

export const WORLD: ExternalMod[] = [
  {
    slug: "leonida-map-tracker",
    title: "Leonida Map Tracker",
    repo: "dimouch-design/Leonida-Map-Tracker",
    category: "maps",
    needs: ["either"],
    tags: ["interface"],
    photo: "map",
    featured: true,
    en: [
      "Shows the collectibles and your progress on the game's own map, in nine languages.",
      "What you have already found disappears from the list. It is an unofficial version based on Leonida Interactive Map, credited by the author.",
    ],
    "pt-BR": [
      "Mostra os colecionáveis e o seu progresso no mapa do próprio jogo, em nove idiomas.",
      "O que você já achou sai da lista. É uma versão não oficial baseada no Leonida Interactive Map, com crédito do autor.",
    ],
    es: [
      "Muestra los coleccionables y tu progreso en el mapa del propio juego, en nueve idiomas.",
      "Lo que ya encontraste sale de la lista. Es una versión no oficial basada en Leonida Interactive Map, con crédito del autor.",
    ],
  },
  {
    slug: "leonida-motels",
    title: "Leonida Motels",
    repo: "sjackp/leonida-motels",
    category: "maps",
    tags: ["gameplay"],
    photo: "motel",
    en: [
      "Rent 13 rooms in four motels that are locked or boarded up in the base game.",
      "Each door gets a price, and the bed and the wardrobe inside work. One of the motels, long abandoned, is open and lit again.",
    ],
    "pt-BR": [
      "Alugue 13 quartos em quatro motéis que ficam trancados ou com tábuas no jogo.",
      "Cada porta ganha um preço, e a cama e o guarda-roupa funcionam. Um dos motéis, abandonado, volta a abrir e a acender as luzes.",
    ],
    es: [
      "Alquila 13 habitaciones en cuatro moteles que en el juego están cerrados o tapiados.",
      "Cada puerta tiene un precio, y la cama y el armario funcionan. Uno de los moteles, abandonado, vuelve a abrir y a encender las luces.",
    ],
  },
  {
    slug: "home-sweet-home",
    title: "Home Sweet Home",
    repo: "sjackp/Home-Sweet-Home",
    category: "maps",
    photo: "tiki-dock",
    en: [
      "Brings back the Key Lento house after the fire in the story.",
      "The house is restored by itself when you load the save, and it works together with the other mods by the same author. Beware of spoilers.",
    ],
    "pt-BR": [
      "Traz de volta a casa de Key Lento depois do incêndio da história.",
      "A casa se refaz sozinha quando você carrega o jogo, e funciona junto com os outros mods do mesmo autor. Cuidado com spoilers.",
    ],
    es: [
      "Recupera la casa de Key Lento después del incendio de la historia.",
      "La casa se restaura sola al cargar la partida, y funciona junto a los otros mods del mismo autor. Cuidado con los spoilers.",
    ],
  },
  {
    slug: "show-me-the-logos",
    title: "Show Me The Logos",
    repo: "rubidadium/show-me-the-logos",
    category: "maps",
    needs: ["vise"],
    tags: ["interface"],
    photo: "signs",
    en: [
      "The logo of each district appears every time you enter it, and not only the first time.",
      "A small change for people who like to know where they are. Comes with automatic and manual installation.",
    ],
    "pt-BR": [
      "O logo de cada bairro aparece toda vez que você entra nele, e não só na primeira.",
      "Uma mudança pequena para quem gosta de saber onde está. Vem com instalação automática e manual.",
    ],
    es: [
      "El logo de cada distrito aparece cada vez que entras, y no solo la primera.",
      "Un cambio pequeño para quien quiere saber dónde está. Incluye instalación automática y manual.",
    ],
  },
  {
    slug: "leonida-atlas",
    title: "Leonida Atlas",
    repo: "lmdatech/gta6-leonida-atlas",
    category: "maps",
    compat: "standalone",
    photo: "lighthouse",
    en: [
      "Community map of Leonida with more than 5,800 places to search. Runs outside the game.",
      "Mark what you have found: your notes stay on your computer. Positions come from the community and are approximate.",
    ],
    "pt-BR": [
      "Mapa de Leonida feito pela comunidade, com mais de 5.800 lugares para buscar. Roda fora do jogo.",
      "Marque o que já achou: suas anotações ficam no seu computador. As posições vêm da comunidade e são aproximadas.",
    ],
    es: [
      "Mapa de Leonida hecho por la comunidad, con más de 5800 lugares para buscar. Funciona fuera del juego.",
      "Marca lo que encontraste: tus notas se quedan en tu ordenador. Las posiciones vienen de la comunidad y son aproximadas.",
    ],
  },
  {
    slug: "open-all-doors",
    title: "Open All Doors",
    repo: "viper-mods/mod-open-all-doors",
    category: "maps",
    photo: "diner",
    en: [
      "Unlocks the doors around you: shops, houses, apartments, motels and more.",
      "It can also open interiors the game keeps closed and let you run and use weapons indoors. Switching it off puts everything back.",
    ],
    "pt-BR": [
      "Destranca as portas em volta de você: lojas, casas, apartamentos, motéis e mais.",
      "Também abre interiores que o jogo mantém fechados e deixa correr e usar armas lá dentro. Ao desligar, tudo volta ao normal.",
    ],
    es: [
      "Abre las puertas a tu alrededor: tiendas, casas, apartamentos, moteles y más.",
      "También abre interiores que el juego mantiene cerrados y permite correr y usar armas dentro. Al apagarlo, todo vuelve a la normalidad.",
    ],
  },
  {
    slug: "side-mission-markers",
    title: "Side Mission Markers",
    repo: "Peron4TheWin/SideMissionMarkers",
    category: "maps",
    needs: ["vicehook"],
    tags: ["missions", "interface"],
    photo: "pier",
    en: [
      "Puts 57 starting points of 15 side missions on the map, with a card about each one.",
      "Choose which missions appear. The markers are pink question marks, so they don't mix with the game's own.",
    ],
    "pt-BR": [
      "Coloca no mapa 57 pontos de início de 15 missões secundárias, com um cartão sobre cada uma.",
      "Escolha quais missões aparecem. Os marcadores são interrogações rosa, para não se misturar com os do jogo.",
    ],
    es: [
      "Pone en el mapa 57 puntos de inicio de 15 misiones secundarias, con una ficha de cada una.",
      "Elige qué misiones aparecen. Los marcadores son interrogaciones rosas, para no mezclarse con los del juego.",
    ],
  },
  {
    slug: "no-filter",
    title: "No Filter",
    repo: "keiranross/nofilter",
    category: "graphics",
    needs: ["vise"],
    tags: ["lighting"],
    photo: "clouds",
    en: [
      "Removes the dark edges and the yellow-green tint from the picture.",
      "Each effect has its own setting: off, as in the game or anything in between. It is a single file.",
    ],
    "pt-BR": [
      "Tira da imagem as bordas escuras e o tom amarelo-esverdeado.",
      "Cada efeito tem o próprio ajuste: desligado, como no jogo ou no meio do caminho. É um arquivo só.",
    ],
    es: [
      "Quita de la imagen los bordes oscuros y el tono amarillo verdoso.",
      "Cada efecto tiene su propio ajuste: apagado, como en el juego o un punto intermedio. Es un solo archivo.",
    ],
  },
  {
    slug: "vi-ultrawide",
    title: "VI-Ultrawide",
    repo: "outcome/VI-Ultrawide",
    category: "graphics",
    tags: ["interface"],
    photo: "causeway",
    en: [
      "Ultrawide screens and any resolution in GTA VI, with the interface at the right size.",
      "Made for 21:9 and 32:9. It is one file next to the game, and it changes nothing in the program that runs it.",
    ],
    "pt-BR": [
      "Telas ultralargas e qualquer resolução em GTA VI, com a interface no tamanho certo.",
      "Feito para 21:9 e 32:9. É um arquivo ao lado do jogo, e não muda nada no programa que o executa.",
    ],
    es: [
      "Pantallas ultrapanorámicas y cualquier resolución en GTA VI, con la interfaz a su tamaño.",
      "Hecho para 21:9 y 32:9. Es un archivo junto al juego, y no cambia nada del programa que lo ejecuta.",
    ],
  },
  {
    slug: "simple-camera",
    title: "Simple Camera",
    repo: "crxhvrd/simplecameraVI",
    category: "graphics",
    needs: ["either"],
    tags: ["photo"],
    photo: "cable-bridge",
    en: [
      "Free camera for photos and videos: fly anywhere, roll, zoom and record a path.",
      "It can move like a drone, shake, and follow a person or a car. The character stays still while you fly.",
    ],
    "pt-BR": [
      "Câmera livre para fotos e vídeos: voe para qualquer lugar, incline, aproxime e grave um caminho.",
      "Pode se mover como um drone, tremer e seguir uma pessoa ou um carro. O personagem fica parado enquanto você voa.",
    ],
    es: [
      "Cámara libre para fotos y vídeos: vuela a cualquier lugar, inclina, acerca y graba un recorrido.",
      "Puede moverse como un dron, temblar y seguir a una persona o un coche. El personaje se queda quieto mientras vuelas.",
    ],
  },
  {
    slug: "clear-water",
    title: "Clear Water",
    repo: "nilszh/clear-water",
    category: "graphics",
    needs: ["vise"],
    tags: ["water"],
    photo: "ferry",
    en: [
      "Press a key and the water clears up: see farther and brighter while you dive.",
      "Two levels, one about two and a half times farther than the game and one about ten times. Nothing changes above the water.",
    ],
    "pt-BR": [
      "Aperte uma tecla e a água clareia: enxergue mais longe e com mais luz ao mergulhar.",
      "São dois níveis, um cerca de duas vezes e meia mais longe que no jogo e outro cerca de dez vezes. Fora da água, nada muda.",
    ],
    es: [
      "Pulsa una tecla y el agua se aclara: ve más lejos y con más luz al bucear.",
      "Tiene dos niveles, uno unas dos veces y media más lejos que el juego y otro unas diez veces. Fuera del agua, nada cambia.",
    ],
  },
  {
    slug: "sundial",
    title: "Sundial",
    repo: "JGtm/Sundial",
    category: "graphics",
    needs: ["vicehook"],
    tags: ["lighting", "photo"],
    photo: "porch",
    en: [
      "Makes sunsets last three times longer by slowing down the game's clock at the right time.",
      "Choose when time slows down: at sunset, by day, by night or always. The rest of the game keeps its pace.",
    ],
    "pt-BR": [
      "Faz o pôr do sol durar três vezes mais, desacelerando o relógio do jogo na hora certa.",
      "Escolha quando o tempo desacelera: no pôr do sol, de dia, de noite ou sempre. O resto do jogo segue no mesmo ritmo.",
    ],
    es: [
      "Hace que los atardeceres duren tres veces más, frenando el reloj del juego en el momento justo.",
      "Elige cuándo se frena el tiempo: al atardecer, de día, de noche o siempre. El resto del juego mantiene su ritmo.",
    ],
  },
  {
    slug: "dynamic-weather-seasons",
    title: "Dynamic Weather & Seasons",
    repo: "kGierek/dynamic-weather-seasons",
    category: "graphics",
    needs: ["vicehook"],
    tags: ["weather"],
    photo: "storm",
    en: [
      "Changing weather and seasons in free roam, with a menu to set each one.",
      "Follow the order of the year or let chance decide. In the Florida mode, there is rain in every season, and less of it in winter.",
    ],
    "pt-BR": [
      "Clima e estações que mudam no modo livre, com um menu para ajustar cada uma.",
      "Siga a ordem do ano ou deixe no sorteio. No modo Flórida, chove em todas as estações, e menos no inverno.",
    ],
    es: [
      "Clima y estaciones que cambian en modo libre, con un menú para ajustar cada una.",
      "Sigue el orden del año o déjalo al azar. En el modo Florida llueve en todas las estaciones, y menos en invierno.",
    ],
  },
  {
    slug: "native-first-person",
    title: "NativeFirstPerson",
    repo: "0xAuro/NativeFirstPerson",
    category: "graphics",
    needs: ["vise"],
    tags: ["gameplay"],
    photo: "umbrellas",
    en: [
      "Turns on the first-person camera that already exists in the game, with adjustable field of view.",
      "The option appears in the camera menu, and the settings get a page of their own in the pause menu.",
    ],
    "pt-BR": [
      "Liga a câmera em primeira pessoa que já existe no jogo, com campo de visão ajustável.",
      "A opção aparece no menu da câmera, e os ajustes ganham uma página no menu de pausa.",
    ],
    es: [
      "Activa la cámara en primera persona que ya existe en el juego, con campo de visión ajustable.",
      "La opción aparece en el menú de la cámara, y los ajustes tienen su página en el menú de pausa.",
    ],
  },
  {
    slug: "vi-sealevel",
    title: "VI SeaLevel",
    repo: "IkBrian/VI-SeaLevel",
    category: "maps",
    tags: ["water", "weather"],
    featured: true,
    photo: "airboat",
    en: [
      "Flood the streets of Vice City or drain the sea and walk on the bottom.",
      "From 40 metres below to 120 above. You can let the water rise slowly, like a real flood.",
    ],
    "pt-BR": [
      "Alague as ruas de Vice City ou seque o mar e ande no fundo.",
      "De 40 metros abaixo a 120 acima. Dá para deixar a água subir aos poucos, como em uma enchente de verdade.",
    ],
    es: [
      "Inunda las calles de Vice City o vacía el mar y camina por el fondo.",
      "De 40 metros por debajo a 120 por encima. Puedes dejar que el agua suba poco a poco, como en una inundación real.",
    ],
  },
  {
    slug: "map-reveal",
    title: "Map Reveal",
    repo: "nilszh/map-reveal",
    category: "maps",
    needs: ["vise"],
    tags: ["interface"],
    photo: "map",
    en: [
      "Clears the fog from the whole map and shows hideouts, shops and bars.",
      "It changes your progress and is saved with the game, so make a separate save first.",
    ],
    "pt-BR": [
      "Tira a névoa do mapa inteiro e mostra esconderijos, lojas e bares.",
      "Mexe no seu progresso e fica gravado com o jogo, então faça antes um save separado.",
    ],
    es: [
      "Quita la niebla de todo el mapa y muestra escondites, tiendas y bares.",
      "Cambia tu progreso y queda guardado con la partida, así que haz antes un guardado aparte.",
    ],
  },
  {
    slug: "gps-hud",
    title: "GPS HUD",
    repo: "garuspl/gta6-gps-hud",
    category: "maps",
    needs: ["vise"],
    tags: ["interface", "traffic"],
    photo: "road",
    en: [
      "Paints your route on the street with glowing arrows, like the ones in races.",
      "It follows the same route as the minimap, and a big arrow floats above each turn. Size and colour are up to you.",
    ],
    "pt-BR": [
      "Pinta a sua rota na rua com setas brilhantes, como as das corridas.",
      "Segue o mesmo caminho do minimapa, e uma seta grande flutua sobre cada curva. Tamanho e cor são por sua conta.",
    ],
    es: [
      "Pinta tu ruta en la calle con flechas brillantes, como las de las carreras.",
      "Sigue el mismo camino que el minimapa, y una flecha grande flota sobre cada giro. El tamaño y el color los eliges tú.",
    ],
  },
  {
    slug: "jasons-house-restored",
    title: "Jason's House Restored",
    repo: "viper-mods/mod-jasons-house-restored",
    category: "maps",
    needs: ["viper"],
    tags: ["gameplay"],
    photo: "tiki-dock",
    en: [
      "Gives back Jason's house in the Keys after chapter 1, without police watching it.",
      "It steps aside by itself during missions, and the author says it doesn't touch the story progress.",
    ],
    "pt-BR": [
      "Devolve a casa do Jason nas Keys depois do capítulo 1, sem polícia vigiando.",
      "Sai de cena sozinho durante as missões, e o autor diz que não mexe no progresso da história.",
    ],
    es: [
      "Devuelve la casa de Jason en los Cayos después del capítulo 1, sin policía vigilando.",
      "Se aparta solo durante las misiones, y el autor dice que no toca el progreso de la historia.",
    ],
  },
  {
    slug: "weather-fix",
    title: "Weather Fix",
    repo: "viper-mods/mod-weather-fix",
    category: "graphics",
    needs: ["viper"],
    tags: ["weather"],
    photo: "storm",
    en: [
      "Lets the weather follow the season of each chapter of the story.",
      "In this version of the game the seasons get stuck on the first one, almost always sunny. This mod only asks the game to move on.",
    ],
    "pt-BR": [
      "Faz o clima acompanhar a estação de cada capítulo da história.",
      "Nesta versão do jogo, as estações travam na primeira, quase sempre com sol. O mod só pede para o jogo seguir em frente.",
    ],
    es: [
      "Hace que el clima siga la estación de cada capítulo de la historia.",
      "En esta versión del juego, las estaciones se quedan en la primera, casi siempre con sol. El mod solo le pide al juego que avance.",
    ],
  },
];
