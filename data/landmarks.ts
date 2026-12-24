import { tr, type Localized } from './heritageData';

interface StudioTheme {
  id: string;
  name: Localized;
  caption: Localized;
  image: string;
  color: string;
  ground: string;
}

export const studioThemes = [
  {
    id: 'ceylon',
    name: tr('Ceylon', 'සිලෝන්', 'சிலோன்'),
    caption: tr('The central highlands', 'මධ්‍යම කඳුකරය', 'மத்திய மலைநாடு'),
    image: '/images/theme-ceylon.webp',
    color: '#eac483',
    ground: '#132319',
  },
  {
    id: 'brass',
    name: tr('Sigiriya', 'සීගිරිය', 'சிகிரியா'),
    caption: tr('Matale District', 'මාතලේ දිස්ත්‍රික්කය', 'மாத்தளை மாவட்டம்'),
    image: '/images/sigiriya.webp',
    color: '#f2ba68',
    ground: '#171425',
  },
  {
    id: 'monsoon',
    name: tr('Galle Fort', 'ගාලු කොටුව', 'காலிக் கோட்டை'),
    caption: tr('The southern coast', 'දකුණු වෙරළ', 'தெற்குக் கடற்கரை'),
    image: '/images/theme-galle-fort.webp',
    color: '#93f5df',
    ground: '#112b2b',
  },
  {
    id: 'vesak',
    name: tr('Vesak Night', 'වෙසක් රාත්‍රිය', 'வெசாக் இரவு'),
    caption: tr('A night of lanterns', 'පහන් කූඩුවලින් එළිය වන රැයක්', 'விளக்குகள் ஒளிரும் இரவு'),
    image: '/images/theme-vesak.webp',
    color: '#f8b3d4',
    ground: '#211b38',
  },
  {
    id: 'dumbara',
    name: tr('Dumbara Weave', 'දුම්බර රටා කලාල', 'தும்பறை நெசவு'),
    caption: tr('Pattern and fibre', 'රටා සහ තන්තු', 'வடிவமும் நாரும்'),
    image: '/images/theme-dumbara.webp',
    color: '#ffcf97',
    ground: '#302318',
  },
  {
    id: 'tooth',
    name: tr('Temple of the Tooth', 'ශ්‍රී දළදා මාලිගාව', 'புனித பல் ஆலயம்'),
    caption: tr('Kandy', 'මහනුවර', 'கண்டி'),
    image: '/images/theme-temple-of-the-tooth.webp',
    color: '#ffd688',
    ground: '#20162a',
  },
  {
    id: 'orchid',
    name: tr('Nallur Kovil', 'නල්ලූර් කෝවිල', 'நல்லூர் கந்தசுவாமி கோவில்'),
    caption: tr('Jaffna', 'යාපනය', 'யாழ்ப்பாணம்'),
    image: '/images/theme-nallur-kovil.webp',
    color: '#ffade4',
    ground: '#25142b',
  },
  {
    id: 'terracotta',
    name: tr('Dambulla Cave Temple', 'දඹුලු ලෙන් විහාරය', 'தம்புள்ளை குகைக் கோயில்'),
    caption: tr('Dambulla', 'දඹුල්ල', 'தம்புள்ளை'),
    image: '/images/theme-dambulla.webp',
    color: '#ffc0a5',
    ground: '#2b1a1b',
  },
  {
    id: 'anuradhapura',
    name: tr('Anuradhapura', 'අනුරාධපුරය', 'அனுராதபுரம்'),
    caption: tr('Ruwanwelisaya at dawn', 'හිමිදිරියේ රුවන්වැලිසෑය', 'விடியலில் ருவன்வெலிசாய'),
    image: '/images/theme-anuradhapura.webp',
    color: '#c0efa8',
    ground: '#182820',
  },
] as const satisfies readonly StudioTheme[];

export type Theme = typeof studioThemes[number]['id'];
export const defaultTheme = studioThemes[0];

export const themeCopy = {
  label: tr('Themes', 'තේමා', 'கருப்பொருள்கள்'),
  title: tr('Studio themes', 'කලාගාර තේමා', 'கலைக்கூடக் கருப்பொருள்கள்'),
  description: tr(
    'Choose a scene and a colour palette inspired by Sri Lanka.',
    'ශ්‍රී ලංකාවෙන් ආභාසය ලැබූ දසුනක් සහ වර්ණ පෙළක් තෝරන්න.',
    'இலங்கையால் ஈர்க்கப்பட்ட காட்சியையும் வண்ணத் தொகுப்பையும் தேர்ந்தெடுங்கள்.',
  ),
  all: tr('View all themes', 'සියලු තේමා බලන්න', 'அனைத்துக் கருப்பொருள்களையும் காண்க'),
  close: tr('Close themes', 'තේමා වසන්න', 'கருப்பொருள்களை மூடு'),
};
