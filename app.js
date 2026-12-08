const movements = [
  {
    id: "ancient-egypt", name: "Ancient Egyptian art", period: "c. 3000–30 BCE", region: "Nile Valley",
    summary: "Art made for daily life, devotion, and eternity, shaped by a visual language that stayed recognizable for thousands of years.",
    artists: "Tomb painters of Thebes · Workshop of Thutmose · Unknown makers",
    work: "Bust of Nefertiti", artist: "Workshop of Thutmose", file: "Nefertiti_berlin.jpg", workType: "SCULPTURE",
    look: ["people", "patterns", "balanced"], mood: ["serene", "mysterious", "reflective"],
    story: ["myths", "power", "community"], material: ["stone", "tempera"], process: ["precise", "decorative"],
    learning: ["look", "read", "visit"], notice: "Look at the Nefertiti bust’s long neck, high crown, and eyes: one is inlaid while the other was left unfinished. Compare the smooth stone face with the detailed crown.",
    materials: "Painted limestone, carved stone, gold, and precious inlays.",
    movementTip: "Across Egyptian art, look for a consistent visual code: profile heads and legs beside front-facing eyes and shoulders, with a figure’s size often signaling status rather than distance.",
    resource: { title: "Smarthistory · Ancient Egyptian art", url: "https://smarthistory.org/ancient-egyptian-art/", description: "An illustrated overview of Egyptian sculpture, relief, and painting, with clear explanations of how artworks served religious and funerary purposes." }
  },
  {
    id: "ancient-greek", name: "Ancient Greek art", period: "c. 900–31 BCE", region: "Mediterranean",
    summary: "From painted pottery to monumental temples, Greek artists explored the human body, civic life, and stories of gods and heroes.",
    artists: "Exekias · Polykleitos · Unknown makers",
    work: "The Discobolus (Discus Thrower)", artist: "Myron (Roman copy after a Greek original)", file: "Discobolus_in_National_Roman_Museum_Palazzo_Massimo_alle_Terme.JPG", workType: "SCULPTURE",
    imageCredit: "Photo: Livioandronico2013, CC BY-SA 4.0.",
    look: ["people", "balanced", "shapes"], mood: ["dramatic", "joyful", "reflective"],
    story: ["myths", "daily", "community"], material: ["stone", "tempera"], process: ["precise", "monumental"],
    learning: ["look", "read", "visit"], notice: "In the Discobolus, trace the arc from the athlete’s lowered hand through his shoulder to the raised arm. Notice how the twist makes a still marble figure feel ready to move.",
    materials: "Marble, bronze, terracotta, and painted pottery.",
    movementTip: "Across Greek art, compare how artists render the body and movement over time—from patterned pottery scenes to carefully balanced sculptures. Identify the subject before judging its idealized proportions.",
    resource: { title: "Smarthistory · Ancient Greek art", url: "https://smarthistory.org/greek_intro/", description: "A beginner-friendly overview of Greek pottery, temples, and sculpture, with images that show how artistic styles changed over time." }
  },
  {
    id: "roman", name: "Roman art", period: "c. 500 BCE–476 CE", region: "Roman Empire",
    summary: "Roman art borrowed widely and made it its own, from vivid domestic mosaics to portraits, public monuments, and ambitious architecture.",
    artists: "Roman mosaicists · Portrait sculptors · Unknown makers",
    work: "Alexander Mosaic", artist: "Unknown Roman mosaicists (after a Greek original)", file: "The_Alexander_Mosaic_depicting_the_Battle_of_Issus_between_Alexander_the_Great_&_Darius_III_of_Persia,_from_the_House_of_the_Faun_in_Pompeii,_Naples_Archaeological_Museum_.jpg", workType: "MOSAIC",
    imageCredit: "Photo: Hibernian, CC0 1.0.",
    look: ["patterns", "people", "energetic"], mood: ["dramatic", "joyful", "reflective"],
    story: ["daily", "power", "community"], material: ["stone", "mixed"], process: ["precise", "layered"],
    learning: ["look", "read", "visit"], notice: "In the Alexander Mosaic, follow the spears and horses toward the two central faces. Then look for tiny tesserae that form reflected light, dust, and armor.",
    materials: "Stone and glass mosaic, marble, fresco, and bronze.",
    movementTip: "Across Roman art, notice how images worked in public and private life: compare lifelike portraits and domestic mosaics with monuments built to communicate civic power.",
    resource: { title: "Smarthistory · Ancient Roman art", url: "https://smarthistory.org/introduction-to-ancient-roman-art/", description: "An illustrated introduction to Roman portraiture, architecture, mosaics, and the ways art shaped everyday and public life." }
  },
  {
    id: "byzantine", name: "Byzantine art", period: "c. 330–1453", region: "Eastern Mediterranean",
    summary: "Glowing mosaics and icons brought spiritual stories into richly decorated churches across the Byzantine world.",
    artists: "The mosaicists of Ravenna · Icon painters · Unknown makers",
    work: "Empress Theodora and Her Attendants", artist: "Unknown mosaicists", file: "Empress_Theodora.jpg", workType: "MOSAIC",
    look: ["patterns", "color", "balanced"], mood: ["serene", "mysterious", "reflective"],
    story: ["myths", "power", "community"], material: ["tempera", "mixed"], process: ["decorative", "precise"],
    learning: ["look", "read", "visit"], notice: "In Theodora’s San Vitale mosaic, compare the halo and purple robe with the attendants’ patterned hems. Follow the feet: the figures appear to stand on a narrow strip of ground.",
    materials: "Glass and gold tesserae, tempera, wood panels, and carved ivory.",
    movementTip: "Across Byzantine art, look for frontal figures, halos, gold grounds, and repeated gestures. Ask how an icon or mosaic guides worship and attention, not just how naturally it depicts a body.",
    resource: { title: "The Met · Byzantine art and empire", url: "https://www.metmuseum.org/essays/byzantium-ca-330-1453", description: "The Met’s scholarly, illustrated overview links Byzantine art to the empire’s history, religious life, and decorative traditions." }
  },
  {
    id: "gothic", name: "Gothic art", period: "c. 1140–1500", region: "Europe",
    summary: "Pointed arches, jewel-like windows, and expressive figures transformed churches into spaces full of color and light.",
    artists: "Abbot Suger (patron) · Master craftsmen · Unknown makers",
    work: "Stained Glass Window, Chartres Cathedral", artist: "Unknown glassmakers", file: "Stained_glass_window,_Chartres_Cathedral,_France_(25846429952).jpg", workType: "STAINED GLASS",
    look: ["color", "patterns", "monumental"], mood: ["serene", "mysterious", "joyful"],
    story: ["myths", "community", "power"], material: ["mixed", "stone"], process: ["decorative", "monumental"],
    learning: ["look", "read", "visit"], notice: "Look for the lead lines that divide the Chartres glass into small colored panels. Find a red or blue scene, then notice how daylight changes its color and brightness.",
    materials: "Stained glass, stone, wood, gold leaf, and tempera.",
    movementTip: "Across Gothic art, look up and outward: pointed arches, ribs, and stained glass work together. In sculpture and painting, watch sacred figures become more expressive and connected to viewers.",
    resource: { title: "Smarthistory · Gothic architecture", url: "https://smarthistory.org/gothic-architecture-an-introduction/", description: "An illustrated guide to Gothic architecture that explains how pointed arches, rib vaults, and stained glass transform a church interior." }
  },
  {
    id: "renaissance", name: "Renaissance", period: "c. 1400–1600", region: "Europe",
    summary: "Artists and thinkers revived classical ideas and experimented with perspective, anatomy, and new ways to tell human stories.",
    artists: "Sandro Botticelli · Leonardo da Vinci · Sofonisba Anguissola",
    work: "The Birth of Venus", artist: "Sandro Botticelli", file: "Sandro_Botticelli_-_La_nascita_di_Venere_-_Google_Art_Project_-_edited.jpg",
    look: ["people", "balanced", "color"], mood: ["serene", "joyful", "reflective"],
    story: ["myths", "power", "daily"], material: ["tempera", "oil"], process: ["precise", "decorative"],
    learning: ["look", "read", "watch", "visit"], notice: "In Botticelli’s Birth of Venus, follow the curving shoreline and the windblown hair toward Venus. Compare the delicate outlines with the shallow, flattened space behind her.",
    materials: "Tempera and oil on wood, fresco, marble, and bronze.",
    movementTip: "Across Renaissance art, look for constructed depth, convincing bodies, and references to classical culture. Compare the artist’s perspective system with the story or person at its center.",
    resource: { title: "Smarthistory · Renaissance art in Europe", url: "https://smarthistory.org/period-culture-style/renaissance/", description: "A richly illustrated guide to Renaissance artworks, artists, perspective, and the cultural ideas behind the period." }
  },
  {
    id: "baroque", name: "Baroque",     period: "c. 1600–1700", region: "Europe and the Americas",
    summary: "Bold movement, theatrical light, and intense feeling pull the viewer straight into the heart of a scene.",
    artists: "Artemisia Gentileschi · Caravaggio · Rembrandt van Rijn",
    work: "The Calling of Saint Matthew", artist: "Caravaggio", file: "Caravaggio_-_La_vocazione_di_San_Matteo.jpg",
    look: ["dramatic", "people", "color"], mood: ["dramatic", "mysterious", "reflective"],
    story: ["myths", "power", "daily"], material: ["oil"], process: ["layered", "energetic"],
    learning: ["look", "read", "watch", "visit"], notice: "In Caravaggio’s Calling of Saint Matthew, follow the diagonal beam from the upper-right window to Christ’s pointing hand. See which faces catch the light—and which stay in shadow.",
    materials: "Oil paint on canvas, with rich shadows and luminous highlights.",
    movementTip: "Across Baroque art, look for diagonals, theatrical light, and action that seems to continue beyond the frame. Notice how the composition directs your attention and stirs a response.",
    resource: { title: "Smarthistory · Baroque art in Europe", url: "https://smarthistory.org/a-beginners-guide-to-baroque-art/", description: "A visual introduction to Baroque painting and sculpture, with close readings of dramatic composition, light, and movement." }
  },
  {
    id: "rococo", name: "Rococo", period: "c. 1700–1775", region: "Europe",
    summary: "Elegant, playful scenes filled with pastel color, intricate ornament, and the pleasures of intimate social life.",
    artists: "Jean-Honoré Fragonard · Élisabeth Vigée Le Brun · François Boucher",
    work: "The Swing", artist: "Jean-Honoré Fragonard", file: "Fragonard,_The_Swing.jpg",
    look: ["color", "patterns", "energetic"], mood: ["playful", "joyful", "serene"],
    story: ["daily", "myths", "power"], material: ["oil"], process: ["decorative", "loose"],
    learning: ["look", "read", "watch"], notice: "In Fragonard’s The Swing, find the pink shoe flying toward the Cupid statue on the left, the young admirer hidden in the rose bushes beneath it, and the older man in shadow at the right working the ropes. Follow the swing’s arc through the garden foliage.",
    materials: "Oil paint, pastel, decorative sculpture, and gilded interiors.",
    movementTip: "Across Rococo art, follow delicate curves, pale color, and ornamental surfaces. Consider who had access to the elegant leisure shown—and what the scene leaves outside its frame.",
    resource: { title: "Smarthistory · Rococo", url: "https://smarthistory.org/period-culture-style/rococo/", description: "An approachable overview of Rococo’s playful subjects and decorative style, with artworks and historical context to explore." }
  },
  {
    id: "neoclassicism", name: "Neoclassicism", period: "c. 1760–1830", region: "Europe and the Americas",
    summary: "Inspired by ancient art, Neoclassical artists used clear shapes and serious stories to reflect on ideals and public life.",
    artists: "Jacques-Louis David · Angelica Kauffman · Antonio Canova",
    work: "Oath of the Horatii", artist: "Jacques-Louis David", file: "Jacques-Louis_David_-_Oath_of_the_Horatii.jpg",
    look: ["balanced", "shapes", "people"], mood: ["dramatic", "reflective", "serene"],
    story: ["power", "myths", "community"], material: ["oil", "stone"], process: ["precise", "monumental"],
    learning: ["look", "read", "watch", "visit"], notice: "In David’s Oath of the Horatii, trace the three arches above the groups. Compare the brothers’ straight, extended arms with the women’s curved, folded bodies.",
    materials: "Smooth oil paint, marble sculpture, and carefully controlled drawing.",
    movementTip: "Across Neoclassical art, notice clear outlines, balanced staging, and references to ancient Greece and Rome. Ask what civic or moral ideal the artist wants the viewer to admire.",
    resource: { title: "Smarthistory · Neoclassicism", url: "https://smarthistory.org/period-culture-style/neoclassicism/", description: "An illustrated introduction to Neoclassical painting and sculpture, including the movement’s classical references and political context." }
  },
  {
    id: "romanticism", name: "Romanticism", period: "c. 1780–1850", region: "Europe and the Americas",
    summary: "Sublime landscapes, dramatic events, and powerful emotions put imagination and individual experience at the center.",
    artists: "J. M. W. Turner · Caspar David Friedrich · Eugène Delacroix",
    work: "Wanderer above the Sea of Fog", artist: "Caspar David Friedrich", file: "Caspar_David_Friedrich_Wanderer_above_the_Sea_of_Fog.jpg",
    look: ["nature", "color", "monumental"], mood: ["reflective", "mysterious", "dramatic"],
    story: ["nature", "power", "myths"], material: ["oil", "watercolor"], process: ["loose", "energetic"],
    learning: ["look", "read", "watch"], notice: "In Friedrich’s Wanderer above the Sea of Fog, compare the sharply painted rocks in the foreground with the soft, fading mountain layers. The figure faces away, so you borrow his viewpoint.",
    materials: "Oil paint and watercolor, often with expressive skies and sweeping landscapes.",
    movementTip: "Across Romantic art, look for nature or events that dwarf the individual, dramatic weather, and expressive color. Ask whether the scene presents nature as comforting, powerful, or unknowable.",
    resource: { title: "Tate · Romanticism", url: "https://www.tate.org.uk/art/art-terms/romanticism", description: "Tate’s art-term guide explains Romanticism’s focus on emotion, imagination, and the natural world, with British artists and examples." }
  },
  {
    id: "realism", name: "Realism", period: "c. 1830–1880", region: "Europe",
    summary: "Realist artists turned their attention to ordinary people and contemporary life, treating everyday subjects as worthy of art.",
    artists: "Gustave Courbet · Rosa Bonheur · Jean-François Millet",
    work: "The Gleaners", artist: "Jean-François Millet", file: "Jean-François_Millet_-_Gleaners_-_Google_Art_Project_2.jpg",
    look: ["daily", "people", "earthy"], mood: ["reflective", "serene", "dramatic"],
    story: ["daily", "community", "power"], material: ["oil"], process: ["layered", "monumental"],
    learning: ["look", "read", "watch", "visit"], notice: "In Millet’s Gleaners, compare the three women bending to collect leftover grain with the distant harvest and full haystacks. Notice how their small gestures fill the foreground.",
    materials: "Oil paint on canvas, with grounded color and carefully observed detail.",
    movementTip: "Across Realist art, look at who is represented and how ordinary work or daily life is treated. Notice scale, direct observation, and details that make contemporary subjects feel significant.",
    resource: { title: "Smarthistory · Realism", url: "https://smarthistory.org/period-culture-style/realism/", description: "An illustrated, accessible introduction to Realist artists and their focus on contemporary people, labor, and everyday subjects." }
  },
  {
    id: "impressionism", name: "Impressionism", period: "c. 1860s–1880s", region: "France",
    summary: "Artists painted modern life and the fleeting effects of light, often working outdoors with quick, visible brushstrokes.",
    artists: "Berthe Morisot · Claude Monet · Edgar Degas",
    work: "Impression, Sunrise", artist: "Claude Monet", file: "Claude_Monet,_Impression,_soleil_levant.jpg",
    look: ["color", "nature", "loose"], mood: ["serene", "playful", "reflective"],
    story: ["nature", "daily", "community"], material: ["oil", "watercolor"], process: ["loose", "energetic"],
    learning: ["look", "watch", "visit", "listen"], notice: "In Monet’s Impression, Sunrise, find the small orange sun and compare it with the gray-blue water around it. Move close to see separate strokes, then step back until they merge into harbor mist.",
    materials: "Oil paint on canvas, often in quick strokes made in changing light.",
    movementTip: "Across Impressionism, compare what a painting looks like from far away and close up. Look for visible strokes, shifting light, modern leisure, and scenes that feel like a passing moment.",
    resource: { title: "National Gallery of Art · Impressionism", url: "https://www.nga.gov/artworks/impressionism", description: "A museum-curated introduction to Impressionism with artwork examples, historical context, and close-looking insights." }
  },
  {
    id: "post-impressionism", name: "Post-Impressionism", period: "c. 1886–1905", region: "Europe",
    summary: "Artists took Impressionist color and freedom in more personal directions, using structure, symbolism, and feeling in new ways.",
    artists: "Paul Cézanne · Vincent van Gogh · Georges Seurat",
    work: "The Starry Night", artist: "Vincent van Gogh", file: "Vincent van Gogh, The Starry Night (1889), MoMA.jpg",
    imageCredit: "Photo: Brad Hostetler, CC BY 2.0.",
    look: ["color", "shapes", "energetic"], mood: ["reflective", "dramatic", "mysterious"],
    story: ["nature", "inner", "daily"], material: ["oil"], process: ["loose", "layered"],
    learning: ["look", "read", "watch"], notice: "In Van Gogh’s Starry Night, follow the bright spiral bands across the sky and compare them with the dark, vertical cypress. Find the tiny yellow windows in the village below.",
    materials: "Oil paint, with personal color and distinctive brushwork.",
    movementTip: "Across Post-Impressionism, compare each artist’s distinctive choices: Seurat’s optical color, Cézanne’s structured forms, and Van Gogh’s expressive marks are different responses to Impressionism.",
    resource: { title: "The Met · Post-Impressionism", url: "https://www.metmuseum.org/essays/post-impressionism", description: "A concise, illustrated Met essay introduces Post-Impressionism and compares the different directions taken by its major artists." }
  },
  {
    id: "art-nouveau", name: "Art Nouveau", period: "c. 1890–1910", region: "Europe and beyond",
    summary: "An international style brought art into daily life through flowing lines, botanical forms, architecture, and decorative design.",
    artists: "Alphonse Mucha · Aubrey Beardsley · Hector Guimard",
    work: "The Arts", artist: "Alphonse Mucha", file: "Alfons_Mucha_-_The_Arts_(series),_1898.jpg", workType: "PRINT",
    look: ["patterns", "color", "nature"], mood: ["playful", "serene", "joyful"],
    story: ["daily", "inner", "community"], material: ["mixed", "oil"], process: ["decorative", "layered"],
    learning: ["look", "read", "visit"], notice: "In Mucha’s Arts series, follow the flowing hair and plantlike frame around the central figure. Compare the flat decorative border with the softly shaded face and fabric.",
    materials: "Oil, gold leaf, printmaking, stained glass, and architectural metalwork.",
    movementTip: "Across Art Nouveau, trace plantlike curves through posters, buildings, and objects. Notice how the same visual language crosses the boundary between fine art, design, and everyday surroundings.",
    resource: { title: "V&A · Art Nouveau: an international style", url: "https://www.vam.ac.uk/articles/art-nouveau-an-international-style", description: "The V&A’s illustrated overview shows how Art Nouveau shaped graphic design, interiors, architecture, and decorative arts." }
  },
  {
    id: "fauvism", name: "Fauvism", period: "c. 1905–1910", region: "France",
    summary: "Fauvist painters let vivid, sometimes unexpected color take the lead, choosing expression over realistic description.",
    artists: "Henri Matisse · André Derain · Kees van Dongen",
    work: "Woman with a Hat", artist: "Henri Matisse", file: "Matisse-Woman-with-a-Hat.jpg",
    look: ["color", "shapes", "bold"], mood: ["playful", "joyful", "dramatic"],
    story: ["daily", "people", "inner"], material: ["oil"], process: ["loose", "experimental"],
    learning: ["look", "watch", "hands-on"], notice: "In Matisse’s Woman with a Hat, look for the green stripe down the face and the patches of pink, orange, and blue. Notice how the brush marks stay visible instead of blending into natural skin tones.",
    materials: "Oil paint in bold, unmixed color and expressive brushwork.",
    movementTip: "Across Fauvism, look for colors that describe emotion rather than natural appearance, and brushstrokes left visible. Compare portraits or landscapes with what your eye expects those colors to be.",
    resource: { title: "MoMA · Fauvism", url: "https://www.moma.org/collection/terms/fauvism", description: "MoMA’s art term introduces Fauvism through its bold color, expressive brushwork, and key artists in the museum’s collection." }
  },
  {
    id: "cubism", name: "Cubism", period: "c. 1907–1920s", region: "France and Spain",
    summary: "Cubist artists broke subjects into geometric forms and showed several viewpoints at once, asking what a picture can hold.",
    artists: "Georges Braque · Juan Gris · Pablo Picasso",
    work: "Still Life with Guitar, Book, and Newspaper", artist: "Juan Gris", file: "Stilleben_mit_Gitarre,_Buch_und_Zeitung_-_Juan_Gris_(Kunstmuseum_Basel).jpg",
    look: ["shapes", "patterns", "balanced"], mood: ["mysterious", "playful", "reflective"],
    story: ["daily", "inner", "community"], material: ["oil", "mixed"], process: ["layered", "experimental"],
    learning: ["look", "read", "compare"], notice: "In Gris’s Still Life with Guitar, Book, and Newspaper, find the instrument, printed page, and tabletop. Follow the overlapping planes to see how one object is shown from more than one angle.",
    materials: "Oil paint, paper collage, charcoal, and layered mixed media.",
    movementTip: "Across Cubism, search for familiar objects broken into overlapping planes, letters, and changing viewpoints. Compare early, muted Analytic Cubism with later collage and brighter Synthetic Cubism.",
    resource: { title: "The Met · Cubism", url: "https://www.metmuseum.org/toah/hd/cube/hd_cube.htm", description: "A detailed, illustrated Met essay traces Cubism from fragmented forms to collage, explaining its key experiments and artists." }
  },
  {
    id: "expressionism", name: "Expressionism", period: "c. 1905–1930", region: "Northern Europe",
    summary: "Artists bent color, shape, and perspective to make inner feelings visible rather than simply copying the world.",
    artists: "Ernst Ludwig Kirchner · Käthe Kollwitz · Edvard Munch (proto-Expressionist)",
    work: "Street, Berlin", artist: "Ernst Ludwig Kirchner", file: "Kirchner_1913_Street,_Berlin.jpg",
    look: ["color", "bold", "energetic"], mood: ["dramatic", "mysterious", "reflective"],
    story: ["inner", "daily", "community"], material: ["oil"], process: ["loose", "experimental"],
    learning: ["look", "read", "watch", "listen"], notice: "In Kirchner’s Street, Berlin, follow the two sharply dressed women through the crowded street. Compare their angular faces and vivid clothing with the tilted pavement and compressed space.",
    materials: "Oil paint on canvas, with angular forms and vivid, non-naturalistic color.",
    movementTip: "Across Expressionism, look for distorted forms, non-naturalistic color, and visible marks that intensify a feeling. Ask what emotional response the artist puts ahead of realistic description.",
    resource: { title: "Tate · Expressionism", url: "https://www.tate.org.uk/art/art-terms/e/expressionism", description: "Tate’s art-term guide explains Expressionism’s emotional color, distortion, and brushwork, with artists and examples." }
  },
  {
    id: "symbolism", name: "Symbolism", period: "c. 1880s–1910s", region: "Europe",
    summary: "Symbolist artists turned inward, using dreamlike images, myth, and personal symbols to make invisible ideas feel real.",
    artists: "Gustave Moreau · Odilon Redon · Fernand Khnopff",
    work: "The Cyclops", artist: "Odilon Redon", file: "Odilon_Redon_-_The_Cyclops,_c._1914.jpg",
    look: ["dreamlike", "shapes", "color"], mood: ["mysterious", "playful", "reflective"],
    story: ["dreams", "inner", "myths"], material: ["oil", "print"], process: ["precise", "experimental"],
    learning: ["look", "read", "watch", "listen"], notice: "In Redon’s The Cyclops, locate the single oversized eye above the rocky ridge and the tiny sleeping figure below. Compare the creature’s scale with the small landscape.",
    materials: "Oil paint, pastel, drawing, and printmaking; Symbolist artists used a range of media.",
    movementTip: "Across Symbolism, identify recurring objects, myths, and dreamlike scenes as clues to inner ideas. Rather than solving a single puzzle, notice how images suggest emotion or mystery.",
    resource: { title: "Tate · Symbolism", url: "https://www.tate.org.uk/art/art-terms/s/symbolism", description: "A concise art-term entry introduces Symbolism’s use of images and symbols to suggest ideas beyond literal appearances." }
  },
];

const questions = [
  {
    category: "LOOK", key: "look", title: "What catches your eye first?",
    subtitle: "Choose the visual quality you find yourself leaning toward.",
    options: [
      ["color", "Unexpected color", "A palette that sets the whole mood", "◉"],
      ["people", "People & gestures", "Faces, bodies, and little human moments", "◌"],
      ["patterns", "Patterns & details", "Repeating marks, ornaments, things to discover", "✳"],
      ["nature", "The natural world", "Weather, landscapes, plants, and light", "☼"],
      ["shapes", "Shape & structure", "Geometry, perspective, and how things fit", "◇"],
    ],
  },
  {
    category: "LOOK", key: "look", title: "Which kind of composition feels right?",
    subtitle: "Imagine stepping into the picture. What would you like to find?",
    options: [
      ["balanced", "Calm & balanced", "A clear arrangement that lets me settle in", "▦"],
      ["energetic", "In motion", "Swirling marks, a lively scene, somewhere to follow", "↗"],
      ["dreamlike", "A little unreal", "A familiar world with one surprising twist", "☾"],
      ["bold", "Big & bold", "Strong colors or shapes that stop me in my tracks", "⬟"],
      ["daily", "A slice of life", "An ordinary moment worth a closer look", "⌂"],
    ],
  },
  {
    category: "MOOD", key: "mood", title: "What mood would you spend time in?",
    subtitle: "There’s no need to explain it. Pick the atmosphere you’re drawn to.",
    options: [
      ["serene", "Quiet & luminous", "Room to pause, breathe, and look", "☼"],
      ["dramatic", "Theatrical & intense", "Strong emotion and a little tension", "✦"],
      ["playful", "Witty & light", "A sense of humor or an unexpected detail", "✳"],
      ["mysterious", "Strange & mysterious", "A story that leaves a few things unsaid", "☾"],
      ["reflective", "Thoughtful & still", "A picture that stays with me afterward", "◌"],
    ],
  },
  {
    category: "MOOD", key: "story", title: "What sort of story pulls you in?",
    subtitle: "Think about the subjects you like to notice in art, books, or film.",
    options: [
      ["myths", "Myths & legends", "Ancient stories, symbols, and larger-than-life characters", "✧"],
      ["daily", "Everyday life", "People at home, at work, and out in the world", "⌂"],
      ["power", "Power & change", "Who gets seen, remembered, or represented", "⚑"],
      ["nature", "People & nature", "Our place in landscapes and the living world", "❋"],
      ["inner", "Inner worlds", "Dreams, feelings, memory, and imagination", "☾"],
      ["community", "Shared life", "Rituals, celebration, and belonging", "◎"],
    ],
  },
  {
    category: "MATERIALS", key: "material", title: "Which surface would you like to explore?",
    subtitle: "Materials change how an artwork feels. Which would you reach for?",
    options: [
      ["oil", "Oil paint", "Rich color, layered detail, luminous shadows", "▰"],
      ["watercolor", "Watercolor", "Transparent washes and edges that drift", "≈"],
      ["tempera", "Fresco & tempera", "Matte color, painted walls, and panels", "▤"],
      ["stone", "Stone & sculpture", "Weight, touch, carving, and form in space", "◇"],
      ["print", "Print & drawing", "Lines, impressions, and repeatable marks", "〰"],
      ["mixed", "Mixed materials", "Unexpected surfaces, collage, and combinations", "✳"],
    ],
  },
  {
    category: "MATERIALS", key: "process", title: "What kind of making do you admire?",
    subtitle: "Think about the artist’s hand and the time you can feel in a work.",
    options: [
      ["precise", "Carefully observed", "Tiny choices and a patient eye", "⌕"],
      ["loose", "Loose & expressive", "Brushstrokes that feel alive and visible", "〰"],
      ["decorative", "Decorative & detailed", "Ornament and craft worth lingering over", "✺"],
      ["layered", "Built up in layers", "Fragments, textures, and surprising depth", "▧"],
      ["experimental", "Rule-breaking", "An artist trying something no one expects", "↗"],
      ["monumental", "Made for a big space", "Works designed to change a room or a city", "⬟"],
    ],
  },
  {
    category: "HOW YOU LIKE TO LEARN", key: "learning", title: "What’s your favorite way to learn?",
    subtitle: "Pick the format you’re most likely to come back to.",
    options: [
      ["look", "Explore images", "Zoom in, compare, and follow what I notice", "◉"],
      ["read", "Read a good story", "Short, clear writing I can take at my own pace", "≋"],
      ["watch", "Watch & listen", "A friendly voice or video to guide the way", "▷"],
      ["listen", "Listen on the go", "A podcast or audio tour in my own time", "♫"],
      ["visit", "Go see it in person", "Museums, galleries, and the real scale of a work", "⌖"],
    ],
  },
  {
    category: "HOW YOU LIKE TO LEARN", key: "learning", title: "How do you like a new subject to unfold?",
    subtitle: "We’ll shape the first steps around the way your curiosity works.",
    options: [
      ["bite-size", "A little at a time", "Small discoveries without a big time commitment", "◷"],
      ["guided", "Show me the big picture", "A helpful guide to connect the dots", "↗"],
      ["compare", "Let me compare", "Put two works side by side and I’ll find a thread", "⇄"],
      ["hands-on", "Give me something to try", "Sketch, make, or notice something in my own world", "✎"],
      ["solo", "Let me follow my curiosity", "An open path with plenty of room to wander", "✳"],
    ],
  },
];

const resources = [
  { title: "Smarthistory", type: "Museum-quality essays", description: "Accessible introductions and close-looking guides made by art historians.", url: "https://smarthistory.org/", formats: ["look", "read", "guided", "compare"] },
  { title: "National Gallery of Art · Educational Resources", type: "Videos & guided activities", description: "Explore artist videos, visual guides, and short activities about artworks, art materials, and movements.", url: "https://www.nga.gov/educational-resources", formats: ["watch", "guided", "bite-size"] },
  { title: "The Met: Heilbrunn Timeline", type: "Explore a collection", description: "An illustrated, global guide to art through time and place.", url: "https://www.metmuseum.org/toah/", formats: ["look", "read", "compare", "solo"] },
  { title: "The Getty: Art & Ideas", type: "Listen & discover", description: "Museum stories and perspectives for curious listeners and visitors.", url: "https://www.getty.edu/art/", formats: ["listen", "visit", "solo"] },
];

const answers = [];
let currentQuestion = 0;
const pageSections = [...document.querySelectorAll(".page")];
const questionContent = document.querySelector("#question-content");
const nextButton = document.querySelector("#next-button");
const backButton = document.querySelector("#back-button");

function artworkUrl(file, width = 1100) {
  return `https://commons.wikimedia.org/wiki/Special:FilePath/${encodeURIComponent(file.replaceAll(" ", "_"))}?width=${width}`;
}

function artworkIllustration(movement) {
  const palettes = [
    ["#381313", "#d9a83b", "#2f5b69", "#e7d19a"], ["#4c2117", "#d27b46", "#e8c077", "#335154"],
    ["#253d43", "#d6a64a", "#b25238", "#f0d7a1"], ["#39224e", "#d8b64c", "#47818b", "#f4d988"],
    ["#1d4560", "#efd073", "#be4831", "#c7dce0"], ["#274c37", "#d7a645", "#b94833", "#e5d6a6"],
    ["#341516", "#d9a642", "#9d372b", "#e9c695"], ["#63455b", "#e6b486", "#ad5548", "#f1dba7"],
    ["#3c5664", "#d8c49c", "#b45636", "#e9dfc3"], ["#193744", "#d4a84e", "#648c8b", "#efe0bd"],
    ["#4b3224", "#b37a42", "#758257", "#e0cba6"], ["#163f4b", "#ec9c38", "#537e65", "#e6cf9b"],
    ["#18374f", "#e46c35", "#e6bd52", "#d9d4af"], ["#274337", "#dbb953", "#b34c37", "#e6d6aa"],
    ["#9a2c25", "#f0c431", "#277553", "#f0d3a0"], ["#40345a", "#d4a352", "#9d4335", "#e8d1a0"],
    ["#182c4e", "#e6ae3b", "#b64031", "#e9d4a8"], ["#24545a", "#d9aa67", "#80649b", "#ecd9a7"],
  ];
  const index = Math.max(0, movements.indexOf(movement));
  const [dark, warm, accent, light] = palettes[index] || palettes[0];
  const variation = index % 3;
  const composition = variation === 0
    ? `<path d="M0 520 Q210 430 405 520 T810 510 T1200 500 V720 H0Z" fill="${accent}"/><path d="M175 720 V315 Q175 180 335 180 Q495 180 495 315 V720Z" fill="${dark}"/><circle cx="850" cy="205" r="115" fill="${warm}"/><path d="M600 720 L790 370 L980 720Z" fill="${light}" opacity=".72"/>`
    : variation === 1
      ? `<circle cx="390" cy="315" r="150" fill="${warm}"/><path d="M0 555 Q220 475 430 565 T850 540 T1200 560 V720 H0Z" fill="${dark}"/><path d="M390 450 C290 475 260 555 245 720 H570 C550 565 520 475 390 450Z" fill="${accent}"/><path d="M760 720 Q795 360 970 300 Q1090 380 1120 720Z" fill="${light}" opacity=".78"/>`
      : `<path d="M0 150 Q210 250 400 135 T800 155 T1200 120 V315 Q980 415 760 305 T350 345 T0 310Z" fill="${warm}"/><path d="M0 405 Q210 300 410 420 T810 400 T1200 430 V720 H0Z" fill="${accent}"/><circle cx="820" cy="290" r="145" fill="${light}" opacity=".84"/><path d="M190 720 L360 360 L535 720Z" fill="${dark}"/>`;
  const marks = Array.from({ length: 11 }, (_, mark) => {
    const x = 70 + ((mark * 113 + index * 37) % 1060);
    const y = 55 + ((mark * 71 + index * 23) % 600);
    const radius = 4 + ((mark + index) % 9);
    return `<circle cx="${x}" cy="${y}" r="${radius}" fill="${light}" opacity=".48"/>`;
  }).join("");
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 720"><defs><linearGradient id="bg" x2="1" y2="1"><stop stop-color="${dark}"/><stop offset="1" stop-color="${accent}"/></linearGradient></defs><rect width="1200" height="720" fill="url(#bg)"/>${composition}${marks}<path d="M0 590 Q260 530 500 605 T920 575 T1200 610" fill="none" stroke="${light}" stroke-width="5" opacity=".48"/><path d="M40 50H1160V670H40Z" fill="none" stroke="${light}" stroke-width="2" opacity=".38"/></svg>`;
  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
}

function filePageUrl(file) {
  return `https://commons.wikimedia.org/wiki/File:${encodeURIComponent(file.replaceAll(" ", "_"))}`;
}

function setArtworkFallback(image) {
  image.onerror = null;
  image.closest(".detail-artwork")?.querySelector(".image-credit")?.remove();
  image.closest(".card-image")?.querySelector(".image-credit-badge")?.remove();
  const movement = movements.find((item) => item.id === image.dataset.artworkId) || movements.find((item) => item.id === "impressionism");
  image.src = artworkIllustration(movement);
  image.classList.add("image-fallback");
  image.alt = `Illustrative artwork inspired by ${movement.name}`;
}

function showPage(id) {
  pageSections.forEach((section) => { section.hidden = section.id !== id; });
  document.body.dataset.page = id;
  window.scrollTo({ top: 0, behavior: "instant" });
}

function showHome() {
  showPage("home");
}

function renderBrowse() {
  const search = document.querySelector("#movement-search");
  const query = search.value.trim().toLowerCase();
  const filtered = movements.filter((movement) =>
    [movement.name, movement.period, movement.region, movement.artists].join(" ").toLowerCase().includes(query)
  );
  document.querySelector("#movement-count").textContent = `${filtered.length} ${filtered.length === 1 ? "movement" : "movements"}`;
  document.querySelector("#browse-grid").innerHTML = filtered.map((movement, index) => `
    <button class="movement-card browse-card" type="button" data-movement="${movement.id}" aria-label="Learn about ${movement.name}">
      <span class="card-image">
        <img data-artwork-id="${movement.id}" src="${artworkUrl(movement.file, 700)}" alt="${movement.work}, by ${movement.artist}" loading="${index < 6 ? "eager" : "lazy"}" onerror="setArtworkFallback(this)" />
        ${movement.imageCredit ? `<span class="image-credit-badge">${movement.imageCredit}</span>` : ""}
        <span class="card-number">${String(movements.indexOf(movement) + 1).padStart(2, "0")}</span>
      </span>
      <span class="movement-period">${movement.period} <span>${movement.region}</span></span>
      <span class="movement-card-title">${movement.name}</span>
      <span class="movement-card-caption">${movement.work} · ${movement.artist}</span>
      <span class="card-link">Step inside <span aria-hidden="true">↗</span></span>
    </button>
  `).join("") || `<p class="empty-search">No movements match that search. Try an artist or another word.</p>`;
  document.querySelectorAll("[data-movement]").forEach((button) => {
    button.addEventListener("click", () => showMovement(button.dataset.movement));
  });
}

function showMovement(id) {
  const movement = movements.find((item) => item.id === id);
  if (!movement) return;
  document.querySelector("#detail-content").innerHTML = `
    <article class="movement-detail">
      <div class="detail-copy">
        <p class="eyebrow">${movement.region} · ${movement.period}</p>
        <h1 id="detail-title">${movement.name}</h1>
        <p class="detail-summary">${movement.summary}</p>
        <div class="detail-fact"><span>ARTISTS TO MEET</span><p>${movement.artists}</p></div>
        <div class="detail-fact"><span>IN THIS ${movement.workType || "PAINTING"} · ${movement.work}</span><p>${movement.notice}</p></div>
        <div class="detail-fact"><span>ACROSS THE MOVEMENT</span><p>${movement.movementTip}</p></div>
        <div class="detail-fact"><span>MATERIALS & MAKING</span><p>${movement.materials}</p></div>
      </div>
      <figure class="detail-artwork">
        <img data-artwork-id="${movement.id}" src="${artworkUrl(movement.file, 1500)}" alt="${movement.work}, by ${movement.artist}" onerror="setArtworkFallback(this)" />
        <figcaption><strong>${movement.work}</strong><span>${movement.artist}</span>${movement.imageCredit ? `<small class="image-credit">${movement.imageCredit}</small>` : ""}<a href="${filePageUrl(movement.file)}" target="_blank" rel="noopener noreferrer">Image source & details ↗</a></figcaption>
      </figure>
    </article>
    <section class="detail-resources" aria-labelledby="detail-resources-title">
      <p class="eyebrow">A TRUSTED NEXT STOP · PICKED FOR THIS MOVEMENT</p>
      <h2 id="detail-resources-title">${movement.resource.title}</h2>
      <article class="detail-resource-card">
        <span>WHAT YOU’LL GET</span>
        <p>${movement.resource.description}</p>
        <a href="${movement.resource.url}" target="_blank" rel="noopener noreferrer">Explore ${movement.name} <span aria-hidden="true">↗</span></a>
      </article>
    </section>
    <div class="detail-next">
      <p class="eyebrow">KEEP FOLLOWING YOUR EYE</p>
      <p>You don’t have to study this in order. Pick another door, or let your interests make you a path.</p>
      <button class="button button-outline" data-start-quiz>Find my matches <span aria-hidden="true">↗</span></button>
    </div>`;
  document.querySelectorAll("#detail-content [data-start-quiz]").forEach((button) => button.addEventListener("click", showQuiz));
  showPage("movement-detail");
}

function showQuiz() {
  currentQuestion = 0;
  showPage("quiz");
  renderQuestion();
}

function renderQuestion() {
  const question = questions[currentQuestion];
  const step = currentQuestion + 1;
  const percent = Math.round((step / questions.length) * 100);
  const options = [...question.options, ["open", "I’m open to anything", "Surprise me with something I might not have chosen", "✳"]];
  document.querySelector("#progress-step").textContent = `${String(step).padStart(2, "0")} / ${String(questions.length).padStart(2, "0")}`;
  document.querySelector("#progress-percent").textContent = `${percent}%`;
  document.querySelector("#progress-fill").style.width = `${percent}%`;
  backButton.disabled = currentQuestion === 0;
  nextButton.disabled = !answers[currentQuestion]?.length;
  nextButton.innerHTML = currentQuestion === questions.length - 1
    ? 'Show me my path <span aria-hidden="true">↗</span>'
    : 'Continue <span aria-hidden="true">→</span>';
  questionContent.innerHTML = `
    <div class="question-meta"><span>${question.category}</span><span>QUESTION 0${step}</span></div>
    <h2 class="question-title">${question.title}</h2>
    <p class="question-subtitle">${question.subtitle} <span class="selection-hint">Choose any that fit, or pick “I’m open to anything.”</span></p>
    <div class="choices-grid" role="group" aria-label="${question.title}">
      ${options.map(([value, label, description, symbol]) => `
        <button class="choice-card" type="button" aria-pressed="${answers[currentQuestion]?.includes(value) || false}" data-answer="${value}">
          <span class="choice-symbol" aria-hidden="true">${symbol}</span>
          <span><span class="choice-label">${label}</span><span class="choice-description">${description}</span></span>
          <span class="choice-check" aria-hidden="true">✓</span>
        </button>
      `).join("")}
    </div>`;
  let answerScrollY = window.scrollY;
  questionContent.querySelectorAll("[data-answer]").forEach((button) => {
    button.addEventListener("pointerdown", () => {
      answerScrollY = window.scrollY;
    });
    button.addEventListener("click", () => {
      const scrollY = answerScrollY;
      const selected = answers[currentQuestion] || [];
      const value = button.dataset.answer;
      if (value === "open") {
        answers[currentQuestion] = selected.includes("open") ? [] : ["open"];
      } else {
        const nextSelection = selected.filter((item) => item !== "open");
        answers[currentQuestion] = nextSelection.includes(value)
          ? nextSelection.filter((item) => item !== value)
          : [...nextSelection, value];
      }
      questionContent.querySelectorAll("[data-answer]").forEach((choice) => {
        choice.setAttribute("aria-pressed", String(answers[currentQuestion].includes(choice.dataset.answer)));
      });
      nextButton.disabled = answers[currentQuestion].length === 0;
      requestAnimationFrame(() => window.scrollTo({ top: scrollY, behavior: "instant" }));
    });
  });
}

function recommendations() {
  if (answers.every((selected) => selected.includes("open"))) {
    return ["byzantine", "impressionism", "cubism"].map((id) => movements.find((movement) => movement.id === id));
  }
  return movements.map((movement, index) => {
    let score = 0;
    questions.forEach((question, questionIndex) => {
      const tags = movement[question.key] || [];
      const selected = answers[questionIndex].filter((answer) => answer !== "open");
      score += selected.filter((answer) => tags.includes(answer)).length * (question.key === "learning" ? 1 : 2);
    });
    return { movement, score, index };
  }).sort((a, b) => b.score - a.score || a.index - b.index)
    .slice(0, 3)
    .map(({ movement }) => movement);
}

function learningResources() {
  const selected = answers.flatMap((answer, index) => questions[index].key === "learning" ? answer : [])
    .filter((answer) => answer !== "open");
  return [...resources].sort((a, b) =>
    b.formats.filter((format) => selected.includes(format)).length -
    a.formats.filter((format) => selected.includes(format)).length
  ).slice(0, 3);
}

function roadmapFor(matches) {
  const [first, second, third] = matches;
  return [
    { title: "Begin with a close look", movement: first, task: `Spend a few minutes with ${first.work}. Before reading, write down three things you notice.` },
    { title: "Meet the artist", movement: first, task: `Explore ${first.artist}. What were they making, and what kind of world did they live in?` },
    { title: "Look for the materials", movement: first, task: `Notice the surface and technique in ${first.work}. What changes when you look up close?` },
    { title: "Visit a new room", movement: second, task: `Meet ${second.name}. Compare its colors, shapes, or mood with your first movement.` },
    { title: "Find your own connection", movement: second, task: `Pick an artwork by ${second.artists.split(" · ")[1] || second.artist}. What does it make you wonder?` },
    { title: "Follow a different thread", movement: third, task: `Explore ${third.name}. Which ideas or materials feel new to you?` },
    { title: "Make a small collection", movement: third, task: `Choose one artwork from each movement. Save them together and give your collection a name.` },
    { title: "Keep the door open", movement: first, task: `Return to the artwork that stayed with you. Share it, sketch it, or choose the next movement to explore.` },
  ];
}

function createResults() {
  const matches = recommendations();
  const roadmap = roadmapFor(matches);
  const resourcesForYou = learningResources();
  const isFullyOpen = answers.every((selected) => selected.includes("open"));
  document.querySelector("#results-content").innerHTML = `
    <div class="results-hero">
      <div>
        <p class="eyebrow">YOUR PERSONAL ART HISTORY FIELD GUIDE</p>
        <h1 id="results-title">A path that starts with <em>your eye.</em></h1>
        <p>${isFullyOpen
          ? "You stayed open to surprise. Here are three very different places to start, picked to make wandering easy. Follow whichever artwork keeps calling you back."
          : "Made around the looks, moods, and materials you picked. Take it one week at a time, skip around, or follow whichever artwork keeps calling you back."}</p>
      </div>
      <span class="results-asterisk" aria-hidden="true">✳</span>
    </div>
    <section class="results-section">
      <div class="results-section-heading"><div><p class="eyebrow">THREE DOORS TO OPEN</p><h2>Your movement matches</h2></div><a class="text-link" href="#movements" data-page="movements">Browse all 18 ↗</a></div>
      <div class="movement-grid result-matches">${matches.map((movement) => `
        <button class="movement-card browse-card" type="button" data-result-movement="${movement.id}">
          <span class="card-image"><img data-artwork-id="${movement.id}" src="${artworkUrl(movement.file, 700)}" alt="${movement.work}, by ${movement.artist}" loading="lazy" onerror="setArtworkFallback(this)" />${movement.imageCredit ? `<span class="image-credit-badge">${movement.imageCredit}</span>` : ""}</span>
          <span class="movement-period">${movement.period} <span>${movement.region}</span></span>
          <span class="movement-card-title">${movement.name}</span>
          <span class="movement-card-caption">${movement.summary}</span>
          <span class="card-link">Meet the movement <span aria-hidden="true">↗</span></span>
        </button>`).join("")}
      </div>
    </section>
    <section class="results-section">
      <div class="results-section-heading"><div><p class="eyebrow">A GENTLE EIGHT-WEEK WANDER</p><h2>Your learning roadmap</h2></div><p>About 20–30 minutes a week · your pace, your rules</p></div>
      <div class="roadmap">${roadmap.map((week, index) => `
        <article class="roadmap-week">
          <span class="week-label">WEEK 0${index + 1}</span>
          <h3>${week.title}</h3>
          <p>${week.task}</p>
          <button class="week-movement" type="button" data-result-movement="${week.movement.id}">${week.movement.name} <span aria-hidden="true">↗</span></button>
        </article>`).join("")}
      </div>
      <p class="roadmap-note">There’s no test at the end. Just more things to love.</p>
    </section>
    <section class="results-section">
      <div class="results-section-heading"><div><p class="eyebrow">GOOD GUIDES, NO GATEKEEPING</p><h2>Places to keep exploring</h2></div><p>Picked to fit your learning style.</p></div>
      <div class="resource-list">${resourcesForYou.map((resource) => `
        <article class="resource-card"><span class="resource-type">${resource.type}</span><h3>${resource.title}</h3><p>${resource.description}</p><a href="${resource.url}" target="_blank" rel="noopener noreferrer">Explore resource ↗</a></article>`).join("")}
      </div>
    </section>
    <div class="results-actions"><button class="button button-gold" id="restart-button">Make another path <span aria-hidden="true">↻</span></button><button class="button button-outline" id="results-browse">Explore all movements <span aria-hidden="true">↗</span></button></div>`;
  document.querySelectorAll("[data-result-movement]").forEach((button) => {
    button.addEventListener("click", () => showMovement(button.dataset.resultMovement));
  });
  document.querySelector("#restart-button").addEventListener("click", () => {
    answers.length = 0;
    showQuiz();
  });
  document.querySelector("#results-browse").addEventListener("click", () => {
    renderBrowse();
    showPage("movements");
  });
  showPage("results");
}

document.querySelectorAll("[data-page]").forEach((link) => {
  link.addEventListener("click", (event) => {
    event.preventDefault();
    if (link.dataset.page === "movements") renderBrowse();
    showPage(link.dataset.page);
  });
});
document.querySelectorAll("[data-start-quiz]").forEach((button) => button.addEventListener("click", showQuiz));
document.querySelector("#movement-search").addEventListener("input", renderBrowse);
document.querySelector("#back-to-movements").addEventListener("click", () => {
  renderBrowse();
  showPage("movements");
});
document.querySelector("#quiz-exit").addEventListener("click", showHome);
document.querySelector("#results-home").addEventListener("click", showHome);
document.querySelector("#retake-button").addEventListener("click", () => {
  answers.length = 0;
  showQuiz();
});
backButton.addEventListener("click", () => {
  if (currentQuestion > 0) {
    currentQuestion -= 1;
    renderQuestion();
  }
});
nextButton.addEventListener("click", () => {
  if (!answers[currentQuestion]?.length) return;
  if (currentQuestion < questions.length - 1) {
    currentQuestion += 1;
    renderQuestion();
  } else {
    createResults();
  }
});

window.setArtworkFallback = setArtworkFallback;
