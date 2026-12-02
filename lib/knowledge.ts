export const classes = [
  'Healthy', 'Tungro Virus', 'Hispa', 'Rice Gall Midge', 'Chilo Stem Borer',
  'Rice Leaf Folder', 'Thrips', 'Rice Skipper', 'Yellow Stem Borer',
  'Brown Plant Hopper', 'Leaf Scald', 'Sheath Blight', 'Brown Spot',
  'Bacterial Leaf Blight', 'Narrow Brown Spot', 'Blast', 'Bakanae Disease',
  'False Smut', 'Nitrogen Deficiency', 'Potassium Deficiency', 'Phosphorus Deficiency',
];

type Entry = { description: string; management: string[]; source?: string; sourceLabel?: string };
const fallback = (name: string): Entry => ({
  description: `${name} is a possible match for the image. Similar symptoms can have different causes, and a photo alone cannot confirm the diagnosis.`,
  management: [
    'Scout nearby plants and note how widely symptoms are spread and which growth stage is affected.',
    'Compare symptoms with a local extension or plant clinic diagnosis before taking corrective action.',
    'Avoid pesticide or fertilizer treatment based only on this image result.',
  ],
  source: 'https://rice-diseases.irri.org/contents',
  sourceLabel: 'IRRI Rice Diseases Online Resource',
});

const entries: Record<string, Entry> = {
  Healthy: {
    description: 'The image did not strongly match a supported stress class. This does not rule out early, hidden, or mixed problems.',
    management: ['Continue routine field scouting through the season.', 'Keep a record of crop stage, field conditions, and any new symptoms.', 'Use local agronomy guidance for variety, water, and nutrient decisions.'],
    source: 'https://education.irri.org/knowledge-platforms/', sourceLabel: 'IRRI Rice Doctor',
  },
  'Tungro Virus': {
    description: 'Tungro is a viral disease spread by green leafhoppers. Infected plants may yellow or turn orange, become stunted, and produce fewer tillers. Infected plants cannot be cured.',
    management: ['Use locally recommended tungro or leafhopper resistant varieties.', 'Coordinate planting dates with nearby farms to reduce staggered host availability.', 'Remove infected stubble and volunteer rice after harvest.', 'Do not rely on insecticide sprays to stop virus spread; confirm local advice first.'],
    source: 'https://keyserver.lucidcentral.org/key-server/data/0e090d01-0209-460e-810c-0d060708030c/media/Html/Tungro.htm', sourceLabel: 'IRRI Rice Knowledge Bank · Tungro',
  },
  Hispa: {
    description: 'Rice hispa adults scrape leaf surfaces, leaving pale streaks; larvae tunnel within leaf tissue. Confirm by checking for the insect and characteristic feeding marks.',
    management: ['Check leaves and plants for the pest before deciding on control.', 'Avoid excessive fertilizer, which can favor pest damage.', 'Conserve natural enemies such as parasitoid wasps and predatory bugs.', 'Seek local advice if damage is spreading or severe.'],
    source: 'https://keyserver.lucidcentral.org/key-server/data/0e090d01-0209-460e-810c-0d060708030c/media/Html/Hispa.htm', sourceLabel: 'IRRI Rice Knowledge Bank · Hispa',
  },
  'Rice Gall Midge': {
    description: 'Gall midge larvae can form a hollow tubular gall at the base of a tiller, often called a silver shoot or onion leaf. Similar symptoms have other causes, so check for the insect.',
    management: ['Use a locally recommended resistant variety where available.', 'Remove ratoons and off-season rice hosts between crops.', 'Conserve parasitoid wasps, predatory mites, and spiders.', 'Ask local extension staff to confirm the pest and region-specific response.'],
    source: 'https://keyserver.lucidcentral.org/key-server/data/0e090d01-0209-460e-810c-0d060708030c/media/Html/Gall_midge.htm', sourceLabel: 'IRRI Rice Knowledge Bank · Gall midge',
  },
  'Chilo Stem Borer': {
    description: 'Stem borers feed inside rice tillers and may cause deadhearts during vegetative growth or whiteheads later. Other problems can look similar; inspect and split affected stems to confirm.',
    management: ['Use locally recommended resistant varieties and synchronous planting where practical.', 'Handpick and destroy egg masses in seedbeds and at transplanting.', 'After harvest, remove stubble and volunteer rice that can harbor larvae or pupae.', 'Conserve natural enemies and apply nitrogen at locally recommended split timings.'],
    source: 'https://keyserver.lucidcentral.org/key-server/data/0e090d01-0209-460e-810c-0d060708030c/media/Html/Stem_borer.htm', sourceLabel: 'IRRI Rice Knowledge Bank · Stem borer',
  },
  'Yellow Stem Borer': {
    description: 'Stem borers feed inside rice tillers and may cause deadhearts during vegetative growth or whiteheads later. Other problems can look similar; inspect and split affected stems to confirm.',
    management: ['Use locally recommended resistant varieties and synchronous planting where practical.', 'Handpick and destroy egg masses in seedbeds and at transplanting.', 'After harvest, remove stubble and volunteer rice that can harbor larvae or pupae.', 'Conserve natural enemies and apply nitrogen at locally recommended split timings.'],
    source: 'https://keyserver.lucidcentral.org/key-server/data/0e090d01-0209-460e-810c-0d060708030c/media/Html/Stem_borer.htm', sourceLabel: 'IRRI Rice Knowledge Bank · Stem borer',
  },
  'Rice Leaf Folder': {
    description: 'Leaf folder larvae roll or fold leaves and feed inside them. Damage can be confused with other leaf injury; look for larvae and folded leaves before acting.',
    management: ['Scout for folded leaves and larvae, especially while the crop is actively growing.', 'Avoid unnecessary insecticide use that can harm beneficial insects.', 'Conserve spiders, parasitoid wasps, and other natural enemies.', 'Use local thresholds and extension advice before considering treatment.'],
    source: 'https://www.knowledgebank.irri.org/training/fact-sheets/pest-management/insects/item/rice-leaffolder', sourceLabel: 'IRRI Rice Knowledge Bank · Rice leaffolder',
  },
  Thrips: {
    description: 'Rice thrips feed on young leaves and can cause silvery streaks, curling, and withered tips. Drought can cause similar rolling; inspect leaves for thrips.',
    management: ['Confirm thrips are present inside curled leaves before responding.', 'Where suitable and locally advised, flooding the infested field for two days is an IRRI Rice Doctor option.', 'Conserve predatory thrips, lady beetles, anthocorid bugs, and rove beetles.', 'Check crop water status and local recommendations before treatment.'],
    source: 'https://keyserver.lucidcentral.org/key-server/data/0e090d01-0209-460e-810c-0d060708030c/media/Html/Thrips.htm', sourceLabel: 'IRRI Rice Knowledge Bank · Thrips',
  },
  'Rice Skipper': {
    description: 'Rice skipper larvae feed on leaf tissue and may roll or tie leaves into a shelter. Other caterpillars can cause similar damage.',
    management: ['Check folded leaves for larvae or eggs to confirm the pest.', 'Conserve natural enemies; IRRI notes that parasites and predators usually keep skipper populations in check.', 'Avoid broad insecticide use that can disrupt natural biological control.', 'Seek local advice if defoliation is extensive.'],
    source: 'https://keyserver.lucidcentral.org/key-server/data/0e090d01-0209-460e-810c-0d060708030c/media/Html/Rice_skipper.htm', sourceLabel: 'IRRI Rice Knowledge Bank · Rice skipper',
  },
  'Brown Plant Hopper': {
    description: 'Brown planthoppers feed near the base of tillers. High populations can cause yellowing, browning, and hopperburn; check plant bases and the water surface for insects.',
    management: ['Scout plant bases regularly and count planthoppers and natural enemies.', 'Avoid indiscriminate early insecticide use, which can destroy natural enemies and trigger outbreaks.', 'Use locally recommended resistant varieties and remove weeds around fields.', 'Follow local thresholds and seek crop protection advice before using insecticides.'],
    source: 'https://keyserver.lucidcentral.org/key-server/data/0e090d01-0209-460e-810c-0d060708030c/media/Html/Planthopper.htm', sourceLabel: 'IRRI Rice Knowledge Bank · Planthopper',
  },
  'Sheath Blight': {
    description: 'Sheath blight commonly starts as oval lesions on lower leaf sheaths and can spread upward in a dense canopy. Stem rot and stem borer injury may look similar.',
    management: ['Use a reasonable crop density and avoid an overly dense canopy.', 'Apply fertilizer at rates suited to the crop and season; high nitrogen can favor disease.', 'Control weeds, especially on levees, and consider earlier field drainage where suitable.', 'Use local extension advice to confirm diagnosis and any treatment.'],
    source: 'https://keyserver.lucidcentral.org/key-server/data/0e090d01-0209-460e-810c-0d060708030c/media/Html/Sheath_blight.htm', sourceLabel: 'IRRI Rice Knowledge Bank · Sheath blight',
  },
  'Leaf Scald': {
    description: 'Leaf scald can cause tan and dark brown bands that start at leaf tips or edges and leave the tissue looking scorched. It may be confused with other leaf blights.',
    management: ['Use locally recommended resistant varieties where available.', 'Avoid excessive fertilizer and apply nitrogen in locally recommended splits.', 'Remove weeds, infected ratoons, and rice stubble to reduce carry-over between crops.', 'Confirm diagnosis with local extension staff before considering any crop protection treatment.'],
    source: 'https://rkb-odisha.in/wp-content/uploads/2024/09/leaf-scald-english.pdf', sourceLabel: 'Rice Based Cropping Systems Knowledge Bank · Leaf scald',
  },
  'Brown Spot': {
    description: 'Brown spot can produce circular to oval brown leaf lesions, sometimes with a lighter center and darker margin. It can be confused with blast and other leaf spots.',
    management: ['Use a resistant variety suited to the area where available.', 'Check soil nutrients and correct confirmed deficiencies with locally recommended rates.', 'Use healthy seed and consult local guidance on seed treatment options.', 'Confirm the diagnosis before using fungicides.'],
    source: 'https://keyserver.lucidcentral.org/key-server/data/0e090d01-0209-460e-810c-0d060708030c/media/Html/Brown_spot.htm', sourceLabel: 'IRRI Rice Knowledge Bank · Brown spot',
  },
  'Bacterial Leaf Blight': {
    description: 'Bacterial blight can cause yellowing and drying leaf lesions, sometimes with wavy margins, and may wilt seedlings. Similar symptoms need field confirmation.',
    management: ['Choose a resistant variety recommended for the local area.', 'Use balanced nutrients, especially avoiding excessive nitrogen.', 'Maintain good drainage in fields and nurseries where appropriate.', 'Remove weed hosts and incorporate infected stubble and volunteer rice after harvest.'],
    source: 'https://keyserver.lucidcentral.org/key-server/data/0e090d01-0209-460e-810c-0d060708030c/media/Html/Bacterial_blight.htm', sourceLabel: 'IRRI Rice Knowledge Bank · Bacterial blight',
  },
  'Narrow Brown Spot': {
    description: 'Narrow brown spot causes narrow, linear brown lesions along leaf veins and may also affect sheaths. It is often associated with potassium-deficient soils.',
    management: ['Use a resistant variety where locally available.', 'Keep fields clean and remove weeds or weedy rice that may host the fungus.', 'Use balanced nutrients and ensure potassium is adequate based on field assessment.', 'Ask local extension staff to confirm diagnosis and local nutrient needs.'],
    source: 'https://keyserver.lucidcentral.org/key-server/data/0e090d01-0209-460e-810c-0d060708030c/media/Html/Narrow_brown_spot.htm', sourceLabel: 'IRRI Rice Knowledge Bank · Narrow brown spot',
  },
  Blast: {
    description: 'Blast lesions may be spindle-shaped with pointed ends; the disease can affect leaves, collars, nodes, and panicle necks. Brown spot can look similar.',
    management: ['Plant a locally recommended resistant variety.', 'Avoid excessive nitrogen and split applications according to local recommendations.', 'Maintain appropriate field water where the production system allows.', 'Confirm the diagnosis before applying fungicides.'],
    source: 'https://keyserver.lucidcentral.org/key-server/data/0e090d01-0209-460e-810c-0d060708030c/media/Html/Blast_%28Leaf_and_Collar%29.htm', sourceLabel: 'IRRI Rice Knowledge Bank · Blast',
  },
  'Bakanae Disease': {
    description: 'Bakanae is seedborne. Infected plants may grow unusually tall and thin with pale leaves, or may appear normal; seed and seedling inspection can help confirm it.',
    management: ['Start with clean, registered seed.', 'Use salt water to separate lightweight seeds during soaking, following local guidance.', 'Ask local extension staff about approved seed treatment options.', 'Clean equipment and avoid spreading contaminated seed or plant material.'],
    source: 'https://keyserver.lucidcentral.org/key-server/data/0e090d01-0209-460e-810c-0d060708030c/media/Html/Bakanae.htm', sourceLabel: 'IRRI Rice Knowledge Bank · Bakanae',
  },
  'False Smut': {
    description: 'False smut appears as orange to greenish-black velvety balls replacing individual grains on the panicle. It is usually visible after panicle emergence.',
    management: ['Use certified seed and locally recommended resistant varieties where available.', 'Use moderate nitrogen rates based on crop need; excess nitrogen can favor disease.', 'Remove infected panicles and plant debris after harvest.', 'Seek local advice on any seed treatment or disease control option.'],
    source: 'https://keyserver.lucidcentral.org/key-server/data/0e090d01-0209-460e-810c-0d060708030c/media/Html/False_smut.htm', sourceLabel: 'IRRI Rice Knowledge Bank · False smut',
  },
  'Nitrogen Deficiency': {
    description: 'Nitrogen deficiency may cause stunting and pale older leaves, often with reduced tillering. Similar yellowing can have other causes, so use soil or plant testing where possible.',
    management: ['Base nitrogen rates on crop need, local recommendations, and field nutrient supply.', 'Adjust timing and number of split applications to the establishment method.', 'Avoid runoff immediately after fertilizer application and manage water appropriately.', 'Control weeds and check for other nutrient or soil problems before correcting nitrogen.'],
    source: 'https://keyserver.lucidcentral.org/key-server/data/0e090d01-0209-460e-810c-0d060708030c/media/Html/Nitrogen_deficiency.htm', sourceLabel: 'IRRI Rice Knowledge Bank · Nitrogen deficiency',
  },
  'Potassium Deficiency': {
    description: 'Potassium deficiency may cause yellow-brown margins or necrotic spots that appear first on older leaves. Patchy symptoms can also have other causes.',
    management: ['Confirm field nutrient need with soil or plant assessment where possible.', 'Use balanced nitrogen and phosphorus and replenish potassium removed in harvested crop products.', 'Consider returning rice straw or other locally suitable organic materials to the field.', 'Follow locally recommended potassium rates and correct other nutrient problems as needed.'],
    source: 'https://keyserver.lucidcentral.org/key-server/data/0e090d01-0209-460e-810c-0d060708030c/media/Html/Potassium_deficiency.htm', sourceLabel: 'IRRI Rice Knowledge Bank · Potassium deficiency',
  },
  'Phosphorus Deficiency': {
    description: 'Phosphorus deficiency can cause stunted growth, reduced tillering, and dark green or purplish older leaves. Mild deficiency is difficult to diagnose visually.',
    management: ['Confirm need through soil or plant testing, especially where symptoms are mild.', 'Correct acidity and other soil fertility constraints that can limit phosphorus response.', 'Use locally recommended phosphorus rates and apply fertilizer efficiently.', 'Return rice straw or suitable organic matter to support long-term nutrient cycling.'],
    source: 'https://keyserver.lucidcentral.org/key-server/data/0e090d01-0209-460e-810c-0d060708030c/media/Html/Phosphorus_deficiency.htm', sourceLabel: 'IRRI Rice Knowledge Bank · Phosphorus deficiency',
  },
};

export const advice: Record<string, Entry> = Object.fromEntries(classes.map((name) => [name, entries[name] ?? fallback(name)]));
