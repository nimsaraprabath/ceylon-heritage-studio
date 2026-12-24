export type Language = 'en' | 'si' | 'ta';
export type Localized = Readonly<Record<Language, string>>;
export type Category = 'rhythm' | 'language' | 'architecture' | 'craft';

export interface Exhibition {
  id: Category;
  title: Localized;
  category: Localized;
  summary: Localized;
  image: string;
  color: string;
}

export const tr = (en: string, si: string, ta: string): Localized => ({ en, si, ta });

export const copy = {
  home: tr('Home', 'මුල් පිටුව', 'முகப்பு'),
  labs: tr('Interactive Labs', 'අන්තර්ක්‍රියාකාරී විද්‍යාගාර', 'ஊடாடும் ஆய்வகங்கள்'),
  archive: tr('Heritage Archive', 'උරුම ලේඛනාගාරය', 'மரபுக் காப்பகம்'),
  about: tr('About', 'ව්‍යාපෘතිය ගැන', 'திட்டம் பற்றி'),
  simulations: tr('Simulations', 'අනුකරණ', 'உருவகிப்புகள்'),
  culture: tr('Culture','සංස්කෘතිය','பண்பாடு'),
  tools: tr('Tools','මෙවලම්','கருவிகள்'),
  eyebrow: tr('SRI LANKA · A DIGITAL HERITAGE EXPERIENCE', 'ශ්‍රී ලංකාව · ඩිජිටල් උරුම අත්දැකීමක්', 'இலங்கை · ஒரு எண்ணிம மரபு அனுபவம்'),
  title: tr('Where Heritage', 'උරුමය හා', 'மரபும்'),
  titleAccent: tr('Meets Innovation', 'නවෝත්පාදනය හමුවන තැන', 'புதுமையும் சந்திக்கும் இடம்'),
  tagline: tr('Rooted in heritage. Driven by technology. Inspired by the future.', 'උරුමය මත මුල් බැස. තාක්ෂණයෙන් මෙහෙයවී. අනාගතයෙන් ආභාසය ලබා.', 'மரபில் வேரூன்றி. தொழில்நுட்பத்தால் இயக்கப்பட்டு. எதிர்காலத்தால் ஊக்கம் பெற்று.'),
  explore: tr('Explore the Labs', 'විද්‍යාගාර ගවේෂණය කරන්න', 'ஆய்வகங்களை ஆராயுங்கள்'),
  browse: tr('Browse the Archive', 'ලේඛනාගාරය බලන්න', 'காப்பகத்தைப் பாருங்கள்'),
  play: tr('Learn by doing', 'කරමින් ඉගෙන ගන්න', 'செய்து கற்றுக்கொள்ளுங்கள்'),
  featured: tr('Four ways to experience living heritage.', 'සජීවී උරුමය අත්විඳීමට මාර්ග හතරක්.', 'வாழும் மரபை அனுபவிக்க நான்கு வழிகள்.'),
};

export const labBannerImages: Record<Category, string> = {
  rhythm: '/images/banner-rhythm.webp', language:'/images/banner-language.webp',
  architecture:'/images/banner-architecture.webp', craft:'/images/banner-craft.webp',
};

export const exhibitions: readonly Exhibition[] = [
  { id: 'rhythm', title: tr('Rhythm Studio', 'රිද්ම මැදිරිය', 'தாள அரங்கு'), category: tr('SOUND & PERFORMANCE', 'ශබ්දය සහ ප්‍රසංග', 'ஒலியும் நிகழ்த்துகலையும்'), summary: tr('Play the Geta Bera and Yak Bera, then build your own loop.', 'ගැට බෙරය සහ යක් බෙරය වයා ඔබේම රිද්ම රටාව සාදන්න.', 'கெட்ட பேரா, யக் பேரா முரசுகளை வாசித்து உங்கள் தாளத்தை உருவாக்குங்கள்.'), image: '/images/rhythm.webp', color: '#f2ae55' },
  { id: 'language', title: tr('Ola Leaf Decoder', 'පුස්කොළ කියවනය', 'ஓலைச்சுவடி வாசிப்பான்'), category: tr('SCRIPT & LANGUAGE', 'අක්ෂර හා භාෂා', 'எழுத்தும் மொழியும்'), summary: tr('Scan a palm-leaf facsimile and read its text in three languages.', 'පුස්කොළ අනුරුවක් පරිලෝකනය කර භාෂා තුනකින් කියවන්න.', 'ஓலைச்சுவடி மாதிரியை வருடி மூன்று மொழிகளில் படியுங்கள்.'), image: '/images/language.webp', color: '#ff828c' },
  { id: 'architecture', title: tr('Hydraulic Explorer', 'ජල ඉංජිනේරු ගවේෂණය', 'நீரியல் ஆய்வு'), category: tr('SPATIAL ENGINEERING', 'අවකාශීය ඉංජිනේරු ශිල්පය', 'வெளிசார் பொறியியல்'), summary: tr('Explore Sigiriya and control water through a model Bisokotuwa.', 'සීගිරිය ගවේෂණය කර බිසෝකොටුවක ජලය පාලනය කරන්න.', 'சிகிரியாவை ஆராய்ந்து பிசோகொடுவ மாதிரியில் நீரோட்டத்தைக் கட்டுப்படுத்துங்கள்.'), image: '/images/architecture.webp', color: '#4edccd' },
  { id: 'craft', title: tr('Batik Pattern Lab', 'බතික් රටා විද්‍යාගාරය', 'பத்திக் வடிவ ஆய்வகம்'), category: tr('GENERATIVE CRAFT', 'ජනක කලා ශිල්ප', 'உருவாக்கக் கைவினை'), summary: tr('Make downloadable vector art with lotus and Liyawela motifs.', 'නෙළුම් හා ලියවැල් යොදා දෛශික කලාව නිර්මාණය කරන්න.', 'தாமரை, கொடி வடிவங்களால் தரவிறக்கக்கூடிய கலையை உருவாக்குங்கள்.'), image: '/images/craft.webp', color: '#de9af8' },
];

export interface HeritageArtifact {
  slug: string;
  category: Category;
  title: string;
  subtitle: string;
  context: string;
  activity: string;
  source?: { label: string; url: string };
}

const unesco = (id: string) => ({ label: 'UNESCO World Heritage Centre', url: `https://whc.unesco.org/en/list/${id}/` });
const irrigation = { label: 'South Eastern University of Sri Lanka', url: 'https://dspace.lib.seu.ac.lk/items/849c4ee2-c09e-4be7-a841-e39ceb1a2318/full' };

export const artifacts: readonly HeritageArtifact[] = [
  { slug:'geta-bera', category:'rhythm', title:'Geta Bera', subtitle:'The drum of Kandyan dance', context:'The Geta Bera is a double-headed drum associated with up-country dance. The drum hangs at the waist, letting the player move freely and strike both heads by hand. Its two heads give the player contrasting sounds within a single rhythmic phrase.', activity:'Alternate Dom and Tak in the Rhythm Studio. Try repeating one low stroke while varying the position of two high strokes.' },
  { slug:'yak-bera', category:'rhythm', title:'Yak Bera', subtitle:'A voice of the low country', context:'This long, double-headed drum is heard in low-country performance traditions, including ritual contexts. Drum patterns work alongside movement, chanting and time shared by the performers.', activity:'Play the same sequence with Geta Bera and Yak Bera selected. Describe how the model changes the pitch and length of each stroke.' },
  { slug:'gajaga-vannama', category:'rhythm', title:'Gajaga Vannama', subtitle:'Movement inspired by the elephant', context:'Gajaga Vannama is associated with the elephant. The Vannam repertoire combines singing, rhythmic material and movement, and dancers give the animal’s weight and poise an expressive form.', activity:'Start the elephant-inspired preset. Give the accented steps a slow walking motion, then move one accent and observe how the movement changes.' },
  { slug:'mayura-vannama', category:'rhythm', title:'Mayura Vannama', subtitle:'Movement inspired by the peacock', context:'The peacock supplies the image behind Mayura Vannama. Its movement gives a performer a way to connect gesture, phrasing and rhythmic detail.', activity:'Try the peacock-inspired preset at two tempos. Give an opening and closing gesture to each group of four steps.' },
  { slug:'kandyan-dance', category:'rhythm', title:'Kandyan Dance', subtitle:'Gesture, grounding and rhythm', context:'The dance tradition associated with Sri Lanka’s central highlands has ceremonial and staged forms. Dancers and drummers coordinate timing, and costume, stance and gesture are part of the performance language.', activity:'Storyboard a short motion study. Mark the changes of stance first, then layer the pulse and drum accents on top.' },
  { slug:'dawula', category:'rhythm', title:'Dawula', subtitle:'Two attacks on one barrel drum', context:'The Dawula is a double-headed barrel drum. A common playing approach uses a stick on one face and the hand on the other, producing clearly contrasting attacks.', activity:'Create a two-row sequence that answers a steady pattern with a syncopated pattern. Compare it with the idea of two distinct playing surfaces.' },
  { slug:'rabana', category:'rhythm', title:'Rabana', subtitle:'A drum shared by a group', context:'The large Rabana is a frame drum that players can gather around. It is associated with Sinhala and Tamil New Year celebrations, where repeating strokes make it possible for several players to share a pulse.', activity:'Set a four-step pulse and ask a partner to clap between the beats. Swap roles after two loops.' },
  { slug:'rukada-natya', category:'rhythm', title:'Rūkada Nātya', subtitle:'Stories carried by strings', context:'Sri Lankan string puppet drama draws on folktales, historical narratives and other stories. Puppeteers make and operate their figures and use music and spoken dialogue to bring a scene to life.', activity:'Build a two-character animation. Give each character a distinct rhythmic cue and use it to mark an entrance.', source:{ label:'UNESCO and Sri Lankan Ministry of Cultural Affairs', url:'https://www.youtube.com/watch?v=djs46NO-dZU' } },
  { slug:'ola-leaf', category:'language', title:'Ola Leaf Manuscripts', subtitle:'A library written on palm leaves', context:'Prepared palm leaves provided a writing surface for religious, medical and literary material. Scribes incised the surface, and cords through holes held the leaves together in sequence. A digital record can retain the order of the leaves alongside their transcription.', activity:'Use the scanner slowly from left to right. Compare the written line with the text available to copy and search.' },
  { slug:'sinhala-script', category:'language', title:'Sinhala Script', subtitle:'Reading the shape of a line', context:'Sinhala writing uses consonant signs combined with vowel marks. The visual arrangement of a written syllable can differ from the sequence of characters used to encode it in Unicode.', activity:'Copy the Sinhala line from the decoder and change the type size. Check that the marks remain aligned as the text reflows.', source:{label:'Unicode chart for Sinhala',url:'https://www.unicode.org/charts/PDF/U0D80.pdf'} },
  { slug:'tamil-script', category:'language', title:'Tamil Script', subtitle:'Letterforms carried across generations', context:'Tamil is one of Sri Lanka’s official languages. Its writing system combines vowel signs and consonants, with letterforms that need suitable font support when presented on the web.', activity:'Switch the site to Tamil and compare the spacing of the headings with the English and Sinhala versions.', source:{label:'Unicode chart for Tamil',url:'https://www.unicode.org/charts/PDF/U0B80.pdf'} },
  { slug:'unicode', category:'language', title:'Unicode for Heritage', subtitle:'Making a transcription portable', context:'A photograph preserves the appearance of an inscription. Encoded text lets readers copy it, enlarge it, search for a word and use assistive reading tools.', activity:'Copy each line of a decoded manuscript and make a three-column transcription table. Keep the photograph and language labels with it.' },
  { slug:'folk-stories', category:'language', title:'Folktales of the Island', subtitle:'One story, many voices', context:'A spoken story changes with its audience and narrator. Humour, pacing and local expressions are part of what listeners recognise, so recordings can preserve details that a written synopsis leaves out.', activity:'With permission, record two tellings of the same story. Add time-stamped notes showing where their details diverge.' },
  { slug:'oral-history', category:'language', title:'Oral History', subtitle:'Preserving the storyteller’s voice', context:'An oral history brings personal recollections into the record. The time, place, language and storyteller’s choices shape how a recording is understood by a later listener.', activity:'Draft an interview card that records the speaker’s preferred name, language and permission for sharing. Leave space for the speaker to review it.' },
  { slug:'inscriptions', category:'language', title:'Stone Inscriptions', subtitle:'Reading an uneven surface', context:'Inscriptions can record gifts, names or other information in a durable material. Worn or shaded characters are difficult to distinguish, and photographing them under changing light can reveal different parts of the relief.', activity:'Place a lamp at three angles to photograph a textured surface. Compare the areas that become readable in each image.' },
  { slug:'translation', category:'language', title:'Trilingual Translation', subtitle:'Carrying meaning between languages', context:'A multilingual archive keeps the transcription, translation and explanatory notes together. Cultural terms can have meanings that change with context, and retaining the original term gives readers a point of reference.', activity:'Pick one phrase in the decoder. Write a short gloss suitable for a reader encountering the idea for the first time.' },
  { slug:'sigiriya', category:'architecture', title:'Sigiriya', subtitle:'Gardens and terraces beneath Lion Rock', context:'Sigiriya combines a rock summit with archaeological remains, designed gardens and terraced approaches. The lower landscape uses a formal arrangement of pools and paths around the dramatic mass of the rock.', activity:'Open the Sigiriya model. Rotate the scene and follow the route from the rectangular pools towards the rock.', source:unesco('202') },
  { slug:'bisokotuwa', category:'architecture', title:'Bisokotuwa', subtitle:'A chamber in the reservoir sluice', context:'A Bisokotuwa is a masonry chamber associated with ancient Sri Lankan reservoir sluices. Its construction and interpretation vary by site. The interactive model treats it as a settling stage between reservoir and outlet so students can investigate hydraulic head and controlled discharge.', activity:'Build up water with the sluice closed, then open it halfway. Compare pressure and discharge over the next few seconds.', source:irrigation },
  { slug:'wewa', category:'architecture', title:'Wewa', subtitle:'Storing a season of rain', context:'A Wewa stores water behind an embankment and can release it to downstream fields. In dry-zone landscapes, such reservoirs help communities make use of strongly seasonal rainfall.', activity:'Begin with low rainfall and watch the waterline decline. Try to keep the level steady by adjusting the sluice gate.', source:irrigation },
  { slug:'tank-cascades', category:'architecture', title:'Tank Cascade Systems', subtitle:'Water across a whole landscape', context:'In a cascade landscape, multiple reservoirs occupy a shared catchment. Outflow from an upstream area can become part of the water available farther downhill, making the relationship between tanks important as well as the capacity of each one.', activity:'Sketch three reservoirs on a slope and trace a path from rainfall to reservoir to paddy field.' },
  { slug:'anuradhapura', category:'architecture', title:'Anuradhapura', subtitle:'A historic city of monuments and water', context:'The Sacred City of Anuradhapura contains major Buddhist monuments and remains of an early royal capital. Monumental sites and the management of water are both important parts of understanding its landscape.', activity:'Draw a route connecting a settlement, a reservoir and a sacred site. Identify the kinds of historical evidence needed to verify it.', source:unesco('200') },
  { slug:'polonnaruwa', category:'architecture', title:'Polonnaruwa', subtitle:'A capital shaped by stone and water', context:'Polonnaruwa preserves remains from a medieval capital. Its sacred buildings, stone sculpture and nearby reservoir landscape show different kinds of planning at the scale of a city.', activity:'Design an annotated digital map with separate layers for monuments, settlement and irrigation.', source:unesco('201') },
  { slug:'dambulla', category:'architecture', title:'Dambulla Cave Temple', subtitle:'Art inside the living rock', context:'The cave temple at Dambulla contains painted surfaces and sculpture within a natural rock setting. Preserving the relationship between wall, ceiling, sculpture and viewer is a challenge for a digital reconstruction.', activity:'Storyboard a virtual tour of a cave chamber that lets a visitor inspect its ceiling without losing orientation.', source:unesco('561') },
  { slug:'galle-fort', category:'architecture', title:'Galle Fort', subtitle:'A defended port shaped by exchange', context:'Galle’s fortified town reflects trade and European colonial construction in a South Asian setting. Streets, coastal edges and buildings show the overlapping influences of its long use as a port.', activity:'Compare a contemporary street photograph with a historical plan. Mark a landmark that can anchor both views.', source:unesco('451') },
  { slug:'batik', category:'craft', title:'Sri Lankan Batik', subtitle:'Drawing with wax and colour', context:'Batik uses a resist process. Wax protects parts of a cloth while exposed areas take colour, and successive applications can produce layered designs. In Sri Lanka, artisans use the technique for clothing, furnishings and pictorial work.', activity:'Create a three-colour SVG. Imagine which regions you would protect with wax before each dye bath.' },
  { slug:'liyawela', category:'craft', title:'Liyawela', subtitle:'The continuous flowering vine', context:'Liyawela ornament uses the movement of a trailing plant. Repeated curls, branching leaves and occasional flowers can carry a sense of growth along a border where the rhythm repeats.', activity:'Choose the Liyawela motif in the pattern lab. Compare fourfold and eightfold copies and watch where the stems meet.' },
  { slug:'lotus', category:'craft', title:'Lotus Motifs', subtitle:'Petals made into geometry', context:'Lotus forms appear in Buddhist visual culture and decorative work. A stylised lotus can be organised around a centre, so designers can change the number, angle and size of its petals while keeping the motif recognisable.', activity:'Make two lotus patterns with the same colours and different symmetry. Count the repeated forms around their centres.' },
  { slug:'dumbara', category:'craft', title:'Dumbara Ratā Kalāla', subtitle:'Pattern held in a woven mat', context:'Dumbara patterned mats are woven with plant fibre. Their geometric motifs emerge through decisions about the order and colour of the strands, as well as how tightly the material is packed.', activity:'Translate a woven diamond into a pixel grid. Mark which changes keep the motif possible to weave.', source:{label:'UNESCO and Sri Lankan Ministry of Cultural Affairs',url:'https://www.youtube.com/watch?v=LpbOz76YQTo'} },
  { slug:'mask-carving', category:'craft', title:'Mask Carving', subtitle:'Carving a character for performance', context:'Carved and painted masks feature in some Sri Lankan ritual and theatre traditions. Bold contours, projecting features and high colour contrast can help communicate an expression at a distance.', activity:'Sketch a mask profile, then reduce it to three silhouettes. Compare which one carries the expression clearly from a distance.' },
  { slug:'natural-dyes', category:'craft', title:'Natural Dyes', subtitle:'Colour from materials and process', context:'Plant-derived dyes can vary with the fibre, preparation and dye bath. A screen palette can record a family of observed colours, while a physical sample preserves the material and texture of the dyed cloth.', activity:'Select the natural-dye palette in the pattern lab. Make a digital swatch sheet and record how each colour changes against a dark and a light surround.' },
  { slug:'brasswork', category:'craft', title:'Brasswork', subtitle:'Metal surfaces shaped by hand', context:'Brass objects can carry ornament through casting, engraving or forms shaped by hand. Light reveals shallow relief differently as an object turns, making a moving digital view useful for examining the details.', activity:'Photograph a decorated metal object under diffuse light and directional light. Compare which treatment shows the engraved details.' },
  { slug:'coir-craft', category:'craft', title:'Coir Craft', subtitle:'Turning coconut fibre into structure', context:'Fibre from coconut husks can be twisted into rope and worked into useful surfaces. The arrangement and direction of the strands change the texture, flexibility and visual structure of an object.', activity:'Photograph a strand, a twisted rope and a woven sample at the same scale. Annotate the progression from fibre to surface.' },
];

export interface LeafSample {
  id: string;
  title: string;
  text: Localized;
  context: string;
}

export const leafSamples: readonly LeafSample[] = [
  { id:'water', title:'Water and the fields', text:tr('Water flowing from the reservoir nourishes the fields.', 'වැවෙන් ගලා යන ජලය කෙත්වතු පෝෂණය කරයි.', 'குளத்திலிருந்து பாயும் நீர் வயல்களை வளப்படுத்துகிறது.'), context:'Reservoirs and canals connect water storage with farming. This teaching sentence illustrates how a digital transcription can help connect an archive with its landscape.' },
  { id:'memory', title:'The storyteller’s voice', text:{ si:'අපේ වැඩිහිටියෝ කතන්දර කියා දැනුම බෙදා දුන්හ.', ta:'நம் மூத்தோர் கதைகள் சொல்லி அறிவைப் பகிர்ந்தனர்.', en:'Our elders shared knowledge by telling stories.' }, context:'Recorded storytelling can preserve the rhythm and emphasis of a speaker’s delivery. A transcription makes their words available for reading and searching.' },
  { id:'craft', title:'The work of the hands', text:{ si:'ශිල්පියා රටා ඇඳ රෙදි වර්ණ ගන්වයි.', ta:'கைவினைஞர் வடிவங்களை வரைந்து துணிக்கு வண்ணமிடுகிறார்.', en:'The artisan draws patterns and colours the cloth.' }, context:'Workshops transmit knowledge through practice. A digital collection can keep the artisan’s description close to photographs of the tools and materials.' },
];
