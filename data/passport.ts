import { tr } from './heritageData';

export const passportCopy = {
  nav: tr('Passport', 'ගමන් බලපත', 'பயணச்சீட்டு'),
  title: tr('Heritage Passport', 'උරුම ගමන් බලපත', 'மரபுப் பயணச்சீட்டு'),
  invitation: tr(
    'Play a drum, trace a story and make something of your own. Collect a stamp at each stop.',
    'බෙරයක් වයන්න, කතාවක් කියවන්න, ඔබේම නිර්මාණයක් සාදන්න. සෑම නැවතුමකින්ම මුද්‍රාවක් එකතු කරන්න.',
    'முரசை வாசியுங்கள், ஒரு கதையைப் படியுங்கள், உங்கள் சொந்தப் படைப்பை உருவாக்குங்கள். ஒவ்வொரு இடத்திலும் ஒரு முத்திரையைச் சேகரியுங்கள்.',
  ),
  instructions: tr(
    'Choose any stop, try the activity and collect your stamp at the bottom of its page.',
    'ඕනෑම නැවතුමක් තෝරා ක්‍රියාකාරකම අත්හදා බලන්න. එම පිටුවේ පහළින් ඔබේ මුද්‍රාව ගන්න.',
    'ஓர் இடத்தைத் தேர்ந்தெடுத்து அதன் செயலை முயன்ற பின், அந்தப் பக்கத்தின் கீழே முத்திரையைப் பெறுங்கள்.',
  ),
  completedInstructions: tr('Revisit any stop in your passport.', 'ඔබේ ගමන් බලපතේ ඕනෑම නැවතුමකට නැවත යන්න.', 'உங்கள் பயணச்சீட்டில் உள்ள எந்த இடத்திற்கும் மீண்டும் செல்லுங்கள்.'),
  trail: tr('Your passport trail', 'ඔබේ උරුම චාරිකාව', 'உங்கள் மரபுப் பயணம்'),
  progress: tr('Stamps collected', 'එකතු කළ මුද්‍රා', 'சேகரித்த முத்திரைகள்'),
  open: tr('Open your passport', 'ඔබේ ගමන් බලපත අරින්න', 'உங்கள் பயணச்சீட்டைத் திறக்கவும்'),
  resume: tr('Continue your trail', 'චාරිකාව ඉදිරියට යන්න', 'பயணத்தைத் தொடருங்கள்'),
  start: tr('Start exploring', 'ගවේෂණය අරඹන්න', 'ஆராயத் தொடங்குங்கள்'),
  collected: tr('Stamp collected', 'මුද්‍රාව ලබා ගත්තා', 'முத்திரை பெறப்பட்டது'),
  collect: tr('Collect this stamp', 'මෙම මුද්‍රාව ගන්න', 'இந்த முத்திரையைப் பெறுங்கள்'),
  complete: tr('Passport complete!', 'ගමන් බලපත සම්පූර්ණයි!', 'பயணச்சீட்டு நிறைவடைந்தது!'),
  visit: tr('Visit stop', 'නැවතුම බලන්න', 'இடத்தைப் பார்வையிடுங்கள்'),
  revisit: tr('Revisit stop', 'නැවත බලන්න', 'மீண்டும் பார்வையிடுங்கள்'),
  saved: tr('Your stamps are saved in this browser.', 'ඔබේ මුද්‍රා මෙම බ්‍රවුසරයේ සුරැකේ.', 'உங்கள் முத்திரைகள் இந்த உலாவியில் சேமிக்கப்படும்.'),
};

export const passportStops = [
  {
    id: 'rhythm',
    href: '/labs/rhythm',
    title: tr('Find the rhythm', 'රිද්මය සොයන්න', 'தாளத்தைக் கண்டறியுங்கள்'),
    activity: tr(
      'Play the drum pads, then arrange a short rhythm of your own.',
      'බෙර පෑඩ් වයා ඔබේම කෙටි රිද්මයක් සකස් කරන්න.',
      'முரசுப் பட்டைகளை வாசித்து, உங்கள் சொந்தத் தாளத்தை அமைத்துப் பாருங்கள்.',
    ),
    image: '/images/rhythm.webp',
    color: '#f2ae69',
  },
  {
    id: 'script',
    href: '/labs/language',
    title: tr('Decode a palm leaf', 'පුස්කොළයක් කියවන්න', 'ஓர் ஓலைச்சுவடியைப் படியுங்கள்'),
    activity: tr(
      'Scan a teaching manuscript and compare the text in three languages.',
      'ඉගෙනුම් පුස්කොළයක් ස්කෑන් කර භාෂා තුනේ පාඨ සසඳන්න.',
      'பயிற்சி ஓலைச்சுவடியை வருடி மூன்று மொழிகளில் உள்ள உரையை ஒப்பிடுங்கள்.',
    ),
    image: '/images/language.webp',
    color: '#f2a7a6',
  },
  {
    id: 'water',
    href: '/simulations/tank-cascade',
    title: tr('Follow the water', 'ජලය ගලා යන මඟ', 'நீரின் பாதையைப் பின்தொடருங்கள்'),
    activity: tr(
      'Change the rainfall and watch how water moves through three reservoirs.',
      'වර්ෂාපතනය වෙනස් කර වැව් තුනක් හරහා ජලය ගලා යන හැටි බලන්න.',
      'மழையளவை மாற்றி, மூன்று நீர்த்தேக்கங்கள் வழியே நீர் பாய்வதைக் கவனியுங்கள்.',
    ),
    image: '/images/architecture.webp',
    color: '#8bdac1',
  },
  {
    id: 'dance',
    href: '/archive/kandyan-dance',
    title: tr('Read the dance', 'නර්තනය කියවන්න', 'நடனத்தைப் புரிந்துகொள்ளுங்கள்'),
    activity: tr(
      'Read the archive story and note how the drum and dancer work together.',
      'ලේඛනාගාර කතාව කියවා බෙරය සහ නර්තනය එකට බැඳෙන අයුරු සටහන් කරන්න.',
      'காப்பகக் கதையைப் படித்து, முரசும் நடனமும் எப்படி இணைகின்றன எனக் குறித்துக்கொள்ளுங்கள்.',
    ),
    image: '/images/story-dance.webp',
    color: '#ffbc80',
  },
  {
    id: 'lantern',
    href: '/tools/lantern',
    title: tr('Light a lantern', 'පහන් කූඩුවක් දල්වන්න', 'ஒரு விளக்கை ஏற்றுங்கள்'),
    activity: tr(
      'Change the paper colours and folds to make a Vesak lantern.',
      'කඩදාසි වර්ණ සහ නැමීම් වෙනස් කර වෙසක් කූඩුවක් සාදන්න.',
      'காகித வண்ணங்களையும் மடிப்புகளையும் மாற்றி ஒரு வெசாக் விளக்கை உருவாக்குங்கள்.',
    ),
    image: '/images/theme-vesak.webp',
    color: '#f5b5da',
  },
  {
    id: 'weave',
    href: '/tools/weave',
    title: tr('Weave a pattern', 'රටාවක් වියන්න', 'ஒரு வடிவத்தை நெய்யுங்கள்'),
    activity: tr(
      'Try mirrored thread crossings and see what pattern emerges.',
      'නූල් හරස්වීම් දෙපසටම වෙනස් කර මතුවන රටාව නරඹන්න.',
      'நூல் சந்திப்புகளை இருபுறமும் மாற்றி என்ன வடிவம் தோன்றுகிறது என்று பாருங்கள்.',
    ),
    image: '/images/theme-dumbara.webp',
    color: '#f6ca93',
  },
] as const;

export type PassportStop = typeof passportStops[number];
export type StampId = PassportStop['id'];
