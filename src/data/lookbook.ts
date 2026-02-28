export interface LookbookFrame {
  id: string;
  title: string;
  subtitle: string;
  order?: number;
  imageUrl?: string;
  gradient: string;
}

export const lookbookFrames: LookbookFrame[] = [
  {
    id: "lb-01",
    title: "Nocturne I",
    subtitle: "Silhouette / Precision / Silence",
    order: 1,
    gradient: "linear-gradient(135deg, #111 0%, #1f1f1f 50%, #2e2a24 100%)",
  },
  {
    id: "lb-02",
    title: "Nocturne II",
    subtitle: "Texture / Metal Accent / Control",
    order: 2,
    gradient: "linear-gradient(135deg, #1b1b1b 0%, #2b2b2b 40%, #c9a84c 100%)",
  },
  {
    id: "lb-03",
    title: "Nocturne III",
    subtitle: "Movement / Contrast / Balance",
    order: 3,
    gradient: "linear-gradient(135deg, #e8e0d5 0%, #b6ab9a 45%, #222 100%)",
  },
  {
    id: "lb-04",
    title: "Nocturne IV",
    subtitle: "Minimal Form / Strong Line",
    order: 4,
    gradient: "linear-gradient(135deg, #222 0%, #111 55%, #4e4330 100%)",
  },
  {
    id: "lb-05",
    title: "Nocturne V",
    subtitle: "Atmosphere / Shadow / Gold",
    order: 5,
    gradient: "linear-gradient(135deg, #1e1e1e 0%, #36312a 35%, #c9a84c 100%)",
  },
];
