// Verified destination photographs, mostly from the Xaluca media library.
// Editorial overrides still take precedence over these defaults.
const MEDIA = "https://xalucatours-media.b-cdn.net/xaluca/";
const lib = (file) => `library/${file}`;
const pexels = (id) => `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&w=1600`;
const deliveryUrl = (path) => path.startsWith("https://") ? path : `${MEDIA}${path}`;
const photos = {
  aitBenHaddou: [lib("pexels_5541277_ea32eaf2.jpg"), "Ksar de Aït Ben Haddou", "Ksar of Aït Ben Haddou", "Ksar d’Aït Ben Haddou"],
  boutaghrar: [lib("migrated_d743898365834ff89b11c0cb44d15fc4.webp"), "Paisaje de Boutaghrar", "Landscape near Boutaghrar", "Paysage de Boutaghrar"],
  dades: [lib("pexels_28804535_91cddd0a.jpg"), "Carretera serpenteante de las gargantas del Dadès", "Winding road in the Dadès Gorges", "Route sinueuse des gorges du Dadès"],
  todra: [lib("pexels_33530297_49e2541a.jpg"), "Gargantas del Todra", "Todra Gorges", "Gorges du Todra"],
  ziz: [lib("pexels_36430916_95b93a55.jpg"), "Vista del palmeral del valle del Ziz", "View of the palm grove in the Ziz Valley", "Vue sur la palmeraie de la vallée du Ziz"],
  ergChebbi: ["slots/landmark.sunrise-dune.gallery.1/e585599298b74106893cb59785e71591.webp", "Amanecer en las dunas del Erg Chebbi", "Sunrise over the Erg Chebbi dunes", "Lever du soleil sur les dunes de l’Erg Chebbi"],
  bivouac: ["slots/landmark.bivouac-luxe.gallery.0/db7a89862b22423f886987c4ddbb8dc7.webp", "Campamento de tiendas en el desierto", "Tented camp in the desert", "Campement de tentes dans le désert"],
  merzougaQuad: [lib("pexels_11294565_72b91ddd.jpg"), "Quads en las dunas de Merzouga", "Quad bikes in the Merzouga dunes", "Quads dans les dunes de Merzouga"],
  enduro: [lib("e0f19cc02930472a9b205d0cafa86291.webp"), "Ruta en moto de enduro", "Enduro motorcycle ride", "Randonnée à moto enduro"],
  rally: [lib("pexels_37296422_a6f8bb40.webp"), "Vehículo de rally levantando polvo en una pista", "Rally vehicle kicking up dust on a track", "Véhicule de rallye soulevant la poussière sur une piste"],
  tizi: [lib("pexels_30254940_cb8a993d.jpg"), "Paso de Tizi n’Tichka en el Alto Atlas", "Tizi n’Tichka pass in the High Atlas", "Col de Tizi n’Tichka dans le Haut Atlas"],
  imlil: [lib("unsplash_dDqLYU6WCaM_abc0452d.jpg"), "Valle de Imlil en el Alto Atlas", "Imlil Valley in the High Atlas", "Vallée d’Imlil dans le Haut Atlas"],
  akchour: [lib("pexels_333826_cd6cfa9a.jpg"), "Río entre las rocas en Akchour", "River running through rocks in Akchour", "Rivière entre les rochers à Akchour"],
  ifrane: [lib("unsplash_WJD8XJGyPQ4_8bee1b13.jpg"), "Paisaje de Ifrane", "Landscape in Ifrane", "Paysage d’Ifrane"],
  sidiAli: ["slots/poi.sidiali.gallery.2/5274daa2d93b4f8db63116cd6c088251.webp", "Lago Aguelmame Sidi Ali", "Aguelmame Sidi Ali lake", "Lac Aguelmame Sidi Ali"],
  ouzoud: [pexels(30396984), "Cascadas de Ouzoud", "Ouzoud Falls", "Cascades d’Ouzoud"],
  rif: [lib("pexels_30412713_65779c78.jpg"), "Paisaje del Rif", "Rif landscape", "Paysage du Rif"],
  midelt: [lib("unsplash_CXvleVCMsL0_73e2de60.jpg"), "Paisaje del entorno de Midelt", "Landscape around Midelt", "Paysage des environs de Midelt"],
  roses: ["slots/poi.rosevalley.gallery.0/17882fb4e9fd49d0879398ea0e50095d.webp", "Capullos de rosa", "Rosebuds", "Boutons de rose"],
  draa: ["slots/poi.draa.gallery.0/73865f4b43e6438eb8192e40537d88bd.webp", "Valle del Drâa", "Drâa Valley", "Vallée du Drâa"],
  spartel: [lib("pexels_36244505_fb5f574a.jpg"), "Faro del cabo Espartel", "Cape Spartel lighthouse", "Phare du cap Spartel"],
  hercules: ["slots/poi.grutashercules.gallery.1/dbfb8419aa86403593c8fad30f92344b.webp", "Grutas de Hércules", "Caves of Hercules", "Grottes d’Hercule"],
  jemaa: [lib("pexels_33551412_d17beb2d.jpg"), "Plaza Jemaa el-Fna, Marrakech", "Jemaa el-Fna square, Marrakech", "Place Jemaa el-Fna, Marrakech"],
  chefchaouen: [lib("pexels_25070510_a3c00a93.jpg"), "Chefchaouen", "Chefchaouen", "Chefchaouen"],
  hassanII: [lib("migrated_9c0cd4ecc61d4f82a295513cff646af5.webp"), "Mezquita Hassan II, Casablanca", "Hassan II Mosque, Casablanca", "Mosquée Hassan-II, Casablanca"],
  rabat: [lib("pexels_31027334_467596ae.jpg"), "Rabat", "Rabat", "Rabat"],
  volubilis: [lib("pexels_37441415_b260ec7f.jpg"), "Ruinas romanas de Volubilis", "Roman ruins at Volubilis", "Ruines romaines de Volubilis"],
  meknes: [lib("migrated_0a00b6b62f8045ac93f2be1c49dd7a95.webp"), "Meknès", "Meknes", "Meknès"],
  fez: [lib("unsplash_LJZianTiCJI_285ddd09.jpg"), "Medina de Fez", "Fez medina", "Médina de Fès"],
  chouara: [lib("migrated_47b6d52ca6a849358104a93762f5b0df.webp"), "Tenerías Chouara, Fez", "Chouara tanneries, Fez", "Tanneries Chouara, Fès"],
  antiAtlas: [pexels(30108674), "Paisaje rocoso de Tafraoute, Anti-Atlas", "Rocky landscape near Tafraoute, Anti-Atlas", "Paysage rocheux de Tafraoute, Anti-Atlas"],
  tafraoute: [pexels(6745815), "Rocas pintadas de Tafraoute", "Painted rocks of Tafraoute", "Rochers peints de Tafraoute"],
  tea: [lib("439e2bd60b214d0681bf71f1379c8c7e.webp"), "Té a la menta marroquí", "Moroccan mint tea", "Thé à la menthe marocain"],
};

export const MOROCCO_PHOTOS = Object.fromEntries(
  Object.entries(photos).map(([key, [path]]) => [key, deliveryUrl(path)])
);
const captionKey = (url) => {
  const base = url?.split(/[?#]/)[0];
  return base?.match(/(?:^|\/)(xaluca\/(?:library|slots)\/[^?#]+)$/)?.[1] || base;
};
const captionsByPath = new Map(Object.values(photos).filter(([, es]) => es)
  .map(([path, es, en, fr]) => [captionKey(deliveryUrl(path)), { es, en, fr }]));

// Independently selected CMS photos of the same location, not URL rewrites.
for (const [path, key] of [
  [lib("pexels_3878114_0b214e19.jpg"), "aitBenHaddou"],
  [lib("pexels_33530297_3a0f2088.jpg"), "todra"],
  [lib("pexels_33530297_799a0b18.webp"), "todra"],
  [lib("pexels_30254940_fa67f360.jpg"), "tizi"],
]) {
  captionsByPath.set(`xaluca/${path}`, captionsByPath.get(`xaluca/${photos[key][0]}`));
}
captionsByPath.set("xaluca/slots/poi.boutaghrar.gallery.2/d54f791572c64e2883d91597fd3c72a2.webp", {
  es: "Retrato de un hombre con indumentaria tradicional", en: "Portrait of a man in traditional clothing", fr: "Portrait d’un homme en tenue traditionnelle",
});
captionsByPath.set("xaluca/slots/landmark.mirador-desierto.gallery.1/fc093d3636374e9ea8f25545369d0ff2.webp", {
  es: "Panorámica del Erg Chebbi", en: "Panoramic view of Erg Chebbi", fr: "Vue panoramique de l’Erg Chebbi",
});

export const moroccoPhotoCaption = (url, lang) => captionsByPath.get(captionKey(url))?.[lang];
