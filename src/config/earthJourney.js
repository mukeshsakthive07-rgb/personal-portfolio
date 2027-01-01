export const earthJourneyConfig = {
  name: "MUKESH Earth Journey",
  type: "continuous-cinematic-realistic",
  uiTheme: {
    background: "#09090B",
    cardBackground: "rgba(9, 9, 11, 0.72)",
    primary: "#8B5CF6",
    secondary: "#A78BFA",
    accent: "#C4B5FD",
    border: "rgba(255, 255, 255, 0.1)"
  },
  scroll: {
    mode: "content-synchronized",
    lerpFactor: 0.08,
    reverseOnScrollUp: true
  },
  performance: {
    limitPixelRatio: 1.5,
    reducedMotionSupport: true
  },
  layers: [
    {
      id: "space",
      sectionId: "home-hero",
      label: "Orbit",
      altitude: "400 KM",
      environmentName: "Deep Space & Moon",
      parallax: 0.25,
      skyTop: [3, 5, 10],
      skyBottom: [9, 16, 31],
      effects: ["milky-way", "stars", "cratered-moon", "earth-blue-limb"]
    },
    {
      id: "birds-butterfly",
      sectionId: "introduction",
      label: "Stratosphere",
      altitude: "80 KM",
      environmentName: "Twilight & Migration",
      parallax: 0.45,
      skyTop: [11, 20, 40],
      skyBottom: [35, 52, 82],
      effects: ["free-flight", "flock-gathering", "iridescent-butterfly"]
    },
    {
      id: "clouds",
      sectionId: "technology",
      label: "Troposphere",
      altitude: "12 KM",
      environmentName: "Cumulus & Sunlight",
      parallax: 0.6,
      skyTop: [28, 48, 78],
      skyBottom: [68, 92, 120],
      effects: ["cumulus-clouds", "crepuscular-rays"]
    },
    {
      id: "mountains",
      sectionId: "projects",
      label: "Alpine Peaks",
      altitude: "4.0 KM",
      environmentName: "Snow-Dusted Ridges",
      parallax: 0.85,
      skyTop: [22, 36, 56],
      skyBottom: [42, 58, 74],
      effects: ["alpine-ridges", "snow-crests", "mountain-mist"]
    },
    {
      id: "water-terrain",
      sectionId: "journey",
      label: "Valleys",
      altitude: "1.2 KM",
      environmentName: "Waterfalls & Mist",
      parallax: 1.0,
      skyTop: [16, 30, 36],
      skyBottom: [24, 48, 44],
      effects: ["mossy-cliffs", "silver-waterfall"]
    },
    {
      id: "earth-ground",
      sectionId: "vision",
      label: "Forest",
      altitude: "120 M",
      environmentName: "Evergreen Canopy",
      parallax: 1.1,
      skyTop: [10, 22, 18],
      skyBottom: [14, 30, 22],
      effects: ["evergreen-pines", "forest-depth"]
    },
    {
      id: "foreground",
      sectionId: "final-cta",
      label: "Ground",
      altitude: "0 M",
      environmentName: "Flora & Fireflies",
      parallax: 1.15,
      skyTop: [7, 14, 12],
      skyBottom: [9, 18, 14],
      effects: ["golden-fireflies", "ground-flora"]
    }
  ]
};
