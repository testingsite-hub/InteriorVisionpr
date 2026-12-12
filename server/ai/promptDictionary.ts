import type { AiProviderId } from "./types.ts";

interface RoomPromptSpec {
  englishTitle: string;
  mustInclude: string;
}

export const ROOM_PROMPT_SPECS: Record<string, RoomPromptSpec> = {
  living_room: {
    englishTitle: "LIVING ROOM",
    mustInclude:
      "a comfortable lounge sofa as the main seating centerpiece, an accent armchair, a central coffee table, a media console or wall shelving, a textured area rug, and floor or table lamps",
  },
  bedroom: {
    englishTitle: "BEDROOM",
    mustInclude:
      "a large cozy double bed with a prominent headboard, crisp layered duvet and pillows, matching bedside nightstands with table lamps, a tall wardrobe or dresser, soft bedroom curtains, and a plush rug beside the bed",
  },
  kitchen: {
    englishTitle: "KITCHEN",
    mustInclude:
      "full-height and base built-in kitchen cabinetry along the wall, stone or wood countertop, undermount kitchen sink with faucet, cooktop stove with range hood, built-in oven/refrigerator column, and a central kitchen island or breakfast bar with counter stools",
  },
  bathroom: {
    englishTitle: "BATHROOM",
    mustInclude:
      "floor-to-ceiling waterproof porcelain tile or natural stone wall cladding, a floating vanity cabinet with ceramic sink and backlit mirror, a glass walk-in shower enclosure or sculptural freestanding bathtub, sleek wall-mounted faucet hardware, heated towel rail, and folded spa towels",
  },
  kids_room: {
    englishTitle: "CHILDREN'S BEDROOM AND PLAYROOM",
    mustInclude:
      "a cozy child-sized bed with colorful playful bedding, low open toy and book shelving with woven baskets, a child's study desk and chair, a soft whimsical play rug, and cheerful framed wall illustrations",
  },
  home_office: {
    englishTitle: "HOME OFFICE AND STUDY",
    mustInclude:
      "a spacious architectural work desk with laptop or monitor, an ergonomic leather or fabric office chair, a tall floor-to-ceiling bookcase filled with books and objects, a focused task desk lamp, and a compact reading corner",
  },
  hallway: {
    englishTitle: "ENTRYWAY HALLWAY",
    mustInclude:
      "a slim entryway console table with tray and vase, a tall full-length wall mirror, built-in coat cabinetry or wall hooks, an upholstered bench for putting on shoes, and a patterned runner rug",
  },
  dining_room: {
    englishTitle: "DINING ROOM",
    mustInclude:
      "a large statement dining table as the centerpiece surrounded by 4 to 6 dining chairs, a dramatic pendant chandelier centered directly above the table, and a long credenza sideboard with ceramics and tableware",
  },
  wardrobe: {
    englishTitle: "WALK-IN CLOSET AND DRESSING ROOM",
    mustInclude:
      "floor-to-ceiling custom illuminated wardrobe shelving with neatly hanging garments, glass-front display drawers, backlit shoe racks, a central accessory island or tufted ottoman bench, and a tall full-length dressing mirror",
  },
  studio: {
    englishTitle: "OPEN-PLAN STUDIO APARTMENT",
    mustInclude:
      "cleverly zoned compact sleeping nook with a double bed, a subtle slatted wood or shelving room divider, a small two-seat lounge corner, and a compact dining/work bistro table",
  },
  balcony: {
    englishTitle: "FURNISHED LOUNGE BALCONY LOGGIA",
    mustInclude:
      "compact outdoor rattan or teak lounge chairs, a small round bistro coffee table, lush potted plants and vertical greenery, a woven outdoor rug, and warm evening wall sconces",
  },
  other: {
    englishTitle: "CUSTOM ARCHITECTURAL INTERIOR SPACE",
    mustInclude:
      "tailored built-in millwork, balanced custom seating, architectural lighting, and cohesive surface finishes",
  },
};

export const ROOM_NAME_TO_ID: Record<string, string> = {
  Гостиная: "living_room",
  Спальня: "bedroom",
  Кухня: "kitchen",
  "Ванная комната": "bathroom",
  "Детская комната": "kids_room",
  "Рабочий кабинет": "home_office",
  Прихожая: "hallway",
  Столовая: "dining_room",
  Гардеробная: "wardrobe",
  Студия: "studio",
  Балкон: "balcony",
  Другое: "other",
};

export const STYLE_VISUAL_DNA: Record<string, string> = {
  modern:
    "sleek clean-lined contemporary forms, neutral warm grey and off-white walls, smooth natural oak wood, matte black architectural hardware, uncluttered flat surfaces",
  contemporary:
    "soft rounded sculptural silhouettes, layered tactile fabrics, bold contemporary wall art, mixed brushed metal and wood textures, warm ambient cove lighting",
  minimalism:
    "ultra-clean monochrome off-white and soft stone surfaces, handleless flush cabinetry, hidden storage, strictly minimal lines, abundant negative space",
  scandinavian:
    "crisp white walls, pale birch and light oak wood, cozy oatmeal linen textiles, soft muted sage or lavender-grey accents, woven wool texture, airy Nordic daylight",
  japandi:
    "low-profile light oak and ash joinery, wabi-sabi textured lime walls, handmade stoneware ceramics, rice-paper lantern lighting, tranquil Japanese-Scandinavian harmony",
  "organic-modern":
    "curved cream boucle upholstery, travertine stone surfaces, warm limewash plaster walls, natural oak wood, sculptural ceramic vases, olive tree or monstera plant",
  "modern-classic":
    "subtle crisp wall moldings, balanced symmetrical composition, tailored velvet upholstery, herringbone wood floor, refined brushed brass lighting",
  "mid-century-modern":
    "rich walnut wood with tapered splayed legs, warm terracotta and olive-green accents, iconic sputnik or globe brass lighting, retro 1960s geometric proportions",
  classic:
    "ornate framed wall panels, parquet wood floor, rich drapery curtains, traditional carved wood millwork, crystal or brass chandelier, timeless symmetry",
  neoclassical:
    "airy ivory walls with delicate neoclassical moldings, dusty sage or cream velvet, white marble surfaces, elegant brass chandelier, French elegance",
  "art-deco":
    "glamorous 1920s geometry, fluted wall panels, emerald or deep plum accents, polished brass and gold inlays, sunburst mirror, dramatic veined marble patterns",
  victorian:
    "rich heritage wallpaper or deep moody wall paneling, high baseboards, dark mahogany wood, ornate antique mirror, tufted upholstery, warm brass sconces",
  "french-classic":
    "Parisian Haussmann apartment boiserie wall moldings, herringbone oak floor, ornate gilded mirror, linen drapes, soft pastel and cream palette",
  baroque:
    "opulent gilded architectural moldings, dramatic curved carved details, crystal chandelier, plush brocade and velvet textiles, ornate classical artwork",
  industrial:
    "exposed raw concrete and weathered red brick walls, black steel pipes and brackets, aged dark timber, distressed cognac leather accents, metal factory pendant lamps",
  loft:
    "exposed red or painted brick accent wall, matte black steel architectural frames, high-contrast raw timber and cognac leather textures, industrial track spotlights",
  brutalism:
    "monolithic board-formed raw concrete walls and surfaces, sculptural blocky stone and concrete forms, stark architectural shadows, austere monochrome palette",
  "urban-modern":
    "city loft blend with dark metal window frames, sleek contemporary lines, warm wood accents, soft pastel or slate textiles, warm modern lighting",
  boho:
    "woven rattan and cane textures, layered Moroccan patterned textiles, macrame wall hanging, abundant hanging and potted plants, warm terracotta and cream accents",
  mediterranean:
    "sun-washed textured white stucco walls, terracotta floor tiles or warm stone, arched niches, rustic olive wood, linen curtains, ceramic amphora vases",
  coastal:
    "breezy seaside palette of crisp white, soft seafoam sage and sky blue, bleached driftwood, striped cotton textiles, woven seagrass baskets",
  rustic:
    "heavy reclaimed timber beams and rough-hewn oak surfaces, natural stacked stone accents, cozy wool textiles, warm earthy cabin atmosphere",
  farmhouse:
    "white shiplap or beadboard walls, warm rustic oak wood, classic shaker paneling, black iron hardware, soft cotton textiles",
  "wabi-sabi":
    "imperfect hand-troweled clay and earth plaster walls, raw weathered wood, handmade organic pottery, muted taupe and ash palette, serene minimalism",
  tropical:
    "lush oversized palm and monstera leaves, teak and bamboo wood, woven cane accents, crisp white walls, breezy resort lighting",
  moroccan:
    "intricate zellige tile accents, carved Moorish arch silhouettes, pierced brass Moroccan pendant lanterns casting patterned light, warm kilim textures",
  "japanese-traditional":
    "sliding shoji lattice screens, warm hinoki cypress wood, tatami-inspired woven textures, minimalist low-profile wood craftsmanship, soft paper lantern glow",
  maximalism:
    "vibrant jewel-toned walls, eclectic gallery wall filled with framed art, bold patterned textiles and rich velvet accents, curated collectibles and colorful layering",
  eclectic:
    "creative curated mix of vintage finds and sleek modern pieces, contrasting textures, expressive wall art, colorful statement accents",
  memphis:
    "playful 1980s postmodern geometric shapes, speckled terrazzo surfaces, pastel lavender, mint, and coral color blocking, sculptural squiggle lamps",
  retro:
    "1970s groovy warmth, ribbed corduroy and velvet textures, mushroom-shaped table lamps, warm mustard and avocado tones, rounded teak wood",
  vintage:
    "nostalgic antique wooden cabinetry, aged brass hardware, floral or botanical framed prints, soft muted sage and lavender textiles, warm nostalgic glow",
  gothic:
    "dramatic dark charcoal and deep plum walls, pointed Gothic arch details, dark carved oak wood, black wrought-iron chandelier, moody velvet",
  futuristic:
    "sleek seamless aerodynamic white and metallic curves, concealed neon/LED linear strip lighting along ceiling and walls, glossy composite surfaces, sci-fi minimalism",
  "high-tech":
    "crisp glass, brushed aluminum and chrome surfaces, smart recessed linear LED lighting, sleek modular precision furniture, cool silver-grey palette",
  glamour:
    "polished marble and mirrored surfaces, plush lilac or champagne tufted velvet, crystal chandelier, gleaming chrome and gold metallic accents",
};

export function getRoomSpec(roomTypeOrId: string): RoomPromptSpec {
  const mappedId = ROOM_NAME_TO_ID[roomTypeOrId] ?? roomTypeOrId;
  return ROOM_PROMPT_SPECS[mappedId] ?? ROOM_PROMPT_SPECS.other;
}

export function getStyleVisualDna(styleId: string, styleName: string): string {
  return (
    STYLE_VISUAL_DNA[styleId] ??
    `${styleName} architectural interior design with authentic period materials, finishes, and lighting`
  );
}

export function getBudgetFinishDirectives(
  budget: "low" | "medium" | "high"
): string {
  switch (budget) {
    case "low":
      return "ECONOMY BUDGET FINISHES: affordable practical materials (standard painted walls, simple laminate or basic tile, functional modular flat-pack furniture, basic pendant/ceiling light, minimal inexpensive decor).";
    case "medium":
      return "MEDIUM BUDGET FINISHES: well-crafted mid-range materials (engineered wood or quality porcelain tile, textured paint or subtle plaster, refined upholstered or oak pieces, layered warm lighting, curated decor).";
    case "high":
      return "LUXURY HIGH BUDGET FINISHES: bespoke architectural materials (natural marble or travertine, herringbone parquet or large-format stone slabs, custom fluted millwork, designer sculptural furniture, architectural recessed LED and statement chandelier lighting).";
  }
}

export function getProviderLabel(id: AiProviderId): string {
  switch (id) {
    case "pollinations-kontext":
      return "Pollinations FLUX.1 Kontext Pro";
    case "pollinations-klein":
      return "Pollinations FLUX.2 Klein 4B";
    case "cloudflare-flux2":
      return "Cloudflare Workers AI FLUX.2 Klein";
  }
}
