/* ============================================
   DECKS & KINGS - LÓGICA DEL JUEGO
   ============================================ */

// ============================================
// BASE DE DATOS: 20 REYES
// ============================================
const REYES = [
    {
        id: 1, nombre: "Rey Dedede", slots: 3,
        habilidad: "Empieza solo con 4 peones, pero estos pueden capturar de a dos casillas adelante de ellos aparte de los lados.",
        flavor: "El Gran martillo les llega a todos.",
        imagen: "assets/reyes/king-dedede-kirby.gif",
        fondo: "assets/fondos/6655101f79f08d62d8fd13957fbeaec9.jpg"
    },
    {
        id: 2, nombre: "Rey Pálido", slots: 2,
        habilidad: "Tienes un único peón y no puedes tener más, que tiene el mov set de la Reina aparte de poder capturar todo lo que lo rodea en un área 1x1 en vez de moverse. Si muere, revive una vez por partida.",
        flavor: "El peón es el recipiente perfecto.",
        imagen: "assets/reyes/998d67dbf5328a378b44289dbcdc61d9.jpg",
        fondo: "assets/fondos/d16662f860062e842d37904c43ab8b68.jpg"
    },
    {
        id: 3, nombre: "Celeste", slots: 2,
        habilidad: "Todos los peones pueden realizar un dash de dos casillas hacia adelante en lugar de capturar a los lados y pueden revivir una vez por partida. Reviven al fondo del tablero.",
        flavor: "Los corazones valientes son los capaces de vender cualquier desafío.",
        imagen: "assets/reyes/celeste-madeline.gif",
        fondo: "assets/fondos/addb133a8e2c3810209944669dd18748.jpg"
    },
    {
        id: 4, nombre: "Rey Cerdo", slots: 2,
        habilidad: "Si el rey cae en Jaque mate, invoca 4 peones que cubren el área del atacante.",
        flavor: "Los cerditos saben cómo defender a su rey.",
        imagen: "assets/reyes/bogos-binted-bogos.gif",
        fondo: "assets/fondos/ab193e7df55ee0daccfea273ccefea8b.jpg"
    },
    {
        id: 5, nombre: "SpringTrap", slots: 2,
        habilidad: "Empieza sin tener 5 peones, y cuando capturen una pieza tuya, la traerá de vuelta a la vida al final del tablero con 3 piezas incluyendo al rey.",
        flavor: "Yo siempre vuelvo.",
        imagen: "assets/reyes/springtrap-67-spring-trap.gif",
        fondo: "assets/fondos/7fb065764665189ba221c612b4df538b.jpg"
    },
    {
        id: 6, nombre: "Rey Enigma", slots: 3,
        habilidad: "Al inicio de la partida empieza con la Apertura Couler Enigmática ya armada.",
        flavor: "Vinimos a ganar cajetones.",
        imagen: "assets/reyes/8d136fe1ea874d20efedaec6f7543153.jpg",
        fondo: "assets/fondos/52bef41f21fe3676741e41dc8d6341d9.jpg"
    },
    {
        id: 7, nombre: "Rey Dado", slots: 2,
        habilidad: "Cuando se queda sin peones puede volver a traerlos a todos en su fila respectiva.",
        flavor: "Siempre tengo un truco bajo la manga.",
        imagen: "assets/reyes/stylish-barn-house.gif",
        fondo: "assets/reyes/cuphead.jpg"
    },
    {
        id: 8, nombre: "Throbbing King", slots: 1,
        habilidad: "Cuando se le hace jaque mate, empuja todas las piezas enemigas y aliadas al fondo del tablero. Ahora el rey puede moverse de a dos casillas a todas partes y puede sacrificar su movimiento por dejar un peón.",
        flavor: "El rey nunca muere, larga vida al rey.",
        imagen: "assets/reyes/d7fe408dd5323ab02df21f62e56b2015.jpg",
        fondo: "assets/fondos/mewgenics.jpg"
    },
    {
        id: 9, nombre: "Robert House", slots: 1,
        habilidad: "Puede realizar un movimiento extra en su turno cada 10 turnos.",
        flavor: "La Casa siempre gana, señor Howards.",
        imagen: "assets/reyes/robert_house.gif",
        fondo: "assets/fondos/robert_house.jpg"
    },
    {
        id: 10, nombre: "Rey Zombie", slots: 1,
        habilidad: "Puede convertir una pieza del tablero en alguna capturada 3 veces por partida.",
        flavor: "Si es un rey muerto, podría decirse que su reinado nunca acabó.",
        imagen: "assets/reyes/rey_zombie.jpg",
        fondo: "assets/fondos/plantas_vs_zombies.jpg"
    },
    {
        id: 11, nombre: "Asgore Dreemurr", slots: 2,
        habilidad: "Evita que las piezas que rodean el radio del Rey puedan ser capturadas. Ahora el rey puede realizar capturas como si fuera una torre.",
        flavor: "El rey de los monstruos, no quiere ser malo, solo no tendrá piedad.",
        imagen: "assets/reyes/asgore-undertale.gif",
        fondo: "assets/fondos/undertale.jpg"
    },
    {
        id: 12, nombre: "Rey Minos", slots: 1,
        habilidad: "Al momento de dejar en jaque al rey, este se mueve como torre y donde captura elimina las piezas allí en un radio 1x1.",
        flavor: "Thy end is now.",
        imagen: "assets/reyes/ultrakill-minos-prime.gif",
        fondo: "assets/fondos/ultrakill.jpg"
    },
    {
        id: 13, nombre: "Rey Slime", slots: 3,
        habilidad: "El rey, en lugar de su movimiento, se puede teletransportar a una casilla aleatoria.",
        flavor: "Espero nos deje su montura.",
        imagen: "assets/reyes/king-slime-terraria.gif",
        fondo: "assets/fondos/terraria.gif"
    },
    {
        id: 14, nombre: "Rey Bala", slots: 2,
        habilidad: "Inicias con solo 3 peones. Estos pueden comer como si fueran Torres.",
        flavor: "El rey Bala siempre viene preparado con armas, aunque no sea legal.",
        imagen: "assets/reyes/rey_bala.jpg",
        fondo: "assets/fondos/rey_bala.jpg"
    },
    {
        id: 15, nombre: "Rey BoB-Omb", slots: 1,
        habilidad: "Puede hacer que sus peones exploten en un radio de 1x1, matando todas las piezas aliadas y enemigas.",
        flavor: "El rey BoBomb está dispuesto a sacrificar todo, incluso sus súbditos.",
        imagen: "assets/reyes/king-bob-omb-king-bob-omb-fancam.gif",
        fondo: "assets/fondos/mario_64.jpg"
    },
    {
        id: 16, nombre: "Rey Boo", slots: 2,
        habilidad: "Puede levitar piezas amigas y ponerlas donde quiera cada 7 turnos.",
        flavor: "Si lo miras a los ojos será él, el que se asustará.",
        imagen: "assets/reyes/king-boo-mario.gif",
        fondo: "assets/fondos/rey_boo.jpg"
    },
    {
        id: 17, nombre: "King Knight", slots: 2,
        habilidad: "El rey puede llevarse a la pieza delante de él a 3 casillas y capturarlo al acabar el movimiento. El rey se mueve como torre.",
        flavor: "El rey nunca será vencido.",
        imagen: "assets/reyes/king-knight-shovel-knight.gif",
        fondo: "assets/fondos/shovel_knigth.gif"
    },
    {
        id: 18, nombre: "El Rey Muerto", slots: 2,
        habilidad: "Al momento de quedarse sin el 50% de tus piezas, invoca un peón el cual tiene el mov set de la Reina y puede evitar una captura directa.",
        flavor: "El rey se queda sentado y ve cómo su guerrero hace el resto.",
        imagen: "assets/reyes/dead-cells-the-hand-of-the-king-dead-cells.gif",
        fondo: "assets/fondos/dead_cells.jpg"
    },
    {
        id: 19, nombre: "Rey Azul", slots: 2,
        habilidad: "No puede ser capturado el rey a menos que sus dos Torres lo hayan sido.",
        flavor: "Primero debes tumbar ambas Torres.",
        imagen: "assets/reyes/rey_azul.gif",
        fondo: "assets/fondos/clash_royale.jpg"
    },
    {
        id: 20, nombre: "El Rey", slots: 3,
        habilidad: "El clásico rey de ajedrez. No tiene ningún cambio si deseas jugar así, pero tienes 3 slots de poderes y empiezas ya con uno en mano para la primera ronda.",
        flavor: "Porque siempre es mejor viejo conocido que nuevo por conocer.",
        imagen: "assets/reyes/el_rey.jpg",
        fondo: "assets/fondos/el_rey.jpg"
    }
];

// ============================================
// BASE DE DATOS: 63 CARTAS DEL MAZO
// ============================================
const MAZO_PODERES = [
    // --- Power Ups Originales ---
    { id: 1, nombre: "La Fresa", origen: "Celeste", efecto: "Al momento de jugar algún peón puede moverse dos veces: la primera de a una casilla y la segunda en diagonal.", tipo: "Pasiva", usos: null, usosMax: null, flavor: "Esta Fresa está muy congelada y se ve muy fresca, las alas son algo natural de donde proviene.", imagen: "assets/cartas/Imagenes/e0f.jfif", fondo: "assets/cartas/fondos/bdc3ffdca2d09d4c0b3703bd41414f2c.jpg" },
    { id: 2, nombre: "Botón de pánico", origen: "Brawl Stars", efecto: "Si tu rey se encuentra en posición de jaque mate, invoca 4 peones que lo rodean en las direcciones de las amenazas. Estos peones se quedan el resto de la partida.", tipo: "Pasiva", usos: null, usosMax: null, flavor: "Aaaa, gadged, gadged.", imagen: "assets/cartas/Imagenes/rio_gadget.png", fondo: "assets/cartas/fondos/gadget_rico.jpg" },
    { id: 3, nombre: "La Pizza del pequeño cesar", origen: "Vida Real", efecto: "Cada 7 turnos invoca un peón muerto en la línea donde estaba. Si no hay peones muertos es inutilizable.", tipo: "Pasiva", usos: null, usosMax: null, flavor: "Cuenta la leyenda que las pizzas del pequeño cesar son las mejores.", imagen: "assets/cartas/Imagenes/little_cessar.jpeg", fondo: "assets/cartas/fondos/pequeño_cesar.jfif" },
    { id: 4, nombre: "Change Time", origen: "Mario Party", efecto: "Ahora puedes mover piezas en casillas ocupadas por piezas aliadas y estas se intercambiarán de lugar al chocar.", tipo: "Pasiva", usos: null, usosMax: null, flavor: "No tengo idea de cómo llegué acá.", imagen: "assets/cartas/Imagenes/change_time.jpg", fondo: "assets/cartas/fondos/mario_party.jpg" },
    { id: 5, nombre: "Star Man", origen: "Comics", efecto: "Los peones sin excepción alguna cambiarán de lugar con cualquier otra pieza de valor que esté por ser comida. Si no hay peones se usarán torres, alfiles, caballos y por último la reina.", tipo: "Pasiva", usos: null, usosMax: null, flavor: "Siempre cuidando a los que no se pueden proteger solos.", imagen: "assets/cartas/Imagenes/star_man.jfif", fondo: "assets/cartas/fondos/star_man.jpg" },
    { id: 6, nombre: "Tótem de inmortalidad", origen: "Minecraft", efecto: "Cada 15 turnos puedes revivir una pieza que está muerta y traerla en la casilla de la esquina de tu campo.", tipo: "Pasiva", usos: null, usosMax: null, flavor: "Por poco muero en Hardcore.", imagen: "assets/cartas/Imagenes/totem.gif", fondo: "assets/cartas/fondos/minecraft.jpg" },
    { id: 7, nombre: "Aldea pacífica", origen: "Minecraft", efecto: "En el rectángulo central de 4x2 casillas, si una pieza es comida en esa área se eliminará automáticamente la pieza responsable.", tipo: "Pasiva", usos: null, usosMax: null, flavor: "Al Golem no le gusta que trates mal a los demás.", imagen: "assets/cartas/Imagenes/aldea_minecraft.jpg", fondo: "assets/cartas/fondos/minecraft.jpg" },
    { id: 8, nombre: "Gravedad 0", origen: "Mewgenics", efecto: "Los peones ahora se mueven de a dos casillas y comen de a dos casillas diagonales.", tipo: "Pasiva", usos: null, usosMax: null, flavor: "Fly me to the Moon.", imagen: "assets/cartas/Imagenes/luna.webp", fondo: "assets/cartas/fondos/luna.jpg" },
    { id: 9, nombre: "Clonación", origen: "I Not a Human", efecto: "Si el peón logra comer una pieza que tienes muerta, este se vuelve esa pieza.", tipo: "Pasiva", usos: null, usosMax: null, flavor: "Siempre fue un Alma por otra.", imagen: "assets/cartas/Imagenes/clonacion.jfif", fondo: "assets/cartas/fondos/clonacion.jpg" },
    { id: 10, nombre: "El ying y el yang", origen: "Vida Real", efecto: "Los recorridos de las piezas ahora comen cualquier pieza sea amiga o enemiga.", tipo: "Pasiva", usos: null, usosMax: null, flavor: "Macuba idiota, ¿a quién crees que le disparas?", imagen: "assets/cartas/Imagenes/ying_yang.jpg", fondo: "assets/cartas/fondos/ying_yang.jpg" },
    { id: 11, nombre: "Los TerraSpark", origen: "Terraria", efecto: "Ahora el rey y la Reina pueden realizar una acción extra cada uno al usarlos. Solo se activa si capturaron como mínimo la mitad de tus piezas.", tipo: "Pasiva", usos: null, usosMax: null, flavor: "Los zapatos de cierto viajero dejó atrás, te sientes ágil de solo verlos.", imagen: "assets/cartas/Imagenes/terra.jpg", fondo: "assets/cartas/fondos/terra.jpg" },
    { id: 12, nombre: "La Pala", origen: "Plants vs Zombies", efecto: "Puedes eliminar una pieza tuya por turno y al momento de haber quitado 3 puedes reclamar cualquier pieza que quieras en la casilla que quieras.", tipo: "Pasiva", usos: null, usosMax: null, flavor: "Aún posee algo de tierra, creo que perteneció a un jardinero.", imagen: "assets/cartas/Imagenes/la_pala.webp", fondo: "assets/cartas/fondos/plants.jpg" },
    { id: 13, nombre: "La Skaliburg", origen: "Vida Real", efecto: "El rey ahora puede comer en un radio de 3x2 casillas delante de él después de realizar la opción de movimiento y se queda en la posición donde comió la ficha.", tipo: "Pasiva", usos: null, usosMax: null, flavor: "La legendaria espada del rey Arturo con un poder inimaginable que solo una persona pura de corazón puede blandir.", imagen: "assets/cartas/Imagenes/skaliburg.jpg", fondo: "assets/cartas/fondos/skaliburg.jpg" },
    { id: 14, nombre: "Nutriente", origen: "Plantas vs Zombies", efecto: "Un solo uso. Al usarla, la pieza que moviste puede realizar un movimiento extra después del normal.", tipo: "Activa", usos: 1, usosMax: 1, flavor: "Desata el potencial de tus piezas.", imagen: "assets/cartas/Imagenes/nutriente.webp", fondo: "assets/cartas/fondos/nutriente.jpg" },
    { id: 15, nombre: "Caparazón azul", origen: "Mario Kart", efecto: "Si estás en desventaja por 4 piezas o más, elimina una pieza de valor para el rival empezando por la reina y descendiendo.", tipo: "Pasiva", usos: null, usosMax: null, flavor: "La amistad y la ventaja son cosas muy distintas.", imagen: "assets/cartas/Imagenes/caparazon_azul.jpg", fondo: "assets/cartas/fondos/caparazon_azul.jpg" },
    { id: 16, nombre: "Tubería", origen: "Mario Bros", efecto: "Te deja en una casilla totalmente aleatoria a la pieza seleccionada. Se puede usar 3 veces.", tipo: "Activa", usos: 3, usosMax: 3, flavor: "De este lugar provienen grandes héroes.", imagen: "assets/cartas/Imagenes/tuberia.jpg", fondo: "assets/cartas/fondos/tuberia.jpg" },
    { id: 17, nombre: "Necronomicon", origen: "LoveCraft", efecto: "Instakillea una pieza de una casilla aleatoria seleccionada al azar, sea aliada o enemiga.", tipo: "Activa", usos: 5, usosMax: 5, flavor: "Los poderes del libro son demasiado para un rey.", imagen: "assets/cartas/Imagenes/necrono.jpg", fondo: "assets/cartas/fondos/necronomi.png" },
    { id: 18, nombre: "Escudo de cruz ansata", origen: "Terraria", efecto: "Se puede usar tres veces y evita que cualquier pieza pueda ser comida al usarla.", tipo: "Activa", usos: 3, usosMax: 3, flavor: "El escudo que lo cubre todo, incluso la muerte.", imagen: "assets/cartas/Imagenes/escudo.jfif", fondo: "assets/cartas/fondos/escudo.jpg" },
    { id: 19, nombre: "Hipnosis", origen: "Pokemon", efecto: "Controlas una pieza aliada por este turno y puede matar a su equipo. 2 usos.", tipo: "Activa", usos: 2, usosMax: 2, flavor: "¿Puedes salir de mi mente?", imagen: "assets/cartas/Imagenes/hypno.jpg", fondo: "assets/cartas/fondos/ipno.png" },
    { id: 20, nombre: "Nuka Cola Quantum", origen: "Fallout", efecto: "La pieza que elijas podrá tener el mov set de la pieza que tú quieras.", tipo: "Activa", usos: 1, usosMax: 1, flavor: "Traída directamente del refugio 111.", imagen: "assets/cartas/Imagenes/nukacola.jpg", fondo: "assets/cartas/fondos/nukacola.jpg" },
    { id: 21, nombre: "Guantes de Box", origen: "Little Mac", efecto: "La pieza seleccionada podrá matar una pieza que se encuentre en un radio de 1x1. 3 usos.", tipo: "Activa", usos: 3, usosMax: 3, flavor: "Lo hiciste bien muchacho, no sé qué más decirte.", imagen: "assets/cartas/Imagenes/box.jpg", fondo: "assets/cartas/fondos/box.jpg" },
    { id: 22, nombre: "Gorro volador", origen: "Super Mario 64", efecto: "La pieza seleccionada tendrá 3 turnos volando. No podrá ser capturada ni podrá capturar nada.", tipo: "Pasiva", usos: null, usosMax: null, flavor: "Me encanta esa música.", imagen: "assets/cartas/Imagenes/mario642.webp", fondo: "assets/cartas/fondos/mario64.jpg" },
    { id: 23, nombre: "Escudo", origen: "Steven Universe", efecto: "Resiste 3 capturas para evitar que la pieza sea capturada, luego se rompe.", tipo: "Activa", usos: 3, usosMax: 3, flavor: "En el momento exacto sal a defender a tus seres queridos", imagen: "assets/cartas/Imagenes/steven.jpg", fondo: "assets/cartas/fondos/steven.jpg" },

    // --- Cartas de Videojuegos ---
    { id: 24, nombre: "Jarrón de las Sombras", origen: "The Binding of Isaac", efecto: "Cada vez que una pieza (aliada o enemiga) es capturada, ambos robarán una carta y deberán desechar una si no tienen espacio.", tipo: "Pasiva", usos: null, usosMax: null, flavor: "Lleno de lágrimas y recuerdos... pero útil en la desesperación.", imagen: "assets/cartas/Imagenes/jarron.webp", fondo: "assets/cartas/fondos/jarron.jpg" },
    { id: 25, nombre: "Máscara de Majora", origen: "Zelda: Majora's Mask", efecto: "Tienes un contador de 3 turnos. Al tercer turno, destruyes el 50% de las piezas del rival al azar, pero pierdes 2 slots de tu mesa el resto de la partida.", tipo: "Activa", usos: 1, usosMax: 1, flavor: "El tiempo corre, pequeño.", imagen: "assets/cartas/Imagenes/majoramask.webp", fondo: "assets/cartas/fondos/majoramask.jpg" },
    { id: 26, nombre: "Caja Musical", origen: "FNAF", efecto: "Si el rival no usa al menos una habilidad por 3 turnos, una pieza aleatoria enemiga se autodestruye por la visita de Marionette.", tipo: "Pasiva", usos: null, usosMax: null, flavor: "Sigue dándole cuerda... por lo que más quieras, no dejes que pare.", imagen: "assets/cartas/Imagenes/pupet.jpg", fondo: "assets/cartas/fondos/pupet.jpg" },
    { id: 27, nombre: "Reloj de Bolsillo", origen: "Don't Starve", efecto: "Al equiparlo, puedes 'rebobinar' la partida 1 turno atrás (se devuelven las piezas movidas o capturadas en el turno anterior).", tipo: "Activa", usos: 1, usosMax: 1, flavor: "Incluso en la oscuridad más profunda, el tiempo es tu mejor aliado.", imagen: "assets/cartas/Imagenes/reloj.webp", fondo: "assets/cartas/fondos/reloj.jpg" },
    { id: 28, nombre: "Determinación", origen: "Undertale", efecto: "Si tu Rey va a sufrir Jaque Mate o captura directa, revive inmediatamente con invulnerabilidad por 1 turno entero.", tipo: "Activa", usos: 1, usosMax: 1, flavor: "Te llena de determinación saber que esta no es tu última oportunidad.", imagen: "assets/cartas/Imagenes/determinacion.gif", fondo: "assets/cartas/fondos/undertale.jpg" },
    { id: 29, nombre: "Luz Sagrada", origen: "Hollow Knight", efecto: "El rival deberá decir qué activa planea usar siempre que la vaya a usar obligatoriamente.", tipo: "Pasiva", usos: null, usosMax: null, flavor: "Maldición del Destello: no hay sombras donde ocultarse.", imagen: "assets/cartas/Imagenes/linterna.jpg", fondo: "assets/cartas/fondos/linterna.jpg" },
    { id: 30, nombre: "Lanzaguisantes", origen: "Plants vs. Zombies", efecto: "Tus peones disparan a distancia. Al final de tu turno, elimina automáticamente a cualquier pieza enemiga que esté exactamente a 2 casillas en línea recta frente a un peón.", tipo: "Pasiva", usos: null, usosMax: null, flavor: "¡tururu tur turururur!", imagen: "assets/cartas/Imagenes/lanzag.gif", fondo: "assets/cartas/fondos/lanzag.jpg" },
    { id: 31, nombre: "Pluma Celeste", origen: "Celeste", efecto: "Las piezas tienen uno de alcance más en las formas de capturar a las piezas del rival.", tipo: "Pasiva", usos: null, usosMax: null, flavor: "Siente la brisa, respira profundo y mantén la pluma flotando.", imagen: "assets/cartas/Imagenes/pluma.webp", fondo: "assets/cartas/fondos/bdc3ffdca2d09d4c0b3703bd41414f2c.jpg" },
    { id: 32, nombre: "Super Champiñón", origen: "Super Mario", efecto: "Una de tus piezas se vuelve 'Gigante' y en este estado requerirá ser capturada 3 veces para poder ser eliminada.", tipo: "Activa", usos: 1, usosMax: 1, flavor: "¡Siente el poder de los champiñones!", imagen: "assets/cartas/Imagenes/mega.jpg", fondo: "assets/cartas/fondos/mega.jpg" },
    { id: 33, nombre: "Tótem de la Lluvia", origen: "Stardew Valley", efecto: "Inunda el tablero. Todas las piezas del mapa solo pueden moverse 1 casilla por turno durante los próximos 3 turnos.", tipo: "Activa", usos: 1, usosMax: 1, flavor: "Los espíritus de la granja están felices hoy.", imagen: "assets/cartas/Imagenes/lluvia.webp", fondo: "assets/cartas/fondos/lluvia.jpg" },
    { id: 34, nombre: "Spring", origen: "Sonic", efecto: "Colocas un muelle en una casilla aleatoria. La pieza que lo pise sale disparada al extremo opuesto del tablero.", tipo: "Activa", usos: 5, usosMax: 5, flavor: "¡Boing! Terminaste donde empezaste wowl.", imagen: "assets/cartas/Imagenes/spring.jpg", fondo: "assets/cartas/fondos/spring.jpg" },
    { id: 35, nombre: "TNT", origen: "Crash Bandicoot", efecto: "Sacrificas 1 carta de slot. En 2 turnos explota y destruye todas las piezas en un área de 3x3 casillas en el centro del mapa.", tipo: "Activa", usos: 1, usosMax: 1, flavor: "Traido directamente de la isla N-Sanity", imagen: "assets/cartas/Imagenes/crash.webp", fondo: "assets/cartas/fondos/crash.jpg" },
    { id: 36, nombre: "Pokéball Maestra", origen: "Pokémon", efecto: "Captura directamente cualquier pieza enemiga del tablero (excepto el Rey) y la añade a tu lado como aliada.", tipo: "Activa", usos: 1, usosMax: 1, flavor: "¡Te elijo a ti! Garantía de captura del 101% excepto con misigno.", imagen: "assets/cartas/Imagenes/master_BALL.gif", fondo: "assets/cartas/fondos/master_BALL.jpg" },
    { id: 37, nombre: "Estrella de Invencibilidad", origen: "Mario Kart / Super Mario", efecto: "Tu Rey se vuelve completamente invulnerable a capturas, jaques o efectos de cartas durante 2 turnos completos.", tipo: "Activa", usos: 1, usosMax: 1, flavor: "¡Tan tan tan-ran tan tan! Lástima que no sea eterno.", imagen: "assets/cartas/Imagenes/ESTRELLA.gif", fondo: "assets/cartas/fondos/Estrella.jpg" },
    { id: 38, nombre: "D6 de Isaac", origen: "The Binding of Isaac", efecto: "Equipable a tu Pieza Favorita. Cada vez que capture una pieza, puedes transformar otra pieza enemiga aleatoria en un simple Peón excepto el rey.", tipo: "Activa", usos: 2, usosMax: 2, flavor: "Cambia tu destino con una sola tirada de dados.", imagen: "assets/cartas/Imagenes/D6.png", fondo: "assets/cartas/fondos/D6.jpg" },
    { id: 39, nombre: "Cuchillo de Mamá", origen: "The Binding of Isaac", efecto: "Equipable a una pieza. Ahora cada que alguna pieza enemiga intente acabar el recorrido en alguna casilla cruz de esta pieza esta es capturada.", tipo: "Pasiva", usos: null, usosMax: null, flavor: "Sientes la presencia de tu madre muy cerca...", imagen: "assets/cartas/Imagenes/cuchillo.webp", fondo: "assets/cartas/fondos/cuchillo.png" },
    { id: 40, nombre: "Aguijón Puro", origen: "Hollow Knight", efecto: "Equipable a una Torre o Alfil. La pieza ahora atraviesa a la primera pieza enemiga que capture y continúa su camino en la misma dirección.", tipo: "Pasiva", usos: null, usosMax: null, flavor: "Afilado a la perfección por el Forjaguijones.", imagen: "assets/cartas/Imagenes/aguijon.png", fondo: "assets/cartas/fondos/aguijon.jpg" },
    { id: 41, nombre: "Máscara de Freddy", origen: "FNAF", efecto: "Equipable a tu Rey. Si alguien le hace jaque al rey, esta pieza es eliminada.", tipo: "Activa", usos: 2, usosMax: 2, flavor: "Cinco noches no fueron suficientes para prepararte.", imagen: "assets/cartas/Imagenes/mascara.gif", fondo: "assets/cartas/fondos/mascara.jpg" },
    { id: 42, nombre: "Lanza de Undyne", origen: "Undertale", efecto: "Equipable a Caballos. Ahora puede atacar a distancia a 2 casillas en diagonal y de frente sin necesidad de moverse a esa posición.", tipo: "Activa", usos: 3, usosMax: 3, flavor: "¡NGAHHH! ¡La verdadera justicia nunca se rinde!", imagen: "assets/cartas/Imagenes/lanza.webp", fondo: "assets/cartas/fondos/lanza.jpg" },
    { id: 43, nombre: "El Impostor", origen: "Among Us", efecto: "Equipable a cualquier pieza. Se 'camufla' como pieza enemiga. El rival no puede capturarlo hasta que este realice su primera captura.", tipo: "Pasiva", usos: null, usosMax: null, flavor: "Hay un infiltrado entre nosotros...", imagen: "assets/cartas/Imagenes/impostor.gif", fondo: "assets/cartas/fondos/impostor.jpg" },
    { id: 44, nombre: "Flor de Fuego", origen: "Super Mario", efecto: "Equipable a cualquier pieza. Puede lanzar una bola de fuego en línea recta para eliminar a un peón enemigo a distancia.", tipo: "Activa", usos: 2, usosMax: 2, flavor: "¡Para tu sorpresa es el power up más devil.", imagen: "assets/cartas/Imagenes/flor.jpg", fondo: "assets/cartas/fondos/flor.jpg" },
    { id: 45, nombre: "Espada Maestra", origen: "Zelda", efecto: "Equipable a tu Rey. Si tu Rey tiene toda su 'vida' (ninguna pieza aliada capturada aún), puede disparar un rayo sagrado que elimina piezas en línea recta. No deben haber piezas aliadas en el recorrido.", tipo: "Pasiva", usos: null, usosMax: null, flavor: "La espada que repele la oscuridad.", imagen: "assets/cartas/Imagenes/Master.gif", fondo: "assets/cartas/fondos/master.jpg" },
    { id: 46, nombre: "Badeline", origen: "Celeste", efecto: "Equipable a tu Reina. Le permite realizar hasta 2 'Dash' (movimientos seguidos) en un mismo turno, pero no puede capturar en el segundo Dash.", tipo: "Pasiva", usos: null, usosMax: null, flavor: "Escalar la montaña te hizo amigo de tu peor enemigo.", imagen: "assets/cartas/Imagenes/bad.gif", fondo: "assets/cartas/fondos/bad.jpg" },
    { id: 47, nombre: "Bate de Jamón", origen: "Don't Starve", efecto: "Equipable a una pieza. Gana +2 de rango de movimiento, pero se 'pudre' y la pieza se muere sola después de 4 turnos.", tipo: "Pasiva", usos: null, usosMax: null, flavor: "Deliciosa y peligrosa, pero no durará para siempre.", imagen: "assets/cartas/Imagenes/starve.webp", fondo: "assets/cartas/fondos/starve.jpg" },
    { id: 48, nombre: "Gancho de escorpio", origen: "", efecto: "Equipable a un Alfil. Puede arrastrar a una pieza enemiga lejana hacia él en lugar de el movimiento y en su ruta normal.", tipo: "Activa", usos: 2, usosMax: 2, flavor: "Ven hacia acá, tío (viva España)!", imagen: "assets/cartas/Imagenes/scorpion.webp", fondo: "assets/cartas/fondos/scorpio.jpg" },
    { id: 49, nombre: "Pistola Portal", origen: "Portal", efecto: "Equipable a un Caballo. Te permite teletransportar a esta pieza a cualquier casilla de borde del tablero instantáneamente.", tipo: "Activa", usos: 2, usosMax: 2, flavor: "La ciencia no pide permiso para romper la física.", imagen: "assets/cartas/Imagenes/portal.jpg", fondo: "assets/cartas/fondos/portal.jpg" },
    { id: 50, nombre: "Máscara Aku Aku", origen: "Crash Bandicoot", efecto: "Equipable a tu Pieza Favorita. Le otorga 2 escudos flotantes que absorben los primeros 2 ataques o efectos destructivos.", tipo: "Pasiva", usos: null, usosMax: null, flavor: "¡OOBOGA! Protección ante toda muerte, excepto caídas.", imagen: "assets/cartas/Imagenes/aku.gif", fondo: "assets/cartas/fondos/akus.jpg" },
    { id: 51, nombre: "Traje de Varia", origen: "Metroid", efecto: "Equipable a cualquier pieza. Vuelve a la pieza inmune a cualquier efecto adverso que no sea una captura limpia.", tipo: "Pasiva", usos: null, usosMax: null, flavor: "Ni los alienígenas pueden con esta armadura.", imagen: "assets/cartas/Imagenes/varia.jpg", fondo: "assets/cartas/fondos/varia.jpg" },
    { id: 52, nombre: "Sin energía FNAF", origen: "FNAF", efecto: "Desordena aleatoriamente la posición de 4 piezas enemigas en el tablero.", tipo: "Activa", usos: 1, usosMax: 1, flavor: "Normalmente suele estar un oso en este lugar.", imagen: "assets/cartas/Imagenes/freddy.gif", fondo: "assets/cartas/fondos/freddy.jpg" },
    { id: 53, nombre: "Brimstone", origen: "The Binding of Isaac", efecto: "Lanza un láser de sangre masivo en una fila completa del tablero. Destruye a TODAS las piezas (amigas o enemigas) en esa fila que no sean el rey.", tipo: "Activa", usos: 1, usosMax: 1, flavor: "Un tier 4 de manual.", imagen: "assets/cartas/Imagenes/brim.jpg", fondo: "assets/cartas/fondos/brim.jpg" },
    { id: 54, nombre: "Ataque de las Sombras", origen: "Persona 5", efecto: "Permite a todas tus piezas vivas avanzar 1 casilla hacia adelante al mismo tiempo en un solo turno.", tipo: "Activa", usos: 1, usosMax: 1, flavor: "¡All-Out Attack!", imagen: "assets/cartas/Imagenes/persona.gif", fondo: "assets/cartas/fondos/persona.jpg" },
    { id: 55, nombre: "Poción de Curación", origen: "Minecraft", efecto: "Revive instantáneamente a un Caballo o Alfil caído y lo coloca en tu fila inicial.", tipo: "Activa", usos: 1, usosMax: 1, flavor: "Todavía no es el final.", imagen: "assets/cartas/Imagenes/curacion.webp", fondo: "assets/cartas/fondos/curacion.jpg" },
    { id: 56, nombre: "Ocarina del Tiempo", origen: "Zelda: Ocarina of Time", efecto: "Salta el turno del rival. Vuelves a jugar inmediatamente otro turno consecutivo.", tipo: "Activa", usos: 1, usosMax: 1, flavor: "A, abajo, arriba, A, abajo, arriba... la melodía del tiempo.", imagen: "assets/cartas/Imagenes/ocarina.gif", fondo: "assets/cartas/fondos/ocarina.jpg" },
    { id: 57, nombre: "Peta-Seta", origen: "Plants vs. Zombies", efecto: "Cae del cielo y destruye 3x3 casillas elegida y tanto piezas aliadas como enemigas, dejando un cráter inutilizable por el resto de la partida.", tipo: "Activa", usos: 1, usosMax: 1, flavor: "Tienes suerte de tenerme de tu lado.", imagen: "assets/cartas/Imagenes/seta.gif", fondo: "assets/cartas/fondos/seta.jpg" },
    { id: 58, nombre: "Bloque TNT", origen: "Bad piggies", efecto: "Explota una casilla y las casillas de esta en cruz, aleatoriamente destruyendo lo que hay en estas, menos el rey.", tipo: "Activa", usos: 3, usosMax: 3, flavor: "Tnt, tnt... ¡corre antes de que sea tarde!", imagen: "assets/cartas/Imagenes/piggies.jpg", fondo: "assets/cartas/fondos/piggies.jpg" },
    { id: 59, nombre: "Sans' Gaster Blaster", origen: "Undertale", efecto: "Elige una diagonal. Dispara un cañón de calavera que elimina a la primera pieza enemiga menos el rey que encuentre en ese camino y ignora piezas aliadas.", tipo: "Activa", usos: 2, usosMax: 2, flavor: "¿Realmente es un mal tiempo?", imagen: "assets/cartas/Imagenes/sans.gif", fondo: "assets/cartas/fondos/sans.jpg" },
    { id: 60, nombre: "Martillo de Smash", origen: "Super Smash Bros", efecto: "Un peón se mueve 4 casillas matando lo que se le cruce en el camino excepto el rey.", tipo: "Activa", usos: 1, usosMax: 1, flavor: "¡Sigue haciendo instakill desde la 64!", imagen: "assets/cartas/Imagenes/hammer.jpg", fondo: "assets/cartas/fondos/smash.jpg" },
    { id: 61, nombre: "Espada de Diamante Encantada", origen: "Minecraft", efecto: "Otorga 'Afilado V' a una pieza. En su próxima captura, destruye también a la pieza enemiga más cercana al objetivo.", tipo: "Activa", usos: 2, usosMax: 2, flavor: "Brilla con encantamientos morados de máximo nivel.", imagen: "assets/cartas/Imagenes/diamond.gif", fondo: "assets/cartas/fondos/diamond.jpg" },
    { id: 62, nombre: "Sombrero Mágico", origen: "A Hat in Time", efecto: "Intercambia la posición de dos piezas enemigas entre sí para arruinarle la estrategia al rival.", tipo: "Activa", usos: 3, usosMax: 3, flavor: "¡Un truco de magia rápido para confundir al público!", imagen: "assets/cartas/Imagenes/hat.gif", fondo: "assets/cartas/fondos/hat.jpg" },
    { id: 63, nombre: "Super Ex", origen: "Cuphead", efecto: "Por cada 2 piezas enemigas capturadas lanza un disparo ex que acaba con la pieza que está delante excepto por el rey.", tipo: "Pasiva", usos: null, usosMax: null, flavor: "¡Y si ves algo rosado no dudes en hacerle parry!", imagen: "assets/cartas/Imagenes/super.gif", fondo: "assets/cartas/fondos/super.jpg" }
];

// ============================================
// ESTADO DEL JUEGO
// ============================================
const estado = {
    reySeleccionado: null,
    slots: [],
    turnoActual: 1,
    cartaRobada: null,
    estadisticas: {
        cartasRobadas: 0,
        poderesUsados: 0,
        cartasDescartadas: 0
    }
};

// ============================================
// NAVEGACIÓN ENTRE PANTALLAS
// ============================================
function mostrarPantalla(idPantalla) {
    document.querySelectorAll('.pantalla').forEach(p => p.classList.remove('activa'));
    document.getElementById(idPantalla).classList.add('activa');
    window.scrollTo(0, 0);
}

// ============================================
// PANTALLA 2: SELECCIÓN DE REY
// ============================================
function renderizarReyes(filtro = 'todos') {
    const grid = document.getElementById('grid-reyes');
    grid.innerHTML = '';

    const reyesFiltrados = filtro === 'todos' 
        ? REYES 
        : REYES.filter(r => r.slots === parseInt(filtro));

    reyesFiltrados.forEach(rey => {
        const card = document.createElement('div');
        card.className = 'rey-card';
        card.innerHTML = `
            <div class="rey-card-header">
                <span class="rey-slots-badge">${rey.slots} Slot${rey.slots > 1 ? 's' : ''}</span>
                <img src="${rey.imagen}" alt="${rey.nombre}" class="rey-card-img" onerror="this.style.display='none'; this.nextElementSibling.style.display='flex';">
                <div class="rey-img-placeholder" style="display:none;">👑</div>
            </div>
            <div class="rey-card-body">
                <h3 class="rey-nombre">${rey.nombre}</h3>
                <p class="rey-habilidad">${rey.habilidad}</p>
                <p class="rey-flavor">${rey.flavor}</p>
                <button class="btn-elegir-rey" data-id="${rey.id}">Elegir Rey</button>
            </div>
        `;
        grid.appendChild(card);
    });

    document.querySelectorAll('.btn-elegir-rey').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const reyId = parseInt(e.target.dataset.id);
            seleccionarRey(reyId);
        });
    });
}

// ============================================
// SELECCIONAR REY + FONDO PERSONALIZADO
// ============================================
function seleccionarRey(reyId) {
    const rey = REYES.find(r => r.id === reyId);
    if (!rey) return;

    estado.reySeleccionado = rey;
    estado.slots = new Array(rey.slots).fill(null);
    estado.turnoActual = 1;
    estado.estadisticas = { cartasRobadas: 0, poderesUsados: 0, cartasDescartadas: 0 };

    // Fondo personalizado de la mesa
    const bgOverlay = document.querySelector('.mesa-bg-overlay');
    if (bgOverlay) {
        bgOverlay.style.backgroundImage = `url('${rey.fondo}')`;
    }

    // Header mini
    document.getElementById('info-rey-img').src = rey.imagen;
document.getElementById('info-rey-img').onerror = function() { 
    this.style.display = 'none'; 
    this.parentNode.querySelector('.info-rey-placeholder').style.display = 'flex';
};
document.getElementById('info-rey-img').onload = function() { 
    this.style.display = 'block'; 
    this.parentNode.querySelector('.info-rey-placeholder').style.display = 'none';
};
    // Turno
    document.getElementById('turno-numero').textContent = '1';

    // Panel info
    document.getElementById('info-rey-nombre').textContent = rey.nombre;
    document.getElementById('info-rey-habilidad').textContent = rey.habilidad;
    document.getElementById('info-rey-flavor').textContent = rey.flavor;
    document.getElementById('info-rey-img').src = rey.imagen;
    document.getElementById('info-rey-img').onerror = function() { this.style.display = 'none'; };
    document.getElementById('info-rey-img').onload = function() { this.style.display = 'block'; };

    // Limpiar log y casilla
    document.getElementById('log-container').innerHTML = '<p class="log-vacio">La partida comienza...</p>';
    document.getElementById('casilla-resultado').textContent = '--';

    actualizarEstadisticas();
    renderizarSlots();
    mostrarPantalla('pantalla-mesa');
}

// ============================================
// PANTALLA 3: SLOTS - MINI CARTA POKÉMON
// ============================================
function renderizarSlots() {
    const container = document.getElementById('slots-container');
    const counter = document.getElementById('slots-disponibles');
    const btnRobar = document.getElementById('btn-robar-carta');
    container.innerHTML = '';

    const slotsLibres = estado.slots.filter(s => s === null).length;
    const totalSlots = estado.slots.length;

    counter.textContent = `${slotsLibres}/${totalSlots} libres`;
    btnRobar.disabled = slotsLibres === 0;

    estado.slots.forEach((carta, index) => {
        const slotDiv = document.createElement('div');
        slotDiv.className = `slot ${carta ? 'ocupado' : 'vacio'}`;

        if (!carta) {
            slotDiv.innerHTML = `
                <span class="slot-icon">📭</span>
                <span class="slot-label">Slot Vacío</span>
            `;
        } else {
            // Fondo personalizable por carta (si no tiene, usa el default azul)
            const fondoCarta = carta.fondo || '';
            const usosTexto = carta.usos !== null ? `⚡ ${carta.usos}/${carta.usosMax}` : '♾️ Infinito';
            const origenHtml = carta.origen ? `<span class="slot-pk-origen">🎮 ${carta.origen}</span>` : '';
            const btnUsar = carta.tipo === 'Activa' && carta.usos !== null
                ? `<button class="btn-usar" data-index="${index}">Usar Poder</button>`
                : '';

                        slotDiv.innerHTML = `
                <div class="slot-pk-card" style="${fondoCarta ? `background: url('${fondoCarta}') center/cover no-repeat;` : ''}">
                    <div class="slot-pk-header">
                        <span class="slot-pk-nombre">${carta.nombre}</span>
                        <span class="slot-pk-tipo ${carta.tipo.toLowerCase()}">${carta.tipo}</span>
                    </div>
                    <div class="slot-pk-imagen-box">
                        <div class="slot-pk-imagen-bg"></div>
                        <img src="${carta.imagen}" alt="${carta.nombre}" class="slot-pk-img" onerror="this.style.display='none'; this.nextElementSibling.style.display='flex';">
                        <div class="slot-pk-img-placeholder" style="display:none;">🃏</div>
                        ${origenHtml}
                    </div>
                    <div class="slot-pk-info-bar">
                        <span class="slot-pk-usos">${usosTexto}</span>
                        <span class="slot-pk-rareza">★ ★ ★</span>
                    </div>
                    <div class="slot-pk-efecto-box">
                        <p class="slot-pk-efecto">${carta.efecto}</p>
                    </div>
                    <div class="slot-pk-flavor-box">
                        <p class="slot-pk-flavor">${carta.flavor}</p>
                    </div>
                    <div class="slot-pk-footer">
                        ${btnUsar}
                        <button class="btn-descartar" data-index="${index}">Descartar</button>
                    </div>
                </div>
            `;
        }
        container.appendChild(slotDiv);
    });

    document.querySelectorAll('.btn-usar').forEach(btn => {
        btn.addEventListener('click', (e) => usarPoder(parseInt(e.target.dataset.index)));
    });
    document.querySelectorAll('.btn-descartar').forEach(btn => {
        btn.addEventListener('click', (e) => descartarCarta(parseInt(e.target.dataset.index)));
    });
}

// ============================================
// ROBAR CARTA - MODAL ESTILO POKÉMON
// ============================================
function robarCarta() {
    const slotsLibres = estado.slots.filter(s => s === null).length;
    if (slotsLibres === 0) {
        mostrarMensaje('No tienes slots libres. Descarta una carta primero.', 'error');
        return;
    }

    const cartaAleatoria = MAZO_PODERES[Math.floor(Math.random() * MAZO_PODERES.length)];
    estado.cartaRobada = JSON.parse(JSON.stringify(cartaAleatoria));
    mostrarModalCarta(estado.cartaRobada);
}

function mostrarModalCarta(carta) {
    const modal = document.getElementById('modal-carta');
    
    // Fondo del rey detrás del modal
    if (estado.reySeleccionado && estado.reySeleccionado.fondo) {
        modal.style.backgroundImage = `url('${estado.reySeleccionado.fondo}')`;
        modal.classList.add('rey-fondo-activo');
    } else {
        modal.style.backgroundImage = '';
        modal.classList.remove('rey-fondo-activo');
    }
    
    // Banner del rey
    const reyImg = document.getElementById('modal-rey-img');
    const reyPlaceholder = document.querySelector('.modal-rey-placeholder');
    const reyNombre = document.getElementById('modal-rey-nombre');
    const reySlots = document.getElementById('modal-rey-slots');
    
    if (estado.reySeleccionado) {
        reyImg.src = estado.reySeleccionado.imagen;
        reyImg.style.display = 'block';
        reyPlaceholder.style.display = 'none';
        reyNombre.textContent = estado.reySeleccionado.nombre;
        reySlots.textContent = `${estado.reySeleccionado.slots} Slot${estado.reySeleccionado.slots > 1 ? 's' : ''}`;
    } else {
        reyImg.style.display = 'none';
        reyPlaceholder.style.display = 'flex';
        reyNombre.textContent = 'Sin Rey';
        reySlots.textContent = '';
    }
    
    // Resto de la carta (igual que antes)
    document.getElementById('modal-nombre').textContent = carta.nombre;
    document.getElementById('modal-origen').textContent = carta.origen ? `🎮 ${carta.origen}` : '';
    document.getElementById('modal-efecto').textContent = carta.efecto;
    document.getElementById('modal-flavor').textContent = carta.flavor;
    
        const cartaMarco = document.querySelector('.carta-marco');
    if (carta.fondo) {
        cartaMarco.style.background = `url('${carta.fondo}') center/cover no-repeat`;
    } else {
        cartaMarco.style.background = '';
    }
    
    const imgEl = document.getElementById('modal-img');
    const placeholderEl = document.querySelector('.carta-pk-img-placeholder');
    
    imgEl.src = carta.imagen;
    imgEl.style.display = 'none';
    placeholderEl.style.display = 'flex';
    
    imgEl.onload = function() {
        this.style.display = 'block';
        placeholderEl.style.display = 'none';
    };
    imgEl.onerror = function() {
        this.style.display = 'none';
        placeholderEl.style.display = 'flex';
    };

    const tipoEl = document.getElementById('modal-tipo');
    tipoEl.textContent = carta.tipo;
    tipoEl.className = `carta-pk-tipo ${carta.tipo.toLowerCase()}`;

    const usosText = document.getElementById('modal-usos-text');
    if (carta.usos !== null) {
        usosText.textContent = `Usos: ${carta.usos}/${carta.usosMax}`;
        usosText.style.display = 'inline';
    } else {
        usosText.textContent = 'Usos: ∞';
    }

    modal.classList.add('activo');
}
function cerrarModal() {
    const modal = document.getElementById('modal-carta');
    modal.classList.remove('activo');
    modal.classList.remove('rey-fondo-activo');
    modal.style.backgroundImage = '';
    estado.cartaRobada = null;
    document.getElementById('btn-equipar-carta').style.display = '';
}

function equiparCarta() {
    if (!estado.cartaRobada) return;

    const primerSlotLibre = estado.slots.findIndex(s => s === null);
    if (primerSlotLibre === -1) {
        mostrarMensaje('No hay slots libres disponibles.', 'error');
        cerrarModal();
        return;
    }

    estado.slots[primerSlotLibre] = estado.cartaRobada;
    estado.estadisticas.cartasRobadas++;
    
    agregarLog(`🎴 Robaste y equipaste: <strong>${estado.cartaRobada.nombre}</strong>`, 'robo');
    actualizarEstadisticas();
    renderizarSlots();
    cerrarModal();
    mostrarMensaje(`¡${estado.cartaRobada.nombre} equipado en el Slot ${primerSlotLibre + 1}!`, 'exito');
}
// ============================================
// USAR PODER
// ============================================
function usarPoder(slotIndex) {
    const carta = estado.slots[slotIndex];
    if (!carta || carta.tipo !== 'Activa' || carta.usos === null) return;

    if (carta.usos <= 0) {
        mostrarMensaje('Esta carta ya no tiene usos disponibles.', 'advertencia');
        return;
    }

    carta.usos--;
    estado.estadisticas.poderesUsados++;

    agregarLog(`⚡ Usaste <strong>${carta.nombre}</strong>. Usos restantes: ${carta.usos}/${carta.usosMax}`, 'uso');
    
    if (carta.usos <= 0) {
        agregarLog(`💨 <strong>${carta.nombre}</strong> se ha agotado y fue descartada automáticamente.`, 'descarte');
        estado.slots[slotIndex] = null;
        estado.estadisticas.cartasDescartadas++;
        mostrarMensaje(`¡${carta.nombre} agotado! Se descarta automáticamente.`, 'advertencia');
    } else {
        mostrarMensaje(`¡${carta.nombre} activado! Quedan ${carta.usos} uso(s).`, 'exito');
    }

    actualizarEstadisticas();
    renderizarSlots();
}

// ============================================
// DESCARTAR CARTA
// ============================================
function descartarCarta(slotIndex) {
    const carta = estado.slots[slotIndex];
    if (!carta) return;

    estado.slots[slotIndex] = null;
    estado.estadisticas.cartasDescartadas++;

    agregarLog(`🗑️ Descartaste: <strong>${carta.nombre}</strong>`, 'descarte');
    actualizarEstadisticas();
    renderizarSlots();
    mostrarMensaje(`Carta descartada. Slot ${slotIndex + 1} liberado.`, 'exito');
}

// ============================================
// CONTADOR DE TURNOS
// ============================================
function siguienteTurno() {
    estado.turnoActual++;
    document.getElementById('turno-numero').textContent = estado.turnoActual;
    
    agregarLog(`⏭️ <strong>Turno ${estado.turnoActual}</strong> iniciado.`, 'uso');
    mostrarMensaje(`Turno ${estado.turnoActual}. ¡Es tu movimiento!`, 'exito');
    
    const counter = document.getElementById('turno-counter');
    counter.style.transform = 'scale(1.15)';
    setTimeout(() => counter.style.transform = '', 200);
}

// ============================================
// GENERADOR DE CASILLA ALEATORIA
// ============================================
function generarCasillaAleatoria() {
    const columnas = ['a', 'b', 'c', 'd', 'e', 'f', 'g', 'h'];
    const filas = ['1', '2', '3', '4', '5', '6', '7', '8'];
    
    const col = columnas[Math.floor(Math.random() * columnas.length)];
    const fila = filas[Math.floor(Math.random() * filas.length)];
    const casilla = col + fila;
    
    const resultadoEl = document.getElementById('casilla-resultado');
    resultadoEl.textContent = casilla.toUpperCase();
    resultadoEl.classList.remove('animar');
    void resultadoEl.offsetWidth;
    resultadoEl.classList.add('animar');
    
    agregarLog(`🎲 Casilla aleatoria generada: <strong>${casilla.toUpperCase()}</strong>`, 'robo');
    mostrarMensaje(`Casilla aleatoria: ${casilla.toUpperCase()}`, 'exito');
}

// ============================================
// UTILIDADES
// ============================================
function mostrarMensaje(texto, tipo) {
    const msg = document.getElementById('mensaje-mesa');
    msg.textContent = texto;
    msg.className = `mensaje-mesa visible ${tipo}`;
    setTimeout(() => {
        msg.classList.remove('visible');
    }, 3000);
}

function agregarLog(html, tipo) {
    const container = document.getElementById('log-container');
    const vacio = container.querySelector('.log-vacio');
    if (vacio) vacio.remove();

    const entry = document.createElement('div');
    entry.className = `log-entry ${tipo}`;
    entry.innerHTML = html;
    container.prepend(entry);
}

function actualizarEstadisticas() {
    document.getElementById('stat-cartas-robadas').textContent = estado.estadisticas.cartasRobadas;
    document.getElementById('stat-poderes-usados').textContent = estado.estadisticas.poderesUsados;
    document.getElementById('stat-cartas-descartadas').textContent = estado.estadisticas.cartasDescartadas;
}

// ============================================
// ALMANAQUE DE CARTAS
// ============================================
function renderizarAlbum(filtro = 'todos') {
    const grid = document.getElementById('album-grid');
    grid.innerHTML = '';

    const cartasFiltradas = filtro === 'todos'
        ? MAZO_PODERES
        : MAZO_PODERES.filter(c => c.tipo === filtro);

    cartasFiltradas.forEach(carta => {
        const cartaDiv = document.createElement('div');
        cartaDiv.className = 'album-carta';
        
        const fondoCarta = carta.fondo || '';
        const usosTexto = carta.usos !== null ? `⚡ ${carta.usos}/${carta.usosMax}` : '♾️ Infinito';
        const origenHtml = carta.origen ? `<span class="slot-pk-origen">🎮 ${carta.origen}</span>` : '';

        cartaDiv.innerHTML = `
           <div class="slot-pk-card" style="${fondoCarta ? `background: url('${fondoCarta}') center/cover no-repeat;` : ''}">
    <div class="slot-pk-header">...</div>
    <div class="slot-pk-imagen-box">
                <div class="slot-pk-imagen-box" style="${fondoCarta ? `background-image: url('${fondoCarta}');` : ''}">
                    <div class="slot-pk-imagen-bg"></div>
                    <img src="${carta.imagen}" alt="${carta.nombre}" class="slot-pk-img" onerror="this.style.display='none'; this.nextElementSibling.style.display='flex';">
                    <div class="slot-pk-img-placeholder" style="display:none;">🃏</div>
                    ${origenHtml}
                </div>
                <div class="slot-pk-info-bar">
                    <span class="slot-pk-usos">${usosTexto}</span>
                    <span class="slot-pk-rareza">★ ★ ★</span>
                </div>
                <div class="slot-pk-efecto-box">
                    <p class="slot-pk-efecto">${carta.efecto}</p>
                </div>
                <div class="slot-pk-flavor-box">
                    <p class="slot-pk-flavor">${carta.flavor}</p>
                </div>
            </div>
        `;
        
        // Al tocar una carta del álbum, abre el modal (solo visual, sin botón equipar)
        cartaDiv.addEventListener('click', () => {
            mostrarModalCarta(carta);
            // Ocultar el botón de equipar porque estamos en el álbum, no en partida
            document.getElementById('btn-equipar-carta').style.display = 'none';
        });
        
        grid.appendChild(cartaDiv);
    });
}
// ============================================
// EVENT LISTENERS PRINCIPALES
// ============================================
document.addEventListener('DOMContentLoaded', () => {
    // Pantalla 1 → 2
    document.getElementById('btn-jugar').addEventListener('click', () => {
        renderizarReyes();
        mostrarPantalla('pantalla-seleccion-rey');
    });

    // Pantalla 2 → 1
    document.getElementById('btn-volver-bienvenida').addEventListener('click', () => {
        mostrarPantalla('pantalla-bienvenida');
    });

    // Pantalla 3 → 2
    document.getElementById('btn-volver-seleccion').addEventListener('click', () => {
        mostrarPantalla('pantalla-seleccion-rey');
    });

    // Filtros de reyes
    document.querySelectorAll('.filtro-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            document.querySelectorAll('.filtro-btn').forEach(b => b.classList.remove('activo'));
            e.target.classList.add('activo');
            renderizarReyes(e.target.dataset.filtro);
        });
    });

    // Robar carta
    document.getElementById('btn-robar-carta').addEventListener('click', robarCarta);

    // Modal
    document.getElementById('btn-cerrar-modal').addEventListener('click', cerrarModal);
    document.getElementById('btn-equipar-carta').addEventListener('click', equiparCarta);

    document.getElementById('modal-carta').addEventListener('click', (e) => {
        if (e.target.id === 'modal-carta') cerrarModal();
    });

    // Contador de turnos
    document.getElementById('turno-counter').addEventListener('click', siguienteTurno);

    // Generador de casilla aleatoria
    document.getElementById('btn-casilla-aleatoria').addEventListener('click', generarCasillaAleatoria);
});
    // Almanaque de cartas
    document.getElementById('btn-album').addEventListener('click', () => {
        renderizarAlbum();
        mostrarPantalla('pantalla-album');
    });
    
    document.getElementById('btn-volver-album').addEventListener('click', () => {
        mostrarPantalla('pantalla-bienvenida');
    });
    
    // Filtros del álbum
    document.querySelectorAll('.album-filtro-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            document.querySelectorAll('.album-filtro-btn').forEach(b => b.classList.remove('activo'));
            e.target.classList.add('activo');
            renderizarAlbum(e.target.dataset.filtro);
        });
    });