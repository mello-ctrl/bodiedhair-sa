const WIG_PRODUCTS = [
    {
        id: 1,
        name: "Muse Bob",
        hairType: "Raw Vietnamese hair",
        laceOptions: [
            { label: "13x4 Transparent Lace (10\")", price: 3800 },
            { label: "13x4 HD Lace (10\")", price: 3950 }
        ],
        parting: ["Side part", "No part", "Middle"],
        sizes: ["S", "M", "L"],
        description: "10-inch Raw Vietnamese hair bob with 13x4 lace (HD or transparent), available in side part, no part, or middle parting and sizes S, M, L.",
        images: [
            "images/muse-bob-1.jpeg",
            "images/muse-bob-2.jpeg",
            "images/muse-bob-3.jpeg"
        ],
        video: null
    },
    {
        id: 2,
        name: "Glueless Muse Bob",
        hairType: "Vietnamese hair",
        laceOptions: [
            { label: "5x5 Transparent Lace (10\")", price: 3600 }
        ],
        parting: ["Side part", "No part", "Middle"],
        sizes: ["S", "M", "L"],
        description: "10-inch Vietnamese hair glueless bob with 5x5 transparent lace, available in side part, no part, or middle parting and sizes S, M, L.",
        images: [
            "images/glueless-muse-bob-1.jpeg",
            "images/glueless-muse-bob-2.jpeg"
        ],
        video: "images/glueless-muse-bob-3.mp4"
    },
    {
        id: 3,
        name: "Ubuhle",
        hairType: "Raw Vietnamese hair",
        laceOptions: [
            { label: "5x5 HD Lace (3x 12\" Bundles)", price: 4900 }
        ],
        parting: ["Side part", "Middle"],
        sizes: ["S", "M", "L"],
        description: "3x 12-inch Raw Vietnamese bundles paired with 5x5 HD lace, slightly layered in front. Comes customised with a sleek, silky finish and ready-to-wear styling—effortlessly chic and timeless.",
        images: [
            "images/ubuhle-1.jpeg"
        ],
        videos: [
            "images/ubuhle-2.mp4",
            "images/ubuhle-3.mp4"
        ]
    },
    {
        id: 4,
        name: "Ubuhle Blowout",
        hairType: "Raw Vietnamese hair",
        laceOptions: [
            { label: "5x5 HD Lace (3x 12\" Bundles)", price: 4900 }
        ],
        parting: ["Side part", "No part", "Middle"],
        sizes: ["S", "M", "L"],
        description: "3x 12-inch Raw Vietnamese bundles paired with 5x5 HD lace, slightly layered throughout and delivered layered and curled. Comes customised with a sleek, silky finish and ready-to-wear styling.",
        images: [
            "images/ubuhle-blowout-2.jpeg",
            "images/ubuhle-blowout-3.jpeg"
        ],
        video: "images/ubuhle-blowout-1.mp4"
    },
    {
        id: 5,
        name: "Coco",
        hairType: "Burmese virgin hair",
        laceOptions: [
            { label: "5x5 HD Lace (18\")", price: 5700 },
            { label: "6x6 HD Lace (18\")", price: 5900 },
            { label: "5x5 HD Lace (20\" +R500)", price: 6200 },
            { label: "6x6 HD Lace (20\" +R500)", price: 6400 }
        ],
        parting: ["Side part", "No part", "Middle"],
        sizes: ["S", "M", "L"],
        description: "3x 18-inch Burmese virgin bundles (20-inch available for +R500) paired with 5x5 or 6x6 HD lace, slightly layered throughout and styled layered and curled. Comes customised.",
        images: [
            "images/coco-1.jpeg",
            "images/coco-2.jpeg",
            "images/coco-3.jpeg"
        ],
        video: null
    },
    {
        id: 6,
        name: "Power Bob",
        hairType: "Raw Vietnamese hair",
        laceOptions: [
            { label: "5x5 HD Lace - 8\"", price: 2900 },
            { label: "13x4 HD Lace - 8\"", price: 3200 },
            { label: "5x5 HD Lace - 10\"", price: 3200 },
            { label: "13x4 HD Lace - 10\"", price: 3600 },
            { label: "5x5 HD Lace - 12\"", price: 3600 },
            { label: "13x4 HD Lace - 12\"", price: 4000 }
        ],
        parting: ["Side part", "Middle"],
        sizes: ["S", "M", "L"],
        description: "2 double-drawn Raw Vietnamese bundles per unit for a full bob look paired with 5x5 or 13x4 HD lace in 8\", 10\", or 12\" lengths. Comes customised with a sleek, silky finish and ready-to-wear styling.",
        images: [
            "images/power-bob-1.jpeg",
            "images/power-bob-2.jpeg",
            "images/power-bob-3.jpeg"
        ],
        video: null
    },
    {
        id: 7,
        name: "Signature Wig",
        hairType: "Burmese virgin hair",
        laceOptions: [
            { label: "5x5 HD Lace (16\")", price: 4500 },
            { label: "5x5 HD Lace Deluxe (16\")", price: 4900 }
        ],
        parting: ["Side part", "No part", "Middle"],
        sizes: ["S", "M", "L"],
        description: "3x 16-inch Burmese virgin bundles paired with 5x5 HD lace, slightly layered throughout and styled layered and curled. Comes customised with a sleek, silky finish and ready-to-wear styling.",
        images: [
            "images/signature-wig-1.jpeg",
            "images/signature-wig-2.jpeg",
            "images/signature-wig-3.jpeg"
        ],
        video: null
    },
    {
        id: 8,
        name: "Bodied Sleek",
        hairType: "Burmese virgin hair",
        laceOptions: [
            { label: "13x4 HD Lace - 16\" (5x5 tier R4300)", price: 4900 },
            { label: "13x4 HD Lace - 18\"", price: 5600 },
            { label: "13x4 HD Lace - 20\"", price: 5900 },
            { label: "13x4 HD Lace - 22\"", price: 6200 },
            { label: "13x4 HD Lace - 24\"", price: 6600 },
            { label: "13x4 HD Lace - 26\"", price: 7500 },
            { label: "13x4 HD Lace - 28\"", price: 8000 },
            { label: "13x4 HD Lace - 30\"", price: 9200 }
        ],
        parting: ["No part"],
        sizes: ["S", "M", "L"],
        description: "3 full Burmese virgin bundles paired with 13x4 HD lace and no part. Comes customised in sizes S, M, and L.",
        images: [
            "images/bodied-sleek-1.jpeg",
            "images/bodied-sleek-2.jpeg"
        ],
        video: "images/bodied-sleek-3.mp4"
    },
    {
        id: 9,
        name: "Waterwave",
        hairType: "Burmese waterwave virgin hair",
        laceOptions: [
            { label: "5x5 HD Lace - 16\"", price: 4300 },
            { label: "13x4 HD Lace - 16\"", price: 4900 },
            { label: "5x5 HD Lace - 18\"", price: 5200 },
            { label: "13x4 HD Lace - 18\"", price: 5600 },
            { label: "5x5 HD Lace - 20\"", price: 5500 },
            { label: "13x4 HD Lace - 20\"", price: 5900 },
            { label: "5x5 HD Lace - 22\"", price: 5900 },
            { label: "13x4 HD Lace - 22\"", price: 6200 },
            { label: "5x5 HD Lace - 24\"", price: 6200 },
            { label: "13x4 HD Lace - 24\"", price: 6600 },
            { label: "5x5 HD Lace - 26\"", price: 6800 },
            { label: "13x4 HD Lace - 26\"", price: 7500 }
        ],
        parting: ["No part"],
        sizes: ["S", "M", "L"],
        description: "3 full Burmese waterwave virgin bundles with defined waterwave curls, 13x4 or 5x5 lace (HD or transparent), and no part. Comes customised in sizes S, M, and L.",
        images: [
            "images/waterwave-1.jpeg",
            "images/waterwave-2.jpeg",
            "images/waterwave-3.jpeg"
        ],
        video: null
    },
    {
        id: 10,
        name: "Nobuhle",
        hairType: "Virgin hair",
        laceOptions: [
            { label: "5x5 HD Lace (18\")", price: 5800 }
        ],
        parting: ["Side part", "Middle"],
        sizes: ["S", "M", "L"],
        description: "3x 18-inch virgin hair bundles paired with 5x5 HD lace, slightly layered in front. Comes customised with a beautiful layered cut, sleek/silky finish, and ready-to-wear styling—effortlessly chic and timeless.",
        images: [
            "images/nobuhle-1.jpeg",
            "images/nobuhle-2.jpeg"
        ],
        video: "images/nobuhle-3.mp4"
    },
    {
        id: 11,
        name: "Nina Wig",
        hairType: "Burmese virgin hair",
        laceOptions: [
            { label: "5x5 HD Lace (16\")", price: 5500 }
        ],
        parting: ["Side part", "No part", "Middle"],
        sizes: ["S", "M", "L"],
        description: "3x 16-inch Burmese virgin hair bundles paired with 5x5 HD lace, layered throughout and styled layered and curled. Comes customised with a beautiful layered cut, sleek/silky finish, and ready-to-wear styling.",
        images: [
            "images/nina-wig-1.jpeg",
            "images/nina-wig-2.jpeg",
            "images/nina-wig-3.jpeg"
        ],
        video: null
    }
];