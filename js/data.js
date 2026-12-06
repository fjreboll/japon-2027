// Datos del viaje (estimaciones de diciembre de 2026). Edita aquí y la página se recalcula sola.
window.JP_DATA = {
 "etapas": [
  {
   "id": "TYO",
   "orden": 1,
   "ciudad": "Tokio (Haneda)",
   "fechas": "18 feb · 2 mar",
   "noches": 0,
   "lat": 35.55,
   "lon": 139.78,
   "tipo": "Vuelo"
  },
  {
   "id": "KYO",
   "orden": 2,
   "ciudad": "Kioto",
   "fechas": "18–22 feb",
   "noches": 5,
   "lat": 35.016,
   "lon": 135.782,
   "tipo": "Maratón"
  },
  {
   "id": "FUK",
   "orden": 3,
   "ciudad": "Fukuoka",
   "fechas": "23–25 feb",
   "noches": 3,
   "lat": 33.59,
   "lon": 130.42,
   "tipo": "Gastronomía"
  },
  {
   "id": "OSA",
   "orden": 4,
   "ciudad": "Osaka",
   "fechas": "26–27 feb",
   "noches": 2,
   "lat": 34.687,
   "lon": 135.526,
   "tipo": "Maratón"
  },
  {
   "id": "HAK",
   "orden": 5,
   "ciudad": "Hakone",
   "fechas": "28 feb–1 mar",
   "noches": 2,
   "lat": 35.233,
   "lon": 139.106,
   "tipo": "Onsen"
  }
 ],
 "alojamientos": [
  {
   "id": "K1",
   "etapa": "KYO",
   "nombre": "Hotel Resol Kyoto Kawaramachi Sanjo",
   "zona": "Kawaramachi-Sanjo",
   "eleccion": "Recomendado",
   "noches": 5,
   "usd_min": 95,
   "usd_max": 135,
   "cama": "Doble (hab. 16 m²)",
   "meta": "~1,5 km del Santuario Heian (~20 min a pie / ~8 min taxi)",
   "ventaja": "4 min a pie de Hankyu Kyoto-kawaramachi: tren directo a Nishikyogoku (largada). Nota 8,7 con 5.430 reseñas.",
   "contra": "No está pegado a la meta; vuelta en taxi o bus 5/32/46.",
   "confianza": "Likely",
   "fuente": "https://travel.rakuten.com/gbr/en-us/hotel_info_item/cnt_japan/sub_kyoto/cty_kyoto_city/10123456878464/"
  },
  {
   "id": "K2",
   "etapa": "KYO",
   "nombre": "Mitsui Garden Hotel Kyoto Sanjo",
   "zona": "Karasuma-Sanjo",
   "eleccion": "Alternativa",
   "noches": 5,
   "usd_min": 110,
   "usd_max": 150,
   "cama": "Doble",
   "meta": "~2,2 km del Santuario Heian",
   "ventaja": "Baño público (sentō) en el hotel para recuperar. Nota 8,5.",
   "contra": "Puede superar los USD 120 en semana de maratón.",
   "confianza": "Likely",
   "fuente": "https://hotelscombined.com/Hotel/Mitsui_Garden_Hotel_Kyoto_Sanjo.htm"
  },
  {
   "id": "K3",
   "etapa": "KYO",
   "nombre": "Hotel Heian no Mori (ahora Kyoto Marriott)",
   "zona": "Okazaki",
   "eleccion": "Fuera de presupuesto",
   "noches": 5,
   "usd_min": 180,
   "usd_max": 300,
   "cama": "Doble / queen",
   "meta": "~8 min a pie de la meta",
   "ventaja": "El más cercano a la meta; baño público.",
   "contra": "Se relanzó como Kyoto Marriott: precio probablemente muy sobre USD 120; lejos de la largada.",
   "confianza": "Guessing",
   "fuente": "https://www.ikyu.com/en-us/00900504/"
  },
  {
   "id": "F1",
   "etapa": "FUK",
   "nombre": "Dormy Inn Premium Hakata Canal City Mae",
   "zona": "Gion / Canal City",
   "eleccion": "Recomendado",
   "noches": 3,
   "usd_min": 110,
   "usd_max": 155,
   "cama": "Doble (semi-doble en las más baratas)",
   "meta": "—",
   "ventaja": "Onsen natural + sauna en el hotel; ~10 min a pie de Hakata y Nakasu (yatai). Nota 8,6.",
   "contra": "Febrero es temporada alta en este hotel: puede pasar de USD 120.",
   "confianza": "Likely",
   "fuente": "https://www.kayak.com/Fukuoka-Hotels-Dormy-Inn-Premium-Hakata-Canal-City-Mae-Natural-Hot-Spring.447005.ksp"
  },
  {
   "id": "F2",
   "etapa": "FUK",
   "nombre": "Daimaru Besso (ryokan, Futsukaichi Onsen)",
   "zona": "Futsukaichi",
   "eleccion": "Alternativa (1 noche)",
   "noches": 1,
   "usd_min": 210,
   "usd_max": 260,
   "cama": "Futones / camas según plan",
   "meta": "—",
   "ventaja": "Ryokan histórico con onsen de fuente propia, 15 min en tren de Hakata. Desde ¥16.610 por persona (2 por hab.).",
   "contra": "Cambio de alojamiento; sobre presupuesto.",
   "confianza": "Likely",
   "fuente": "https://www.gltjp.com/en/directory/item/18252/"
  },
  {
   "id": "O1",
   "etapa": "OSA",
   "nombre": "KKR Hotel Osaka",
   "zona": "Castillo de Osaka (Banbacho)",
   "eleccion": "Recomendado",
   "noches": 2,
   "usd_min": 110,
   "usd_max": 160,
   "cama": "Semi-doble con vista al castillo (17,1 m²)",
   "meta": "Frente al parque del castillo (meta) y junto al Gobierno Prefectural (largada)",
   "ventaja": "Largada y meta a pie. Nota 9,2. Pidan late check-out el 28 para ducharse antes de ir a Hakone.",
   "contra": "La cama semi-doble es angosta para dos; puede superar USD 120.",
   "confianza": "Likely",
   "fuente": "https://www.booking.com/hotel/jp/kkr-hotel-osaka.html"
  },
  {
   "id": "O2",
   "etapa": "OSA",
   "nombre": "APA Hotel Osaka Tanimachi 4-chome Ekimae",
   "zona": "Tanimachi 4-chome",
   "eleccion": "Alternativa",
   "noches": 2,
   "usd_min": 70,
   "usd_max": 110,
   "cama": "Doble compacta",
   "meta": "~8 min a pie del parque del castillo",
   "ventaja": "1 min de la estación; más barato.",
   "contra": "Habitaciones pequeñas (estándar APA).",
   "confianza": "Guessing",
   "fuente": "https://www3.apahotel.com/hotel/kansai/osaka/villa_osakatanimachi/gallery"
  },
  {
   "id": "H1",
   "etapa": "HAK",
   "nombre": "Hotel Kajikaso",
   "zona": "Hakone-Yumoto (junto al río)",
   "eleccion": "Recomendado",
   "noches": 2,
   "usd_min": 350,
   "usd_max": 500,
   "cama": "Hab. japonesa-occidental con baño privado al aire libre",
   "meta": "—",
   "ventaja": "En Yumoto: la llegada más corta el día de la maratón. Media pensión (cena + desayuno). Nota 8,8.",
   "contra": "Precio exacto no verificado para estas fechas.",
   "confianza": "Guessing",
   "fuente": "https://www.expedia.com/Hakone-Hotels-Hotel-Kajikaso.h8836139.Hotel-Information"
  },
  {
   "id": "H2",
   "etapa": "HAK",
   "nombre": "Mizunoto",
   "zona": "Kowakudani",
   "eleccion": "Alternativa",
   "noches": 2,
   "usd_min": 300,
   "usd_max": 430,
   "cama": "Las habitaciones con onsen privado son twin (2 camas)",
   "meta": "—",
   "ventaja": "Nota 9,4; habitación de 35 m² con onsen privado al aire libre.",
   "contra": "22 min en auto desde Yumoto; sin cama compartida en las hab. con onsen.",
   "confianza": "Likely",
   "fuente": "https://www.hotels.com/ho584642/mizunoto-hakone-japan/"
  },
  {
   "id": "H3",
   "etapa": "HAK",
   "nombre": "Hakone Yumoto Onsen Hotel Yaeikan",
   "zona": "Hakone-Yumoto",
   "eleccion": "Económica",
   "noches": 2,
   "usd_min": 200,
   "usd_max": 300,
   "cama": "Futones (habitación japonesa)",
   "meta": "—",
   "ventaja": "5 min a pie de la estación; baños privados interior y exterior gratis con reserva; cenas en la habitación.",
   "contra": "Nota más baja (3,9/5); el onsen privado no está en la habitación.",
   "confianza": "Guessing",
   "fuente": "https://travel.rakuten.com/aus/en-us/hotel_info_item/cnt_japan/sub_kanagawa_prefecture/cty_hakone_town/10123456863590/"
  }
 ],
 "itinerario": [
  {
   "fecha": "2027-02-18",
   "dia": "Jue 18",
   "etapa": "KYO",
   "plan": "Llegada a Haneda 17:35 → Keikyu a Shinagawa → Nozomi a Kioto",
   "traslado": "Tren",
   "hito": ""
  },
  {
   "fecha": "2027-02-19",
   "dia": "Vie 19",
   "etapa": "KYO",
   "plan": "Trote suave · retiro de dorsal en Miyako-Messe (13:30–20:00) · Pokémon Center Kyoto (SUINA Muromachi 2F)",
   "traslado": "Metro",
   "hito": "Pokémon"
  },
  {
   "fecha": "2027-02-20",
   "dia": "Sáb 20",
   "etapa": "KYO",
   "plan": "Strides · ciruelos de Kitano Tenmangu · descanso",
   "traslado": "Bus",
   "hito": ""
  },
  {
   "fecha": "2027-02-21",
   "dia": "Dom 21",
   "etapa": "KYO",
   "plan": "MARATÓN DE KIOTO · 09:00 Takebishi Stadium → meta en el Santuario Heian",
   "traslado": "A pie / tren",
   "hito": "Maratón"
  },
  {
   "fecha": "2027-02-22",
   "dia": "Lun 22",
   "etapa": "KYO",
   "plan": "Ohara: Sanzen-in (cierra 16:30) · recuperación",
   "traslado": "Metro + bus",
   "hito": ""
  },
  {
   "fecha": "2027-02-23",
   "dia": "Mar 23",
   "etapa": "FUK",
   "plan": "Feriado · Nozomi a Hakata · Pokémon Center Fukuoka (Hakata Marui 2F) · yatai en Nakasu",
   "traslado": "Tren",
   "hito": "Pokémon"
  },
  {
   "fecha": "2027-02-24",
   "dia": "Mié 24",
   "etapa": "FUK",
   "plan": "Dazaifu (ciruelos) · onsen en Futsukaichi",
   "traslado": "Tren",
   "hito": ""
  },
  {
   "fecha": "2027-02-25",
   "dia": "Jue 25",
   "etapa": "FUK",
   "plan": "Itoshima: torii de Futamigaura, costa y cafés",
   "traslado": "Bus",
   "hito": ""
  },
  {
   "fecha": "2027-02-26",
   "dia": "Vie 26",
   "etapa": "OSA",
   "plan": "Mizuho/Nozomi a Shin-Osaka · dorsal en INTEX Osaka (11:00–19:00)",
   "traslado": "Tren",
   "hito": ""
  },
  {
   "fecha": "2027-02-27",
   "dia": "Sáb 27",
   "etapa": "OSA",
   "plan": "Pokémon Café + Pokémon Center Osaka DX · ciruelos del castillo · enviar maletas a Hakone (takkyubin)",
   "traslado": "Metro",
   "hito": "Pokémon"
  },
  {
   "fecha": "2027-02-28",
   "dia": "Dom 28",
   "etapa": "HAK",
   "plan": "MARATÓN DE OSAKA · 09:15 · late check-out · ~14:30 Hikari a Odawara → Hakone · cena en el ryokan",
   "traslado": "Tren",
   "hito": "Maratón"
  },
  {
   "fecha": "2027-03-01",
   "dia": "Lun 1",
   "etapa": "HAK",
   "plan": "Día en Hakone: Tozan, Gora, teleférico a Owakudani, lago Ashi · onsen",
   "traslado": "Freepass",
   "hito": ""
  },
  {
   "fecha": "2027-03-02",
   "dia": "Mar 2",
   "etapa": "TYO",
   "plan": "Mañana tranquila · salida ~14:00 → Odawara → Shinagawa → Haneda · vuelo 19:45",
   "traslado": "Tren",
   "hito": "Vuelo"
  }
 ],
 "transporte": [
  {
   "id": "T1",
   "fecha": "18 feb",
   "tramo": "Haneda → Shinagawa",
   "servicio": "Keikyu",
   "yen_pp": 330,
   "confianza": "Likely",
   "fuente": ""
  },
  {
   "id": "T2",
   "fecha": "18 feb",
   "tramo": "Shinagawa → Kioto",
   "servicio": "Nozomi (reservado)",
   "yen_pp": 14170,
   "confianza": "Likely",
   "fuente": ""
  },
  {
   "id": "T3",
   "fecha": "23 feb",
   "tramo": "Kioto → Hakata",
   "servicio": "Nozomi (reservado)",
   "yen_pp": 16400,
   "confianza": "Guessing",
   "fuente": ""
  },
  {
   "id": "T4",
   "fecha": "26 feb",
   "tramo": "Hakata → Shin-Osaka",
   "servicio": "Mizuho/Nozomi (reservado)",
   "yen_pp": 15600,
   "confianza": "Likely",
   "fuente": "https://en.japantravel.com/guide/sanyo-shinkansen-line/72296"
  },
  {
   "id": "T5",
   "fecha": "28 feb",
   "tramo": "Shin-Osaka → Odawara",
   "servicio": "Hikari (no reservado)",
   "yen_pp": 11930,
   "confianza": "Certain",
   "fuente": "https://ekitan.com/en/article/osaka-to-odawara-shinkansen"
  },
  {
   "id": "T6",
   "fecha": "28 feb–2 mar",
   "tramo": "Hakone Freepass 2 días (desde Odawara)",
   "servicio": "Tozan, cable, teleférico, barco, buses",
   "yen_pp": 6100,
   "confianza": "Guessing",
   "fuente": ""
  },
  {
   "id": "T7",
   "fecha": "2 mar",
   "tramo": "Odawara → Shinagawa",
   "servicio": "Hikari/Kodama",
   "yen_pp": 3600,
   "confianza": "Guessing",
   "fuente": ""
  },
  {
   "id": "T8",
   "fecha": "2 mar",
   "tramo": "Shinagawa → Haneda",
   "servicio": "Keikyu",
   "yen_pp": 330,
   "confianza": "Likely",
   "fuente": ""
  }
 ],
 "supuestos": [
  {
   "clave": "usd_jpy",
   "valor": 157,
   "descripcion": "Tipo de cambio de referencia (¥ por USD), Wise, dic 2026",
   "fuente": "https://wise.com/us/currency-converter/usd-to-jpy-rate"
  },
  {
   "clave": "personas",
   "valor": 2,
   "descripcion": "Viajeros",
   "fuente": ""
  }
 ],
 "pendientes": [
  {
   "id": "P1",
   "tarea": "Ryokan en Hakone con onsen privado (28 feb y 1 mar)",
   "plazo": "Cuanto antes",
   "etapa": "HAK"
  },
  {
   "id": "P2",
   "tarea": "Hotel en Kioto (18–22 feb, semana de maratón)",
   "plazo": "Cuanto antes",
   "etapa": "KYO"
  },
  {
   "id": "P3",
   "tarea": "Hotel en Osaka cerca de la largada (26–27 feb)",
   "plazo": "Cuanto antes",
   "etapa": "OSA"
  },
  {
   "id": "P4",
   "tarea": "Hotel en Fukuoka (23–25 feb)",
   "plazo": "Enero 2027",
   "etapa": "FUK"
  },
  {
   "id": "P5",
   "tarea": "Pokémon Café Osaka (27 feb)",
   "plazo": "~27 ene 2027",
   "etapa": "OSA"
  },
  {
   "id": "P6",
   "tarea": "Shinkansen 18 feb · Shinagawa → Kioto",
   "plazo": "1 mes antes",
   "etapa": "KYO"
  },
  {
   "id": "P7",
   "tarea": "Shinkansen 23 feb · Kioto → Hakata (feriado)",
   "plazo": "1 mes antes",
   "etapa": "FUK"
  },
  {
   "id": "P8",
   "tarea": "Shinkansen 26 feb · Hakata → Shin-Osaka",
   "plazo": "1 mes antes",
   "etapa": "OSA"
  },
  {
   "id": "P9",
   "tarea": "Shinkansen 28 feb · Shin-Osaka → Odawara",
   "plazo": "1 mes antes",
   "etapa": "HAK"
  },
  {
   "id": "P10",
   "tarea": "Late check-out en Osaka y envío de maletas a Hakone (takkyubin)",
   "plazo": "Al llegar a Osaka",
   "etapa": "OSA"
  }
 ],
 "kanji": {
  "KYO": "京都",
  "FUK": "福岡",
  "OSA": "大阪",
  "HAK": "箱根",
  "TYO": "東京"
 }
};
