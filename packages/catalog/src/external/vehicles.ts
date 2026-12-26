import type { ExternalMod } from "./types.ts";

export const VEHICLES: ExternalMod[] = [
  {
    slug: "wheel-bridge",
    title: "Wheel Bridge",
    repo: "maruyamajin/wheel-bridge",
    category: "vehicles",
    needs: ["vicehook"],
    tags: ["gameplay"],
    photo: "convertible",
    featured: true,
    en: [
      "Steering wheels, pedals and manual gearboxes in GTA VI, with a clutch and force feedback.",
      "It reads the car's real engine from the game, such as torque, turbo and fuel, and shows a report of the last drive. In beta.",
    ],
    "pt-BR": [
      "Volante, pedais e câmbio manual em GTA VI, com embreagem e resposta de força.",
      "Lê do jogo o motor de cada carro, como torque, turbo e combustível, e mostra um relatório da última volta. Em teste.",
    ],
    es: [
      "Volante, pedales y cambio manual en GTA VI, con embrague y respuesta de fuerza.",
      "Lee del juego el motor de cada coche, como par, turbo y combustible, y muestra un informe del último recorrido. En pruebas.",
    ],
  },
  {
    slug: "vi-stance",
    title: "VI-Stance",
    repo: "embrayage/VI-Stance",
    category: "vehicles",
    needs: ["vise"],
    photo: "fin",
    en: [
      "Set the height, width and angle of the wheels of any car, with air or fixed suspension.",
      "Press F6 to open the panel, change each axle and keep up to three presets. Still in alpha.",
    ],
    "pt-BR": [
      "Ajuste altura, largura e ângulo das rodas de qualquer carro, com suspensão a ar ou fixa.",
      "Aperte F6 para abrir o painel, mude cada eixo e guarde até três ajustes. Ainda no começo dos testes.",
    ],
    es: [
      "Ajusta la altura, el ancho y el ángulo de las ruedas de cualquier coche, con suspensión neumática o fija.",
      "Pulsa F6 para abrir el panel, cambia cada eje y guarda hasta tres ajustes. Todavía en fase alfa.",
    ],
  },
  {
    slug: "persistent-cars",
    title: "Persistent Cars",
    repo: "affifuddin-hazam/persistent-cars",
    category: "vehicles",
    photo: "garage",
    en: [
      "Keep up to 12 cars and bikes: they are parked at your safehouse every time you load the game.",
      "Sit in the car, press F2 and choose to keep it. The parts you fit at the workshop are saved too, and it no longer counts as stolen.",
    ],
    "pt-BR": [
      "Guarde até 12 carros e motos: eles aparecem estacionados no esconderijo sempre que você carrega o jogo.",
      "Entre no carro, aperte F2 e escolha ficar com ele. As peças da oficina também são guardadas, e ele deixa de contar como roubado.",
    ],
    es: [
      "Conserva hasta 12 coches y motos: aparecen aparcados en tu refugio cada vez que cargas la partida.",
      "Sube al coche, pulsa F2 y elige quedártelo. Las piezas del taller también se guardan, y deja de contar como robado.",
    ],
  },
  {
    slug: "lightbar",
    title: "Lightbar",
    repo: "keiranross/lightbar",
    category: "vehicles",
    needs: ["vise"],
    tags: ["lighting"],
    photo: "flare",
    en: [
      "Emergency lights in stages: one tap for lights only, another for the siren, a third to turn off.",
      "Uses the game's own siren button, on the controller or the keyboard. The lights stay on while you are parked, and holding the horn plays an airhorn.",
    ],
    "pt-BR": [
      "Luzes de emergência em etapas: um toque só liga as luzes, outro liga a sirene, o terceiro desliga.",
      "Usa o botão de sirene do próprio jogo, no controle ou no teclado. As luzes ficam acesas com o carro parado, e segurar a buzina toca a corneta de ar.",
    ],
    es: [
      "Luces de emergencia por etapas: un toque enciende las luces, otro la sirena y el tercero apaga todo.",
      "Usa el botón de sirena del propio juego, en el mando o en el teclado. Las luces siguen encendidas con el coche parado, y al mantener el claxon suena la bocina de aire.",
    ],
  },
  {
    slug: "motorcycle-glider",
    title: "Rocket Powered Motorcycle Glider",
    repo: "codeswooten/rocket-powered-motorcycle-glider",
    category: "vehicles",
    needs: ["vise"],
    tags: ["gameplay"],
    photo: "clouds",
    en: [
      "Wings and a rocket for any motorcycle: gain speed, pull back and take off.",
      "Lift grows with speed and angle, so a nose held too high stalls. With the wings open, the rocket pushes you with blue flames.",
    ],
    "pt-BR": [
      "Asas e um foguete para qualquer moto: ganhe velocidade, puxe para trás e decole.",
      "A sustentação cresce com a velocidade e o ângulo, então subir demais faz perder altura. Com as asas abertas, o foguete empurra com chamas azuis.",
    ],
    es: [
      "Alas y un cohete para cualquier moto: gana velocidad, tira hacia atrás y despega.",
      "La sustentación crece con la velocidad y el ángulo, así que subir demasiado te hace caer. Con las alas abiertas, el cohete empuja con llamas azules.",
    ],
  },
  {
    slug: "that-rv-life",
    title: "That RV Life",
    repo: "ItsOutlawzs/That-RV-Life",
    category: "vehicles",
    needs: ["vicehook"],
    tags: ["gameplay"],
    photo: "rust",
    en: [
      "Buy a motorhome, paint it, furnish it and live on the road.",
      "Sleep, eat and change clothes inside, with more than 400 pieces of furniture to choose from. Everything is paid with the character's money.",
    ],
    "pt-BR": [
      "Compre um motorhome, pinte, mobilie e more na estrada.",
      "Dá para dormir, comer e trocar de roupa lá dentro, com mais de 400 móveis à escolha. Tudo é pago com o dinheiro do personagem.",
    ],
    es: [
      "Compra una autocaravana, píntala, amuéblala y vive en la carretera.",
      "Puedes dormir, comer y cambiarte de ropa dentro, con más de 400 muebles para elegir. Todo se paga con el dinero del personaje.",
    ],
  },
  {
    slug: "two-car-garages",
    title: "Two-Car Garages",
    repo: "DarthPotato/two-car-garages",
    category: "vehicles",
    photo: "garage",
    en: [
      "Eleven one-car garages now hold two cars, both registered in your name.",
      "The game handles both: the door opens for the second one, and they are back in place after you load the save. An installer does the work.",
    ],
    "pt-BR": [
      "Onze garagens de uma vaga passam a guardar dois carros, os dois registrados no seu nome.",
      "O próprio jogo cuida dos dois: a porta abre para o segundo, e eles voltam ao lugar quando você carrega o jogo. Um instalador faz tudo.",
    ],
    es: [
      "Once garajes de una plaza pasan a guardar dos coches, ambos registrados a tu nombre.",
      "El propio juego se ocupa de los dos: la puerta se abre para el segundo, y vuelven a su sitio al cargar la partida. Un instalador lo hace todo.",
    ],
  },
  {
    slug: "real-garages-vi",
    title: "Real Garages VI",
    repo: "korpsicle/real-garages-vi",
    category: "vehicles",
    needs: ["vise"],
    tags: ["gameplay"],
    photo: "port",
    en: [
      "Open a company, buy land by phone and keep cars, boats and aircraft parked for real.",
      "Walk up to any of them and leave, or ask for it to be brought to you, already repaired. A lawyer handles the papers and texts you the news.",
    ],
    "pt-BR": [
      "Abra uma empresa, compre terrenos pelo celular e deixe carros, barcos e aeronaves estacionados de verdade.",
      "Vá até qualquer um deles e saia, ou peça para trazerem até você, já consertado. Um advogado cuida dos papéis e manda as novidades por mensagem.",
    ],
    es: [
      "Abre una empresa, compra terrenos desde el móvil y deja coches, barcos y aeronaves aparcados de verdad.",
      "Acércate a cualquiera y vete, o pide que te lo traigan, ya reparado. Un abogado lleva los papeles y te manda las novedades por mensaje.",
    ],
  },
  {
    slug: "palmshift",
    title: "Palmshift",
    repo: "Piixell/Palmshift",
    category: "vehicles",
    tags: ["interface"],
    photo: "tram",
    en: [
      "Vehicle shop on the in-game phone: 155 cars and 9 motorcycles to buy, call and resell.",
      "It shows which vehicles are out and finds the exact one you want to sell, even with two of the same model. Back up your save first: a purchase can't be undone.",
    ],
    "pt-BR": [
      "Loja de veículos no celular do jogo: 155 carros e 9 motos para comprar, chamar e revender.",
      "Mostra quais veículos estão na rua e acha exatamente o que você quer vender, mesmo com dois do mesmo modelo. Copie o jogo salvo antes: compra não se desfaz.",
    ],
    es: [
      "Tienda de vehículos en el móvil del juego: 155 coches y 9 motos para comprar, llamar y revender.",
      "Muestra qué vehículos están en la calle y encuentra justo el que quieres vender, aunque tengas dos iguales. Copia antes la partida: una compra no se deshace.",
    ],
  },
  {
    slug: "native-transmission",
    title: "NativeTransmission",
    repo: "0xAuro/NativeTransmission",
    category: "vehicles",
    needs: ["vise"],
    tags: ["interface"],
    photo: "convertible",
    en: [
      "Manual transmission with real gears, reverse and a rev counter on the screen.",
      "Works with controller and keyboard. The car creeps at idle like one with a clutch, and the accelerator and brake keep their role in every gear.",
    ],
    "pt-BR": [
      "Câmbio manual com marchas de verdade, ré e conta-giros na tela.",
      "Funciona com controle e teclado. O carro anda devagar em marcha lenta, e acelerador e freio têm o mesmo papel em todas as marchas.",
    ],
    es: [
      "Cambio manual con marchas de verdad, marcha atrás y cuentarrevoluciones en pantalla.",
      "Funciona con mando y teclado. El coche avanza despacio al ralentí, y el acelerador y el freno cumplen el mismo papel en todas las marchas.",
    ],
  },
  {
    slug: "drivehud",
    title: "Evail's DriveHUD",
    repo: "evaildev/vodka-evail",
    category: "vehicles",
    tags: ["interface"],
    photo: "headlights",
    en: [
      "Speedometer in four styles and the GPS route on the screen, with arrows on the road.",
      "A panel also shows the keys for each function of the vehicle. It has its own settings menu and gives no advantage: it only changes what you see.",
    ],
    "pt-BR": [
      "Velocímetro em quatro estilos e a rota do GPS na tela, com setas na pista.",
      "Um painel mostra também as teclas de cada função do veículo. Tem menu de ajustes próprio e não dá vantagem: só muda o que você vê.",
    ],
    es: [
      "Velocímetro en cuatro estilos y la ruta del GPS en pantalla, con flechas en la carretera.",
      "Un panel muestra también las teclas de cada función del vehículo. Tiene su propio menú de ajustes y no da ventaja: solo cambia lo que ves.",
    ],
  },
  {
    slug: "vibrant",
    title: "VIbrant",
    repo: "properrrr/VIbrant",
    category: "vehicles",
    needs: ["vise"],
    tags: ["lighting", "night"],
    photo: "night-city",
    en: [
      "Emergency lights that flash in patterns and paint the street red and blue.",
      "Pick or build the pattern, control the siren like in a real patrol car and see the glow on walls and cars around you.",
    ],
    "pt-BR": [
      "Luzes de emergência que piscam em padrões e pintam a rua de vermelho e azul.",
      "Escolha ou monte o padrão, controle a sirene como em uma viatura e veja o brilho nas paredes e nos carros em volta.",
    ],
    es: [
      "Luces de emergencia que parpadean con patrones y tiñen la calle de rojo y azul.",
      "Elige o crea el patrón, controla la sirena como en una patrulla y mira el brillo en las paredes y los coches cercanos.",
    ],
  },
  {
    slug: "brians-boatworks",
    title: "Brian's Boatworks & Marina",
    repo: "sjackp/brians-boatworks-marina",
    category: "vehicles",
    tags: ["water"],
    photo: "boat",
    en: [
      "Brian's marina becomes your boat shop: register, repair, paint and sell at the dock.",
      "Store the boats and call them back by phone. It asks for no script extender.",
    ],
    "pt-BR": [
      "A marina do Brian vira a sua oficina de barcos: registre, conserte, pinte e venda no cais.",
      "Guarde os barcos e chame de volta pelo celular. Não pede extensor de scripts.",
    ],
    es: [
      "La marina de Brian se convierte en tu taller de barcos: registra, repara, pinta y vende en el muelle.",
      "Guarda los barcos y llámalos desde el móvil. No pide extensor de scripts.",
    ],
  },
  {
    slug: "aviator-helicopters",
    title: "AVIator",
    repo: "larrys-systems/AVIator",
    category: "vehicles",
    needs: ["vicehook"],
    tags: ["gameplay"],
    photo: "airboat",
    en: [
      "Helicopters with weight, wind, engine failures and a real flight display.",
      "All nine helicopters fly differently from the game's. Presets go from arcade to real life. Still an early version, with bugs.",
    ],
    "pt-BR": [
      "Helicópteros com peso, vento, pane de motor e painel de voo de verdade.",
      "Os nove helicópteros voam de um jeito diferente do original. Os ajustes vão do arcade ao realista. Ainda é uma versão inicial, com falhas.",
    ],
    es: [
      "Helicópteros con peso, viento, fallos de motor y un panel de vuelo de verdad.",
      "Los nueve helicópteros vuelan distinto a los del juego. Los ajustes van de arcade a realista. Todavía es una versión inicial, con fallos.",
    ],
  },
  {
    slug: "redline",
    title: "Redline",
    repo: "ywsav/redline-suite",
    category: "vehicles",
    needs: ["vise"],
    featured: true,
    photo: "headlights",
    en: [
      "Engine sound that follows the parts on your car: turbo, supercharger, pops, flames and downshifts.",
      "There are 149 engine profiles, tuned against recordings of real vehicles. Put on a new exhaust and the car sounds different.",
    ],
    "pt-BR": [
      "Ronco de motor que acompanha as peças do carro: turbo, compressor, estouros, chamas e reduções.",
      "São 149 perfis de motor, ajustados com gravações de veículos de verdade. Troque o escapamento e o carro soa diferente.",
    ],
    es: [
      "Sonido de motor que sigue las piezas del coche: turbo, compresor, petardeos, llamas y reducciones.",
      "Son 149 perfiles de motor, ajustados con grabaciones de vehículos reales. Cambia el escape y el coche suena distinto.",
    ],
  },
  {
    slug: "realistic-trunks",
    title: "Realistic Trunks",
    repo: "Tokochev23/realistic-trunks",
    category: "vehicles",
    needs: ["vicehook"],
    tags: ["gameplay"],
    photo: "sedan",
    en: [
      "Each of 178 vehicles gets a trunk the size of its real-life counterpart.",
      "A van carries far more loot than a sports car, up to 25 bags. No car ends up with less room than before.",
    ],
    "pt-BR": [
      "Cada um de 178 veículos ganha um porta-malas do tamanho do carro equivalente na vida real.",
      "Uma van leva muito mais do que um esportivo, até 25 bolsas. Nenhum carro fica com menos espaço do que tinha.",
    ],
    es: [
      "Cada uno de 178 vehículos recibe un maletero del tamaño de su equivalente en la vida real.",
      "Una furgoneta lleva mucho más que un deportivo, hasta 25 bolsas. Ningún coche queda con menos espacio que antes.",
    ],
  },
  {
    slug: "car-slots",
    title: "Car Slots",
    repo: "Megavigore33/CarSlots",
    category: "vehicles",
    needs: ["vicehook"],
    photo: "garage",
    en: [
      "A hundred extra places to keep vehicles, without buying another garage.",
      "Save a car from the phone and ask for it later: it comes with the bags you left in the trunk. Jason and Lucia share the collection.",
    ],
    "pt-BR": [
      "Cem vagas a mais para guardar veículos, sem comprar outra garagem.",
      "Guarde o carro pelo celular e peça depois: ele volta com as bolsas que ficaram no porta-malas. Jason e Lucia dividem a coleção.",
    ],
    es: [
      "Cien plazas más para guardar vehículos, sin comprar otro garaje.",
      "Guarda el coche desde el móvil y pídelo después: vuelve con las bolsas que dejaste en el maletero. Jason y Lucia comparten la colección.",
    ],
  },
  {
    slug: "bike-stripper",
    title: "BikeStripper",
    repo: "admmurph/BikeStripper",
    category: "vehicles",
    photo: "trail",
    en: [
      "Adds two options to the bike shops: no mirrors and no plate.",
      "Small and to the point. The mechanic charges for the work, and you can change the price in a text file.",
    ],
    "pt-BR": [
      "Põe duas opções na oficina de motos: sem retrovisor e sem placa.",
      "Pequeno e direto. O mecânico cobra pelo serviço, e dá para mudar o preço em um arquivo de texto.",
    ],
    es: [
      "Añade dos opciones al taller de motos: sin espejos y sin matrícula.",
      "Pequeño y directo. El mecánico cobra por el trabajo, y puedes cambiar el precio en un archivo de texto.",
    ],
  },
  {
    slug: "vice-car-sleep",
    title: "Vice CarSleep",
    repo: "eeoonf/ViceCarSleep",
    category: "vehicles",
    needs: ["vicehook"],
    tags: ["gameplay"],
    photo: "causeway",
    en: [
      "Rest or sleep on the back seat of your own car.",
      "Stop, walk up to a rear door and choose. It works with your cars that have a back seat.",
    ],
    "pt-BR": [
      "Descanse ou durma no banco de trás do seu próprio carro.",
      "Pare, chegue perto da porta de trás e escolha. Funciona nos seus carros que têm banco traseiro.",
    ],
    es: [
      "Descansa o duerme en el asiento trasero de tu propio coche.",
      "Detente, acércate a una puerta trasera y elige. Funciona con tus coches que tienen asiento de atrás.",
    ],
  },
  {
    slug: "leonida-shiftworks",
    title: "Leonida ShiftWorks",
    repo: "CarbonatedSnot/Leonida-Shiftworks",
    category: "vehicles",
    needs: ["vicehook"],
    photo: "rust",
    en: [
      "Manual gearbox with a clutch that slips and a car that can stall.",
      "Works with controller or keyboard, and each vehicle has its own gears. For those who want to feel the road.",
    ],
    "pt-BR": [
      "Câmbio manual com embreagem que patina e carro que pode morrer.",
      "Funciona no controle ou no teclado, e cada veículo tem as suas marchas. Para quem quer sentir a estrada.",
    ],
    es: [
      "Cambio manual con embrague que patina y un coche que se puede calar.",
      "Funciona con mando o teclado, y cada vehículo tiene sus propias marchas. Para quien quiere sentir la carretera.",
    ],
  },
  {
    slug: "auto-indicators",
    title: "AutoIndicators",
    repo: "LoronsoDev/gta6-vise-mods",
    category: "vehicles",
    needs: ["vise"],
    tags: ["traffic", "lighting"],
    photo: "signs",
    en: [
      "Turn signals that follow the GPS, plus three other small mods for driving.",
      "The same page has a volume control on the radio wheel, brake lights that stay on at red lights and cars that crumple more. Install only what you want.",
    ],
    "pt-BR": [
      "Setas que seguem o GPS, e mais três mods pequenos para dirigir.",
      "A mesma página tem volume na roda do rádio, luz de freio que fica acesa no sinal vermelho e carros que amassam mais. Instale só o que quiser.",
    ],
    es: [
      "Intermitentes que siguen al GPS, y tres mods pequeños más para conducir.",
      "La misma página tiene volumen en la rueda de la radio, luces de freno que siguen encendidas en rojo y coches que se abollan más. Instala solo lo que quieras.",
    ],
  },
  {
    slug: "flash-to-pass",
    title: "Flash to Pass",
    repo: "NoseeMods/nosee-flash-to-pass",
    category: "vehicles",
    needs: ["either"],
    tags: ["traffic"],
    photo: "headlights",
    en: [
      "Flash your headlights and the slow car in front moves over. Usually.",
      "Some drivers don't like it, the police may answer and sports cars may take it as a challenge.",
    ],
    "pt-BR": [
      "Pisque o farol e o carro lento da frente sai do caminho. Quase sempre.",
      "Tem motorista que não gosta, a polícia pode responder e carro esportivo pode entender como desafio.",
    ],
    es: [
      "Haz luces y el coche lento de delante se aparta. Casi siempre.",
      "A algunos conductores no les gusta, la policía puede responder y los deportivos pueden tomarlo como un reto.",
    ],
  },
  {
    slug: "make-way",
    title: "Make Way",
    repo: "nilszh/make-way",
    category: "vehicles",
    needs: ["vise"],
    tags: ["traffic"],
    photo: "cable-bridge",
    en: [
      "With the siren on, traffic opens up for you.",
      "Cars ahead pull aside, those coming towards you slow down, and crossing traffic waits until you pass.",
    ],
    "pt-BR": [
      "Com a sirene ligada, o trânsito abre passagem.",
      "Os carros da frente encostam, os que vêm no sentido contrário reduzem, e quem ia cruzar espera você passar.",
    ],
    es: [
      "Con la sirena encendida, el tráfico te abre paso.",
      "Los coches de delante se apartan, los que vienen de frente frenan, y quienes iban a cruzar esperan a que pases.",
    ],
  },
  {
    slug: "noclip-fpv-drone",
    title: "Noclip FPV Drone",
    repo: "noclipfpv/noclip-fpv-drone",
    category: "vehicles",
    tags: ["photo"],
    photo: "crane",
    en: [
      "Fly an FPV drone anywhere in Leonida, with real flight software behind it.",
      "Works with a controller or with a real drone radio plugged into the PC. It can also take over the drone in the game's races.",
    ],
    "pt-BR": [
      "Pilote um drone FPV em qualquer lugar de Leonida, com programa de voo de verdade por trás.",
      "Funciona com controle ou com um rádio de drone de verdade ligado ao PC. Também assume o drone das corridas do jogo.",
    ],
    es: [
      "Pilota un dron FPV en cualquier lugar de Leonida, con software de vuelo real detrás.",
      "Funciona con mando o con una emisora de dron real conectada al PC. También puede tomar el dron de las carreras del juego.",
    ],
  },
];
