const catalogo = {
    desinfectantes: [
        {
            grupo: "Clorizide",
            marca: "Spin",
            descripcion: "Cloro estabilizado al 91%. Ideal para mantener el agua cristalina y libre de bacterias por más tiempo.",
            imagenPrincipal: "CLORIZIDE-91.png",
            variantes: [
                { 
                    subtitulo: "Grano", 
                    imagen: "CLORIZIDE-91.png",
                    pesos: ["1.25 Kg", "4.5 Kg", "11.5 Kg", "21 Kg"] 
                },
                { 
                    subtitulo: "Tableta", 
                    imagen: "CLORIZIDE-91.png",
                    pesos: ["1.8 Kg", "4 Kg", "11Kg"] 
                }
            ]
        },
        {
            grupo: "Trizide",
            marca: "Spin",
            descripcion: "Triple acción: desinfectante, algicida y clarificante en un solo producto para un mantenimiento simplificado.",
            imagenPrincipal: "TRIZIDE.png",
            variantes: [
                { 
                    subtitulo: "Trizide 65% Grano", 
                    imagen: "TRIZIDE.png",
                    pesos: ["1.35 Kg", "4.2 Kg", "12 Kg", "20 Kg"] 
                },
                { 
                    subtitulo: "Trizide 65% Tableta", 
                    imagen: "TRIZIDE.png",
                    pesos: ["1.8 Kg", "4 Kg", "11 Kg"] 
                }
            ]
        },
        {
            grupo: "Shock Correctivo",
            marca: "Spin",
            descripcion: "Tratamiento de choque para eliminar rápidamente contaminantes, algas y devolver la transparencia al agua.",
            imagenPrincipal: "SHOCK-CORRECTIVO.png",
            variantes: [
                { 
                    subtitulo: "Granular", 
                    imagen: "SHOCK-CORRECTIVO.png",
                    pesos: ["1.2 Kg", "4 Kg", "10 Kg", "18 Kg"] 
                }
            ]
        },
         {
            grupo: "Tricloro",
            marca: "poolcare",
            descripcion: "Cloro estabilizado de alta concentración (91%). Ideal para mantener la desinfección diaria de la piscina de forma eficiente y económica.",
            imagenPrincipal: "tricloro.png",
            variantes: [
                { 
                    subtitulo: "Tricloro en grano", 
                    imagen: "tricloro azul.png",
                    pesos: ["1 Kg", "5 Kg", "10 Kg", "25 Kg", "50 KG"] 
                },
                { 
                    subtitulo: "Tricloro en tableta", 
                    imagen: "tricloro rojo.png",
                    pesos: ["tambito 5 tab", "5 Kg", "10 Kg", "25 Kg", "50 KG"] 
                }
            ]
        }
    ],

    balanceadores: [
        {
            grupo: "Alcalos",
            marca: "Spin",
            descripcion: "Incrementador de alcalinidad total. Evita variaciones bruscas del pH y protege los equipos.",
            imagenPrincipal: "ALCALOS.png",
            variantes: [
                { 
                    subtitulo: "Alcalos", 
                    imagen: "ALCALOS.png",
                    pesos: ["5 Kg", "13 Kg"] 
                }
            ]
        },
        {
            grupo: "Alkalin",
            marca: "Spin",
            descripcion: "Subidor de pH rápido. Mejora el confort del bañista y optimiza la efectividad del cloro.",
            imagenPrincipal: "ALKALIN.png",
            variantes: [
                { 
                    subtitulo: "Alkalin Grano", 
                    imagen: "ALKALIN.png",
                    pesos: ["1.3 Kg", "5 Kg", "13 Kg"] 
                }
            ]
        },
        {
            grupo: "Acidet",
            marca: "Spin",
            descripcion: "Bajador de pH y alcalinidad. Previene incrustaciones de sarro y turbidez en el agua.",
            imagenPrincipal: "ACIDET.png",
            variantes: [
                { 
                    subtitulo: "Acidet Grano", 
                    imagen: "ACIDET.png",
                    pesos: ["1.9 Kg","6.5 Kg", "16 Kg"] 
                }
            ]
        },
        {
            grupo: "Ácido Muriático",
            marca: "Casa de la Limpieza",
            descripcion: "Regulador químico de pH y desincrustante para paredes, cerámica y superficies de piscina.",
            imagenPrincipal: "acido.jpg",
            variantes: [
                {
                    subtitulo: "Ácido Muriático al 30%",
                    imagen: "acido.jpg",
                    pesos: ["1 Galón"]
                }
            ]
        },
       
    ],

    clarificantes: [
         {
            grupo: "Cristalin Platinum",
            marca: "Spin",
            descripcion: "Clarificante líquido de alta potencia. Agrupa partículas pequeñas para que el filtro las retenga fácilmente.",
            imagenPrincipal: "CRISTALIN-PLATINUM.png",
            variantes: [
                { 
                    subtitulo: "Cristalin Platinum", 
                    imagen: "CRISTALIN-PLATINUM.png",
                    pesos: ["1 L", "5 L", "10 L"] 
                }
            ]
        },
        {
            grupo: "Cristalin Green",
            marca: "Spin",
            descripcion: "Especializado en eliminar la turbidez verde causada por algas suspendidas en el agua.",
            imagenPrincipal: "CRISTALIN-GREEN.png",
            variantes: [
                { 
                    subtitulo: "Cristalin Green", 
                    imagen: "CRISTALIN-GREEN.png",
                    pesos: ["1 L"] 
                }
            ]
        },
        {
            grupo: "Clarit Plus",
            marca: "Spin",
            descripcion: "Coagulante y floculante. Ideal para limpiezas profundas y recuperación de aguas muy turbias.",
            imagenPrincipal: "CLARIT-PLUS.png",
            variantes: [
                { 
                    subtitulo: "Clarit Plus", 
                    imagen: "CLARIT-PLUS.png",
                    pesos: ["1 L", "5 L", "10 L"] 
                }
            ]
        },
        {
           grupo: "Algicín",
    marca: "Spin",
    descripcion: "Poderoso algicida preventivo y correctivo. Ideal para eliminar el aspecto verdoso y las paredes resbaladizas, manteniendo el agua cristalina.",
    imagenPrincipal: "algicin.png",
    variantes: [
        { 
            subtitulo: "Algicín Líquido", 
            imagen: "algicin.png",
            pesos: ["5 KG", "8 KG"] 
        }
    ]
        }
    ],
  

equipos: [
    {
        grupo: "Bomba Pentair SuperFlo",
        marca: "Pentair",
        descripcion: "Bomba de alto rendimiento, silenciosa y de fácil mantenimiento. Ideal para la circulación eficiente en piscinas residenciales estándar.",
        imagenPrincipal: "SuperFlo.png",
        variantes: [
            { 
                subtitulo: "Super Flo", 
                imagen: "SuperFlo.png",
                pesos: ["0.75 HP", "1.0 HP", "1.5 HP", "2.0 HP"] 
            }
        ]
    },
    {
        grupo: "Bomba Hayward",
        marca: "Hayward",
        descripcion: "El estándar de la industria en eficiencia y durabilidad. Cuenta con un motor de alto rendimiento y una canasta extragrande para hojas.",
        imagenPrincipal: "HaywardSuperPump.jpg",
        variantes: [
            { 
                subtitulo: "Super Pump", 
                imagen: "HaywardSuperPump.jpg",
                pesos: [ "0.75 HP", "1.0 HP", "1.5 HP", "2.0 HP"] 
            }
        ]
    },
    {
        grupo: "Filtros de Arena SandDollar",
        marca: "Pentair",
        descripcion: "Filtros termoplásticos moldeados en una sola pieza. Ofrecen una excelente filtración física con una válvula de montaje superior muy fácil de operar.",
        imagenPrincipal: "filtropentair.png",
        variantes: [
            { 
                subtitulo: "Serie SD (Top Mount)", 
                imagen: "filtropentair.png",
                pesos: ["SD 40", "SD 60", "SD 70", "SD 80"] 
            }
        ]
    },
    {
        grupo: "Filtros de Cartucho StarClear",
        marca: "Hayward",
        descripcion: "Sistemas de filtración por cartucho de alta claridad. No requieren retrolavado, lo que ahorra miles de litros de agua y químicos.",
        imagenPrincipal: "filtrohayward.png",
        variantes: [
            { 
                subtitulo: "Elementos de Poliéster", 
                imagen: "filtrohayward.png",
                pesos: ["C500", "C900", "C1200"] 
            }
        ]
    },
    {
        grupo: "Filtro ProSeries S310T (30\")",
        marca: "Hayward",
        descripcion: "Filtro de arena de gran capacidad construido en material polimérico anticorrosivo. Incluye válvula selectora superior VariFlo de 2 pulgadas.",
        imagenPrincipal: "filtrohaywards310t.png",
        variantes: [
            { 
                subtitulo: "Montaje Superior (Top)", 
                imagen: "filtrohaywards310t.png",
                pesos: ["ProSeries 30\" - Válvula 2\""] 
            }
        ]
    }
    ,
    {
        grupo: "Clorinadores Automáticos",
        marca: "Hayward / Pentair",
        descripcion: "Dosificadores automáticos para tabletas de cloro con válvula de control de flujo y tapa de seguridad.",
        imagenPrincipal: "clorinadores.png",
        variantes: [
            {
                subtitulo: "Hayward CL200",
                imagen: "clorinadorhayward.jpeg",
                pesos: ["En Línea (Inline)", "Tabletas 1\" y 3\""]
            },
            {
                subtitulo: "Pentair Rainbow 320",
                imagen: "clorinadorpentair.jpg",
                pesos: ["Fuera de Línea (Offline)", "Tabletas 1\" y 3\""]
            }
        ]
    },
    {
        grupo: "Faros para Piscina",
        marca: "Hayward / Pentair",
        descripcion: "Iluminación LED subacuática para piscina.",
        imagenPrincipal: "Kit_de_iluminación.png",
        variantes: [
            {
                subtitulo: "Nicheless LED Hayward",
                imagen: "faronicheles.png",
                pesos: ["Color", "Blanco"]
            },
            {
                subtitulo: "GloBrite LED 12V Pentair",
                imagen: "Pentair-lt-globrite-12v-50-White.png",
                pesos: ["Color 12V", "Blanco 12V"]
            },
            {
                subtitulo: "Nicho para GloBrite",
                imagen: "globrite_nicho-510x600.jpg",
                pesos: ["Instalación GloBrite"]
            }
        ]
    },
    {
        grupo: "Timers y Transformadores",
        marca: "Intermatic / Pentair",
        descripcion: "Temporizadores para bombas y calentadores, y transformador de seguridad de bajo voltaje para iluminación subacuática.",
        imagenPrincipal: "timer-y-transformador.jpeg",
        variantes: [
            {
                subtitulo: "Electrónico Intermatic EH40",
                imagen: "intermatic-electronico.jpeg",
                pesos: ["240V (220V)", "DPST"]
            },
            {
                subtitulo: "Mecánico Intermatic T101P3",
                imagen: "timer120.jpeg",
                pesos: ["120V (110V)", "SPST / Tipo 3R"]
            },
            {
                subtitulo: "Transformador Pentair PS300",
                imagen: "transformador.jpeg",
                pesos: ["300W Max", "Salida 12/13/14 VAC"]
            }
        ]
    },
   
],
limpieza: [
        {
            grupo: "Recoge Hojas",
            marca: "Poolcenter",
            descripcion: "Redes resistentes para retirar hojas, insectos y residuos de superficie o fondo.",
            imagenPrincipal: "recogehojas.jpeg",
            variantes: [
                {
                    subtitulo: "Tipos de Red",
                    imagen: "recogehojas.jpeg",
                    pesos: ["Plano (Superficie)", "Con Bolsa (Fondo)", "Marco Reforzado"]
                }
            ]
        },
       {
            grupo: "Manerales Telescópicos",
            marca: "Aquapro / Pentair",
            descripcion: "Tubos de aluminio extensibles compatibles con cepillos, recoge hojas y cabezales limpia fondos.",
            imagenPrincipal: "maneral.jpeg",
            variantes: [
                {
                    subtitulo: "Aquapro",
                    imagen: "maneral.jpeg",
                    pesos: ["8 - 16 ft"]
                },
                {
                    subtitulo: "Pentair Rainbow",
                    imagen: "maneral.jpeg",
                    pesos: ["24 ft"]
                }
            ]
        },
        {
            grupo: "Cabezales Limpia Fondos",
            marca: "Poolcenter",
            descripcion: "Cabezales de aspirado con buen peso o ruedas para aspirado uniforme.",
            imagenPrincipal: "limpiafondos.jpeg",
            variantes: [
                {
                    subtitulo: "Modelos",
                    imagen: "limpiafondos.jpeg",
                    pesos: ["Profesional", "Con cepillos laterales"]
                }
            ]
        },
        {
            grupo: "Cepillos para Piscina",
            marca: "Poolcenter",
            descripcion: "Cepillos de cerda metálica y nylon con respaldo reforzado para limpieza de paredes y fondo.",
            imagenPrincipal: "cepillos.jpeg",
            variantes: [
                {
                    subtitulo: "Cerda Metálica",
                    imagen: "cepillocerdametalica.jpeg",
                    pesos: ["5 pulgadas", "10 pulgadas", "18 pulgadas"]
                },
                {
                    subtitulo: "Cerda de Nylon",
                    imagen: "cepillonylon.jpeg",
                    pesos: ["18 pulgadas"]
                }
            ]
        },
        {
            grupo: "Mangueras y Adaptadores",
            marca: "Poolcenter",
            descripcion: "Mangueras flexibles para aspiración en distintos largos y adaptadores para conexión a skimmer o cabezales.",
            imagenPrincipal: "mangueras.png",
            variantes: [
                {
                    subtitulo: "Mangueras de Aspiración",
                    imagen: "mangueras.png",
                    pesos: ["25 ft", "30 ft", "35 ft", "40 ft", "50 ft"]
                },
                {
                    subtitulo: "Adaptadores para Manguera",
                    imagen: "adaptador-manguera.png",
                    pesos: ["1.5\"", "2\"", "Universal / Rosca"]
                }
            ]
        },
        {
            grupo: "Flotadores para Cloro",
            marca: "Poolcenter",
            descripcion: "Dispensadores flotantes para dosificación continua de tabletas de cloro en piscinas.",
            imagenPrincipal: "flotador.jpeg",
            variantes: [
                {
                    subtitulo: "Estándar",
                    imagen: "flotador.jpeg",
                    pesos: ["Tabletas 1\" y 3\""]
                },
                
            ]
        },
        {
            grupo: "Flik",
            marca: "Spin",
            descripcion: "Desengrasante especializado para remover grasa, aceites y residuos en filtros de cartucho.",
            imagenPrincipal: "flik.jpeg",
            variantes: [
                {
                    subtitulo: "Desengrasante para Filtros de Cartucho",
                    imagen: "flik-spin.png",
                    pesos: ["1.6 kg (3.52 lb)"]
                }
            ]
        },
        {
            grupo: "Desox",
            marca: "Spin",
            descripcion: "Desmanchador especializado para eliminar manchas de óxido en superficies y piscinas.",
            imagenPrincipal: "desox.jpeg",
            variantes: [
                {
                    subtitulo: "Desmanchador de Óxido",
                    imagen: "desox-spin.png",
                    pesos: ["550 ml (18.59 fl. oz.)"]
                }
            ]
        },
    ],

    analisis: [
        {
            grupo: "Test Kits y Reactivos",
            marca: "Poolcenter",
            descripcion: "Medición rápida de cloro, pH y repuestos líquidos de calibración.",
            imagenPrincipal: "kitsreac.jpeg",
            variantes: [
                {
                    subtitulo: "Kits de Prueba",
                    imagen: "test.jpeg",
                    pesos: ["Test Kit 2 en 1 (Cloro/pH)", "Test Kit Profesional"]
                },
                {
                    subtitulo: "Reactivos",
                    imagen: "reactivos.jpeg",
                    pesos: ["OTO (Cloro)", "Phenol (pH)"]
                }
            ]
        },
        {
            grupo: "Sales",
            marca: "Spin / AquaSalt",
            descripcion: "Sales de alta pureza para cloración salina, piscinas y ablandadores.",
            imagenPrincipal: "sales.jpeg",
            variantes: [
                {
                    subtitulo: "Sal de Mar Pellets (Ablandador)",
                    imagen: "salpellet.jpeg",
                    pesos: ["50 lb (22.67 kg) — Spin"]
                },
                {
                    subtitulo: "Sal Entera de Mar para Piscina",
                    imagen: "salentera.jpeg",
                    pesos: ["25 kg — Spin"]
                },
                {
                    subtitulo: "AquaSalt (Cloración Salina)",
                    imagen: "aquasal.jpeg",
                    pesos: ["40 lb (18.1 kg)"]
                }
            ]
        },
        {
            grupo: "Arenas Sílicas",
            marca: "Spin / Standard",
            descripcion: "Medios filtrantes granulados para filtros de arena de piscinas.",
            imagenPrincipal: "ARENAS.webp",
            variantes: [
                {
                    subtitulo: "Arena Sílica Spin",
                    imagen: "arenaspin.jpeg",
                    pesos: ["25 kg (Malla 20-30)"]
                },
                {
                    subtitulo: "Arena Sílica Estándar",
                    imagen: "arenastandar.jpeg",
                    pesos: ["50 lb (22.68 kg)"]
                }
            ]
        }
    ],
};