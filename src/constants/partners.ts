export interface PartnerLogo {
    name: string;
    src: string;
    url?: string;
}

export const STRATEGIC_ALLIANCES: PartnerLogo[] = [
    { name: 'Brightest', src: '/logos/partners/Brightest.png', url: 'https://brightest.org/en/' },
    { name: 'Brains', src: '/logos/partners/brains.png' },
    { name: 'Evolve', src: '/logos/partners/evolve.png', url: 'https://evolveenglish.com.ar/' },
];

export const TRUSTED_BY: PartnerLogo[] = [
    { name: 'HASTQB', src: '/logos/partners/hastqb.png', url: 'https://www.hastqb.org/' },
    { name: 'QActions', src: '/logos/partners/qactions.png', url: 'https://qactions.com/' },
    { name: 'ProgArg', src: '/logos/partners/progarg.png', url: 'https://programadoresargentina.com/' },
    { name: 'Testing Bolivia', src: '/logos/partners/testingbolivia.png', url: 'https://testingbolivia.com/' },
    { name: 'QA Conf', src: '/logos/partners/qaconf.png', url: 'https://www.qaconf.co/' },
    { name: 'Testing Chile', src: '/logos/partners/testingchile.png', url: 'https://www.testingenchile.cl/' },
    { name: 'Testing Venezuela', src: '/logos/partners/testingvenezuela.png', url: 'https://testingcapitulovenezuela.club/' },
    { name: 'Charly', src: '/logos/partners/charly.png', url: 'https://charlyautomatiza.tech/' },
    { name: 'Performo', src: '/logos/partners/performo.png', url: 'https://www.srperf.com/' },
    { name: 'UnderCode', src: '/logos/partners/underc0de.png', url: 'https://underc0de.org/' },
    { name: 'QArmy', src: '/logos/partners/qarmy.png', url: 'https://qarmy.ar/' },
];

// For backward compatibility if needed, but we should use the specific ones
export const PARTNER_LOGOS = [...STRATEGIC_ALLIANCES, ...TRUSTED_BY];
