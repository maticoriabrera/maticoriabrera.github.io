const GUEST_DATA = {
 address: 'Alojamiento de ejemplo\nZona Loreto, Milano (MI), Italia\nPiso e interno: por completar',
 ssid:'MilanoGuest (demo)',password:'Ejemplo2026',
 location:'https://www.google.com/maps/search/?api=1&query=Piazzale+Loreto+Milano',
 rules:[
 'Mantener limpios y ordenados los espacios comunes.',
 'Respetar los horarios de descanso, de 22:00 a 07:00.',
 'Desechar la basura regularmente, respetando las normas de separación de residuos.',
 'Vaciar los cestos de basura antes de la limpieza del departamento.',
 'Lavar y guardar los utensilios de cocina después de utilizarlos.',
 'Comunicar cualquier desperfecto o problema al administrador.'
 ],
 emergency:[{number:'112',name:'Emergencias'},{number:'113',name:'Policía nacional'},{number:'115',name:'Bomberos'}],
 waste:[
 {name:'Papel y cartón',image:'assets/residuo-1.webp'},
 {name:'Plástico y metal',image:'assets/residuo-2.webp'},
 {name:'Vidrio',image:'assets/residuo-3.webp'},
 {name:'Orgánico',image:'assets/residuo-4.webp'},
 {name:'Indiferenciado',image:'assets/residuo-5.webp'}
 ],
 categories:[['Transporte','trasporto pubblico'],['Supermercados','supermercati'],['Farmacias','farmacie'],['Restaurantes y cafeterías','ristoranti e bar'],['Lavanderías','lavanderie'],['Gimnasios, belleza y estética','palestre parrucchieri centri estetici']].map(([name,q])=>({name,url:'https://www.google.com/maps/search/?api=1&query='+encodeURIComponent(q+' vicino Piazzale Loreto Milano')}))
};

const LANG_DATA = {
  "es": {
    "ui": {
      "brand": "Mi alojamiento",
      "eyebrow": "TU GUÍA DURANTE LA ESTANCIA",
      "welcome": "¡Bienvenido a Milán!",
      "subtitle": "Toda la información que necesitás, en un solo lugar.",
      "stay": "Información del alojamiento",
      "addressTitle": "Dirección y ubicación",
      "location": "Ver ubicación en Google Maps",
      "wifi": "Conexión Wi-Fi",
      "network": "Nombre de la red",
      "password": "Contraseña",
      "near": "Servicios y lugares cercanos",
      "intro": "Elegí una categoría para encontrar lo que necesitás cerca del alojamiento.",
      "useful": "Información útil",
      "rules": "Reglas de la casa",
      "rulesSub": "Normas de convivencia",
      "emergency": "Emergencias",
      "waste": "Gestión de residuos",
      "wasteSub": "Separación y reciclaje",
      "footer": "Mi alojamiento en Milano",
      "beta": "Versión beta · Datos ilustrativos · Búsquedas de demostración en Google Maps",
      "mapHint": "Ver en el mapa ↗",
      "wasteAria": "Categorías de residuos",
      "language": "Idioma",
      "city": "Milán"
    }
  },
  "it": {
    "ui": {
      "brand": "Il mio alloggio",
      "eyebrow": "LA TUA GUIDA DURANTE IL SOGGIORNO",
      "welcome": "Benvenuto a Milano!",
      "subtitle": "Tutte le informazioni di cui hai bisogno, in un unico posto.",
      "stay": "Informazioni sull’alloggio",
      "addressTitle": "Indirizzo e posizione",
      "location": "Vedi la posizione su Google Maps",
      "wifi": "Connessione Wi-Fi",
      "network": "Nome della rete",
      "password": "Password",
      "near": "Servizi e luoghi nelle vicinanze",
      "intro": "Scegli una categoria per trovare ciò che ti serve vicino all’alloggio.",
      "useful": "Informazioni utili",
      "rules": "Regole della casa",
      "rulesSub": "Regole di convivenza",
      "emergency": "Emergenze",
      "waste": "Gestione dei rifiuti",
      "wasteSub": "Raccolta differenziata e riciclo",
      "footer": "Il mio alloggio a Milano",
      "beta": "Versione beta · Dati dimostrativi · Ricerche di esempio su Google Maps",
      "mapHint": "Vedi sulla mappa ↗",
      "wasteAria": "Categorie di rifiuti",
      "language": "Lingua",
      "city": "Milano"
    },
    "address": "Alloggio di esempio\nZona Loreto, Milano (MI), Italia\nPiano e interno: da completare",
    "rules": [
      "Mantenere puliti e ordinati gli spazi comuni.",
      "Rispettare gli orari di riposo, dalle 22:00 alle 07:00.",
      "Gettare regolarmente i rifiuti, rispettando le regole della raccolta differenziata.",
      "Svuotare i cestini prima della pulizia dell’appartamento.",
      "Lavare e riporre gli utensili da cucina dopo averli utilizzati.",
      "Segnalare qualsiasi guasto o problema al gestore."
    ],
    "emergency": [
      "Emergenze",
      "Polizia di Stato",
      "Vigili del fuoco"
    ],
    "waste": [
      "Carta e cartone",
      "Plastica e metalli",
      "Vetro",
      "Organico",
      "Indifferenziato"
    ],
    "categories": [
      "Trasporti",
      "Supermercati",
      "Farmacie",
      "Ristoranti e bar",
      "Lavanderie",
      "Palestre, bellezza ed estetica"
    ]
  },
  "en": {
    "ui": {
      "brand": "My accommodation",
      "eyebrow": "YOUR GUIDE DURING YOUR STAY",
      "welcome": "Welcome to Milan!",
      "subtitle": "All the information you need, in one place.",
      "stay": "Accommodation information",
      "addressTitle": "Address and location",
      "location": "View location on Google Maps",
      "wifi": "Wi-Fi connection",
      "network": "Network name",
      "password": "Password",
      "near": "Nearby services and places",
      "intro": "Choose a category to find what you need near your accommodation.",
      "useful": "Useful information",
      "rules": "House rules",
      "rulesSub": "Shared living guidelines",
      "emergency": "Emergencies",
      "waste": "Waste disposal",
      "wasteSub": "Waste sorting and recycling",
      "footer": "My accommodation in Milan",
      "beta": "Beta version · Sample data · Demo searches on Google Maps",
      "mapHint": "View on map ↗",
      "wasteAria": "Waste categories",
      "language": "Language",
      "city": "Milan"
    },
    "address": "Sample accommodation\nLoreto area, Milan (MI), Italy\nFloor and apartment number: to be completed",
    "rules": [
      "Keep shared spaces clean and tidy.",
      "Respect quiet hours, from 22:00 to 07:00.",
      "Dispose of rubbish regularly, following waste sorting rules.",
      "Empty the bins before the apartment is cleaned.",
      "Wash and put away kitchen utensils after use.",
      "Report any faults or problems to the property manager."
    ],
    "emergency": [
      "Emergencies",
      "State Police",
      "Fire brigade"
    ],
    "waste": [
      "Paper and cardboard",
      "Plastic and metal",
      "Glass",
      "Organic waste",
      "General waste"
    ],
    "categories": [
      "Transport",
      "Supermarkets",
      "Pharmacies",
      "Restaurants and cafés",
      "Laundries",
      "Gyms, beauty and personal care"
    ]
  }
};
