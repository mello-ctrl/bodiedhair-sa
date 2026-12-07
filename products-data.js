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
            { label: "13x4 Transparent Lace", price: 3800 },
            { label: "13x4 HD Lace", price: 4200 }
        ],
        parting: ["Middle Part", "Side Part", "Free Part"],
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
            { label: "5x5 Glueless Transparent Lace", price: 3600 },
            { label: "5x5 Glueless HD Lace", price: 3950 }
        ],
        parting: ["Middle Part", "Side Part"],
        sizes: ["S", "M", "L"]
    },
    {
        id: 3,
        name: "Ubuhle",
        hairType: "Raw Vietnamese Hair",
        description: "3x 12\" Raw Vietnamese bundles with 5x5 HD lace, slightly layered in front. Customised.",
        images: [
            "images/ubuhle-1.jpeg"
        ],
        videos: [
            "images/ubuhle-2.mp4",
            "images/ubuhle-3.mp4"
        ],
        laceOptions: [
            { label: "5x5 HD Closure Wig (Customised)", price: 4900 },
            { label: "13x4 HD Frontal Wig (Customised)", price: 5400 }
        ],
        parting: ["Middle Part", "Side Part"],
        sizes: ["S", "M", "L"]
    },
    {
        id: 4,
        name: "Ubuhle Blowout",
        hairType: "Raw Vietnamese Hair",
        description: "Voluminous blowout finish crafted with raw Vietnamese hair and signature layers.",
        images: [
            "images/ubuhle-blowout-2.jpeg",
            "images/ubuhle-blowout-3.jpeg"
        ],
        videos: [
            "images/ubuhle-blowout-1.mp4"
        ],
        laceOptions: [
            { label: "5x5 HD Closure Wig", price: 5100 },
            { label: "13x4 HD Frontal Wig", price: 5600 }
        ],
        parting: ["Middle Part", "Side Part", "Free Part"],
        sizes: ["S", "M", "L"]
    },
    {
        id: 5,
        name: "Coco",
        hairType: "Luxury Hair",
        description: "Soft, full-bodied unit styled for effortless everyday glamour.",
        images: [
            "images/coco-1.jpeg",
            "images/coco-2.jpeg",
            "images/coco-3.jpeg"
        ],
        videos: [],
        laceOptions: [
            { label: "5x5 Transparent Lace", price: 3900 },
            { label: "13x4 HD Lace", price: 4500 }
        ],
        parting: ["Middle Part", "Side Part"],
        sizes: ["S", "M", "L"]
    },
    {
        id: 6,
        name: "Power Bob",
        hairType: "Luxury Hair",
        description: "Sharp, structured bob silhouette with bouncy movement.",
        images: [
            "images/power-bob-1.jpeg",
            "images/power-bob-2.jpeg",
            "images/power-bob-3.jpeg"
        ],
        videos: [],
        laceOptions: [
            { label: "5x5 Transparent Lace", price: 3700 },
            { label: "13x4 HD Lace", price: 4100 }
        ],
        parting: ["Middle Part", "Side Part"],
        sizes: ["S", "M", "L"]
    },
    {
        id: 7,
        name: "Signature Wig",
        hairType: "Signature Collection",
        description: "Our signature layered look offering natural body and seamless blending.",
        images: [
            "images/signature-wig-1.jpeg",
            "images/signature-wig-2.jpeg",
            "images/signature-wig-3.jpeg"
        ],
        videos: [],
        laceOptions: [
            { label: "5x5 HD Lace", price: 4600 },
            { label: "13x4 HD Lace", price: 5200 }
        ],
        parting: ["Middle Part", "Side Part", "Free Part"],
        sizes: ["S", "M", "L"]
    },
    {
        id: 8,
        name: "Bodied Sleek",
        hairType: "Luxury Hair",
        description: "Glass-like sleekness paired with rich volume and movement.",
        images: [
            "images/bodied-sleek-1.jpeg",
            "images/bodied-sleek-2.jpeg"
        ],
        videos: [
            "images/bodied-sleek-3.mp4"
        ],
        laceOptions: [
            { label: "5x5 HD Lace", price: 4400 },
            { label: "13x4 HD Lace", price: 4950 }
        ],
        parting: ["Middle Part", "Side Part"],
        sizes: ["S", "M", "L"]
    },
    {
        id: 9,
        name: "Waterwave",
        hairType: "Luxury Hair",
        description: "Soft, defined waterwave texture with plush volume.",
        images: [
            "images/waterwave-1.jpeg",
            "images/waterwave-2.jpeg",
            "images/waterwave-3.jpeg"
        ],
        videos: [],
        laceOptions: [
            { label: "5x5 Transparent Lace", price: 4200 },
            { label: "13x4 HD Lace", price: 4800 }
        ],
        parting: ["Middle Part", "Side Part", "Free Part"],
        sizes: ["S", "M", "L"]
    },
    {
        id: 10,
        name: "Nobuhle",
        hairType: "Luxury Hair",
        description: "Full, flowing unit finished with soft layers and movement.",
        images: [
            "images/nobuhle-1.jpeg",
            "images/nobuhle-2.jpeg"
        ],
        videos: [
            "images/nobuhle-3.mp4"
        ],
        laceOptions: [
            { label: "5x5 HD Lace", price: 4700 },
            { label: "13x4 HD Lace", price: 5300 }
        ],
        parting: ["Middle Part", "Side Part"],
        sizes: ["S", "M", "L"]
    },
    {
        id: 11,
        name: "Nina Wig",
        hairType: "Luxury Hair",
        description: "Soft, voluminous styling crafted for a polished finish.",
        images: [
            "images/nina-wig-1.jpeg",
            "images/nina-wig-2.jpeg",
            "images/nina-wig-3.jpeg"
        ],
        videos: [],
        laceOptions: [
            { label: "5x5 Transparent Lace", price: 4300 },
            { label: "13x4 HD Lace", price: 4850 }
        ],
        parting: ["Middle Part", "Side Part", "Free Part"],
        sizes: ["S", "M", "L"]
    }
];