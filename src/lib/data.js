export const spotlights = [
    // {
    //     title: 'Oguri',
    //     idx: 'still / 01',
    //     image: '/img/oguri_anim_final.webp',
    //     alt: 'oguri',
    // },
    // {
    //     title: 'Rin',
    //     idx: 'still / 02',
    //     image: '/img/rin.webp',
    //     alt: 'rin',
    // },
    {
        title: 'Linux',
        idx: 'skill / 01',
        image: '/img/linux.webp',
        alt: 'linux',
    },
    {
        title: 'Mikrotik',
        idx: 'skill / 02',
        image: '/img/mikrotik.webp',
        alt: 'mikrotik',
    },
    {
        title: 'Cisco IOS/IOU',
        idx: 'skill / 03',
        image: '/img/cisco.webp',
        alt: 'cisco',
    },

];

export const galleries = [
    { image: '/img/oguri_anim_final.webp', alt: 'oguri' },
    { image: '/img/pop_anim_final.webp', alt: 'pop' },
    { image: '/img/hewwo_anim_final.webp', alt: 'hewwo' },
    { image: '/img/arch.webp', alt: 'arch' },
    { image: '/img/rin.webp', alt: 'rin' },
    { image: '/img/womp.webp', alt: 'womp' },
    { image: '/img/cook.webp', alt: 'cook' },
    { image: '/img/mambo.webp', alt: 'mambo' },
    { image: '/img/niji.webp', alt: 'niji' },
    { image: '/img/ryo.webp', alt: 'ryo' },
    { image: '/img/kaga.webp', alt: 'kaga' },
    { image: '/img/tuff.webp', alt: 'tuff' },
];

export const aboutImages = galleries.slice(0, 8);

export const projectCategories = {
    'IT Network': {
        Mikrotik: ['Routing', 'Firewall', 'VLAN'],
        Cisco: ['OSPF', 'Switching', 'ACL'],
        GNS3: ['Lab Topologi'],
        CPT: ['Simulasi Jaringan'],
        Lainnya: ['Linux Server'],
    },
    Desain: {
        'Adobe Illustrator': ['Vector', 'Logo'],
        Canva: ['Poster', 'Feed'],
        Affinity: ['Layout'],
    },
    Programming: {
        'Web App': ['Frontend', 'Fullstack'],
        IoT: ['ESP32'],
        Automation: ['Script'],
        'Native App': ['Desktop'],
        'Low Level App': ['CLI / System'],
        'Mobile App': ['Android'],
        Lainnya: ['Eksperimen'],
    },
    Utility: {
        'Project Tambahan': ['Tools'],
    },
};

export const projects = [
    {
        category: 'IT Network',
        sub: 'Mikrotik',
        micro: 'Firewall',
        title: 'Routing & Firewall Mikrotik',
        caption: 'Konfigurasi firewall, VLAN, dan manajemen bandwidth dasar.',
        image: '/img/mikrotik.webp',
        alt: 'Routing Mikrotik',
        url: 'https://github.com',
    },
    {
        category: 'IT Network',
        sub: 'Cisco',
        micro: 'OSPF',
        title: 'Simulasi Cisco IOS',
        caption: 'Topologi OSPF dan trunking switch di Cisco IOS/IOU.',
        image: '/img/cisco.webp',
        alt: 'Simulasi Cisco IOS',
        url: 'https://github.com',
    },
    {
        category: 'IT Network',
        sub: 'Lainnya',
        micro: 'Linux Server',
        title: 'Home Lab Linux',
        caption: 'Setup server Debian/Arch buat self-host dan latihan CLI.',
        image: '/img/linux.webp',
        alt: 'Home Lab Linux',
        url: 'https://github.com',
    },
    {
        category: 'Programming',
        sub: 'Web App',
        micro: 'Frontend',
        title: 'Portfolio Re:Task',
        caption: 'Web arsip tugas dan project dengan SvelteKit.',
        image: '/img/arch.webp',
        alt: 'Portfolio Re:Task',
        url: 'https://github.com',
    },
];
