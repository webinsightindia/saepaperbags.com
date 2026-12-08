export type QuoteCategory =
  | 'Kraft Paper Bags'
  | 'Custom Printed Food & Bakery Bags'
  | 'Luxury Boutique & Retail Bags'
  | 'Custom Bulk Order';

export interface ProductCategory {
  id: string;
  title: string;
  targetSectionId: string;
  cardBgClass: string;
  imageBoxClass: string;
  imageUrl: string;
  quoteCategory: QuoteCategory;
}

export interface ProductItem {
  id: string;
  name: string;
  moq: string;
  moqCount: number;
  imageUrl: string;
  category: QuoteCategory;
  sectionId: string;
  specs: {
    material: string;
    gsmRange: string;
    handleType: string;
    printingOptions: string;
    leadTime: string;
    standardSizes: string;
  };
  summary: string;
}

export interface ShowcaseReel {
  id: string;
  title: string;
  subtitle: string;
  imageUrl: string;
  tiltClass: string;
  bagUsed: string;
  quoteCategory: QuoteCategory;
  finishNote: string;
  story: string;
}

export interface TestimonialItem {
  id: string;
  author: string;
  quote: string;
  cardClass: string;
  quoteTextClass: string;
}

export const BRAND_ASSETS = {
  logoUrl:
    'https://lh3.googleusercontent.com/aida-public/AB6AXuAcVpu9L2dGE_ksdDWSw7pg2o1DRjlkXuhRGf81rmoB1aOTNazzBaNVaSrlsYZ2Q9i-CllsX1kvg2zakQeZWduMwoCVo0HbyTFpW2wN7qEWikr_QG0otzDDBJ_hI3WP3W33NTxgdxXud50oeqiGChLVnLdoqw9FuITkLaZKRQKXt-etQ6jYxuPhxgIMguARRiGbptuSvwjKBZqNnJUYRizUTS1DR0JW8tb8_Qqw2ElbJFnCm1DZGk-v',
  heroBagsUrl:
    'https://lh3.googleusercontent.com/aida-public/AB6AXuBoLzbbXqRbBPf9DSlV5EM00rUgeD12WI77rgNQbzZCGLOZpNsqc1tXApsRXrDA623hSt11eFjnK4l_bvWSV5mMycCNIei026EwOe_noBzAXOn6zYATb38H-8wTW32z5IOmUpxwxXb1e0PfK6uxkHTsAy5pMbRB_aWQr4dukgNqI-ZNlOh_jOnrjouVivxZLBzVJRMVREBksNQESbVk1hDDY_1PTUVvJqjkSKj5RbbLRFhUqpvGoo3o',
};

export const PRODUCT_CATEGORIES: ProductCategory[] = [
  {
    id: 'cat-kraft',
    title: 'Kraft Paper Bags',
    targetSectionId: 'kraft-paper-bags',
    cardBgClass: 'bg-[#FFFFFF]',
    imageBoxClass: 'bg-[#F4F6F5]',
    imageUrl:
      'https://lh3.googleusercontent.com/aida/ALJJyrCeKKEGCgmEmqgWDkvz21NdeBt4Jel6zTDw_yiLkD9U93HbR9DPSD_8qU_RQBEPLSyXWIwJsQaPPPqm0awFT-ucXBu18pFB-w__lq8LzGAfRJ7S8xffz05j62e93vThl2UOMSSTHZlhxR1klSFqkfnLF3sDx4Aj_9oxrx_asBIfOfcDymGQ-DNomucsV8VScj6wXjUS1ynQ5s6nqDWuLo71jyo5aX6iIx5yEJ8h5kl6',
    quoteCategory: 'Kraft Paper Bags',
  },
  {
    id: 'cat-food-bakery',
    title: 'Custom Printed Food & Bakery Bags',
    targetSectionId: 'food-bakery-bags',
    cardBgClass: 'bg-[#D6E9F2]/60',
    imageBoxClass: 'bg-white/70',
    imageUrl:
      'https://lh3.googleusercontent.com/aida/ALJJyrAP8bIBYWSObWkPDpR46P4awyNu_7FbHml1_AOepeyo-gM64xPwWtVLmb_Y45X83j89BxbcyzhGyMcTytESH0sY5HAzRmUDTNZ3Acq6pQW3yl-N2HalTAPvIXJWLJBba1NsWuDnqCe_pUB7zUljYgZ7WP-S18TtNa6Q0sqkNEJuvyl4RnMmR7gk5lxRQn_erJ0exS5S3Bh9vjGcjyQ57VGQRVh3qItNVg9tidj6i-qx',
    quoteCategory: 'Custom Printed Food & Bakery Bags',
  },
  {
    id: 'cat-luxury-boutique',
    title: 'Luxury Boutique & Retail Bags',
    targetSectionId: 'luxury-boutique-bags',
    cardBgClass: 'bg-[#C2E7C9]/60',
    imageBoxClass: 'bg-white/70',
    imageUrl:
      'https://lh3.googleusercontent.com/aida/ALJJyrCMVsFQTpcEQLTqQLlSBvpg_wn-7pfBoqXocAJUR8SLJZaqZ6pwr9kpTiH6fCFFoVsZokHRXhgLC_1KM59CT2KFa5ls-k75mAJD7lmCK7bkXLIxm6vsklu1_WiRKg2rHedGg6eKn264mO5CZVOlIbEjFnFORqSN4C6IBMMqm8H8eigXFBOYaRjUT2FCr2Jo6Ps3xtdB6lb2W4BZVdkj1bWgb_Q6mpv44Jcxh8s4L4Xz',
    quoteCategory: 'Luxury Boutique & Retail Bags',
  },
];

export const KRAFT_PAPER_BAGS: ProductItem[] = [
  {
    id: 'kraft-twisted-handle',
    name: 'Twisted Handle Kraft Bag',
    moq: 'MOQ: 500 pcs',
    moqCount: 500,
    imageUrl:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuA1kfwNGn6-MWdIUVym_h05lxByuuSV248aHojFfb3sKEwpMkfxN_t_T-z20EJkSFLJwODyx-W22BD31LOLzzeRIV9Aw6b1MDu0a26ufYqOwqe4-I0qZln9ZALvJjh-M_RpptojLvAqQ6UXvV3FsDHzdlldN6R79VHxYAmb-FmV_bde4ogcHXZK5X4QX79PT_pl6RtEthN9QGMETNE0EBpuXqkVPBy0PkXBVTR6BPw',
    category: 'Kraft Paper Bags',
    sectionId: 'kraft-paper-bags',
    specs: {
      material: '100% Virgin Brown Kraft Paper',
      gsmRange: '120 – 150 GSM',
      handleType: 'Reinforced Twisted Paper Cord',
      printingOptions: '1–4 Color Flexo or Screen Print',
      leadTime: '7–10 Business Days',
      standardSizes: 'S (8×10×4"), M (10×12×5"), L (12×16×6")',
    },
    summary:
      'Durable everyday carry bag with twisted paper handles and crisp single or multi-color brand imprinting.',
  },
  {
    id: 'kraft-flat-handle',
    name: 'Flat Handle Takeaway Bag',
    moq: 'MOQ: 1,000 pcs',
    moqCount: 1000,
    imageUrl:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuADMahqjmxvrs91f3m89Wc83gw0YcGEek4xCCkYWX1cPFc0xrzGu23ZULri6uu_1IUuxzua8GOnt7WP9yO7Atw72TlEQC5xCWm2RkAXYnKHUDIfCVLoJyhnfRT9pKCP6PrCzEUXm3LFE7YTwBdXsfOcbPkMv5_iQDnAxwE9XXVyOTarAf21DDTqmXm91yrP7ZVkVqXg4Hlr_823CJA38ZX1jgxkb0a7IBoxjvmlEhA',
    category: 'Kraft Paper Bags',
    sectionId: 'kraft-paper-bags',
    specs: {
      material: 'Unbleached Food-Grade Kraft',
      gsmRange: '100 – 140 GSM',
      handleType: 'Folded Flat Tape Handle',
      printingOptions: 'Up to 4 Pantone Spot Colors',
      leadTime: '7–12 Business Days',
      standardSizes: '10×11×6", 12×13×7" Wide Gusset',
    },
    summary:
      'Wide square-bottom gusset engineered to keep meal boxes, trays, and takeaway containers flat and upright.',
  },
  {
    id: 'kraft-sos-gusseted',
    name: 'SOS Gusseted Kraft Bag',
    moq: 'MOQ: 2,000 pcs',
    moqCount: 2000,
    imageUrl:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuAJd-QvSNdGdvVakidovVi3Cuj_VEGKdJJK6Gb_0Of590aAxXKnOTaAV0_IU67MnK--wmfKkQ2FVPHP-TQJymDpdBVughwAUnU1T5oqZbOamk0L1vqD78sRMO9OApwEc8Nap9fb2P4iU6rnRDeJZ94U5OS5AOEe0io14iyX9jI1xAjWdOKUjzXhdtrig8s-KvK5WXLsqK5_PUsomgYivYSMwrQ5dASMncTWUOhFlM4',
    category: 'Kraft Paper Bags',
    sectionId: 'kraft-paper-bags',
    specs: {
      material: 'Natural & Bleached Kraft',
      gsmRange: '80 – 110 GSM',
      handleType: 'Handle-Free Self-Opening Satchel',
      printingOptions: 'High-Speed Flexographic Print',
      leadTime: '5–8 Business Days',
      standardSizes: '6×10×3.5", 8×12×4.5", 10×14×5"',
    },
    summary:
      'Classic stand-up self-opening satchel ideal for high-volume grocery, pharmacy, and quick-service retail.',
  },
  {
    id: 'kraft-custom-logo',
    name: 'Custom Logo Kraft Bag',
    moq: 'MOQ: 1,000 pcs',
    moqCount: 1000,
    imageUrl:
      'https://lh3.googleusercontent.com/aida/ALJJyrCeKKEGCgmEmqgWDkvz21NdeBt4Jel6zTDw_yiLkD9U93HbR9DPSD_8qU_RQBEPLSyXWIwJsQaPPPqm0awFT-ucXBu18pFB-w__lq8LzGAfRJ7S8xffz05j62e93vThl2UOMSSTHZlhxR1klSFqkfnLF3sDx4Aj_9oxrx_asBIfOfcDymGQ-DNomucsV8VScj6wXjUS1ynQ5s6nqDWuLo71jyo5aX6iIx5yEJ8h5kl6',
    category: 'Kraft Paper Bags',
    sectionId: 'kraft-paper-bags',
    specs: {
      material: 'Recycled & Virgin Kraft Options',
      gsmRange: '130 – 160 GSM',
      handleType: 'Twisted Paper / Cotton Cord',
      printingOptions: 'Front, Back & Gusset Branding',
      leadTime: '10 Business Days',
      standardSizes: 'Custom Die-Cut Dimensions Available',
    },
    summary:
      'Full-bleed or centered custom logo placement across both main panels and side gussets for unmistakable visibility.',
  },
  {
    id: 'kraft-multi-size-set',
    name: 'Multi-Size Kraft Bag Set',
    moq: 'MOQ: 500 pcs',
    moqCount: 500,
    imageUrl:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuBkQd-9G-IiMgu1UKQMhmlFTrwgocGorvA80epk0nKNerfYxe0fK3YZRAG4N3I2sB42K2ubaW54ITPEk1D9vVZgxeNG6EJTnszrngD1P3Q56XKXtXX4CpA7whxsQ5iq8MmaMo6fF2Vc6Gp8flOZ9cV5w8AdvuSD8w_kcc3qC8lvAsm7btUB7vW683HRNDi2ZergdOwG4-UUb1eDWgBjpn0NDty1kJaAcTrQ8mkV8-rP_ghlZJhVWTa_',
    category: 'Kraft Paper Bags',
    sectionId: 'kraft-paper-bags',
    specs: {
      material: 'Consistent Branded Kraft Stock',
      gsmRange: '120 – 150 GSM',
      handleType: 'Matching Twisted Paper Handles',
      printingOptions: 'Unified Artwork Across 3 Sizes',
      leadTime: '10–12 Business Days',
      standardSizes: 'Small, Medium & Large Bundled Set',
    },
    summary:
      'Coordinated three-size packaging family built so every order leaves your counter in consistent brand proportions.',
  },
];

export const FOOD_BAKERY_BAGS: ProductItem[] = [
  {
    id: 'food-cmyk-bakery',
    name: 'CMYK Bakery Takeaway Bag',
    moq: 'MOQ: 1,000 pcs',
    moqCount: 1000,
    imageUrl:
      'https://lh3.googleusercontent.com/aida/ALJJyrAP8bIBYWSObWkPDpR46P4awyNu_7FbHml1_AOepeyo-gM64xPwWtVLmb_Y45X83j89BxbcyzhGyMcTytESH0sY5HAzRmUDTNZ3Acq6pQW3yl-N2HalTAPvIXJWLJBba1NsWuDnqCe_pUB7zUljYgZ7WP-S18TtNa6Q0sqkNEJuvyl4RnMmR7gk5lxRQn_erJ0exS5S3Bh9vjGcjyQ57VGQRVh3qItNVg9tidj6i-qx',
    category: 'Custom Printed Food & Bakery Bags',
    sectionId: 'food-bakery-bags',
    specs: {
      material: 'Food-Safe White & Natural Kraft',
      gsmRange: '120 – 150 GSM',
      handleType: 'Twisted or Flat Paper Handle',
      printingOptions: 'Full-Color CMYK Offset / Flexo',
      leadTime: '10–14 Business Days',
      standardSizes: '9×11×5", 11×13×6"',
    },
    summary:
      'Vibrant full-color CMYK printing using food-safe soy inks, tailored for patisseries, bakeries, and dessert houses.',
  },
  {
    id: 'food-flat-delivery',
    name: 'Flat Handle Food Delivery Bag',
    moq: 'MOQ: 1,000 pcs',
    moqCount: 1000,
    imageUrl:
      'https://lh3.googleusercontent.com/aida/ALJJyrDW1jzoQFteT_GnbnmOfd7sMY6NJJ34vugVwkIvugpRxwSeCKEtVbz96MV3zs33JgCquMdF8Djp_JIt_QiRHDKWSzzLNm4ViGhQem9AtxhmxKZaeCCheSQu-tk2JN1ez7nxtLKuQw8gAS2T7q1epaW_o_0nJ5eKIWTbYrGrJcbo2ZcsKzuDAi3qdvoam9vQduYVc7YK9JXUI_35LJiTOqjNO7thj6COghGoFu2Bvuk',
    category: 'Custom Printed Food & Bakery Bags',
    sectionId: 'food-bakery-bags',
    specs: {
      material: 'High-Tensile Moisture-Resistant Kraft',
      gsmRange: '110 – 140 GSM',
      handleType: 'Reinforced Internal Flat Handle',
      printingOptions: '2–4 Color Crisp Brand Print',
      leadTime: '7–10 Business Days',
      standardSizes: '10×11×7", 12×13×8"',
    },
    summary:
      'Built for delivery riders and cloud kitchens with extra-wide base gussets and tear-resistant side seams.',
  },
  {
    id: 'food-printed-cafe',
    name: 'Printed Cafe Carry Bag',
    moq: 'MOQ: 500 pcs',
    moqCount: 500,
    imageUrl:
      'https://lh3.googleusercontent.com/aida/ALJJyrCeKKEGCgmEmqgWDkvz21NdeBt4Jel6zTDw_yiLkD9U93HbR9DPSD_8qU_RQBEPLSyXWIwJsQaPPPqm0awFT-ucXBu18pFB-w__lq8LzGAfRJ7S8xffz05j62e93vThl2UOMSSTHZlhxR1klSFqkfnLF3sDx4Aj_9oxrx_asBIfOfcDymGQ-DNomucsV8VScj6wXjUS1ynQ5s6nqDWuLo71jyo5aX6iIx5yEJ8h5kl6',
    category: 'Custom Printed Food & Bakery Bags',
    sectionId: 'food-bakery-bags',
    specs: {
      material: 'Natural Brown Kraft',
      gsmRange: '120 – 140 GSM',
      handleType: 'Twisted Kraft Handle',
      printingOptions: '1–2 Color Bold Roastery Graphics',
      leadTime: '7–10 Business Days',
      standardSizes: '8×10×4.5", 10×12×5"',
    },
    summary:
      'Compact café carryall sized neatly for 2-cup drink trays, croissants, and morning coffee bundles.',
  },
  {
    id: 'food-pastry-sos',
    name: 'Pastry & Bread SOS Bag',
    moq: 'MOQ: 2,000 pcs',
    moqCount: 2000,
    imageUrl:
      'https://lh3.googleusercontent.com/aida/ALJJyrDRACMLRtvuBYTgGHhJYFnct0hWQa2GORlcrGv4_fAWo-MCu-7JDOjR8J15YoGQjsVCSu27znK1FOmcHU3TVj6I8JN9kGhNlNfmnynFafPTKbNuc1mtUwQwNIKVv3gk3hcqpb6j5z1XCWSs9ChOuKC6a1Z7_tth5m4owcjGcAXI4NmQ_2M2aayMGkRakwEILnph3pqeGv61yrKODvUNiugU19W4A7qWxHO_aNVJOLkD',
    category: 'Custom Printed Food & Bakery Bags',
    sectionId: 'food-bakery-bags',
    specs: {
      material: 'Grease-Resistant Food-Grade Paper',
      gsmRange: '70 – 90 GSM',
      handleType: 'Fold-Top Pinch / SOS Satchel',
      printingOptions: 'Up to 3 Water-Based Colors',
      leadTime: '7–10 Business Days',
      standardSizes: '5×9×3", 7×11×4"',
    },
    summary:
      'Breathable, food-contact-certified paper keeps sourdough loaves, brioche, and flaky pastries crisp.',
  },
  {
    id: 'food-artisan-takeout',
    name: 'Artisan Takeout Kraft Bag',
    moq: 'MOQ: 500 pcs',
    moqCount: 500,
    imageUrl:
      'https://lh3.googleusercontent.com/aida/ALJJyrCPjnHzzGxgzJJAqktTUl9-LTMHyE3nsdyrJLEz4_fqU8KwYYEJwrX8YD05zOCZY7M6UR24gQ2gmx5tB4pAsyeOm3jRYwcp4VU0PWSQYzFMjBkwQYtW0BIZgeVNsSU9rFyEG5ibu3-7w6GCQIhEzMGSsxY_RblWzan9-rfQvSd9QRensOjiZtePxo9FaTXCZF4U3hqiean91o8yB8STi0W7VTBFs9d88lNj6sFZ-UQ',
    category: 'Custom Printed Food & Bakery Bags',
    sectionId: 'food-bakery-bags',
    specs: {
      material: 'Heavyweight Artisan Kraft',
      gsmRange: '140 – 170 GSM',
      handleType: 'Twisted Rope or Flat Handle',
      printingOptions: 'Offset / Spot UV Accent Available',
      leadTime: '10 Business Days',
      standardSizes: '10×12×6", 12×15×7"',
    },
    summary:
      'Thick, structured kraft carry bag crafted for gourmet meal kits, artisanal jars, and chef-curated hampers.',
  },
];

export const LUXURY_BOUTIQUE_BAGS: ProductItem[] = [
  {
    id: 'luxury-gold-foil',
    name: 'Gold Foil Boutique Bag',
    moq: 'MOQ: 500 pcs',
    moqCount: 500,
    imageUrl:
      'https://lh3.googleusercontent.com/aida/ALJJyrCMVsFQTpcEQLTqQLlSBvpg_wn-7pfBoqXocAJUR8SLJZaqZ6pwr9kpTiH6fCFFoVsZokHRXhgLC_1KM59CT2KFa5ls-k75mAJD7lmCK7bkXLIxm6vsklu1_WiRKg2rHedGg6eKn264mO5CZVOlIbEjFnFORqSN4C6IBMMqm8H8eigXFBOYaRjUT2FCr2Jo6Ps3xtdB6lb2W4BZVdkj1bWgb_Q6mpv44Jcxh8s4L4Xz',
    category: 'Luxury Boutique & Retail Bags',
    sectionId: 'luxury-boutique-bags',
    specs: {
      material: 'Art Card / Matte Laminated Board',
      gsmRange: '210 – 250 GSM',
      handleType: 'Soft Woven Satin Ribbon / Cotton Cord',
      printingOptions: 'Hot Gold / Rose Gold Foil Stamping',
      leadTime: '12–15 Business Days',
      standardSizes: '8×10×4", 10×13×4.5", 14×16×5"',
    },
    summary:
      'Velvet-touch matte lamination paired with precision metallic foil stamping and cardboard bottom reinforcement.',
  },
  {
    id: 'luxury-twisted-retail',
    name: 'Twisted Handle Retail Bag',
    moq: 'MOQ: 500 pcs',
    moqCount: 500,
    imageUrl:
      'https://lh3.googleusercontent.com/aida/ALJJyrCPjnHzzGxgzJJAqktTUl9-LTMHyE3nsdyrJLEz4_fqU8KwYYEJwrX8YD05zOCZY7M6UR24gQ2gmx5tB4pAsyeOm3jRYwcp4VU0PWSQYzFMjBkwQYtW0BIZgeVNsSU9rFyEG5ibu3-7w6GCQIhEzMGSsxY_RblWzan9-rfQvSd9QRensOjiZtePxo9FaTXCZF4U3hqiean91o8yB8STi0W7VTBFs9d88lNj6sFZ-UQ',
    category: 'Luxury Boutique & Retail Bags',
    sectionId: 'luxury-boutique-bags',
    specs: {
      material: 'Bleached White or Dyed Kraft',
      gsmRange: '150 – 180 GSM',
      handleType: 'Color-Matched Twisted Paper Cord',
      printingOptions: 'Pantone Matched Brand Printing',
      leadTime: '10–12 Business Days',
      standardSizes: '10×12×4.5", 13×16×5"',
    },
    summary:
      'Clean contemporary boutique carrier offering crisp edge folds and sustainable single-material recyclability.',
  },
  {
    id: 'luxury-branded-green',
    name: 'Branded Green Print Bag',
    moq: 'MOQ: 1,000 pcs',
    moqCount: 1000,
    imageUrl:
      'https://lh3.googleusercontent.com/aida/ALJJyrCeKKEGCgmEmqgWDkvz21NdeBt4Jel6zTDw_yiLkD9U93HbR9DPSD_8qU_RQBEPLSyXWIwJsQaPPPqm0awFT-ucXBu18pFB-w__lq8LzGAfRJ7S8xffz05j62e93vThl2UOMSSTHZlhxR1klSFqkfnLF3sDx4Aj_9oxrx_asBIfOfcDymGQ-DNomucsV8VScj6wXjUS1ynQ5s6nqDWuLo71jyo5aX6iIx5yEJ8h5kl6',
    category: 'Luxury Boutique & Retail Bags',
    sectionId: 'luxury-boutique-bags',
    specs: {
      material: 'FSC-Certified Coated Art Paper',
      gsmRange: '190 – 230 GSM',
      handleType: 'Knotted Cotton Rope',
      printingOptions: 'Spot Pantone + Aqueous Matte Seal',
      leadTime: '10–14 Business Days',
      standardSizes: '9×12×4", 12×15×5"',
    },
    summary:
      'Signature brand-color printing with scuff-resistant aqueous matte varnish for lifestyle and apparel storefronts.',
  },
  {
    id: 'luxury-multi-pack',
    name: 'Boutique Multi-Size Pack',
    moq: 'MOQ: 500 pcs',
    moqCount: 500,
    imageUrl:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuBkQd-9G-IiMgu1UKQMhmlFTrwgocGorvA80epk0nKNerfYxe0fK3YZRAG4N3I2sB42K2ubaW54ITPEk1D9vVZgxeNG6EJTnszrngD1P3Q56XKXtXX4CpA7whxsQ5iq8MmaMo6fF2Vc6Gp8flOZ9cV5w8AdvuSD8w_kcc3qC8lvAsm7btUB7vW683HRNDi2ZergdOwG4-UUb1eDWgBjpn0NDty1kJaAcTrQ8mkV8-rP_ghlZJhVWTa_',
    category: 'Luxury Boutique & Retail Bags',
    sectionId: 'luxury-boutique-bags',
    specs: {
      material: '230 GSM Ivory Art Card',
      gsmRange: '200 – 250 GSM',
      handleType: 'Cotton Twill / Grosgrain Ribbon',
      printingOptions: 'Embossing + Spot Foil Options',
      leadTime: '12–15 Business Days',
      standardSizes: 'Jewelry, Apparel & Gift Tri-Set',
    },
    summary:
      'Curated multi-format boutique suite covering delicate accessories through structured garment boxes.',
  },
  {
    id: 'luxury-full-color-gift',
    name: 'Full-Color Gift Carry Bag',
    moq: 'MOQ: 1,000 pcs',
    moqCount: 1000,
    imageUrl:
      'https://lh3.googleusercontent.com/aida/ALJJyrAP8bIBYWSObWkPDpR46P4awyNu_7FbHml1_AOepeyo-gM64xPwWtVLmb_Y45X83j89BxbcyzhGyMcTytESH0sY5HAzRmUDTNZ3Acq6pQW3yl-N2HalTAPvIXJWLJBba1NsWuDnqCe_pUB7zUljYgZ7WP-S18TtNa6Q0sqkNEJuvyl4RnMmR7gk5lxRQn_erJ0exS5S3Bh9vjGcjyQ57VGQRVh3qItNVg9tidj6i-qx',
    category: 'Luxury Boutique & Retail Bags',
    sectionId: 'luxury-boutique-bags',
    specs: {
      material: 'Premium C1S Coated Board',
      gsmRange: '210 – 250 GSM',
      handleType: 'Braided Rope with Reinforced Eyelets',
      printingOptions: '4-Color CMYK + Soft-Touch Matte',
      leadTime: '12–15 Business Days',
      standardSizes: '10×12×4.5", 14×18×6"',
    },
    summary:
      'Full-coverage seasonal gift artwork with interior gusset color flood and reinforced turn-top collars.',
  },
];

export const SHOWCASE_REELS: ShowcaseReel[] = [
  {
    id: 'reel-daily-crumb',
    title: 'The Daily Crumb Bakery',
    subtitle: 'Custom Printed Takeaway',
    imageUrl:
      'https://lh3.googleusercontent.com/aida/ALJJyrD7URYpAPUZEkFSjWd5p78_iLpTo3LKYriyypxm1aEym4zLJ9XUyoTzFqSm2dCR2WPp2BlsRXH9xNhhKjPVL5lmGLtAjfJI5S-Bx0Wt4mEaRz7IvvwZ5W-9-dAS7_mfiCcb0gmIzjHx0oo3jkxEYkCpFagDG-0sdgndDTWPb3CFrmogquqLzhK1V6Ddez1fvge-SEL2PGHbpATZoDWR3PG4bx4x100TQwMpd3xOCi1q',
    tiltClass: 'md:translate-y-12 md:-rotate-3',
    bagUsed: 'Twisted Handle Kraft Bag (140 GSM)',
    quoteCategory: 'Kraft Paper Bags',
    finishNote: '2-Color Soy Ink Flexo Print',
    story:
      'Switched 100% of morning pastry and sourdough takeaway packaging to reinforced virgin kraft carriers, cutting double-bagging by half during weekend rushes.',
  },
  {
    id: 'reel-le-petit-chou',
    title: 'Le Petit Chou',
    subtitle: 'Fresh Pastry Unboxing',
    imageUrl:
      'https://lh3.googleusercontent.com/aida/ALJJyrBBBAbSLwM6PagpkshXbIRR9Y-WR7BnkBm0SV4AnArsMGyiix3qRjaIPkQiNpga3datEXV_acqBhMHAhS0BFFBwPRZ_7ng7FgXQUquYjDTRgIq0rHZxd70DwWkQcugmDnM_Qr3qa4gguWTSzUKCRmVNeC60OMNkRHSLKzx1gZPHVfJUSsXfSHN2fUTP3R-bPIkor9XMMcnLN7vpU2Ct0d-OeyFGPThDwAy94LHxtNcl',
    tiltClass: 'md:translate-y-5 md:-rotate-1',
    bagUsed: 'CMYK Bakery Takeaway Bag (150 GSM)',
    quoteCategory: 'Custom Printed Food & Bakery Bags',
    finishNote: 'Full-Color CMYK + Wide Base Gusset',
    story:
      'Custom box-matched gusset width keeps tiered macaron and choux pastry boxes completely level from bakery counter to doorstep.',
  },
  {
    id: 'reel-daily-grind',
    title: 'Daily Grind Cafe',
    subtitle: 'Flat Handle Delivery Bags',
    imageUrl:
      'https://lh3.googleusercontent.com/aida/ALJJyrBmEu7n0e0d6LcLAGRYFH8oif7FyEDVbGoMjO9znAWraGjU65WheckorRf3RiTVnxhpIijPmlFmpazOoRF1PAid4wbUJDpuSPGAVTjuN5FK50mIxuqhNK9tn9mYkHHyMAo2xA8Jj7EGksrkTk_ul_7ncaJib61mtvFdLqynNQHQ-eQt8_zD9YeEH27YNISUUikLOhHLZkEBue-j9fE4O7s1hmAr0z6cydXLFkqotV8H',
    tiltClass: 'md:translate-y-0',
    bagUsed: 'Flat Handle Food Delivery Bag (120 GSM)',
    quoteCategory: 'Custom Printed Food & Bakery Bags',
    finishNote: 'High-Contrast Charcoal Print on Natural Kraft',
    story:
      'Engineered to fit standard 2-cup and 4-cup beverage carriers alongside toasted panini sleeves for rapid delivery handoffs.',
  },
  {
    id: 'reel-atelier-no5',
    title: 'Atelier No. 5 Boutique',
    subtitle: 'Luxury Gold Foil Bags',
    imageUrl:
      'https://lh3.googleusercontent.com/aida/ALJJyrA82AvwAXCvFpqpdnyeTAxpIZR113ZGrbHOnoHvnY2qYDkpfEY9zFFHvrWnFSKYnAaQhmWsq6oKHf4XfMxEE7iv4-yW9n94ONN_zeo3DO_VmsrodR5AaFXVtbk4TnwCcNHcwwya2Z3_WDjx0cfeen2ddU7VtXR92kdZWOVepiHM0yVXE1XxcJpdIgTbpG2-0u8KLlHvCzRI1myuJLIf2dkXJrEDBlNwIn7aJRLUuk2b',
    tiltClass: 'md:translate-y-5 md:rotate-1',
    bagUsed: 'Gold Foil Boutique Bag (250 GSM)',
    quoteCategory: 'Luxury Boutique & Retail Bags',
    finishNote: 'Soft-Touch Matte + Hot Gold Foil Stamp',
    story:
      'Crafted with reinforced turn-over collars, woven cotton handles, and precision gold foil crest stamping for an elevated retail handover.',
  },
  {
    id: 'reel-boutique-gift',
    title: 'Boutique Gift Unboxing',
    subtitle: 'Custom Bakery & Gift Bags',
    imageUrl:
      'https://lh3.googleusercontent.com/aida/ALJJyrBBBAbSLwM6PagpkshXbIRR9Y-WR7BnkBm0SV4AnArsMGyiix3qRjaIPkQiNpga3datEXV_acqBhMHAhS0BFFBwPRZ_7ng7FgXQUquYjDTRgIq0rHZxd70DwWkQcugmDnM_Qr3qa4gguWTSzUKCRmVNeC60OMNkRHSLKzx1gZPHVfJUSsXfSHN2fUTP3R-bPIkor9XMMcnLN7vpU2Ct0d-OeyFGPThDwAy94LHxtNcl',
    tiltClass: 'md:translate-y-12 md:rotate-3',
    bagUsed: 'Boutique Multi-Size Pack (230 GSM)',
    quoteCategory: 'Luxury Boutique & Retail Bags',
    finishNote: 'Satin Ribbon Ties + Interior Print',
    story:
      'Coordinated gift bags across three curated sizes for corporate gifting, seasonal hampers, and flagship retail launches.',
  },
];

export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: 'test-rahul',
    author: 'Rahul Sharma',
    quote:
      '"The print quality and paper strength of S.A. Enterprises\' kraft bags exceeded our expectations. Our takeaway orders look so much more professional now."',
    cardClass: 'bg-[#FFFFFF]',
    quoteTextClass: 'text-[#4A5951]',
  },
  {
    id: 'test-priya',
    author: 'Priya Nair',
    quote:
      '"Fast turnaround and crisp CMYK colors. Their custom bakery bags hold up wonderfully with warm pastries and have become a signature part of our brand."',
    cardClass: 'bg-[#D6E9F2]',
    quoteTextClass: 'text-[#1B2620]/85',
  },
  {
    id: 'test-vikram',
    author: 'Vikram Mehta',
    quote:
      '"We switched to their luxury gold-foil boutique bags last quarter. Customers constantly compliment the feel and finish—truly worth every rupee."',
    cardClass: 'bg-[#C2E7C9]',
    quoteTextClass: 'text-[#1B2620]/85',
  },
];

export const CLIENT_LOGO_ROWS: { direction: 'left' | 'right'; brands: string[] }[] = [
  {
    direction: 'left',
    brands: ['DAILY CRUMB', 'ATELIER NO. 5', 'ROAST & CO.', 'LE PETIT CHOU', 'VERDANT CAFE'],
  },
  {
    direction: 'right',
    brands: ['URBAN LOAF', 'VELVET & VINE', 'KRAFT HOUSE', 'BISTRO 24', 'MAISON FLORA'],
  },
  {
    direction: 'left',
    brands: ['GREENLEAF MARKET', 'GOLDLEAF BOUTIQUE', 'BREW SOCIETY', 'ARTISAN BAKE', 'MODA STUDIO'],
  },
  {
    direction: 'right',
    brands: ['CEDAR & SAGE', 'SUGAR & SPICE', 'NORDIC WEAR', 'PURE HARVEST', 'THE TEA ROOM'],
  },
];
