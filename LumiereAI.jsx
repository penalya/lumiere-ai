import React, { useState, useRef, useMemo } from 'react';
import {
  Camera,
  Upload,
  Sparkles,
  Download,
  RefreshCw,
  Trash2,
  Image as ImageIcon,
  Users,
  User,
  Shirt,
  MapPin,
  Move,
  Sliders,
  Layers,
  Check,
  X,
  Maximize2,
  AlertCircle,
  Loader2,
  ChevronDown,
  ChevronUp,
  Grid,
  Coins,
  CreditCard,
  Crown,
  Zap,
  ShieldCheck
} from 'lucide-react';

// ============================================================================
// PRICING PACKAGES (Commercial Monetization)
// ============================================================================
const PRICING_PACKAGES = [
  {
    id: 'starter',
    name: 'Starter',
    credits: 20,
    price: 9,
    currency: 'USD',
    badge: null,
    description: 'Ideal for testing and quick portraits',
    features: ['20 ultra-realistic AI photos', 'All 50 curated scenarios', 'HD download without watermark']
  },
  {
    id: 'pro',
    name: 'Pro',
    credits: 100,
    price: 19,
    currency: 'USD',
    badge: 'Most Popular',
    description: 'Best value for money',
    features: ['100 ultra-realistic AI photos', 'Up to 6 images per generation', '2-person simultaneous support', 'HD download without watermark']
  },
  {
    id: 'studio',
    name: 'Studio',
    credits: 300,
    price: 39,
    currency: 'USD',
    badge: 'Save 65%',
    description: 'For photographers, creators & businesses',
    features: ['300 ultra-realistic AI photos', 'Priority processing', 'Commercial license included', 'HD download without watermark']
  }
];

// ============================================================================
// 50 PHOTOGRAPHY SCENARIOS (Categorized, with rich EN prompt hints)
// ============================================================================
const SCENARIOS = [
  // Christmas & Winter (7)
  { id: 'xmas-1', category: 'Christmas & Winter', label: 'Living Room Christmas Tree', prompt: 'luxury cozy living room with a grand illuminated Christmas tree, warm golden fairy lights, wrapped gifts, fireplace glowing softly in the background' },
  { id: 'xmas-2', category: 'Christmas & Winter', label: 'Fireplace & Candles', prompt: 'intimate Christmas portrait beside a rustic stone fireplace decorated with pine garlands, red stockings, candles, and warm festive bokeh' },
  { id: 'xmas-3', category: 'Christmas & Winter', label: 'European Christmas Market', prompt: 'enchanting European Christmas market at twilight, wooden chalets with warm glowing lights, snow-dusted evergreens, festive bokeh background' },
  { id: 'xmas-4', category: 'Christmas & Winter', label: 'Snowy Pine Forest', prompt: 'magical winter wonderland pine forest covered in fresh snow, soft golden morning sunlight filtering through frosted trees' },
  { id: 'xmas-5', category: 'Christmas & Winter', label: 'Alpine Chalet in Snow', prompt: 'wooden alpine chalet terrace overlooking snowy mountain peaks, warm lanterns, cozy winter atmosphere, crisp natural daylight' },
  { id: 'xmas-6', category: 'Christmas & Winter', label: 'Frozen Lake at Sunset', prompt: 'frozen alpine lake at sunset with pastel pink and golden sky reflecting on ice, distant snow-capped mountains, cinematic winter light' },
  { id: 'xmas-7', category: 'Christmas & Winter', label: 'Snowy Old Street', prompt: 'charming cobblestone European street during gentle snowfall at blue hour, glowing vintage street lamps, warm shop windows' },

  // Weddings & Couples (7)
  { id: 'wed-1', category: 'Weddings & Couples', label: 'Luxury Palace Wedding', prompt: 'opulent European palace ballroom wedding venue, crystal chandeliers, towering white rose floral arrangements, marble floors, warm romantic lighting' },
  { id: 'wed-2', category: 'Weddings & Couples', label: 'Botanical Garden Wedding', prompt: 'romantic outdoor luxury wedding under a lush white floral arch in a manicured estate garden, soft golden hour sunlight' },
  { id: 'wed-3', category: 'Weddings & Couples', label: 'Romantic Couple at Sunset', prompt: 'romantic sunlit meadow at golden hour, warm lens flare, soft dreamy atmosphere, natural intimate couple photography' },
  { id: 'wed-4', category: 'Weddings & Couples', label: 'Sunset Beach Ceremony', prompt: 'luxury beach wedding ceremony with white silk drapery and tropical flowers, golden sunset over calm ocean waves' },
  { id: 'wed-5', category: 'Weddings & Couples', label: 'Royal Indian Wedding', prompt: 'grand royal Indian wedding setting with vibrant marigold garlands, ornate golden mandap, warm lanterns, rich festive colors' },
  { id: 'wed-6', category: 'Weddings & Couples', label: 'Historic Cathedral', prompt: 'grand historic cathedral interior with dramatic stained glass sunlight beams, tall stone arches, timeless wedding portrait' },
  { id: 'wed-7', category: 'Weddings & Couples', label: 'Candlelit Rooftop Dinner', prompt: 'candlelit rooftop terrace dinner overlooking a glittering city skyline at twilight, fairy lights, wine glasses, romantic ambiance' },

  // Studio & Fashion (8)
  { id: 'stu-1', category: 'Studio & Fashion', label: 'Classic Portrait Studio', prompt: 'professional photography studio with smooth warm grey seamless backdrop, soft Rembrandt key lighting, subtle rim light, ultra sharp' },
  { id: 'stu-2', category: 'Studio & Fashion', label: 'Dark Editorial Studio', prompt: 'high-end dark charcoal studio backdrop, dramatic sculptural softbox lighting, luxury editorial magazine portrait aesthetic' },
  { id: 'stu-3', category: 'Studio & Fashion', label: 'Minimalist Bright Studio', prompt: 'bright airy minimalist white studio with large window natural daylight, clean soft shadows, crisp modern portrait' },
  { id: 'stu-4', category: 'Studio & Fashion', label: 'Fashion Magazine Cover', prompt: 'high-fashion Vogue magazine editorial setting, architectural concrete and warm wood background, crisp directional lighting' },
  { id: 'stu-5', category: 'Studio & Fashion', label: 'Red Carpet Gala', prompt: 'glamorous red carpet evening gala event, blurred warm paparazzi flash bokeh lights, velvet backdrop, sophisticated luxury' },
  { id: 'stu-6', category: 'Studio & Fashion', label: 'Chandelier Ballroom', prompt: 'grand opulent ballroom with gilded mirrors, sparkling crystal chandeliers, warm golden ambiance, evening couture portrait' },
  { id: 'stu-7', category: 'Studio & Fashion', label: 'Earthy Tones Studio', prompt: 'luxury studio portrait against textured beige and terracotta plaster wall, soft diffused afternoon sunlight' },
  { id: 'stu-8', category: 'Studio & Fashion', label: 'High-Key White Fashion', prompt: 'high-key bright white fashion studio, clean crisp commercial beauty lighting, vibrant natural skin tones' },

  // Cultural & Traditional (6)
  { id: 'cul-1', category: 'Cultural & Traditional', label: 'Traditional Romanian Village', prompt: 'authentic picturesque traditional Romanian village with wooden carved porch, wildflowers, sunny Carpathian hills in the background' },
  { id: 'cul-2', category: 'Cultural & Traditional', label: 'Transylvanian Castle', prompt: 'historic medieval Transylvanian castle courtyard with stone arches and mountain scenery, soft golden afternoon light' },
  { id: 'cul-3', category: 'Cultural & Traditional', label: 'Carpathian Mountain Meadow', prompt: 'lush green Romanian Carpathian mountain meadow filled with wildflowers, dramatic sunlit sky, authentic heritage portrait' },
  { id: 'cul-4', category: 'Cultural & Traditional', label: 'Japanese Sakura Garden', prompt: 'serene traditional Japanese garden in spring with blooming pink cherry blossom sakura trees, red wooden bridge over koi pond' },
  { id: 'cul-5', category: 'Cultural & Traditional', label: 'Kyoto Temple at Sunrise', prompt: 'historic Kyoto wooden temple pathway lined with soft glowing paper lanterns and autumn maple leaves at golden sunrise' },
  { id: 'cul-6', category: 'Cultural & Traditional', label: 'Jaipur Palace, India', prompt: 'ornate sandstone palace courtyard in Jaipur India with intricate carved arches, warm golden sunlight, royal heritage atmosphere' },

  // Travel & Scenery (10)
  { id: 'trv-1', category: 'Travel & Scenery', label: 'Paris - Eiffel Tower', prompt: 'romantic Parisian balcony overlooking the Eiffel Tower at golden hour, classic Haussmann architecture, soft pastel sky' },
  { id: 'trv-2', category: 'Travel & Scenery', label: 'Paris - Chic Cafe', prompt: 'charming Parisian sidewalk cafe with wicker chairs, warm brass lighting, historic cobblestone street, morning sunlight' },
  { id: 'trv-3', category: 'Travel & Scenery', label: 'Venice - Bridge & Gondolas', prompt: 'iconic Venice canal bridge at golden sunset with traditional gondolas drifting on shimmering water, historic pastel buildings' },
  { id: 'trv-4', category: 'Travel & Scenery', label: 'Venice - Piazza San Marco', prompt: 'grand Piazza San Marco in Venice at early morning sunrise, warm soft golden light reflecting on stone colonnades' },
  { id: 'trv-5', category: 'Travel & Scenery', label: 'Santorini Beach Terrace', prompt: 'breathtaking Santorini terrace overlooking whitewashed buildings and deep blue Aegean sea under bright golden Mediterranean sun' },
  { id: 'trv-6', category: 'Travel & Scenery', label: 'Amalfi Coast, Italy', prompt: 'vibrant Amalfi Coast cliffside terrace with lemon trees, terracotta tiles, sparkling turquoise Mediterranean sea below' },
  { id: 'trv-7', category: 'Travel & Scenery', label: 'Luxury Hotel Lobby', prompt: 'five-star luxury hotel lobby with sweeping marble staircase, towering floral centerpiece, warm architectural gold lighting' },
  { id: 'trv-8', category: 'Travel & Scenery', label: 'Panoramic Hotel Suite', prompt: 'luxury penthouse hotel suite with floor-to-ceiling windows overlooking a sunlit ocean bay, white linen drapes, serene elegance' },
  { id: 'trv-9', category: 'Travel & Scenery', label: 'English Rose Garden', prompt: 'lush blooming English rose garden overflowing with pink, cream, and peach roses, warm dappled sunlight through green arches' },
  { id: 'trv-10', category: 'Travel & Scenery', label: 'Provence Lavender Fields', prompt: 'endless purple lavender fields in Provence France at golden hour sunset, warm fragrant Mediterranean light, soft horizon' },

  // Cinematic, Family & Restoration (12)
  { id: 'cin-1', category: 'Cinematic & Family', label: 'Cinematic Rainy Neon', prompt: 'cinematic film still of a stylish European city street at night after rain, warm amber and teal bokeh reflections, moody realistic lighting' },
  { id: 'cin-2', category: 'Cinematic & Family', label: 'Cinematic Hilltop Sunset', prompt: 'epic cinematic golden hour portrait overlooking rolling hills and misty valleys, shallow depth of field, Kodak Portra film aesthetic' },
  { id: 'cin-3', category: 'Cinematic & Family', label: 'Antique Luxury Library', prompt: 'grand mahogany library lined with antique leather books, brass reading lamps, tall arched window letting in warm afternoon light' },
  { id: 'cin-4', category: 'Cinematic & Family', label: 'Family Portrait in Park', prompt: 'warm sunny autumn park with golden maple leaves, soft natural dappled daylight, joyful family portrait setting' },
  { id: 'cin-5', category: 'Cinematic & Family', label: 'Family Portrait at Home', prompt: 'bright airy modern Scandinavian living room with natural beige sofa, houseplants, warm morning sunlight through sheer curtains' },
  { id: 'cin-6', category: 'Cinematic & Family', label: '1950s Vintage Hollywood', prompt: 'authentic 1950s classic Hollywood vintage film photograph aesthetic, warm subtle film grain, timeless retro interior backdrop' },
  { id: 'cin-7', category: 'Cinematic & Family', label: 'Classic Black & White', prompt: 'timeless museum-quality black and white fine art studio portrait, rich tonal range, silver gelatin film aesthetic, crisp detail' },
  { id: 'cin-8', category: 'Cinematic & Family', label: '1970s Retro Film', prompt: 'nostalgic 1970s warm sunlit film photography, golden amber tones, subtle analog grain, vintage European cafe background' },
  { id: 'cin-9', category: 'Cinematic & Family', label: 'Photo Restore & Colorize', prompt: 'fully restored, sharpened, high-resolution colorized photograph preserving exact original composition, natural realistic skin tones, removing all scratches, dust, tears, and fading' },
  { id: 'cin-10', category: 'Cinematic & Family', label: 'HD Studio Restoration', prompt: 'professional archival photo restoration bringing old faded photograph to crisp modern ultra-clear quality, balanced natural colors, realistic textures, authentic expressions' },
  { id: 'cin-11', category: 'Cinematic & Family', label: 'Luxury Yacht at Sea', prompt: 'sunlit luxury yacht deck cruising the crystal clear Mediterranean sea at golden afternoon, crisp white nautical aesthetic' },
  { id: 'cin-12', category: 'Cinematic & Family', label: 'Peony Flower Garden', prompt: 'romantic botanical garden filled with lush blooming pink and white peonies, soft overcast bright flattering natural light' }
];

const CATEGORIES = [
  'All',
  'Christmas & Winter',
  'Weddings & Couples',
  'Studio & Fashion',
  'Cultural & Traditional',
  'Travel & Scenery',
  'Cinematic & Family'
];

// ============================================================================
// CLOTHING OPTIONS (Independent per person)
// ============================================================================
const CLOTHING_OPTIONS = [
  { id: 'keep', label: 'Keep original clothing', prompt: 'wearing their original clothing from the reference photo' },
  { id: 'evening-gown', label: 'Elegant evening gown', prompt: 'wearing a stunning floor-length luxury silk evening gown' },
  { id: 'tuxedo', label: 'Black tie tuxedo', prompt: 'wearing a sharp tailored black tuxedo with crisp white shirt and bow tie' },
  { id: 'wedding-dress', label: 'Luxury wedding dress', prompt: 'wearing an exquisite luxury white lace bridal wedding dress with delicate veil' },
  { id: 'groom-suit', label: 'Tailored groom suit', prompt: 'wearing an impeccable tailored navy or charcoal luxury groom suit' },
  { id: 'romanian-f', label: 'Traditional Romanian folk attire (Women)', prompt: 'wearing an authentic intricately embroidered traditional Romanian blouse (ie) and woven folk skirt (catrință)' },
  { id: 'romanian-m', label: 'Traditional Romanian folk attire (Men)', prompt: 'wearing an authentic embroidered traditional Romanian white linen folk shirt (cămașă populară) with woven belt' },
  { id: 'kimono', label: 'Silk Japanese kimono', prompt: 'wearing an authentic ornate silk Japanese kimono with traditional obi sash' },
  { id: 'saree', label: 'Indian bridal saree / lehenga', prompt: 'wearing an opulent embroidered red and gold traditional Indian bridal lehenga saree with fine jewelry' },
  { id: 'sherwani', label: 'Royal Indian sherwani', prompt: 'wearing a regal cream and gold embroidered traditional Indian sherwani suit' },
  { id: 'christmas-cozy', label: 'Festive Christmas attire', prompt: 'wearing cozy stylish festive Christmas attire in rich burgundy, emerald green, and cream knitwear' },
  { id: 'business', label: 'Business / Smart casual', prompt: 'wearing a polished modern tailored blazer and crisp luxury business attire' },
  { id: 'winter-luxury', label: 'Luxury winter wool coat', prompt: 'wearing a chic tailored wool winter overcoat with cashmere scarf' },
  { id: 'summer-med', label: 'Mediterranean summer linen', prompt: 'wearing breezy luxury white linen Mediterranean resort attire' },
  { id: 'fashion-editorial', label: 'Haute Couture editorial', prompt: 'wearing bold high-fashion luxury designer editorial couture' }
];

// ============================================================================
// POSE OPTIONS
// ============================================================================
const POSE_OPTIONS = [
  { id: 'natural-smile', label: 'Natural smile looking at camera', prompt: 'looking directly at the camera with a warm, natural, confident smile, relaxed posture' },
  { id: 'editorial', label: 'Elegant editorial pose', prompt: 'elegant high-fashion editorial pose, graceful posture, soft confident gaze toward the lens' },
  { id: 'romantic-embrace', label: 'Romantic embrace (2 people)', prompt: 'standing close together in a warm, natural romantic embrace, gentle affectionate smiles' },
  { id: 'walking', label: 'Natural candid walk', prompt: 'walking naturally mid-stride, candid authentic joyful moment, slight natural movement' },
  { id: 'seated', label: 'Gracefully seated', prompt: 'seated gracefully with poised posture, relaxed hands, natural inviting expression' },
  { id: 'over-shoulder', label: 'Looking over the shoulder', prompt: 'glancing gracefully back over the shoulder toward the camera with a soft serene expression' },
  { id: 'looking-each-other', label: 'Looking at each other lovingly (2 people)', prompt: 'facing each other closely with loving genuine smiles, intimate candid connection' },
  { id: 'holding-hands', label: 'Holding hands (2 people)', prompt: 'standing side by side holding hands naturally, relaxed warm expressions facing the camera' }
];

// ============================================================================
// ASPECT RATIO OPTIONS
// ============================================================================
const FORMAT_OPTIONS = [
  { id: '3:4', label: 'Portrait', sub: '3:4', aspectClass: 'aspect-[3/4]' },
  { id: '1:1', label: 'Square', sub: '1:1', aspectClass: 'aspect-square' },
  { id: '16:9', label: 'Landscape', sub: '16:9', aspectClass: 'aspect-video' }
];

// ============================================================================
// HELPER: Convert uploaded File to inline base64 data
// ============================================================================
function fileToInlineData(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      const result = reader.result;
      if (typeof result === 'string') {
        const base64 = result.split(',')[1];
        resolve({
          data: base64,
          mimeType: file.type || 'image/jpeg',
          previewUrl: result,
          name: file.name
        });
      } else {
        reject(new Error('Could not read the image file.'));
      }
    };
    reader.onerror = () => reject(new Error('Error loading image.'));
    reader.readAsDataURL(file);
  });
}

// ============================================================================
// HELPER: Call Gemini 3.1 Flash Image API with exponential backoff
// ============================================================================
async function generateSingleImage({ prompt, refImages, aspectRatio }) {
  const apiKey = ''; // Provided automatically by Gemini Canvas runtime
  const apiUrl = `https://generativelanguage.googleapis.com/v1beta/models/gemini-3.1-flash-image:generateContent?key=${apiKey}`;

  const parts = [{ text: prompt }];
  refImages.forEach((img) => {
    parts.push({
      inlineData: {
        mimeType: img.mimeType,
        data: img.data
      }
    });
  });

  const payload = {
    contents: [{ role: 'user', parts }],
    generationConfig: {
      responseModalities: ['IMAGE'],
      imageConfig: { aspectRatio }
    }
  };

  const delays = [1000, 2000, 4000];
  let lastError = null;

  for (let attempt = 0; attempt <= delays.length; attempt++) {
    try {
      const response = await fetch(apiUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });

      if (!response.ok) {
        const errText = await response.text().catch(() => '');
        if (response.status === 429 && attempt < delays.length) {
          await new Promise((r) => setTimeout(r, delays[attempt]));
          continue;
        }
        throw new Error(`AI service returned an error (${response.status}). ${errText ? errText.slice(0, 120) : ''}`);
      }

      const result = await response.json();
      const imagePart = result?.candidates?.[0]?.content?.parts?.find((p) => p.inlineData);

      if (!imagePart?.inlineData?.data) {
        throw new Error('The model did not return a valid image. Try adjusting your prompt or reference photos.');
      }

      const mime = imagePart.inlineData.mimeType || 'image/png';
      return `data:${mime};base64,${imagePart.inlineData.data}`;
    } catch (err) {
      lastError = err;
      if (attempt < delays.length) {
        await new Promise((r) => setTimeout(r, delays[attempt]));
      }
    }
  }

  throw lastError || new Error('Image generation failed.');
}

// ============================================================================
// MAIN APPLICATION COMPONENT
// ============================================================================
export default function App() {
  // Navigation tab: 'studio' | 'gallery'
  const [activeTab, setActiveTab] = useState('studio');

  // Commercial Credits & Monetization State
  const [credits, setCredits] = useState(6); // 6 free starter credits
  const [showPricingModal, setShowPricingModal] = useState(false);
  const [selectedPackage, setSelectedPackage] = useState(null);
  const [checkoutStep, setCheckoutStep] = useState('plans'); // 'plans' | 'checkout'
  const [paymentMethod, setPaymentMethod] = useState('card'); // 'card' | 'wallet'
  const [cardDetails, setCardDetails] = useState({ name: '', number: '', expiry: '', cvc: '' });
  const [cardError, setCardError] = useState('');
  const [isProcessingPayment, setIsProcessingPayment] = useState(false);
  const [paymentSuccess, setPaymentSuccess] = useState(null);

  // Uploaded reference photos
  const [photo1, setPhoto1] = useState(null);
  const [photo2, setPhoto2] = useState(null);

  // Studio controls
  const [clothing1, setClothing1] = useState('keep');
  const [clothing2, setClothing2] = useState('keep');
  const [selectedScenarioId, setSelectedScenarioId] = useState('xmas-1');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [poseId, setPoseId] = useState('natural-smile');
  const [customPrompt, setCustomPrompt] = useState('');
  const [numPhotos, setNumPhotos] = useState(2);
  const [format, setFormat] = useState('3:4');

  // Generation state
  const [isGenerating, setIsGenerating] = useState(false);
  const [progress, setProgress] = useState({ current: 0, total: 0 });
  const [currentBatch, setCurrentBatch] = useState([]);
  const [gallery, setGallery] = useState([]);
  const [errorMsg, setErrorMsg] = useState('');

  // UI Helpers
  const [lightboxImage, setLightboxImage] = useState(null);
  const [showAllScenarios, setShowAllScenarios] = useState(false);
  const fileInput1Ref = useRef(null);
  const fileInput2Ref = useRef(null);

  const filteredScenarios = useMemo(() => {
    const list =
      selectedCategory === 'All'
        ? SCENARIOS
        : SCENARIOS.filter((s) => s.category === selectedCategory);
    return showAllScenarios ? list : list.slice(0, 12);
  }, [selectedCategory, showAllScenarios]);

  const activeScenario = useMemo(
    () => SCENARIOS.find((s) => s.id === selectedScenarioId) || SCENARIOS[0],
    [selectedScenarioId]
  );

  // Upload handlers
  const handleFileUpload = async (event, slot) => {
    const file = event.target.files?.[0];
    if (!file) return;
    if (!file.type.startsWith('image/')) {
      setErrorMsg('Please select a valid image file (JPG, PNG, WEBP).');
      return;
    }
    try {
      setErrorMsg('');
      const data = await fileToInlineData(file);
      if (slot === 1) setPhoto1(data);
      else setPhoto2(data);
    } catch (err) {
      setErrorMsg(err.message || 'Error loading image.');
    } finally {
      event.target.value = '';
    }
  };

  // Build rich, identity-preserving prompt for each individual portrait
  const buildPrompt = (variationIndex) => {
    const scenario = SCENARIOS.find((s) => s.id === selectedScenarioId) || SCENARIOS[0];
    const cloth1Obj = CLOTHING_OPTIONS.find((c) => c.id === clothing1) || CLOTHING_OPTIONS[0];
    const cloth2Obj = CLOTHING_OPTIONS.find((c) => c.id === clothing2) || CLOTHING_OPTIONS[0];
    const poseObj = POSE_OPTIONS.find((p) => p.id === poseId) || POSE_OPTIONS[0];

    const hasTwoPeople = Boolean(photo1 && photo2);

    const variationTweaks = [
      'captured with a slightly different camera angle and natural head tilt, shot on 85mm f/1.8 lens',
      'subtle variation in candid expression and warm light direction, shot on 50mm f/1.4 lens',
      'slightly wider framing showing more of the luxurious environment, natural depth of field',
      'intimate medium close-up portrait framing with creamy bokeh background',
      'soft side-lit editorial composition with delicate catchlights in the eyes',
      'natural dynamic composition with authentic relaxed posture and vibrant colors'
    ];
    const variationText = variationTweaks[variationIndex % variationTweaks.length];

    let identityBlock = '';
    if (hasTwoPeople) {
      identityBlock =
        `CRITICAL: Create ONE single cohesive photograph featuring BOTH people from the two uploaded reference photographs together naturally in the same scene. ` +
        `Person 1 (from the first reference photo) MUST preserve their exact facial identity, age, eyes, hair, facial structure, and skin tone, ${cloth1Obj.prompt}. ` +
        `Person 2 (from the second reference photo) MUST preserve their exact facial identity, age, eyes, hair, facial structure, and skin tone, ${cloth2Obj.prompt}. ` +
        `NEVER blend, mix, or swap their faces. Keep each person completely distinct and recognizable.`;
    } else {
      identityBlock =
        `CRITICAL: Preserve the exact facial identity of the person in the uploaded reference photograph, including exact age, eyes, hair, eyebrows, nose, lips, and facial features. ` +
        `The person is ${cloth1Obj.prompt}.`;
    }

    const customBlock = customPrompt.trim() ? `Additional user instructions: ${customPrompt.trim()}.` : '';

    return [
      `Ultra-photorealistic professional studio photograph. Single standalone photograph only, NEVER a collage, split screen, grid, or multiple frames.`,
      identityBlock,
      `Setting & background: ${scenario.prompt}.`,
      `Pose & interaction: ${poseObj.prompt}.`,
      customBlock,
      `Variation detail: ${variationText}.`,
      `Quality standards: Bright, clear, vibrant, and natural colors. Realistic skin texture with fine natural pores, authentic expressions, accurate anatomy and realistic hands. Beautiful professional lighting. Avoid artificial plastic skin, airbrushed CGI look, watermarks, or text.`
    ]
      .filter(Boolean)
      .join(' ');
  };

  // Generate batch of 1, 2, 4, or 6 separate images
  const handleGenerate = async () => {
    const refImages = [photo1, photo2].filter(Boolean);
    if (refImages.length === 0) {
      setErrorMsg('Please upload at least the first reference photo to preserve facial identity.');
      return;
    }

    // Check if user has enough credits
    if (credits < numPhotos) {
      setErrorMsg(`You need ${numPhotos} credits to generate ${numPhotos} photos, but you only have ${credits}. Choose a package to continue.`);
      setShowPricingModal(true);
      return;
    }

    setErrorMsg('');
    setIsGenerating(true);
    setCredits((prev) => prev - numPhotos);
    setProgress({ current: 0, total: numPhotos });

    const initialSlots = Array.from({ length: numPhotos }, (_, idx) => ({
      id: `${Date.now()}-${idx}`,
      url: null,
      loading: true,
      error: null,
      scenarioLabel: activeScenario.label,
      format,
      timestamp: new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' })
    }));
    setCurrentBatch(initialSlots);

    for (let i = 0; i < numPhotos; i++) {
      try {
        const prompt = buildPrompt(i);
        const imageUrl = await generateSingleImage({
          prompt,
          refImages,
          aspectRatio: format
        });

        setCurrentBatch((prev) =>
          prev.map((item, idx) =>
            idx === i ? { ...item, url: imageUrl, loading: false, error: null } : item
          )
        );

        setGallery((prev) => [
          {
            id: initialSlots[i].id,
            url: imageUrl,
            scenarioLabel: activeScenario.label,
            format,
            timestamp: initialSlots[i].timestamp
          },
          ...prev
        ]);
      } catch (err) {
        // Refund 1 credit automatically if generation fails
        setCredits((prev) => prev + 1);
        setCurrentBatch((prev) =>
          prev.map((item, idx) =>
            idx === i
              ? { ...item, loading: false, error: err.message || 'Generation error' }
              : item
          )
        );
      } finally {
        setProgress({ current: i + 1, total: numPhotos });
      }
    }

    setIsGenerating(false);
  };

  // Open checkout step for selected package
  const handleSelectPackage = (pkg) => {
    setSelectedPackage(pkg);
    setCardError('');
    setPaymentSuccess(null);
    setCheckoutStep('checkout');
  };

  // Reset modal state on close
  const handleClosePricingModal = () => {
    if (isProcessingPayment) return;
    setShowPricingModal(false);
    setTimeout(() => {
      setCheckoutStep('plans');
      setSelectedPackage(null);
      setCardError('');
      setPaymentSuccess(null);
    }, 200);
  };

  // Format card number with spaces
  const handleCardNumberChange = (e) => {
    const digits = e.target.value.replace(/\D/g, '').slice(0, 16);
    const formatted = digits.replace(/(\d{4})(?=\d)/g, '$1 ');
    setCardDetails((prev) => ({ ...prev, number: formatted }));
    setCardError('');
  };

  // Format expiry date as MM/YY
  const handleExpiryChange = (e) => {
    const digits = e.target.value.replace(/\D/g, '').slice(0, 4);
    const formatted = digits.length >= 3 ? `${digits.slice(0, 2)}/${digits.slice(2)}` : digits;
    setCardDetails((prev) => ({ ...prev, expiry: formatted }));
    setCardError('');
  };

  // Complete simulated checkout flow
  const handleCompletePayment = (e) => {
    if (e) e.preventDefault();
    if (!selectedPackage) return;

    if (paymentMethod === 'card') {
      const cleanNumber = cardDetails.number.replace(/\s/g, '');
      if (!cardDetails.name.trim()) {
        setCardError('Please enter the cardholder name.');
        return;
      }
      if (cleanNumber.length < 16) {
        setCardError('Please enter a valid 16-digit card number (demo).');
        return;
      }
      if (cardDetails.expiry.length < 5) {
        setCardError('Please enter the expiry date (MM/YY).');
        return;
      }
      if (cardDetails.cvc.length < 3) {
        setCardError('Please enter a 3-digit CVC.');
        return;
      }
    }

    setCardError('');
    setIsProcessingPayment(true);
    setPaymentSuccess(null);

    setTimeout(() => {
      setCredits((prev) => prev + selectedPackage.credits);
      setIsProcessingPayment(false);
      setPaymentSuccess(`Payment successful! +${selectedPackage.credits} credits have been added to your account.`);
      setCardDetails({ name: '', number: '', expiry: '', cvc: '' });
      setTimeout(() => {
        handleClosePricingModal();
      }, 1800);
    }, 1200);
  };

  // Download single photo
  const handleDownloadOne = (item, index = 1) => {
    if (!item?.url) return;
    const link = document.createElement('a');
    link.href = item.url;
    const safeName = (item.scenarioLabel || 'lumiere-ai')
      .toLowerCase()
      .replace(/[^a-z0-9]+/gi, '-');
    link.download = `lumiere-ai-${safeName}-${index}.png`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  // Download all photos in current batch or gallery
  const handleDownloadAll = (items) => {
    const valid = items.filter((item) => item?.url);
    valid.forEach((item, idx) => {
      setTimeout(() => handleDownloadOne(item, idx + 1), idx * 350);
    });
  };

  const progressPercent =
    progress.total > 0 ? Math.round((progress.current / progress.total) * 100) : 0;

  const activeFormatObj = FORMAT_OPTIONS.find((f) => f.id === format) || FORMAT_OPTIONS[0];

  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100 selection:bg-amber-500/30 selection:text-amber-200">
      {/* Top Header */}
      <header className="sticky top-0 z-40 border-b border-zinc-800/80 bg-zinc-950/90 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3.5 sm:px-6">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-amber-400 to-amber-600 shadow-lg shadow-amber-500/20">
              <Camera className="h-5 w-5 text-zinc-950" />
            </div>
            <div>
              <h1 className="text-lg font-extrabold tracking-tight text-white sm:text-xl">
                LUMIÈRE <span className="text-amber-400">AI</span>
              </h1>
              <p className="hidden text-[11px] font-medium uppercase tracking-widest text-zinc-400 sm:block">
                Professional Photo Studio
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 sm:gap-3">
            {/* Credit Balance Badge */}
            <button
              onClick={() => setShowPricingModal(true)}
              className="flex items-center gap-1.5 rounded-xl border border-amber-500/30 bg-amber-500/10 px-3 py-2 text-xs font-semibold text-amber-300 transition hover:bg-amber-500/20 sm:text-sm"
              title="Buy credits"
            >
              <Coins className="h-4 w-4 text-amber-400" />
              <span>{credits}</span>
              <span className="hidden sm:inline text-amber-200/80">credits</span>
              <span className="ml-1 rounded-md bg-amber-500 px-1.5 py-0.5 text-[10px] font-bold text-zinc-950">
                +
              </span>
            </button>

            <div className="flex items-center gap-2 rounded-xl bg-zinc-900 p-1 ring-1 ring-zinc-800">
              <button
                onClick={() => setActiveTab('studio')}
                className={`flex items-center gap-2 rounded-lg px-3.5 py-2 text-xs font-semibold transition sm:text-sm ${
                  activeTab === 'studio'
                    ? 'bg-amber-500 text-zinc-950 shadow-sm'
                    : 'text-zinc-400 hover:text-white'
                }`}
              >
                <Sparkles className="h-4 w-4" />
                <span>Studio</span>
              </button>
              <button
                onClick={() => setActiveTab('gallery')}
                className={`flex items-center gap-2 rounded-lg px-3.5 py-2 text-xs font-semibold transition sm:text-sm ${
                  activeTab === 'gallery'
                    ? 'bg-amber-500 text-zinc-950 shadow-sm'
                    : 'text-zinc-400 hover:text-white'
                }`}
              >
                <Grid className="h-4 w-4" />
                <span>Gallery</span>
                {gallery.length > 0 && (
                  <span
                    className={`rounded-full px-1.5 py-0.5 text-[10px] font-bold ${
                      activeTab === 'gallery'
                        ? 'bg-zinc-950 text-amber-400'
                        : 'bg-zinc-800 text-amber-400'
                    }`}
                  >
                    {gallery.length}
                  </span>
                )}
              </button>
            </div>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-4 py-6 sm:px-6 sm:py-8">
        {/* Global Error Banner */}
        {errorMsg && (
          <div className="mb-6 flex items-start justify-between gap-3 rounded-2xl border border-red-500/30 bg-red-500/10 px-4 py-3 text-sm text-red-200">
            <div className="flex items-start gap-2.5">
              <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-red-400" />
              <span>{errorMsg}</span>
            </div>
            <button onClick={() => setErrorMsg('')} className="text-red-300 hover:text-white">
              <X className="h-4 w-4" />
            </button>
          </div>
        )}

        {activeTab === 'studio' ? (
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
            {/* LEFT COLUMN: Controls */}
            <div className="space-y-6 lg:col-span-5">
              {/* 1. Reference Photographs Upload */}
              <section className="rounded-2xl border border-zinc-800 bg-zinc-900/60 p-5 shadow-xl">
                <div className="mb-4 flex items-center gap-2">
                  <Users className="h-4 w-4 text-amber-400" />
                  <h2 className="text-sm font-semibold uppercase tracking-wider text-zinc-200">
                    Reference Photos
                  </h2>
                </div>

                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  {/* Photo 1 */}
                  <div className="relative">
                    <input
                      ref={fileInput1Ref}
                      type="file"
                      accept="image/*"
                      onChange={(e) => handleFileUpload(e, 1)}
                      className="hidden"
                    />
                    {photo1 ? (
                      <div className="group relative aspect-[4/5] overflow-hidden rounded-xl border border-amber-500/40 bg-zinc-950">
                        <img
                          src={photo1.previewUrl}
                          alt="First photo"
                          className="h-full w-full object-cover"
                        />
                        <div className="absolute inset-x-0 bottom-0 flex items-center justify-between bg-gradient-to-t from-black/85 via-black/40 to-transparent p-2.5">
                          <span className="text-xs font-semibold text-white">Person 1</span>
                          <button
                            onClick={() => setPhoto1(null)}
                            className="rounded-lg bg-red-500/80 p-1.5 text-white transition hover:bg-red-500"
                            title="Remove"
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                          </button>
                        </div>
                      </div>
                    ) : (
                      <button
                        onClick={() => fileInput1Ref.current?.click()}
                        className="flex aspect-[4/5] w-full flex-col items-center justify-center gap-2.5 rounded-xl border-2 border-dashed border-zinc-700 bg-zinc-950/60 p-4 text-center transition hover:border-amber-500/60 hover:bg-zinc-900"
                      >
                        <div className="flex h-11 w-11 items-center justify-center rounded-full bg-zinc-800 text-amber-400">
                          <Upload className="h-5 w-5" />
                        </div>
                        <span className="text-xs font-semibold text-zinc-200">
                          Upload first photo
                        </span>
                        <span className="text-[11px] text-zinc-500">Required for portrait</span>
                      </button>
                    )}
                  </div>

                  {/* Photo 2 */}
                  <div className="relative">
                    <input
                      ref={fileInput2Ref}
                      type="file"
                      accept="image/*"
                      onChange={(e) => handleFileUpload(e, 2)}
                      className="hidden"
                    />
                    {photo2 ? (
                      <div className="group relative aspect-[4/5] overflow-hidden rounded-xl border border-amber-500/40 bg-zinc-950">
                        <img
                          src={photo2.previewUrl}
                          alt="Second photo"
                          className="h-full w-full object-cover"
                        />
                        <div className="absolute inset-x-0 bottom-0 flex items-center justify-between bg-gradient-to-t from-black/85 via-black/40 to-transparent p-2.5">
                          <span className="text-xs font-semibold text-white">Person 2</span>
                          <button
                            onClick={() => setPhoto2(null)}
                            className="rounded-lg bg-red-500/80 p-1.5 text-white transition hover:bg-red-500"
                            title="Remove"
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                          </button>
                        </div>
                      </div>
                    ) : (
                      <button
                        onClick={() => fileInput2Ref.current?.click()}
                        className="flex aspect-[4/5] w-full flex-col items-center justify-center gap-2.5 rounded-xl border-2 border-dashed border-zinc-700 bg-zinc-950/60 p-4 text-center transition hover:border-amber-500/60 hover:bg-zinc-900"
                      >
                        <div className="flex h-11 w-11 items-center justify-center rounded-full bg-zinc-800 text-zinc-400">
                          <User className="h-5 w-5" />
                        </div>
                        <span className="text-xs font-semibold text-zinc-200">
                          Upload second photo
                        </span>
                        <span className="text-[11px] text-zinc-500">Optional (for 2 people)</span>
                      </button>
                    )}
                  </div>
                </div>
              </section>

              {/* 2. Independent Clothing Selection */}
              <section className="rounded-2xl border border-zinc-800 bg-zinc-900/60 p-5 shadow-xl">
                <div className="mb-4 flex items-center gap-2">
                  <Shirt className="h-4 w-4 text-amber-400" />
                  <h2 className="text-sm font-semibold uppercase tracking-wider text-zinc-200">
                    Choose Clothing
                  </h2>
                </div>

                <div className="space-y-3">
                  <div>
                    <label className="mb-1.5 block text-xs font-medium text-zinc-400">
                      Person 1
                    </label>
                    <select
                      value={clothing1}
                      onChange={(e) => setClothing1(e.target.value)}
                      className="w-full rounded-xl border border-zinc-700 bg-zinc-950 px-3.5 py-2.5 text-sm text-zinc-100 outline-none transition focus:border-amber-500"
                    >
                      {CLOTHING_OPTIONS.map((c) => (
                        <option key={c.id} value={c.id}>
                          {c.label}
                        </option>
                      ))}
                    </select>
                  </div>

                  {photo2 && (
                    <div>
                      <label className="mb-1.5 block text-xs font-medium text-zinc-400">
                        Person 2
                      </label>
                      <select
                        value={clothing2}
                        onChange={(e) => setClothing2(e.target.value)}
                        className="w-full rounded-xl border border-zinc-700 bg-zinc-950 px-3.5 py-2.5 text-sm text-zinc-100 outline-none transition focus:border-amber-500"
                      >
                        {CLOTHING_OPTIONS.map((c) => (
                          <option key={c.id} value={c.id}>
                            {c.label}
                          </option>
                        ))}
                      </select>
                    </div>
                  )}
                </div>
              </section>

              {/* 3. Scenarios (50 Options) */}
              <section className="rounded-2xl border border-zinc-800 bg-zinc-900/60 p-5 shadow-xl">
                <div className="mb-3 flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <MapPin className="h-4 w-4 text-amber-400" />
                    <h2 className="text-sm font-semibold uppercase tracking-wider text-zinc-200">
                      Choose Setting
                    </h2>
                  </div>
                  <span className="rounded-full bg-zinc-800 px-2 py-0.5 text-[11px] font-medium text-amber-400">
                    {SCENARIOS.length} scenarios
                  </span>
                </div>

                {/* Category Filter Pills */}
                <div className="mb-3 flex flex-wrap gap-1.5">
                  {CATEGORIES.map((cat) => (
                    <button
                      key={cat}
                      onClick={() => {
                        setSelectedCategory(cat);
                        setShowAllScenarios(cat !== 'All');
                      }}
                      className={`rounded-full px-2.5 py-1 text-[11px] font-medium transition ${
                        selectedCategory === cat
                          ? 'bg-amber-500 text-zinc-950'
                          : 'bg-zinc-800 text-zinc-300 hover:bg-zinc-700'
                      }`}
                    >
                      {cat}
                    </button>
                  ))}
                </div>

                {/* Scenario Cards Grid */}
                <div className="grid max-h-64 grid-cols-2 gap-2 overflow-y-auto pr-1">
                  {filteredScenarios.map((scene) => {
                    const isSelected = scene.id === selectedScenarioId;
                    return (
                      <button
                        key={scene.id}
                        onClick={() => setSelectedScenarioId(scene.id)}
                        className={`flex items-start justify-between gap-2 rounded-xl border p-2.5 text-left text-xs transition ${
                          isSelected
                            ? 'border-amber-500 bg-amber-500/15 text-amber-200 shadow-sm'
                            : 'border-zinc-800 bg-zinc-950/70 text-zinc-300 hover:border-zinc-600'
                        }`}
                      >
                        <span className="leading-snug font-medium">{scene.label}</span>
                        {isSelected && <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-amber-400" />}
                      </button>
                    );
                  })}
                </div>

                {selectedCategory === 'All' && (
                  <button
                    onClick={() => setShowAllScenarios((prev) => !prev)}
                    className="mt-3 flex w-full items-center justify-center gap-1 rounded-xl border border-zinc-800 bg-zinc-950/60 py-2 text-xs font-medium text-zinc-400 transition hover:border-zinc-700 hover:text-white"
                  >
                    {showAllScenarios ? (
                      <>
                        <ChevronUp className="h-3.5 w-3.5" /> Show fewer
                      </>
                    ) : (
                      <>
                        <ChevronDown className="h-3.5 w-3.5" /> View all 50 scenarios
                      </>
                    )}
                  </button>
                )}
              </section>

              {/* 4. Pose & Custom Prompt */}
              <section className="rounded-2xl border border-zinc-800 bg-zinc-900/60 p-5 shadow-xl">
                <div className="mb-4 space-y-4">
                  <div>
                    <div className="mb-1.5 flex items-center gap-2">
                      <Move className="h-4 w-4 text-amber-400" />
                      <label className="text-sm font-semibold uppercase tracking-wider text-zinc-200">
                        Choose Pose
                      </label>
                    </div>
                    <select
                      value={poseId}
                      onChange={(e) => setPoseId(e.target.value)}
                      className="w-full rounded-xl border border-zinc-700 bg-zinc-950 px-3.5 py-2.5 text-sm text-zinc-100 outline-none transition focus:border-amber-500"
                    >
                      {POSE_OPTIONS.map((p) => (
                        <option key={p.id} value={p.id}>
                          {p.label}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <div className="mb-1.5 flex items-center gap-2">
                      <Sliders className="h-4 w-4 text-amber-400" />
                      <label className="text-sm font-semibold uppercase tracking-wider text-zinc-200">
                        Custom Description
                      </label>
                    </div>
                    <textarea
                      value={customPrompt}
                      onChange={(e) => setCustomPrompt(e.target.value)}
                      rows={3}
                      placeholder="Ex: warm sunset light, bouquet of red roses, stylish glasses..."
                      className="w-full resize-none rounded-xl border border-zinc-700 bg-zinc-950 px-3.5 py-2.5 text-sm text-zinc-100 placeholder-zinc-500 outline-none transition focus:border-amber-500"
                    />
                  </div>
                </div>
              </section>

              {/* 5. Format, Count & Generate CTA */}
              <section className="rounded-2xl border border-zinc-800 bg-zinc-900/60 p-5 shadow-xl">
                <div className="mb-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
                  {/* Number of Photos */}
                  <div>
                    <label className="mb-2 block text-xs font-semibold uppercase tracking-wider text-zinc-300">
                      Number of photos
                    </label>
                    <div className="grid grid-cols-4 gap-1.5">
                      {[1, 2, 4, 6].map((n) => (
                        <button
                          key={n}
                          onClick={() => setNumPhotos(n)}
                          className={`rounded-xl border py-2 text-sm font-bold transition ${
                            numPhotos === n
                              ? 'border-amber-500 bg-amber-500 text-zinc-950'
                              : 'border-zinc-700 bg-zinc-950 text-zinc-300 hover:border-zinc-500'
                          }`}
                        >
                          {n}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Format */}
                  <div>
                    <label className="mb-2 block text-xs font-semibold uppercase tracking-wider text-zinc-300">
                      Format
                    </label>
                    <div className="grid grid-cols-3 gap-1.5">
                      {FORMAT_OPTIONS.map((f) => (
                        <button
                          key={f.id}
                          onClick={() => setFormat(f.id)}
                          className={`rounded-xl border py-2 text-center transition ${
                            format === f.id
                              ? 'border-amber-500 bg-amber-500/20 text-amber-300'
                              : 'border-zinc-700 bg-zinc-950 text-zinc-400 hover:border-zinc-500'
                          }`}
                        >
                          <div className="text-[11px] font-bold">{f.label}</div>
                          <div className="text-[10px] opacity-75">{f.sub}</div>
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Primary Generate Button */}
                <button
                  onClick={handleGenerate}
                  disabled={isGenerating}
                  className="flex w-full items-center justify-center gap-2.5 rounded-xl bg-gradient-to-r from-amber-400 via-amber-500 to-amber-600 py-3.5 text-sm font-bold text-zinc-950 shadow-lg shadow-amber-500/25 transition hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {isGenerating ? (
                    <>
                      <Loader2 className="h-5 w-5 animate-spin" />
                      <span>
                        Generating ({progress.current}/{progress.total})...
                      </span>
                    </>
                  ) : (
                    <>
                      <Sparkles className="h-5 w-5" />
                      <span>Generate photos ({numPhotos} {numPhotos === 1 ? 'credit' : 'credits'})</span>
                    </>
                  )}
                </button>
                <p className="mt-2.5 text-center text-[11px] text-zinc-500">
                  1 photo = 1 credit • You have{' '}
                  <button
                    type="button"
                    onClick={() => setShowPricingModal(true)}
                    className="font-semibold text-amber-400 underline-offset-2 hover:underline"
                  >
                    {credits} credits available
                  </button>
                </p>
              </section>
            </div>

            {/* RIGHT COLUMN: Live Preview & Results */}
            <div className="lg:col-span-7">
              <div className="sticky top-24 rounded-2xl border border-zinc-800 bg-zinc-900/40 p-5 shadow-2xl sm:p-6">
                <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <h2 className="text-base font-bold text-white sm:text-lg">
                      Studio Results
                    </h2>
                    <p className="text-xs text-zinc-400">
                      Active setting:{' '}
                      <span className="font-medium text-amber-400">{activeScenario.label}</span>
                    </p>
                  </div>

                  {currentBatch.some((item) => item.url) && (
                    <div className="flex items-center gap-2">
                      <button
                        onClick={handleGenerate}
                        disabled={isGenerating}
                        className="flex items-center gap-1.5 rounded-xl border border-zinc-700 bg-zinc-800 px-3 py-2 text-xs font-semibold text-zinc-200 transition hover:bg-zinc-700 disabled:opacity-50"
                      >
                        <RefreshCw className="h-3.5 w-3.5" />
                        <span>Regenerate</span>
                      </button>
                      <button
                        onClick={() => handleDownloadAll(currentBatch)}
                        className="flex items-center gap-1.5 rounded-xl bg-amber-500/20 px-3 py-2 text-xs font-semibold text-amber-300 ring-1 ring-amber-500/40 transition hover:bg-amber-500/30"
                      >
                        <Download className="h-3.5 w-3.5" />
                        <span>Download all photos</span>
                      </button>
                    </div>
                  )}
                </div>

                {/* Progress Bar */}
                {isGenerating && (
                  <div className="mb-5 space-y-1.5">
                    <div className="flex items-center justify-between text-xs text-zinc-400">
                      <span>Processing individual photographs...</span>
                      <span className="font-semibold text-amber-400">{progressPercent}%</span>
                    </div>
                    <div className="h-2 w-full overflow-hidden rounded-full bg-zinc-800">
                      <div
                        className="h-full rounded-full bg-gradient-to-r from-amber-400 to-amber-600 transition-all duration-500"
                        style={{ width: `${Math.max(8, progressPercent)}%` }}
                      />
                    </div>
                  </div>
                )}

                {/* Empty State */}
                {currentBatch.length === 0 ? (
                  <div className="flex min-h-[420px] flex-col items-center justify-center rounded-2xl border border-dashed border-zinc-800 bg-zinc-950/60 p-8 text-center">
                    <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-zinc-900 text-amber-400 ring-1 ring-zinc-800">
                      <ImageIcon className="h-8 w-8" />
                    </div>
                    <h3 className="mb-2 text-base font-semibold text-white">
                      Ready for your AI photoshoot
                    </h3>
                    <p className="max-w-md text-sm text-zinc-400">
                      Upload one or two reference photographs, choose clothing and a setting from
                      our 50 professional scenarios, then click{' '}
                      <span className="font-semibold text-amber-400">Generate photos</span>.
                    </p>
                  </div>
                ) : (
                  <div
                    className={`grid gap-4 ${
                      currentBatch.length === 1 ? 'grid-cols-1 max-w-md mx-auto' : 'grid-cols-1 sm:grid-cols-2'
                    }`}
                  >
                    {currentBatch.map((item, idx) => (
                      <div
                        key={item.id}
                        className={`group relative overflow-hidden rounded-2xl border border-zinc-800 bg-zinc-950 ${activeFormatObj.aspectClass}`}
                      >
                        {item.loading ? (
                          <div className="flex h-full w-full flex-col items-center justify-center gap-3 p-4 text-center">
                            <Loader2 className="h-8 w-8 animate-spin text-amber-400" />
                            <p className="text-xs font-medium text-zinc-400">
                              Generating photo #{idx + 1}...
                            </p>
                          </div>
                        ) : item.error ? (
                          <div className="flex h-full w-full flex-col items-center justify-center gap-2 p-4 text-center">
                            <AlertCircle className="h-7 w-7 text-red-400" />
                            <p className="text-xs text-red-300">{item.error}</p>
                          </div>
                        ) : (
                          <>
                            <img
                              src={item.url}
                              alt={`Generated photo ${idx + 1}`}
                              onClick={() => setLightboxImage(item)}
                              className="h-full w-full cursor-pointer object-cover transition duration-500 group-hover:scale-[1.02]"
                            />
                            <div className="absolute inset-x-0 bottom-0 flex items-center justify-between bg-gradient-to-t from-black/90 via-black/40 to-transparent p-3 opacity-100 transition sm:opacity-0 sm:group-hover:opacity-100">
                              <button
                                onClick={() => setLightboxImage(item)}
                                className="flex items-center gap-1 rounded-lg bg-white/15 px-2.5 py-1.5 text-xs font-medium text-white backdrop-blur-sm hover:bg-white/25"
                              >
                                <Maximize2 className="h-3.5 w-3.5" />
                                <span>Zoom</span>
                              </button>
                              <button
                                onClick={() => handleDownloadOne(item, idx + 1)}
                                className="flex items-center gap-1 rounded-lg bg-amber-500 px-2.5 py-1.5 text-xs font-semibold text-zinc-950 hover:bg-amber-400"
                              >
                                <Download className="h-3.5 w-3.5" />
                                <span>Download photo</span>
                              </button>
                            </div>
                          </>
                        )}
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>
        ) : (
          /* GALLERY TAB */
          <section>
            <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
              <div>
                <h2 className="text-xl font-bold text-white">Gallery</h2>
                <p className="text-sm text-zinc-400">
                  All photos generated in this session ({gallery.length})
                </p>
              </div>
              {gallery.length > 0 && (
                <button
                  onClick={() => handleDownloadAll(gallery)}
                  className="flex items-center gap-2 rounded-xl bg-amber-500 px-4 py-2.5 text-sm font-semibold text-zinc-950 shadow-lg shadow-amber-500/20 transition hover:bg-amber-400"
                >
                  <Download className="h-4 w-4" />
                  <span>Download all photos</span>
                </button>
              )}
            </div>

            {gallery.length === 0 ? (
              <div className="flex min-h-[360px] flex-col items-center justify-center rounded-2xl border border-dashed border-zinc-800 bg-zinc-900/40 p-8 text-center">
                <Layers className="mb-3 h-10 w-10 text-zinc-600" />
                <h3 className="text-base font-semibold text-zinc-300">Your gallery is empty</h3>
                <p className="mt-1 text-sm text-zinc-500">
                  Photos you generate in the Studio will automatically appear here.
                </p>
                <button
                  onClick={() => setActiveTab('studio')}
                  className="mt-4 rounded-xl bg-amber-500 px-4 py-2 text-xs font-bold text-zinc-950 transition hover:bg-amber-400"
                >
                  Go to Studio
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
                {gallery.map((item, idx) => (
                  <div
                    key={item.id}
                    className="group relative overflow-hidden rounded-2xl border border-zinc-800 bg-zinc-900"
                  >
                    <div className="aspect-[3/4] overflow-hidden bg-zinc-950">
                      <img
                        src={item.url}
                        alt={item.scenarioLabel}
                        onClick={() => setLightboxImage(item)}
                        className="h-full w-full cursor-pointer object-cover transition duration-500 group-hover:scale-105"
                      />
                    </div>
                    <div className="flex items-center justify-between gap-2 p-3">
                      <div className="min-w-0">
                        <p className="truncate text-xs font-semibold text-zinc-200">
                          {item.scenarioLabel}
                        </p>
                        <p className="text-[11px] text-zinc-500">
                          {item.format} • {item.timestamp}
                        </p>
                      </div>
                      <button
                        onClick={() => handleDownloadOne(item, idx + 1)}
                        className="shrink-0 rounded-lg bg-zinc-800 p-2 text-amber-400 transition hover:bg-amber-500 hover:text-zinc-950"
                        title="Download photo"
                      >
                        <Download className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </section>
        )}
      </main>

      {/* Lightbox Modal */}
      {lightboxImage && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4 backdrop-blur-sm"
          onClick={() => setLightboxImage(null)}
        >
          <div
            className="relative flex max-h-[92vh] max-w-4xl flex-col overflow-hidden rounded-2xl border border-zinc-800 bg-zinc-950 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-zinc-800 px-4 py-3">
              <div>
                <h3 className="text-sm font-semibold text-white">
                  {lightboxImage.scenarioLabel}
                </h3>
                <p className="text-xs text-zinc-400">
                  Format {lightboxImage.format} • {lightboxImage.timestamp}
                </p>
              </div>
              <div className="flex items-center gap-2">
                <button
                  onClick={() => handleDownloadOne(lightboxImage, 1)}
                  className="flex items-center gap-1.5 rounded-lg bg-amber-500 px-3 py-1.5 text-xs font-semibold text-zinc-950 hover:bg-amber-400"
                >
                  <Download className="h-3.5 w-3.5" />
                  <span>Download photo</span>
                </button>
                <button
                  onClick={() => setLightboxImage(null)}
                  className="rounded-lg bg-zinc-800 p-1.5 text-zinc-300 hover:bg-zinc-700 hover:text-white"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>
            <div className="flex flex-1 items-center justify-center overflow-auto bg-zinc-950 p-2">
              <img
                src={lightboxImage.url}
                alt={lightboxImage.scenarioLabel}
                className="max-h-[80vh] w-auto rounded-lg object-contain"
              />
            </div>
          </div>
        </div>
      )}

      {/* Pricing & Checkout Modal */}
      {showPricingModal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-sm"
          onClick={handleClosePricingModal}
        >
          <div
            className="relative max-h-[92vh] w-full max-w-4xl overflow-y-auto rounded-3xl border border-zinc-800 bg-zinc-950 p-6 shadow-2xl sm:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={handleClosePricingModal}
              className="absolute right-5 top-5 rounded-xl bg-zinc-900 p-2 text-zinc-400 transition hover:bg-zinc-800 hover:text-white"
            >
              <X className="h-5 w-5" />
            </button>

            {checkoutStep === 'plans' ? (
              <>
                <div className="mb-8 text-center">
                  <div className="mx-auto mb-3 inline-flex items-center gap-1.5 rounded-full border border-amber-500/30 bg-amber-500/10 px-3 py-1 text-xs font-semibold text-amber-300">
                    <Crown className="h-3.5 w-3.5" />
                    <span>Credit Packages</span>
                  </div>
                  <h2 className="text-2xl font-bold text-white sm:text-3xl">
                    Choose the right plan for you
                  </h2>
                  <p className="mt-2 text-sm text-zinc-400">
                    1 credit = 1 ultra-realistic AI photo. Credits never expire.
                  </p>
                </div>

                <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
                  {PRICING_PACKAGES.map((pkg) => {
                    const isPro = pkg.id === 'pro';

                    return (
                      <div
                        key={pkg.id}
                        className={`relative flex flex-col justify-between rounded-2xl border p-6 transition ${
                          isPro
                            ? 'border-amber-500 bg-gradient-to-b from-amber-500/10 to-zinc-900/80 shadow-xl shadow-amber-500/10'
                            : 'border-zinc-800 bg-zinc-900/60 hover:border-zinc-700'
                        }`}
                      >
                        {pkg.badge && (
                          <span
                            className={`absolute -top-3 left-1/2 -translate-x-1/2 rounded-full px-3 py-0.5 text-[11px] font-bold ${
                              isPro
                                ? 'bg-amber-500 text-zinc-950'
                                : 'bg-zinc-800 text-amber-300 ring-1 ring-amber-500/30'
                            }`}
                          >
                            {pkg.badge}
                          </span>
                        )}

                        <div>
                          <h3 className="text-lg font-bold text-white">{pkg.name}</h3>
                          <p className="mt-1 text-xs text-zinc-400">{pkg.description}</p>

                          <div className="my-5 flex items-baseline gap-1">
                            <span className="text-3xl font-extrabold text-white">${pkg.price}</span>
                            <span className="text-sm font-semibold text-zinc-400">{pkg.currency}</span>
                          </div>

                          <div className="mb-5 flex items-center gap-2 rounded-xl bg-zinc-950/80 px-3 py-2 text-sm font-semibold text-amber-400 ring-1 ring-zinc-800">
                            <Zap className="h-4 w-4" />
                            <span>{pkg.credits} credits included</span>
                          </div>

                          <ul className="mb-6 space-y-2.5 text-xs text-zinc-300">
                            {pkg.features.map((feat) => (
                              <li key={feat} className="flex items-start gap-2">
                                <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-amber-400" />
                                <span>{feat}</span>
                              </li>
                            ))}
                          </ul>
                        </div>

                        <button
                          onClick={() => handleSelectPackage(pkg)}
                          className={`flex w-full items-center justify-center gap-2 rounded-xl py-3 text-sm font-bold transition ${
                            isPro
                              ? 'bg-gradient-to-r from-amber-400 to-amber-600 text-zinc-950 shadow-lg shadow-amber-500/20 hover:brightness-110'
                              : 'bg-zinc-800 text-white hover:bg-zinc-700'
                          }`}
                        >
                          <CreditCard className="h-4 w-4" />
                          <span>Buy {pkg.name}</span>
                        </button>
                      </div>
                    );
                  })}
                </div>
              </>
            ) : (
              /* CHECKOUT STEP */
              <div className="mx-auto max-w-xl">
                <button
                  onClick={() => !isProcessingPayment && setCheckoutStep('plans')}
                  className="mb-4 text-xs font-medium text-zinc-400 transition hover:text-white"
                >
                  ← Back to plans
                </button>

                <div className="mb-6 flex items-center justify-between rounded-2xl border border-zinc-800 bg-zinc-900/70 p-4">
                  <div>
                    <p className="text-xs font-medium uppercase tracking-wider text-zinc-400">
                      Order Summary
                    </p>
                    <h3 className="text-lg font-bold text-white">
                      {selectedPackage?.name} Plan • {selectedPackage?.credits} Credits
                    </h3>
                  </div>
                  <div className="text-right">
                    <p className="text-2xl font-extrabold text-amber-400">
                      ${selectedPackage?.price}
                    </p>
                    <p className="text-[11px] text-zinc-400">{selectedPackage?.currency}</p>
                  </div>
                </div>

                {paymentSuccess ? (
                  <div className="flex flex-col items-center justify-center gap-3 rounded-2xl border border-emerald-500/30 bg-emerald-500/10 p-8 text-center">
                    <div className="flex h-12 w-12 items-center justify-center rounded-full bg-emerald-500/20 text-emerald-400">
                      <Check className="h-6 w-6" />
                    </div>
                    <h4 className="text-base font-bold text-emerald-300">Payment Confirmed</h4>
                    <p className="text-sm text-emerald-200/80">{paymentSuccess}</p>
                  </div>
                ) : (
                  <form onSubmit={handleCompletePayment} className="space-y-4">
                    {/* Payment Method Selector */}
                    <div className="grid grid-cols-2 gap-2">
                      <button
                        type="button"
                        onClick={() => setPaymentMethod('card')}
                        className={`flex items-center justify-center gap-2 rounded-xl border py-2.5 text-xs font-semibold transition ${
                          paymentMethod === 'card'
                            ? 'border-amber-500 bg-amber-500/15 text-amber-300'
                            : 'border-zinc-800 bg-zinc-900 text-zinc-400 hover:border-zinc-700'
                        }`}
                      >
                        <CreditCard className="h-4 w-4" />
                        <span>Credit / Debit Card</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => setPaymentMethod('wallet')}
                        className={`flex items-center justify-center gap-2 rounded-xl border py-2.5 text-xs font-semibold transition ${
                          paymentMethod === 'wallet'
                            ? 'border-amber-500 bg-amber-500/15 text-amber-300'
                            : 'border-zinc-800 bg-zinc-900 text-zinc-400 hover:border-zinc-700'
                        }`}
                      >
                        <Zap className="h-4 w-4" />
                        <span>Apple / Google Pay</span>
                      </button>
                    </div>

                    {paymentMethod === 'card' ? (
                      <div className="space-y-3 rounded-2xl border border-zinc-800 bg-zinc-900/50 p-4">
                        <div>
                          <label className="mb-1 block text-xs font-medium text-zinc-400">
                            Cardholder Name
                          </label>
                          <input
                            type="text"
                            placeholder="Alex Mercer"
                            value={cardDetails.name}
                            onChange={(e) => setCardDetails((prev) => ({ ...prev, name: e.target.value }))}
                            className="w-full rounded-xl border border-zinc-700 bg-zinc-950 px-3.5 py-2.5 text-sm text-white placeholder-zinc-600 outline-none focus:border-amber-500"
                          />
                        </div>
                        <div>
                          <label className="mb-1 block text-xs font-medium text-zinc-400">
                            Card Number
                          </label>
                          <input
                            type="text"
                            inputMode="numeric"
                            placeholder="4242 4242 4242 4242"
                            value={cardDetails.number}
                            onChange={handleCardNumberChange}
                            className="w-full rounded-xl border border-zinc-700 bg-zinc-950 px-3.5 py-2.5 text-sm text-white placeholder-zinc-600 outline-none focus:border-amber-500"
                          />
                        </div>
                        <div className="grid grid-cols-2 gap-3">
                          <div>
                            <label className="mb-1 block text-xs font-medium text-zinc-400">
                              Expiry Date
                            </label>
                            <input
                              type="text"
                              inputMode="numeric"
                              placeholder="12/28"
                              value={cardDetails.expiry}
                              onChange={handleExpiryChange}
                              className="w-full rounded-xl border border-zinc-700 bg-zinc-950 px-3.5 py-2.5 text-sm text-white placeholder-zinc-600 outline-none focus:border-amber-500"
                            />
                          </div>
                          <div>
                            <label className="mb-1 block text-xs font-medium text-zinc-400">
                              CVC
                            </label>
                            <input
                              type="text"
                              inputMode="numeric"
                              placeholder="123"
                              maxLength={4}
                              value={cardDetails.cvc}
                              onChange={(e) =>
                                setCardDetails((prev) => ({
                                  ...prev,
                                  cvc: e.target.value.replace(/\D/g, '').slice(0, 4)
                                }))
                              }
                              className="w-full rounded-xl border border-zinc-700 bg-zinc-950 px-3.5 py-2.5 text-sm text-white placeholder-zinc-600 outline-none focus:border-amber-500"
                            />
                          </div>
                        </div>
                      </div>
                    ) : (
                      <div className="rounded-2xl border border-zinc-800 bg-zinc-900/50 p-5 text-center text-xs text-zinc-300">
                        Express wallet checkout is simulated in demo mode. Click below to instantly add{' '}
                        <span className="font-semibold text-amber-400">{selectedPackage?.credits} credits</span>.
                      </div>
                    )}

                    {cardError && (
                      <p className="text-xs font-medium text-red-400">{cardError}</p>
                    )}

                    <button
                      type="submit"
                      disabled={isProcessingPayment}
                      className="flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-amber-400 to-amber-600 py-3.5 text-sm font-bold text-zinc-950 shadow-lg shadow-amber-500/20 transition hover:brightness-110 disabled:opacity-60"
                    >
                      {isProcessingPayment ? (
                        <>
                          <Loader2 className="h-4 w-4 animate-spin" />
                          <span>Processing payment...</span>
                        </>
                      ) : (
                        <>
                          <ShieldCheck className="h-4 w-4" />
                          <span>Pay ${selectedPackage?.price} {selectedPackage?.currency}</span>
                        </>
                      )}
                    </button>
                  </form>
                )}
              </div>
            )}

            <div className="mt-6 flex flex-wrap items-center justify-center gap-4 text-[11px] text-zinc-500">
              <span className="flex items-center gap-1.5">
                <ShieldCheck className="h-4 w-4 text-emerald-500" />
                Demo Payment Mode (no real charge) • Ready for live Stripe Checkout
              </span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
