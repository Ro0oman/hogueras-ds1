// Genera src/hogueras.json y src/rutas.json de Dark Souls (Remastered). Fuentes: darksouls.wikidot.com/bonfires,
// darksouls.wiki.fextralife.com/Bonfire y la guía en español de Eliteguias (nombres de zonas y accesos). Textos propios.
import {writeFileSync} from 'node:fs';
const OUT=process.argv[2];
const DLC='Artorias of the Abyss';
// [slug, es, en, viaje, from, req[es,en]|null, jefe[es,en]|null, opt, conf, ruta es, ruta en]
const A=(id,es,en,dlc,nota,bonfires)=>({id,es,en,dlc,nota,bonfires});
const areas=[
A('undead-asylum','Refugio de los no muertos','Undead Asylum',null,'Zona del tutorial. Sus dos hogueras no son destino de viaje.',[
 ['courtyard','Patio','Courtyard',0,null,null,null,0,'b',
  'Es la primera hoguera del juego, en el tramo inicial del Refugio, tras escapar de la celda con la ayuda de Oscar. Todavía no se puede descansar en ella hasta llegar.',
  'The first bonfire of the game, in the opening stretch of the Asylum after escaping your cell with Oscar\'s help.'],
 ['after-the-boss','Tras el jefe','After the Boss',0,'undead-asylum--courtyard',null,['Demonio del Refugio','Asylum Demon'],0,'b',
  'Está pasado el Demonio del Refugio, en el camino hacia la salida. El cuervo te lleva de aquí al Santuario de Enlace de Fuego.',
  'Past the Asylum Demon, on the way to the exit. The giant crow carries you from here to Firelink Shrine.']]),
A('firelink-shrine','Santuario de Enlace de Fuego','Firelink Shrine',null,'El centro del juego: desde aquí salen casi todos los caminos.',[
 ['firelink-shrine','Santuario de Enlace de Fuego','Firelink Shrine',1,'undead-asylum--after-the-boss',null,null,0,'a',
  'El cuervo del Refugio te deja justo antes de esta hoguera. Es el punto central al que vuelves una y otra vez, y el único al que siempre se puede viajar tras conseguir la Orbe del señor.',
  'The Asylum crow drops you right before this bonfire. It is the hub you keep returning to, and the one place you can always warp to once you have the Lordvessel.']]),
A('undead-burg','Burgo de los no muertos','Undead Burg',null,null,[
 ['undead-burg','Burgo de los no muertos','Undead Burg',0,'firelink-shrine--firelink-shrine',null,null,0,'m',
  'Desde el Santuario entra en el Burgo, mata a los esqueletos del principio y ve avanzando hasta la sala central. La hoguera está tras acabar con el arquero hueco de esa zona.',
  'From the Shrine enter the Burg, deal with the skeletons at the start and work up to the central room. The bonfire is there once the hollow archer is down.'],
 ['sunlight-altar','Altar de la luz solar','Sunlight Altar',1,'undead-burg--undead-burg',null,['Dragón del puente (Hellkite)','Bridge Hellkite Drake'],1,'m',
  'Cruza el puente del Burgo superior, donde te espera el dragón (puedes correr hasta el otro lado). La hoguera está a continuación; cerca queda el altar del pacto Guerrero de la luz solar.',
  'Cross the Upper Burg bridge where the drake waits (you can simply run past). The bonfire is just beyond; the Warrior of Sunlight covenant altar is close by.']]),
A('undead-parish','Parroquia de los no muertos','Undead Parish',null,null,[
 ['undead-parish','Parroquia de los no muertos','Undead Parish',1,'undead-burg--sunlight-altar',null,null,0,'m',
  'Pasado el puente del Burgo llegas a la Parroquia. La hoguera está junto a la estatua, cerca del herrero Andre. Aquí se toca la primera campana del despertar, en la iglesia.',
  'Past the Burg bridge you reach the Parish. The bonfire is by the statue, near Andre the blacksmith. The first Bell of Awakening is rung in the church here.']]),
A('darkroot-garden','Jardín Tenebroso','Darkroot Garden',null,'Zona opcional.',[
 ['darkroot-garden','Jardín Tenebroso','Darkroot Garden',0,'undead-parish--undead-parish',null,null,1,'m',
  'Desde Andre baja por las escaleras siguientes (puedes esquivar al Demonio de Titanita). La hoguera está tras una pared ilusoria junto a la puerta del escudo de Artorias.',
  'Go down the stairs past Andre (you can skip the Titanite Demon). The bonfire is behind an illusory wall next to the Crest of Artorias door.']]),
A('darkroot-basin','Cuenca Tenebrosa','Darkroot Basin',null,'Zona opcional.',[
 ['darkroot-basin','Cuenca Tenebrosa','Darkroot Basin',0,'darkroot-garden--darkroot-garden',null,null,1,'m',
  'Sigue por el Jardín Tenebroso hasta la cuenca. La hoguera está en un túnel que lleva al ascensor del Valle de Dragones. También se llega desde el Burgo con la llave maestra.',
  'Continue through Darkroot Garden into the basin. The bonfire sits in the tunnel leading to the Valley of Drakes elevator. You can also come from the Burg with the Master Key.']]),
A('the-depths','Profundidades','The Depths',null,null,[
 ['the-depths','Profundidades','The Depths',1,'undead-burg--undead-burg',['Llave de las Profundidades','Depths Key'],['Demonio de Aries','Capra Demon'],0,'m',
  'Baja a los niveles inferiores del Burgo y derrota al Demonio de Aries. Con la llave que suelta abres la puerta de las Profundidades; la hoguera está justo pasada la puerta de los limos.',
  'Drop into the lower Burg and defeat the Capra Demon. The key it drops opens the Depths door; the bonfire is just past the slime door.']]),
A('blighttown','Ciudad Infestada','Blighttown',null,null,[
 ['catwalk','Pasarela','Catwalk',0,'the-depths--the-depths',null,null,0,'m',
  'Entra desde las Profundidades por el pasaje de Domhnall y baja por las pasarelas oscilantes; la hoguera está en una de ellas.',
  'Enter from the Depths past Domhnall and descend the swaying catwalks; the bonfire sits on one of them.'],
 ['swamp','Pantano','Swamp',0,'blighttown--catwalk',null,null,0,'m',
  'Sigue bajando hasta el pantano. La hoguera está en un túnel (un desagüe) cerca del ascensor.',
  'Keep descending to the swamp. The bonfire is inside a drain tunnel near the elevator.']]),
A('quelaags-domain','Dominios de Quelaag','Quelaag\'s Domain',null,null,[
 ['daughter-of-chaos','Hija del Caos','Daughter of Chaos',1,'blighttown--swamp',null,['Quelaag, la Bruja del Caos','Chaos Witch Quelaag'],0,'m',
  'Tras derrotar a Quelaag, la hoguera de su hermana está tras una pared ilusoria bajo la campana. Aquí suena la segunda campana del despertar.',
  'After beating Quelaag, her sister\'s bonfire is behind an illusory wall beneath the bell. The second Bell of Awakening is rung here.']]),
A('sens-fortress','Fortaleza de Sen','Sen\'s Fortress',null,null,[
 ['sens-fortress','Fortaleza de Sen','Sen\'s Fortress',0,'undead-parish--undead-parish',['Las dos campanas del despertar','Both Bells of Awakening'],null,0,'m',
  'Con las dos campanas tocadas se abre el portón de la Parroquia. La hoguera aparece al saltar el segundo balcón mientras huyes del gigante que lanza bombas.',
  'With both bells rung, the Parish gate opens. The bonfire appears after jumping off the second balcony while fleeing the bomb-throwing giant.']]),
A('anor-londo','Anor Londo','Anor Londo',null,null,[
 ['anor-londo','Anor Londo','Anor Londo',1,'sens-fortress--sens-fortress',null,['Gólem de hierro','Iron Golem'],0,'m',
  'Tras vencer al Gólem de hierro en lo alto de la Fortaleza eres llevado a Anor Londo. La hoguera está bajando de la gran sala abierta.',
  'After defeating the Iron Golem atop the Fortress you are carried to Anor Londo. The bonfire is downstairs from the large open area.'],
 ['darkmoon-tomb','Tumba de la Luna Oscura','Darkmoon Tomb',1,'anor-londo--anor-londo',null,null,1,'m',
  'En la sala de las estatuas junto a la escalera de caracol. Allí se une el pacto Hoja de la Luna Oscura.',
  'In the statue room near the spiral staircase, where the Blade of the Darkmoon covenant is joined.'],
 ['residence','Residencia','Residence',0,'anor-londo--anor-londo',null,null,0,'m',
  'En una sala con chimenea, en una habitación lateral justo bajo el Demonio de Titanita.',
  'In a fireplace room, a side chamber just below the Titanite Demon.'],
 ['chamber-of-the-princess','Cámara de la princesa','Chamber of the Princess',1,'anor-londo--residence',null,['Ornstein y Smough','Ornstein & Smough'],0,'m',
  'Tras derrotar a Ornstein y Smough accedes a la cámara de la princesa, con la hoguera y el pacto de la Guardia de la princesa.',
  'After defeating Ornstein and Smough you enter the Princess\'s chamber, with the bonfire and the Princess\'s Guard covenant.']]),
A('painted-world-of-ariamis','Mundo pintado de Ariamis','Painted World of Ariamis',null,'Zona opcional. Desde aquí no se puede volver a Anor Londo hasta terminarla.',[
 ['painted-world-of-ariamis','Mundo pintado de Ariamis','Painted World of Ariamis',1,'anor-londo--anor-londo',['Muñeca peculiar','Peculiar Doll'],null,1,'m',
  'Examina el gran cuadro de Anor Londo con la Muñeca peculiar. La hoguera está tras el puente de entrada.',
  'Examine the large painting in Anor Londo with the Peculiar Doll. The bonfire is after the entrance bridge.']]),
A('the-great-hollow','El gran Hueco','The Great Hollow',null,'Zona opcional.',[
 ['the-great-hollow','El gran Hueco','The Great Hollow',0,'blighttown--swamp',null,null,1,'m',
  'Desde el pantano de la Ciudad Infestada baja por el gran árbol. La hoguera está a la entrada, antes de descender.',
  'From the Blighttown swamp climb down the giant tree. The bonfire is at the entrance, before the descent.']]),
A('ash-lake','Lago de la Ceniza','Ash Lake',null,'Zona opcional.',[
 ['ash-lake','Lago de la Ceniza','Ash Lake',0,'the-great-hollow--the-great-hollow',null,null,1,'m',
  'Tras bajar el árbol del Gran Hueco sales a la playa del lago, donde está la hoguera.',
  'After descending the Great Hollow tree you step onto the lake beach, where the bonfire is.'],
 ['stone-dragon','Dragón de piedra','Stone Dragon',1,'ash-lake--ash-lake',null,null,1,'m',
  'Sigue la playa hasta el final: la hoguera está junto al Dragón ancestral y el pacto del Camino del dragón.',
  'Follow the beach to its end: the bonfire is next to the Ancient Dragon and the Path of the Dragon covenant.']]),
A('the-dukes-archives','Los Archivos del Duque','The Duke\'s Archives',null,null,[
 ['prison-cell','Celda de la prisión','Prison Cell',0,'anor-londo--anor-londo',null,null,0,'m',
  'Al entrar en los Archivos despiertas encerrado en una celda; la hoguera está junto a donde despiertas. Está aislada: desde ella no se puede viajar.',
  'Entering the Archives, you wake locked in a cell; the bonfire is beside where you wake. It is isolated: you cannot warp from it.'],
 ['before-seath','Antes de Seath','Before Seath',0,'the-dukes-archives--prison-cell',null,null,0,'m',
  'Tras matar al segundo jabalí mecánico, en el camino hacia Seath.',
  'After killing the second mecha boar, on the way to Seath.'],
 ['balcony','Balcón','Balcony',1,'the-dukes-archives--before-seath',null,null,0,'m',
  'En el nivel más bajo, bajo los hechiceros, en un balcón junto a la salida hacia la Cueva de cristal.',
  'On the lowest level below the casters, on a balcony near the way out to the Crystal Cave.']]),
A('crystal-cave','Cueva de cristal','Crystal Cave',null,null,[
 ['crystal-cave','Cueva de cristal','Crystal Cave',1,'the-dukes-archives--balcony',null,['Seath el Descamado','Seath the Scaleless'],0,'m',
  'Sal de los Archivos y entra por la izquierda del bosque de golems de cristal. La hoguera aparece tras derrotar a Seath.',
  'Leave the Archives and enter through the left of the crystal golem forest. The bonfire appears after defeating Seath.']]),
A('the-catacombs','Catacumbas','The Catacombs',null,null,[
 ['entrance','Entrada','Entrance',0,'firelink-shrine--firelink-shrine',null,null,0,'m',
  'La entrada está en el cementerio del Santuario de Enlace de Fuego. La hoguera está cerca del primer nigromante.',
  'The entrance is in Firelink Shrine\'s graveyard. The bonfire is near the first necromancer.'],
 ['illusory-wall','Pared ilusoria','Illusory Wall',0,'the-catacombs--entrance',null,null,0,'m',
  'Escondida tras una pared ilusoria antes del segundo puente giratorio, junto al mecanismo donde encuentras a Patches.',
  'Hidden by an illusory wall before the second turning bridge, near the contraption where you first meet Patches.'],
 ['vamos','Taller de Vamos','Vamos\' Workshop',1,'the-catacombs--illusory-wall',null,null,0,'b',
  'Junto al herrero Vamos. Es la hoguera nueva del Dark Souls Remastered y se puede usar para viajar.',
  'Next to Vamos the blacksmith. This is the extra bonfire added in Dark Souls Remastered, and it can be warped to.']]),
A('tomb-of-the-giants','Tumba de los gigantes','Tomb of the Giants',null,'Zona a oscuras: sin la calavera o la lámpara cuesta ver el suelo.',[
 ['patches','Junto a Patches','By Patches',1,'the-catacombs--vamos',null,['Molinete','Pinwheel'],0,'b',
  'Tras vencer a Molinete en las Catacumbas, sube la escalerilla de la esquina. La hoguera está cerca de tu segundo encuentro con Patches.',
  'After beating Pinwheel in the Catacombs, climb the ladder in the corner. The bonfire is near your second meeting with Patches.'],
 ['middle','Zona media','Middle',0,'tomb-of-the-giants--patches',null,null,0,'b',
  'A mitad de la tumba, cerca del segundo esqueleto bestia.',
  'Midway through the tomb, close to the second skeleton beast.'],
 ['altar-of-the-gravelord','Altar del Señor de las Tumbas','Altar of the Gravelord',1,'tomb-of-the-giants--middle',null,['Nito, Rey del Cementerio','Gravelord Nito'],0,'m',
  'Tras derrotar a Nito. Aquí se une el pacto Siervo del Señor de las Tumbas.',
  'After defeating Nito. The Gravelord Servant covenant is joined here.']]),
A('demon-ruins','Ruinas de los Demonios','Demon Ruins',null,null,[
 ['entrance','Entrada','Entrance',0,'quelaags-domain--daughter-of-chaos',null,null,0,'m',
  'Desde los Dominios de Quelaag sube la torre y baja por la escalera de caracol hasta el fondo. La hoguera está nada más entrar.',
  'From Quelaag\'s Domain go up the tower and down the spiral stairs to the bottom. The bonfire is right as you enter.'],
 ['staircase','Escalera','Staircase',0,'demon-ruins--entrance',null,null,0,'m',
  'En la ruina de los Demonios Capra, vigilada por un gusano de roca.',
  'In the ruin with the Capra Demons, guarded by a rockworm.'],
 ['lower','Zona baja','Lower Ruins',0,'demon-ruins--staircase',null,null,0,'m',
  'Justo antes del combate con el Demonio ciempiés, debajo del ascensor de la Hija del Caos.',
  'Just before the Centipede Demon fight, below the Daughter of Chaos elevator.']]),
A('lost-izalith','Izalith perdida','Lost Izalith',null,'Recomendable llevar el Anillo calcinado naranja para cruzar la lava.',[
 ['lava-pits','Fosos de lava','Lava Pits',0,'demon-ruins--lower',['Anillo calcinado naranja','Orange Charred Ring'],['Demonio ciempiés','Centipede Demon'],0,'m',
  'Tras derrotar al Demonio ciempiés, ve por el túnel de la izquierda hasta Izalith perdida. Junto a la hoguera está Solaire si lo has ayudado.',
  'After the Centipede Demon, take the left tunnel into Lost Izalith. Solaire waits by the bonfire if you have helped him.'],
 ['illusory-wall','Pared ilusoria','Illusory Wall',0,'lost-izalith--lava-pits',null,null,0,'m',
  'En el campo de lava, en un edificio con pared ilusoria, antes de la gran rama que lleva a la zona superior.',
  'In the lava field, in a building behind an illusory wall, before the big branch that leads to the upper area.'],
 ['heart-of-chaos','Corazón del Caos','Heart of Chaos',0,'lost-izalith--illusory-wall',null,['Lecho del Caos','Bed of Chaos'],0,'m',
  'Aparece tras derrotar al Lecho del Caos, junto al núcleo del jefe.',
  'Appears after defeating the Bed of Chaos, next to the boss core.']]),
A('the-abyss','El Abismo','The Abyss',null,null,[
 ['the-abyss','El Abismo','The Abyss',1,'firelink-shrine--firelink-shrine',['Vaciar las Ruinas de Nuevo Londo','Drain New Londo Ruins'],['Cuatro Reyes','Four Kings'],0,'m',
  'Baja en el ascensor bajo el Santuario hasta Nuevo Londo, vacíalo abriendo la compuerta del Valle de Dragones y llega al Abismo. La hoguera aparece tras vencer a los Cuatro Reyes y se puede usar también sin la Orbe del señor.',
  'Take the elevator under the Shrine to New Londo, drain it via the Valley of Drakes sluice, and reach the Abyss. The bonfire appears after the Four Kings and works even without the Lordvessel.']]),
A('sanctuary-garden','Jardín del Santuario','Sanctuary Garden',DLC,null,[
 ['sanctuary-garden','Jardín del Santuario','Sanctuary Garden',1,'darkroot-garden--darkroot-garden',['Colgante roto','Broken Pendant'],null,1,'b',
  'Entrada del DLC. Con el Colgante roto (tras rescatar a Dusk) viajas a Oolacile; la hoguera está justo al llegar.',
  'DLC entrance. With the Broken Pendant (after rescuing Dusk) you travel to Oolacile; the bonfire is right where you arrive.']]),
A('oolacile-sanctuary','Santuario de Oolacile','Oolacile Sanctuary',DLC,null,[
 ['oolacile-sanctuary','Santuario de Oolacile','Oolacile Sanctuary',1,'sanctuary-garden--sanctuary-garden',null,['Guardián del Santuario','Sanctuary Guardian'],1,'m',
  'Tras derrotar al Guardián del Santuario, cruza la puerta del fondo. La hoguera está al lado de la mercader Elizabeth, en una zona segura.',
  'After beating the Sanctuary Guardian, go through the far door. The bonfire is next to the merchant Elizabeth, in a safe area.']]),
A('oolacile-township','Ciudad de Oolacile','Oolacile Township',DLC,null,[
 ['oolacile-township','Ciudad de Oolacile','Oolacile Township',1,'oolacile-sanctuary--oolacile-sanctuary',null,['Artorias','Knight Artorias'],1,'m',
  'Cruza el Bosque Real y derrota a Artorias; la hoguera está justo después.',
  'Cross the Royal Wood and defeat Artorias; the bonfire is right after.'],
 ['dungeon','Mazmorras','Dungeon',1,'oolacile-township--oolacile-township',null,['Prisionero encadenado','Chained Prisoner'],1,'m',
  'Tras derrotar al Prisionero encadenado, baja en el ascensor hasta las mazmorras.',
  'After beating the Chained Prisoner, take the elevator down to the dungeon.']]),
A('chasm-of-the-abyss','Sima del Abismo','Chasm of the Abyss',DLC,null,[
 ['chasm-of-the-abyss','Sima del Abismo','Chasm of the Abyss',1,'oolacile-township--dungeon',null,['Manus','Manus, Father of the Abyss'],1,'m',
  'Aparece tras derrotar a Manus, el último jefe del DLC.',
  'Appears after defeating Manus, the final boss of the DLC.']]),
];
// --- hogueras.json
let orden=0;const outAreas=[],R={};
for(const [ai,a] of areas.entries()){
 const hogs=[];
 for(const b of a.bonfires){
  orden++;const [slug,es,en,viaje,from,req,jefe,opt,conf,rEs,rEn]=b;
  const id=`${a.id}--${slug}`;
  hogs.push({id,orden,nombre_es:es,nombre_en:en,viaje:!!viaje});
  R[id]={from,req:req||['',''],jefe:jefe||['',''],ruta:[rEs,rEn],opt:!!opt,conf};
 }
 outAreas.push({id:a.id,orden:ai+1,area_es:a.es,area_en:a.en,dlc:a.dlc,nota:a.nota||'',hogueras:hogs});
}
const total=orden,dlc=outAreas.filter(a=>a.dlc).reduce((n,a)=>n+a.hogueras.length,0);
const travel=outAreas.flatMap(a=>a.hogueras).filter(h=>h.viaje).length;
// comprobación de coherencia
const ids=new Set(Object.keys(R));
for(const [id,r] of Object.entries(R)){if(r.from&&!ids.has(r.from))throw new Error(`from inexistente: ${id} -> ${r.from}`)}
const seen=new Set();for(const id of ids){let c=id,n=0;while(R[c].from){c=R[c].from;if(++n>80)throw new Error('ciclo en '+id)}}
writeFileSync(OUT+'/hogueras.json',JSON.stringify({
 juego:'Dark Souls (Remastered, con Artorias of the Abyss)',generado:new Date().toISOString().slice(0,10),
 total_hogueras:total,total_juego_base:total-dlc,total_dlc:dlc,total_viaje:travel,
 notas:['Se listan todas las hogueras en las que se puede descansar. Solo a 21 se puede viajar con la Orbe del señor (marcadas «viaje»); el resto se descubren a pie.',
  'En Dark Souls solo se viaja entre hogueras concretas y únicamente tras conseguir la Orbe del señor en Anor Londo; desde las hogueras del Mundo pintado y de la celda de los Archivos no se puede viajar.',
  'No se incluyen el Altar de Enlace de Fuego (donde se coloca la Orbe) ni el Horno de la Primera Llama: no se puede descansar en ellos.',
  'Los nombres de hogueras sin equivalente oficial verificado (por ejemplo «Taller de Vamos») son traducción nuestra.'],
 fuentes:['https://darksouls.wikidot.com/bonfires','https://darksouls.wiki.fextralife.com/Bonfire','https://www.eliteguias.com/guias/d/dksl/dark-souls-p77.php'],
 areas:outAreas},null,1)+'\n');
writeFileSync(OUT+'/rutas.json',JSON.stringify(R,null,1)+'\n');
console.log({total,base:total-dlc,dlc,travel,areas:outAreas.length,conf:Object.values(R).reduce((m,r)=>(m[r.conf]=(m[r.conf]||0)+1,m),{})});
