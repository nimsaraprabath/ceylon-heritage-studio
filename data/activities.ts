import type { Category } from './heritageData';

export interface Activity { title: string; instruction: string; reflection: string }

export const labActivities: Record<Category, readonly Activity[]> = {
  rhythm:[
    { title:'Make a call and response',instruction:'Make a four-step Dom pattern in steps 1–4. Answer it with Tak and Jith in steps 5–8, then repeat both phrases.',reflection:'Which silent step helps you hear the separation between the phrases?' },
    { title:'Compare two drum voices',instruction:'Use the same sequence and tempo while switching between Geta Bera and Yak Bera. Compare their waveforms as well as their sound.',reflection:'Write one observation about pitch and one about how long each sound lasts.' },
    { title:'Move the accent',instruction:'Load the Gajaga-inspired study. Shift one bass hit away from a strong beat and try stepping along with the loop.',reflection:'What changed in the way you wanted to move?' },
  ],
  language:[
    { title:'Separate image and text',instruction:'Read the palm-leaf image and drag the laser one word at a time. Then copy the recognized Unicode line and paste it into a plain-text editor.',reflection:'Which parts of the image’s appearance did the copied text carry with it?' },
    { title:'Compare three languages',instruction:'Decode The storyteller’s voice. Read the translation alongside the Sinhala line and mark where each version refers to the storyteller or audience.',reflection:'How could a translator show tone when the original voice is absent?' },
    { title:'Design a catalogue entry',instruction:'Choose a sample and record its title, subject, script and translation languages. Write one sentence identifying it as a modern teaching facsimile.',reflection:'What information would you need to catalogue a physical original?' },
  ],
  architecture:[
    { title:'Measure a closed gate',instruction:'Close the sluice and set rainfall to 100 mm/h. Record pressure and discharge, then open the gate halfway and compare.',reflection:'Why can pressure change while the discharge stays at zero?' },
    { title:'Find a steady waterline',instruction:'Set modest rainfall and try alternate gate openings. Pause the model to read the depth, then run it ahead to see whether it rises or falls.',reflection:'Which direction should the gate move when the stored depth keeps falling?' },
    { title:'Map the garden axis',instruction:'Switch to Sigiriya, orbit the model and sketch the sequence from a pool to the terraces and summit.',reflection:'What can you see from an oblique view that a front-facing diagram hides?' },
  ],
  craft:[
    { title:'Compare fourfold and eightfold',instruction:'Keep the palette and motif fixed. Export two SVGs at fourfold and eightfold symmetry and compare the spacing between ornaments.',reflection:'Where do repeating shapes start to feel crowded?' },
    { title:'Make a dye plan',instruction:'Generate a natural-dye lotus and label the three most prominent colours. Sketch a masking plan for preserving the lightest colour during a darker bath.',reflection:'What would still need to change before you could use the design on cloth?' },
    { title:'Write a precise cultural prompt',instruction:'Enter “intricate teal lotus and vines, 8-fold”, then rewrite one parameter at a time. Export the pattern that fits a square textile panel.',reflection:'Which words actually changed the generated pattern?' },
  ],
};

export const archiveExtensions: Record<string, readonly [string, string]> = {
  'geta-bera':['Diagram the two playing surfaces and label the first stroke you hear in a sequence.','Perform the same eight-step phrase first with a heavy downbeat and then with the accent moved.'],
  'yak-bera':['Design a listening sheet with separate spaces for drum, voice and movement.','Write a short description of the synthesized voice beside a list of what an actual performance recording could add.'],
  'gajaga-vannama':['Make a four-panel storyboard showing an elephant’s stride from foot lift to landing.','Match one drum accent to a shift in weight and compare the dance with the accent moved.'],
  'mayura-vannama':['Describe two gestures that could evoke the opening and closing of a peacock’s tail.','Show each gesture at a slow and lively tempo and ask a partner which they can identify.'],
  'kandyan-dance':['Sketch the direction of movement in four beats using arrows and simple silhouettes.','Annotate when the drummer and dancer could use eye contact to keep their timing together.'],
  'dawula':['On a timeline, mark short and sustained sounds with different lengths of line.','Use classroom objects to try two striking surfaces and record how material changes the attack.'],
  'rabana':['Write a phrase two partners can clap without looking at each other.','Invite a third person to add a repeated answer and describe what helps the ensemble stay together.'],
  'rukada-natya':['Use the puppet simulator to try the same greeting with low and high damping.','Draft dialogue for a 20-second scene and mark the gesture that makes its turn clear.'],
  'ola-leaf':['Design an arrangement of numbered leaves and explain how a reader would know their order.','Write a catalogue note linking a scanned leaf to its transcription and translation.'],
  'sinhala-script':['Pick a syllable with a visible vowel mark and inspect it at three sizes.','Try searching for one copied word in a paragraph containing a Sinhala transcription.'],
  'tamil-script':['Compare the spacing of a short Tamil heading in two type sizes.','Build a small bilingual catalogue card with correctly labelled languages and room for the larger line.'],
  unicode:['Find one word in a copied transcription using a text search, then try the same search on a photograph.','Record which accessible features depend on the text being encoded and labelled.'],
  'folk-stories':['Draw the scene that changes most between two versions of one tale.','Write an audio description that explains the change without losing the storyteller’s viewpoint.'],
  'oral-history':['Build an interview opening that gives the speaker time to review the project’s purpose.','Write a transcript excerpt and mark one pause or emphasis that a reader might otherwise miss.'],
  inscriptions:['Place a lamp at different angles around a clean clay impression and compare shadows.','Attach a confidence note to a difficult mark in a practice transcription.'],
  translation:['Make a glossary with one original term, two translations and a note about context.','Ask a reader who knows one language to describe what the heading and image tell them together.'],
  sigiriya:['Rotate the digital model and mark the relationship of pools, terraces and summit.','Draw two views and label the features that both views need to share for a visitor to stay oriented.'],
  bisokotuwa:['Record three paired readings of simulated head and discharge with different gate settings.','Sketch which parts are inferred from the teaching model and what a survey of a real site would have to measure.'],
  wewa:['Draw a wide basin and a narrow basin and mark a similar water volume in each.','Track the simulated reservoir through a wet and a dry period, then compare its recovery.'],
  'tank-cascades':['Run the cascade with a dry start, then simulate a short monsoon and compare field delivery.','Draw the path that stored water takes from the upper Wewa to the paddy field.'],
  anuradhapura:['Choose three features you would put on separate layers of a heritage site map.','Write a caption explaining what each map layer lets a visitor compare.'],
  polonnaruwa:['Draw links between three categories of infrastructure on your map.','Narrate a one-minute virtual walk from an irrigation feature to a public or sacred structure.'],
  dambulla:['Sketch a screen layout that can display both ceiling details and the viewer’s current position.','Describe how layered lighting could alter the experience of viewing a painted surface.'],
  'galle-fort':['Sketch a coastal compass and use it to orient a route around a fort wall.','Annotate one location where trade, shoreline and street design can be examined together.'],
  batik:['In the Wax & Dye Workshop, protect a shape, dip it twice and compare the colour that stayed.','Change which space is waxed before the second dip and document the sequence as a process diagram.'],
  liyawela:['Repeat a single leaf-and-stem drawing along an edge three times.','Compare the spacing of a straight border with a vine you rotate around the centre of a square.'],
  lotus:['Count your pattern’s rotation angles and compare them with its petal count.','Save an SVG and recolour just one layer to see how it changes the overall balance.'],
  dumbara:['Draw a diamond on ruled paper using only marks along the grid.','Redesign the same motif after removing one available colour.'],
  'mask-carving':['Make one character expression from a frontal and side view.','Light the model from two angles and record which silhouette reads from across a room.'],
  'natural-dyes':['Label each digital swatch with a name and hex value.','Describe what a photograph of the fabric preserves about the colour that a hex value misses.'],
  brasswork:['Record a close picture and a silhouette from the same position.','Turn the object slowly and mark when the engraved pattern becomes easiest to see.'],
  'coir-craft':['Draw arrows indicating the direction strands travel when twisted and woven.','Invent a tactile access label describing the surface for a visitor who cannot see the photograph.'],
};
