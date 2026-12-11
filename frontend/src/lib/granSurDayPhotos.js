import { galleryPhotoIdentity } from "./galleryPhotoIdentity";

const T = (es, en, fr) => ({ es, en, fr });
const P = (caption, alt) => ({ caption, alt });

// Only the audited galleries and exact saved assets get new copy. In
// particular, we don't infer a destination for an unidentified landscape.
const GALLERIES = {
  "viajes.gransur.fez_sidiali_ouarzazate.programa_7n_8d.day.6.frz910-d6": {
    duplicate: ["pexels_28804535_b2b08ba6.jpg", "pexels_28804535_590d0144.jpg"],
    photos: {
      "pexels_33530297_e6456ec7.jpg": P(
        T("Gargantas del Todra", "Todra Gorge", "Gorges du Todra"),
        T("Paredes rojizas de la garganta sobre un cauce de piedras", "Red gorge walls rising above a stony riverbed", "Parois rouges des gorges au-dessus d’un lit de galets"),
      ),
      "pexels_28804535_b2b08ba6.jpg": P(
        T("Carretera de montaña", "Mountain road", "Route de montagne"),
        T("Carretera sinuosa entre laderas de roca desnuda", "Winding road between bare rocky slopes", "Route sinueuse entre des versants rocheux dénudés"),
      ),
      "pexels_31518353_e4787b2d.jpg": P(
        T("Artesanía al pie de la garganta", "Crafts below the gorge walls", "Artisanat au pied des gorges"),
        T("Tejidos de colores expuestos junto a una pared de roca rojiza", "Colourful textiles displayed beside a red rock wall", "Tissus colorés exposés près d’une paroi de roche rouge"),
      ),
      "pexels_15858024_192d2aae.jpg": P(
        T("Panorámica del valle", "Panoramic valley view", "Panorama sur la vallée"),
        T("Valle verde bajo laderas y acantilados rojizos", "Green valley beneath red slopes and cliffs", "Vallée verdoyante au pied de versants et de falaises rouges"),
      ),
      "pexels_7346526_67c36a53.png": P(
        T("Mirador sobre el valle", "Valley viewpoint", "Belvédère sur la vallée"),
        T("Una persona contempla un valle verde desde un mirador", "A person looking out over a green valley", "Une personne contemple une vallée verdoyante depuis un belvédère"),
      ),
      "pexels_33566015_44416335.jpg": P(
        T("Entre paredes de roca", "Between rock walls", "Entre les parois rocheuses"),
        T("Paso estrecho entre paredes de roca ocre visto desde arriba", "Narrow passage between ochre rock walls seen from above", "Passage étroit entre des parois ocre, vu d’en haut"),
      ),
      "pexels_31699149_2866a1d8.jpg": P(
        T("Vegetación al fondo del valle", "Greenery on the valley floor", "Végétation au fond de la vallée"),
        T("Vegetación junto al cauce, entre montañas rocosas", "Greenery beside the riverbed between rocky mountains", "Végétation le long du lit de la rivière, entre des montagnes rocheuses"),
      ),
      "pexels_36247407_dce8c1f7.jpg": P(
        T("Panorámica desde la ladera", "View from the hillside", "Vue depuis le versant"),
        T("Vista elevada sobre la vegetación del valle", "Elevated view over the greenery in the valley", "Vue en hauteur sur la végétation de la vallée"),
      ),
      "pexels_35548683_035ec033.jpg": P(
        T("El valle entre laderas áridas", "The valley between arid slopes", "La vallée entre des versants arides"),
        T("Franja de vegetación entre amplias laderas claras", "Strip of greenery between broad pale slopes", "Bande de végétation entre de larges versants clairs"),
      ),
    },
  },
  "viajes.gransur.marrakech_sidiali_fez.programa_7n_8d.day.8.msf78-d8": {
    duplicate: ["pexels_38111988_877dfaf7.jpg", "pexels_38111988_521c7068.jpg"],
    photos: {
      "2902d88e853145efa22dd1685fb5de0c.webp": P(
        T("Orilla del lago de Sidi Ali", "Shore of Lake Sidi Ali", "Rive du lac de Sidi Ali"),
        T("Columpio de madera y un árbol frente al agua azul del lago", "Wooden swing and a tree beside the blue lake", "Balançoire en bois et arbre devant les eaux bleues du lac"),
      ),
      "e29aa307c9b54dfeb8d46c8121dc660e.webp": P(
        T("Nieve en el entorno de Sidi Ali", "Snow around Sidi Ali", "Neige autour de Sidi Ali"),
        T("Una persona fotografía una ladera con manchas de nieve", "A person photographing a hillside with patches of snow", "Une personne photographie un versant parsemé de neige"),
      ),
      "f7c499c1c844421ba976d93baba27285.webp": P(
        T("Terraza del hotel Xaluca en Sidi Ali", "Terrace of the Xaluca hotel in Sidi Ali", "Terrasse de l’hôtel Xaluca à Sidi Ali"),
        T("Tumbonas en una terraza de madera junto a un edificio de piedra", "Loungers on a wooden terrace beside a stone building", "Chaises longues sur une terrasse en bois, près d’un bâtiment en pierre"),
      ),
      "0f96e44db82c47b580e3e55f9496fc04.webp": P(
        T("Exterior del hotel Xaluca en Sidi Ali", "Exterior of the Xaluca hotel in Sidi Ali", "Extérieur de l’hôtel Xaluca à Sidi Ali"),
        T("Edificio de piedra con tejado inclinado y terraza bajo un cielo azul", "Stone building with a pitched roof and a terrace under a blue sky", "Bâtiment en pierre à toit incliné et terrasse sous un ciel bleu"),
      ),
      "pexels_38111988_877dfaf7.jpg": P(
        T("Un puesto en la medina", "A stall in the medina", "Un étal dans la médina"),
        T("Puesto con mercancía de colores en un estrecho callejón", "Stall with colourful wares in a narrow alley", "Étal de marchandises colorées dans une ruelle étroite"),
      ),
      "pexels_38112327_0be7d610.jpg": P(
        T("Curtidurías de Fez", "Fez tanneries", "Tanneries de Fès"),
        T("Cubas de curtido circulares rodeadas por edificios ocres en la medina de Fez", "Round tanning vats surrounded by ochre buildings in the Fez medina", "Cuves de tannage rondes entourées de bâtiments ocre dans la médina de Fès"),
      ),
      "pexels_34552360_d5e34cca.jpg": P(
        T("Las curtidurías desde arriba", "The tanneries from above", "Les tanneries vues d’en haut"),
        T("Vista elevada de las cubas y las azoteas de las curtidurías de Fez", "Elevated view of vats and rooftops at the Fez tanneries", "Vue en hauteur des cuves et des toits des tanneries de Fès"),
      ),
      "pexels_38112371_ddd260fb.jpg": P(
        T("Detalle de las cubas de curtido", "Detail of the tanning vats", "Détail des cuves de tannage"),
        T("Filas de cubas de distintos tonos vistas desde arriba", "Rows of vats in different shades seen from above", "Rangées de cuves de différentes teintes, vues d’en haut"),
      ),
      "pexels_37503806_da39dae2.jpg": P(
        T("Una puerta en la medina", "A doorway in the medina", "Une porte dans la médina"),
        T("Puerta de madera bajo un arco decorado", "Wooden door beneath a decorated arch", "Porte en bois sous un arc orné"),
      ),
    },
  },
  "viajes.gransur.tanger-rak.programa_8n_9d.day.2.trk89-d2": {
    duplicate: ["pexels_19629321_badf9334.jpg", "pexels_19629321_b748d6ed.jpg"],
    photos: {
      "pexels_4652060_ed88e887.jpg": P(
        T("Escaleras azules de Chefchaouen", "Blue steps in Chefchaouen", "Escaliers bleus de Chefchaouen"),
        T("Callejón escalonado de paredes azules con alfombras colgadas", "Stepped alley with blue walls and hanging rugs", "Ruelle en escalier aux murs bleus, avec des tapis suspendus"),
      ),
      "pexels_5472524_ef1f653d.jpg": P(
        T("Fachadas azules de la medina", "Blue façades in the medina", "Façades bleues de la médina"),
        T("Fachadas de distintos tonos de azul con puertas y escalones", "Façades in different shades of blue with doors and steps", "Façades aux différentes nuances de bleu, avec portes et marches"),
      ),
      "pexels_33912190_262610cc.jpg": P(
        T("La ciudad desde lo alto", "The town from above", "La ville vue d’en haut"),
        T("Vista panorámica de casas claras agrupadas en una ladera", "Panoramic view of pale houses clustered on a hillside", "Panorama sur des maisons claires regroupées sur un versant"),
      ),
      "pexels_19629321_badf9334.jpg": P(
        T("Pueblo sobre la colina", "Hilltop village", "Village au sommet d’une colline"),
        T("Casas en lo alto de una colina verde vistas desde el valle", "Houses on top of a green hill seen from the valley below", "Maisons au sommet d’une colline verdoyante, vues depuis la vallée"),
      ),
      "pexels_18767562_91db430e.jpg": P(
        T("Ruinas de piedra", "Stone ruins", "Ruines en pierre"),
        T("Restos de un edificio de piedra y montañas al fondo", "Ruins of a stone building with mountains in the background", "Vestiges d’un bâtiment en pierre avec des montagnes à l’arrière-plan"),
      ),
      "pexels_37441415_c0108268.jpg": P(
        T("Arcos del conjunto arqueológico", "Arches at the archaeological site", "Arches du site archéologique"),
        T("Arcos de piedra en pie entre los muros de un conjunto en ruinas", "Standing stone arches among the walls of a ruined complex", "Arches en pierre encore debout entre les murs d’un ensemble en ruine"),
      ),
      "pexels_30149254_1c76b998.jpg": P(
        T("Galería de arcos de piedra", "Stone arcade", "Galerie d’arcades en pierre"),
        T("Fila de arcos de piedra bajo un cielo azul", "Row of stone arches against a blue sky", "Enfilade d’arches en pierre sous un ciel bleu"),
      ),
      "pexels_29595801_3275d06f.jpg": P(
        T("El paisaje alrededor de las ruinas", "Landscape around the ruins", "Paysage autour des ruines"),
        T("Restos de muros bajos en un terreno verde y abierto", "Remains of low walls on open green ground", "Vestiges de murs bas sur un terrain dégagé et verdoyant"),
      ),
      "pexels_27912197_eab10caf.jpg": P(
        T("Detalle de un arco antiguo", "Detail of an old arch", "Détail d’un arc ancien"),
        T("Arco de sillares con el cielo visible a través de la abertura", "Blockwork arch with the sky visible through the opening", "Arc en pierres de taille laissant voir le ciel"),
      ),
    },
  },
};

const storedFilename = (identity) => identity?.match(/^xaluca-media:xaluca\/(?:library\/|slots\/[^/]+\/)([^/?#]+)$/)?.[1];

export function granSurDayPhotoIdentity(galleryKey, url) {
  const identity = galleryPhotoIdentity(url);
  const duplicate = GALLERIES[galleryKey]?.duplicate;
  const name = storedFilename(identity);
  return duplicate?.includes(name) ? `gransur-reviewed:${duplicate[0]}` : identity;
}

export function granSurDayPhotoCopy(galleryKey, url) {
  const gallery = GALLERIES[galleryKey];
  if (!gallery) return null;
  const name = storedFilename(galleryPhotoIdentity(url));
  const canonical = gallery.duplicate.includes(name) ? gallery.duplicate[0] : name;
  return gallery.photos[canonical] || null;
}
