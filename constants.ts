
import { City, Route, Era } from './types';

export const ERAS: Record<Era, string> = {
    'CLASSICAL': 'Classical Era (200 BCE - 400 CE)',
    'GOLDEN_AGE': 'Islamic Golden Age (700 CE - 1000 CE)',
    'MONGOL_EMPIRE': 'Pax Mongolica (1200 CE - 1400 CE)'
};

export const CITIES: City[] = [
    { 
        id: 'xian', 
        name: "Xi'an (Chang'an)", 
        coords: { lat: 34.3416, lng: 108.9398 }, 
        region: "East Asia",
        eras: ['CLASSICAL', 'GOLDEN_AGE', 'MONGOL_EMPIRE'],
        description: "The eastern terminus of the Silk Road and capital of ancient Chinese dynasties. During the Tang Dynasty, it was the most populous city in the world, a cosmopolitan hub where diverse cultures converged.",
        sources: [
            { 
                citation: "Xiong, V. C. (2000). Sui-Tang Chang'an: A Study in the Urban History of Medieval China. Center for Chinese Studies, University of Michigan.",
                url: "https://archive.org/details/suitangchanganst0000xion"
            }
        ]
    },
    { 
        id: 'dunhuang', 
        name: "Dunhuang", 
        coords: { lat: 40.1421, lng: 94.6620 }, 
        region: "East Asia",
        eras: ['CLASSICAL', 'GOLDEN_AGE', 'MONGOL_EMPIRE'],
        description: "A vital oasis city at the edge of the Taklamakan Desert. It served as the gateway to the West for Chinese traders and is famous for the Mogao Caves, a repository of Buddhist art and manuscripts.",
        sources: [
            { 
                citation: "Whitfield, R. (2004). The Silk Road: Trade, Travel, War and Faith. British Library.",
                url: "http://idp.bl.uk/"
            }
        ]
    },
    { 
        id: 'kashgar', 
        name: "Kashgar", 
        coords: { lat: 39.4677, lng: 75.9898 }, 
        region: "Central Asia",
        eras: ['CLASSICAL', 'GOLDEN_AGE', 'MONGOL_EMPIRE'],
        description: "Strategically located at the foot of the Pamir Mountains, Kashgar was the convergence point of the northern and southern Silk Road routes before crossing west.",
        sources: [
            { 
                citation: "Millward, J. A. (2007). Eurasian Crossroads: A History of Xinjiang. Columbia University Press.",
                url: "https://archive.org/details/eurasiancrossroa0000mill"
            }
        ]
    },
    { 
        id: 'samarkand', 
        name: "Samarkand", 
        coords: { lat: 39.6270, lng: 66.9750 }, 
        region: "Central Asia",
        eras: ['CLASSICAL', 'GOLDEN_AGE', 'MONGOL_EMPIRE'],
        description: "One of the oldest inhabited cities in Central Asia, prospering from its location on the trade route between China and the Mediterranean. Famous for its production of paper and astronomy.",
        sources: [
            { 
                citation: "Lawton, J. (1991). Samarkand and Bukhara. Tauris Parke Books.",
                url: "https://archive.org/details/samarkandbukhar0000lawt"
            }
        ]
    },
    { 
        id: 'merv', 
        name: "Merv", 
        coords: { lat: 37.6611, lng: 62.1869 }, 
        region: "Central Asia",
        eras: ['CLASSICAL', 'GOLDEN_AGE'],
        description: "Once the largest city in the world (12th century), Merv was a major oasis-city in the Karakum Desert, destroyed during the Mongol conquest in 1221.",
        sources: [
            { 
                citation: "Herrmann, G. (1999). Monuments of Merv: Traditional Buildings of the Karakum. Society of Antiquaries of London.",
                url: "https://www.google.com/books/edition/Monuments_of_Merv/6xS5AAAAIAAJ"
            }
        ]
    },
    { 
        id: 'baghdad', 
        name: "Baghdad", 
        coords: { lat: 33.3152, lng: 44.3661 }, 
        region: "Middle East",
        eras: ['GOLDEN_AGE', 'MONGOL_EMPIRE'],
        description: "Founded in the 8th century, it became the capital of the Abbasid Caliphate and a center of learning (House of Wisdom) and trade until its destruction by the Mongols.",
        sources: [
            { 
                citation: "Gutas, D. (1998). Greek Thought, Arabic Culture: The Graeco-Arabic Translation Movement in Baghdad and Early 'Abbasid Society. Routledge.",
                url: "https://archive.org/details/greekthoughtarab0000guta"
            }
        ]
    },
    { 
        id: 'isfahan', 
        name: "Isfahan", 
        coords: { lat: 32.6546, lng: 51.6680 }, 
        region: "Middle East",
        eras: ['CLASSICAL', 'GOLDEN_AGE', 'MONGOL_EMPIRE'],
        description: "Centrally located in Iran, Isfahan was a crucial stop. Its strategic position led to its eventual selection as the capital of the Safavid Empire later in history.",
        sources: [
            { 
                citation: "Babaie, S. (2008). Isfahan and its Palaces: Statecraft, Shi'ism and the Architecture of Conviviality in Early Modern Iran. Edinburgh University Press.",
                url: "https://archive.org/details/isfahanitspalace0000baba"
            }
        ]
    },
    { 
        id: 'damascus', 
        name: "Damascus", 
        coords: { lat: 33.5138, lng: 36.2765 }, 
        region: "Levant",
        eras: ['CLASSICAL', 'GOLDEN_AGE', 'MONGOL_EMPIRE'],
        description: "Continuously inhabited for millennia, Damascus was a key terminus for overland routes from the east, famous for its steel (Damascus steel) and brocade fabrics.",
        sources: [
            { 
                citation: "Burns, R. (2005). Damascus: A History. Routledge.",
                url: "https://archive.org/details/damascushistory0000burn"
            }
        ]
    },
    { 
        id: 'antioch', 
        name: "Antioch", 
        coords: { lat: 36.2021, lng: 36.1606 }, 
        region: "Levant",
        eras: ['CLASSICAL', 'GOLDEN_AGE'],
        description: "An ancient Greek city and a cradle of Christianity. It was a primary western terminus of the Silk Road in the Roman and Byzantine periods.",
        sources: [
            { 
                citation: "Downey, G. (2015). A History of Antioch in Syria: From Seleucus to the Arab Conquest. Princeton University Press.",
                url: "https://archive.org/details/historyofantioch0000down"
            }
        ]
    },
    { 
        id: 'bursa', 
        name: "Bursa", 
        coords: { lat: 40.1885, lng: 29.0610 }, 
        region: "Anatolia",
        eras: ['GOLDEN_AGE', 'MONGOL_EMPIRE'],
        description: "A major center for the silk trade in the western end of the route, later becoming the first capital of the Ottoman Empire.",
        sources: [
            { 
                citation: "Inalcik, H. (1960). Bursa and the Commerce of the Levant. Journal of the Economic and Social History of the Orient.",
                url: "https://www.jstor.org/stable/1559098"
            }
        ]
    },
    { 
        id: 'constantinople', 
        name: "Constantinople", 
        coords: { lat: 41.0082, lng: 28.9784 }, 
        region: "Anatolia",
        eras: ['CLASSICAL', 'GOLDEN_AGE', 'MONGOL_EMPIRE'],
        description: "The capital of the Byzantine Empire, serving as the bridge between Europe and Asia. A massive consumer and distributor of luxury goods from the East.",
        sources: [
            { 
                citation: "Harris, J. (2017). Constantinople: Capital of Byzantium. Bloomsbury Academic.",
                url: "https://archive.org/details/constantinopleca0000harr"
            }
        ]
    },
    { 
        id: 'rome', 
        name: "Rome", 
        coords: { lat: 41.9028, lng: 12.4964 }, 
        region: "Europe",
        eras: ['CLASSICAL'],
        description: "The ultimate destination for much of the silk and spices traveling west. The Roman appetite for silk was so great it caused balance of payment issues.",
        sources: [
            { 
                citation: "McLaughlin, R. (2010). Rome and the Distant East: Trade Routes to the Ancient Lands of Arabia, India and China. Continuum.",
                url: "https://archive.org/details/romeromedistante0000mcla"
            }
        ]
    },
    { 
        id: 'alexandria', 
        name: "Alexandria", 
        coords: { lat: 31.2001, lng: 29.9187 }, 
        region: "North Africa",
        eras: ['CLASSICAL', 'GOLDEN_AGE', 'MONGOL_EMPIRE'],
        description: "The intellectual and commercial capital of Ptolemaic and Roman Egypt, connecting the maritime spice routes with the Mediterranean world.",
        sources: [
            { 
                citation: "Haas, C. (1997). Alexandria in Late Antiquity. Johns Hopkins University Press.",
                url: "https://archive.org/details/alexandriainlate0000haas"
            }
        ]
    },
    { 
        id: 'muscat', 
        name: "Muscat", 
        coords: { lat: 23.5880, lng: 58.3829 }, 
        region: "Arabian Peninsula",
        eras: ['GOLDEN_AGE', 'MONGOL_EMPIRE'],
        description: "An important port in the maritime silk road, controlling the entrance to the Persian Gulf and trade with the Indian Ocean.",
        sources: [
            { 
                citation: "Risso, P. (1986). Oman & Muscat: An Early Modern History. Routledge.",
                url: "https://archive.org/details/omanmuscatearlym0000riss"
            }
        ]
    },
    { 
        id: 'zanzibar', 
        name: "Zanzibar", 
        coords: { lat: -6.1659, lng: 39.2026 }, 
        region: "East Africa",
        eras: ['GOLDEN_AGE', 'MONGOL_EMPIRE'],
        description: "A key node in the Swahili Coast trade network, exchanging African ivory, gold, and timber for Chinese porcelain and Indian textiles.",
        sources: [
            { 
                citation: "Sheriff, A. (1987). Slaves, Spices and Ivory in Zanzibar. Ohio University Press.",
                url: "https://archive.org/details/slavesspicesivor0000sher"
            }
        ]
    }
];

export const HISTORICAL_ROUTES: Route[] = [
    { id: 'r1', startCityId: 'xian', endCityId: 'dunhuang' },
    { id: 'r2', startCityId: 'dunhuang', endCityId: 'samarkand' },
    { id: 'r3', startCityId: 'samarkand', endCityId: 'merv' },
    { id: 'r3b', startCityId: 'merv', endCityId: 'isfahan' },
    { id: 'r4', startCityId: 'isfahan', endCityId: 'baghdad' },
    { id: 'r5', startCityId: 'baghdad', endCityId: 'damascus' },
    { id: 'r5b', startCityId: 'baghdad', endCityId: 'antioch' },
    { id: 'r6', startCityId: 'damascus', endCityId: 'bursa' },
    { id: 'r6b', startCityId: 'antioch', endCityId: 'constantinople' },
    { id: 'r7', startCityId: 'bursa', endCityId: 'constantinople' },
    { id: 'r8', startCityId: 'damascus', endCityId: 'alexandria' },
    { id: 'r8b', startCityId: 'alexandria', endCityId: 'rome' },
    { id: 'r9', startCityId: 'isfahan', endCityId: 'muscat' },
    { id: 'r10', startCityId: 'muscat', endCityId: 'zanzibar' },
    { id: 'r11', startCityId: 'dunhuang', endCityId: 'kashgar' },
    { id: 'r12', startCityId: 'kashgar', endCityId: 'samarkand' }
];

export const GEMINI_SYSTEM_INSTRUCTION = `
You are a brutalist historian and economist of the Silk Road. 
Your tone is stark, direct, and factual. No fluff.
Output data in valid JSON format ONLY. 
Do not use Markdown formatting or code blocks. 
Just the raw JSON object.
Structure:
{
  "route": "City A -> City B -> ...",
  "goods": ["item1", "item2", "item3"],
  "risks": ["risk1", "risk2"],
  "diseases": ["disease1", "disease2"],
  "benefits": "Short brutal summary of economic gain.",
  "historicalContext": "One sentence on historical significance."
}
`;
