import antlersImage from '../assets/home-carousel/01.jpg'
import aoImage from '../assets/home-carousel/02.jpg'
import playerFactionImage from '../assets/home-carousel/03.jpg'
import rolePlayerFactionImage from '../assets/home-carousel/04.jpg'
import { loreMedia } from './loreMedia'
import { loreRemote } from './loreRemote'

export const loreSections = [
  {
    title: 'ANTLERS',
    image: antlersImage,
    entries: [
      { title: 'Antler Gallery', slug: 'antlers-gallery' },
    ],
  },
  {
    title: 'AOs',
    image: aoImage,
    entries: [
      { title: 'AL-MADAV/AMSHIR (RPC)', slug: 'ao-al-madav-amshir' },
      { title: 'AZERMENAJAN (UBG- BOURNE)', slug: 'azerm' },
      { title: 'BAGRITZNIA (TOLCOM)', slug: 'ao-bagritznia' },
      { title: 'HAMBATU (HMSC-VT/Liberty Canyon)', slug: 'ao-hambatu' },
      { title: 'KULAU (Greater & Lesser)', slug: 'ao-kulau', published: false },
      { title: 'PATACAMA/RIFTLANDS (UBG-BOURNE)', slug: 'aopata' },
      { title: 'QARZIM (HARRIS/COLES)', slug: 'aoqarzim' },
      { title: 'SAN PETHEO (Harris Farm Airsoft)', slug: 'aosp' },
      { title: 'UBEZBEKISTAN (FGF)', slug: 'aoubezbekistan' },
    ],
  },
  {
    title: 'FACTIONS (Player)',
    image: playerFactionImage,
    entries: [
      { title: 'Atlas Security Partners', slug: 'plfct-asp' },
      { title: 'Battle Group: TIGER', slug: 'plfct-bgt' },
      { title: 'Coalition Forces/COFOR', slug: 'plfct-cofor' },
      { title: 'ESOE', slug: 'plfct-esoe' },
      { title: 'GRU (GRUFOR)', slug: 'plfct-gru' },
      { title: 'JTF: COUGAR', slug: 'plfct-jtfcougar' },
      { title: 'JTF: DRAGONFLY', slug: 'plfct-jtfdragonfly' },
      { title: 'JTF: HOPLITE', slug: 'plfct-jtfhoplite' },
      { title: 'JTF: LANTERN', slug: 'plfct-lantern' },
      { title: 'JTF: MANTICORE', slug: 'plfct-jtfmanticore' },
      { title: 'JTF: PANTHER', slug: 'plfct-jtfpanther', published: false },
      { title: 'JTF: SHEPHERD', slug: 'plfct-jtfshepherd' },
      { title: 'JTF: WARLOCK', slug: 'plfct-jtfwarlock' },
      { title: 'MAORNO Revolutionary Front (MRF; "LOS VIBOROS")', slug: 'plfct-mlf' },
      { title: 'Militia, The (AKA "MILFOR")', slug: 'plfct-milfor4ever' },
      { title: 'Pakistani ISI', slug: 'plfct-pakisi' },
      { title: 'Russian Federal Forces', slug: 'plfct-rusfor' },
      { title: 'SAN PETHEO NATIONAL GUARD ("Federales" or "Los Griffones")', slug: 'plfct-spng' },
      { title: 'Task Force: TYR', slug: 'plfct-tftyr' },
    ],
  },
  {
    title: 'FACTIONS (Role Players)',
    image: rolePlayerFactionImage,
    entries: [
      { title: 'ADF/DAWN', slug: 'rtfct-dawn' },
      { title: 'AFO- SALAMANDER', slug: 'rtfct-afosalamander' },
      { title: 'Black Dragons, The', slug: 'rtfct-bdm' },
      { title: 'BLACKTHORNE INT’L', slug: 'rtfct-blackthorneintl' },
      { title: 'C.A.N.D.L.E./FANG', slug: 'rtfct-candlefang' },
      { title: 'ESOE/ESO', slug: 'rtfct-esoeeso' },
      { title: 'Fallen, The (The Dhampyr, and the Damned)', slug: 'rtfct-fallencycle' },
      { title: 'H.A.R.M.', slug: 'rtfct-harm' },
      { title: 'ISA- STORMBREAKER', slug: 'rtfct-isastormbreaker', published: false },
      { title: 'J.A.B.R.O.N.I.', slug: 'rtfct-jabroni' },
      { title: 'Los Panteros Cartel (LPC)', slug: 'rtfct-lpc' },
      { title: 'Riftlanders, Der', slug: 'rtfct-cg1' },
      { title: 'SHADOW LORDS', slug: 'rtfct-shadowlords' },
      { title: 'Sons of the Lance', slug: 'rtfct-sotl' },
      { title: 'TALONS, The (SPNG Military Junta)', slug: 'rtfct-talons', published: false },
      { title: 'Ubezbekistani Tribals', slug: 'rtfct-ubztrbls' },
      { title: 'UNITED NATIONS; Various Units', slug: 'rtfct-un-1' },
      { title: 'WU-JEN/YOUXIA INTL LTD', slug: 'rpf-wujen' },
      { title: 'Zigonians; Free (Various)', slug: 'rtfct-freezigonians' },
    ],
  },
]

export const loreEntries = loreSections.flatMap(({ title: section, image, entries }) => entries.filter((entry) => entry.published !== false).map((entry) => {
  const remote = loreRemote[entry.slug]
  return {
    ...entry,
    title: remote?.title || entry.title,
    pageTitle: remote?.pageTitle,
    section,
    image,
    images: remote ? remote.images : (loreMedia[entry.slug] || [image]),
    paragraphs: remote?.paragraphs || entry.paragraphs || [],
    blocks: remote?.blocks || [],
    sourcePath: entry.slug === 'antlers-gallery' ? '/antlers/gallery' : `/${entry.slug}`,
  }
}))
