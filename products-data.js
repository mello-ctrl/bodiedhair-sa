const WIG_PRODUCTS = [
    {
        id: 1,
        name: "Muse Bob",
        hairType: "Raw Vietnamese Hair",
        description: "10\" Raw Vietnamese hair with 13x4 lace (HD or transparent). Sizes S, M, L.",
        images: [
            "images/muse-bob-1.jpeg",
            "images/muse-bob-2.jpeg",
            "images/muse-bob-3.jpeg"
        ],
        videos: [],
        laceOptions: [
            { label: "10\" — 13x4 Transparent Lace", price: 3800 },
            { label: "10\" — 13x4 HD Lace", price: 3950 }
        ],
        parting: ["Side Part", "No Part", "Middle Part"],
        sizes: ["S", "M", "L"]
    },
    {
        id: 2,
        name: "Glueless Muse Bob",
        hairType: "Vietnamese Hair",
        description: "10\" Vietnamese hair with 5x5 transparent lace. Sizes S, M, L.",
        images: [
            "images/glueless-muse-bob-1.jpeg",
            "images/glueless-muse-bob-2.jpeg"
        ],
        videos: [
            "images/glueless-muse-bob-3.mp4"
        ],
        laceOptions: [
            { label: "10\" — 5x5 Transparent Lace", price: 3600 }
        ],
        parting: ["Side Part", "No Part", "Middle Part"],
        sizes: ["S", "M", "L"]
    },
    {
        id: 3,
        name: "Ubuhle",
        hairType: "Raw Vietnamese Hair",
        description: "3x 12 inch bundles paired with 5x5 HD lace. This wig is slightly layered in front to give the wig some character. Comes customised. Beautiful layered cut, sleek, silky finish, ready-to-wear styling. Effortlessly chic. Beautifully timeless.",
        images: [
            "images/ubuhle-1.jpeg"
        ],
        videos: [
            "images/ubuhle-2.mp4",
            "images/ubuhle-3.mp4"
        ],
        laceOptions: [
            { label: "12\" — 5x5 HD Lace", price: 4900 }
        ],
        parting: ["Side Part", "Middle Part"],
        sizes: ["S", "M", "L"]
    },
    {
        id: 4,
        name: "Ubuhle Blowout",
        hairType: "Raw Vietnamese Hair",
        description: "3x 12 inch bundles paired with 5x5 HD lace. This wig is slightly layered throughout to give the wig some character. It comes layered and curled. Comes customised. Beautiful layered cut, sleek, silky finish, ready-to-wear styling. Effortlessly chic. Beautifully timeless.",
        images: [
            "images/ubuhle-blowout-2.jpeg",
            "images/ubuhle-blowout-3.jpeg"
        ],
        videos: [
            "images/ubuhle-blowout-1.mp4"
        ],
        laceOptions: [
            { label: "12\" — 5x5 HD Lace", price: 4900 }
        ],
        parting: ["Side Part", "No Part", "Middle Part"],
        sizes: ["S", "M", "L"]
    },
    {
        id: 5,
        name: "Coco",
        hairType: "Burmese Virgin Hair",
        description: "3x 18 inch bundles paired with 5x5 HD lace (or 6x6 HD lace / 20 inch option). This wig is slightly layered throughout to give the wig some character. It comes layered and curled. Comes customised. Beautiful layered cut, sleek, silky finish, ready-to-wear styling.",
        images: [
            "images/coco-1.jpeg",
            "images/coco-2.jpeg",
            "images/coco-3.jpeg"
        ],
        videos: [],
        laceOptions: [
            { label: "18\" — 5x5 HD Lace", price: 5700 },
            { label: "18\" — 6x6 HD Lace", price: 5900 },
            { label: "20\" — 5x5 HD Lace (+R500)", price: 6200 },
            { label: "20\" — 6x6 HD Lace (+R500)", price: 6400 }
        ],
        parting: ["Side Part", "No Part", "Middle Part"],
        sizes: ["S", "M", "L"]
    },
    {
        id: 6,
        name: "Power Bob",
        hairType: "Raw Vietnamese Hair",
        description: "Each wig has 2 double drawn bundles for a full look paired with HD lace (5x5 or 13x4). Comes customised. Sleek, silky finish, ready-to-wear styling.",
        images: [
            "images/power-bob-1.jpeg",
            "images/power-bob-2.jpeg",
            "images/power-bob-3.jpeg"
        ],
        videos: [],
        laceOptions: [
            { label: "8\" — 5x5 HD Lace", price: 2900 },
            { label: "8\" — 13x4 HD Lace", price: 3200 },
            { label: "10\" — 5x5 HD Lace", price: 3200 },
            { label: "10\" — 13x4 HD Lace", price: 3600 },
            { label: "12\" — 5x5 HD Lace", price: 3600 },
            { label: "12\" — 13x4 HD Lace", price: 4000 }
        ],
        parting: ["Side Part", "Middle Part"],
        sizes: ["S", "M", "L"]
    },
    {
        id: 7,
        name: "Signature Wig",
        hairType: "Burmese Virgin Hair",
        description: "3x 16 inch bundles paired with 5x5 HD lace. This wig is slightly layered throughout to give the wig some character. It comes layered and curled. Comes customised. Beautiful layered cut, sleek, silky finish, ready-to-wear styling.",
        images: [
            "images/signature-wig-1.jpeg",
            "images/signature-wig-2.jpeg",
            "images/signature-wig-3.jpeg"
        ],
        videos: [],
        laceOptions: [
            { label: "16\" — 5x5 HD Lace", price: 4500 },
            { label: "16\" — 13x4 HD Lace", price: 4900 }
        ],
        parting: ["Side Part", "No Part", "Middle Part"],
        sizes: ["S", "M", "L"]
    },
    {
        id: 8,
        name: "Bodied Sleek",
        hairType: "Burmese Virgin Hair",
        description: "Each wig has 3 full bundles. Comes customised in 13x4 HD or 5x5 HD lace.",
        images: [
            "images/bodied-sleek-1.jpeg",
            "images/bodied-sleek-2.jpeg"
        ],
        videos: [
            "images/bodied-sleek-3.mp4"
        ],
        laceOptions: [
            { label: "16\" — 5x5 HD Lace", price: 4300 },
            { label: "16\" — 13x4 HD Lace", price: 4900 },
            { label: "18\" — 5x5 HD Lace", price: 5200 },
            { label: "18\" — 13x4 HD Lace", price: 5600 },
            { label: "20\" — 5x5 HD Lace", price: 5500 },
            { label: "20\" — 13x4 HD Lace", price: 5900 },
            { label: "22\" — 5x5 HD Lace", price: 5900 },
            { label: "22\" — 13x4 HD Lace", price: 6200 },
            { label: "24\" — 5x5 HD Lace", price: 6200 },
            { label: "24\" — 13x4 HD Lace", price: 6600 },
            { label: "26\" — 5x5 HD Lace", price: 6800 },
            { label: "26\" — 13x4 HD Lace", price: 7500 },
            { label: "28\" — 13x4 HD Lace", price: 8000 },
            { label: "30\" — 13x4 HD Lace", price: 9200 }
        ],
        parting: ["No Part"],
        sizes: ["S", "M", "L"]
    },
    {
        id: 9,
        name: "Waterwave",
        hairType: "Burmese Waterwave Virgin Hair",
        description: "Waterwave curls. Each wig has 3 full bundles. Comes customised in 13x4 HD or 5x5 HD lace.",
        images: [
            "images/waterwave-1.jpeg",
            "images/waterwave-2.jpeg",
            "images/waterwave-3.jpeg"
        ],
        videos: [],
        laceOptions: [
            { label: "16\" — 5x5 HD Lace", price: 4300 },
            { label: "16\" — 13x4 HD Lace", price: 4900 },
            { label: "18\" — 5x5 HD Lace", price: 5200 },
            { label: "18\" — 13x4 HD Lace", price: 5600 },
            { label: "20\" — 5x5 HD Lace", price: 5500 },
            { label: "20\" — 13x4 HD Lace", price: 5900 },
            { label: "22\" — 5x5 HD Lace", price: 5900 },
            { label: "22\" — 13x4 HD Lace", price: 6200 },
            { label: "24\" — 5x5 HD Lace", price: 6200 },
            { label: "24\" — 13x4 HD Lace", price: 6600 },
            { label: "26\" — 5x5 HD Lace", price: 6800 },
            { label: "26\" — 13x4 HD Lace", price: 7500 },
            { label: "28\" — 13x4 HD Lace", price: 8000 },
            { label: "30\" — 13x4 HD Lace", price: 9200 }
        ],
        parting: ["No Part"],
        sizes: ["S", "M", "L"]
    },
    {
        id: 10,
        name: "Nobuhle",
        hairType: "Virgin Hair",
        description: "3x 18 inch bundles paired with 5x5 HD lace. This wig is slightly layered in front to give the wig some character. Comes customised. Beautiful layered cut, sleek, silky finish, ready-to-wear styling. Effortlessly chic. Beautifully timeless.",
        images: [
            "images/nobuhle-1.jpeg",
            "images/nobuhle-2.jpeg"
        ],
        videos: [
            "images/nobuhle-3.mp4"
        ],
        laceOptions: [
            { label: "18\" — 5x5 HD Lace", price: 5800 }
        ],
        parting: ["Side Part", "Middle Part"],
        sizes: ["S", "M", "L"]
    },
    {
        id: 11,
        name: "Nina Wig",
        hairType: "Burmese Virgin Hair",
        description: "3x 16 inch bundles paired with 5x5 HD lace. This wig is layered throughout to give the wig character. It comes layered and curled. Comes customised. Beautiful layered cut, sleek, silky finish, ready-to-wear styling.",
        images: [
            "images/nina-wig-1.jpeg",
            "images/nina-wig-2.jpeg",
            "images/nina-wig-3.jpeg"
        ],
        videos: [],
        laceOptions: [
            { label: "16\" — 5x5 HD Lace", price: 5500 }
        ],
        parting: ["Side Part", "No Part", "Middle Part"],
        sizes: ["S", "M", "L"]
    }
];