export const DISEASE_INFO: Record<string, { label: string; color: string; description: string; treatment: string[] }> = {
  "leaf rust": {
    label: "Leaf Rust",
    color: "#D35400", // Rust Orange
    description: "A fungal disease causing small brown pustules on leaves. It reduces photosynthesis and can cause significant yield loss.",
    treatment: [
      "Apply fungicides like Triazoles or Strobilurins.",
      "Plant rust-resistant wheat varieties.",
      "Remove volunteer wheat plants during fallow periods."
    ]
  },
  "barley yellow dwarf": {
    label: "Barley Yellow Dwarf Virus (BYDV)",
    color: "#F1C40F", // Yellow
    description: "A viral disease transmitted by aphids. Leaves turn yellow or red, and plants may be stunted.",
    treatment: [
      "Control aphid vectors using insecticides.",
      "Avoid early planting to miss peak aphid migration.",
      "Use resistant wheat cultivars if available."
    ]
  },
  "pwdery mildew": {
    label: "Powdery Mildew",
    color: "#BDC3C7", // Gray/White
    description: "A fungal infection appearing as white, powdery spots on leaves and stems. Thrives in humid, cool conditions.",
    treatment: [
      "Use sulfur-based fungicides.",
      "Improve air circulation by avoiding dense planting.",
      "Apply nitrogen fertilizer carefully (excess promotes mildew)."
    ]
  },
  "stripe rust": {
    label: "Stripe Rust (Yellow Rust)",
    color: "#F39C12", // Bright Yellow
    description: "Appears as yellow stripes of pustules on leaves. It spreads rapidly in cool, wet weather.",
    treatment: [
      "Apply systemic fungicides promptly.",
      "Grow resistant varieties.",
      "Monitor fields early in the season."
    ]
  },
  // Rice Diseases
  "bacterial_leaf_blight": {
    label: "Bacterial Leaf Blight",
    color: "#E74C3C", // Red
    description: "A bacterial disease causing water-soaked streaks on leaf blades, which later turn yellow or white.",
    treatment: [
      "Use balanced fertilizers (avoid excess nitrogen).",
      "Ensure proper water management.",
      "Apply copper-based bactericides if severe."
    ]
  },
  "brown_spot": {
    label: "Brown Spot",
    color: "#8E44AD", // Purple
    description: "Fungal disease characterized by brown, oval-shaped spots on leaves. Often associated with poor soil nutrition.",
    treatment: [
      "Improve soil fertility with potassium and silicon.",
      "Treat seeds with fungicides before planting.",
      "Manage water levels effectively."
    ]
  },
  "leaf_blast": {
    label: "Leaf Blast",
    color: "#E67E22", // Orange
    description: "Results in diamond-shaped lesions with gray centers. It can be devastating if not controlled.",
    treatment: [
      "Use blast-resistant varieties.",
      "Apply Tricyclazole or similar fungicides.",
      "Avoid excessive nitrogen application."
    ]
  },
  "rice_blast": { 
     // Mapping 'rice_blast' to same info as 'leaf_blast' if model returns this
    label: "Rice Blast",
    color: "#E67E22",
    description: "A serious fungal disease causing lesions on leaves, nodes, and panicles.",
    treatment: [
      "Use resistant varieties.",
      "Apply appropriate fungicides at early stages.",
      "Destroy infected crop residue."
    ]
  }, 
  "healthy": {
    label: "Healthy Plant",
    color: "#27AE60", // Green
    description: "No significant diseases detected. The plant appears healthy.",
    treatment: [
      "No treatment needed.",
      "Maintain good agricultural practices.",
      "Continue regular monitoring."
    ]
  },
   "leaf_scald": {
    label: "Leaf Scald",
    color: "#F1C40F", // Yellow
    description: "Caused by fungus Microdochium oryzae. Features zonate lesions starting at leaf tips.",
    treatment: [
      "Use clean, disease-free seeds.",
      "Avoid high nitrogen rates.",
      "Remove weed hosts from field borders."
    ]
  },
  "narrow_brown_spot": {
    label: "Narrow Brown Spot",
    color: "#A04000", // Dark Brown
    description: "Causes short, linear brown/reddish-brown lesions on leaves. Often appears late in the season.",
    treatment: [
      "Plant resistant varieties.",
      "Apply fungicides (Propiconazole) at heading stage if necessary.",
      "Provide adequate potassium nutrition."
    ]
  },
  // Corn Diseases
  "common_rust": {
    label: "Common Rust",
    color: "#D35400", // Rust/Orange
    description: "Fungal disease causing small, powdery, cinnamon-brown pustules on both leaf surfaces. Thrives in cool, moist conditions.",
    treatment: [
      "Plant rust-resistant hybrids.",
      "Apply fungicides (strobilurins or triazoles) if early infection is severe.",
      "Early planting can sometimes avoid peak infection periods."
    ]
  },
  "gray_leaf_spot": {
    label: "Gray Leaf Spot",
    color: "#7F8C8D", // Gray
    description: "Rectangular, gray-to-tan lesions with parallel edges. A major yield-limiting disease in warm, humid regions.",
    treatment: [
      "Use resistant hybrids.",
      "Rotate crops (avoid corn-on-corn) to reduce residue inoculum.",
      "Fungicide application at tasseling (VT) to silking (R1) stages."
    ]
  },
  "blight": {
    label: "Northern Corn Leaf Blight",
    color: "#5D6D7E", // Slate/Blue-Gray
    description: "Large, cigar-shaped, gray-green to tan lesions. Can cause significant yield loss if it infects early.",
    treatment: [
      "Select resistant varieties.",
      "Manage crop residue (tillage or rotation).",
      "Fungicide sprays (e.g., azoxystrobin, propiconazole)."
    ]
  }
};

export const DEFAULT_INFO = {
  label: "Unknown Disease",
  color: "#9B59B6", // Purple
  description: "Disease detected but not recognized in our database.",
  treatment: ["Consult a local agronomist."]
};

export function getDiseaseInfo(className: string) {
  return DISEASE_INFO[className.toLowerCase()] || { ...DEFAULT_INFO, label: className };
}
