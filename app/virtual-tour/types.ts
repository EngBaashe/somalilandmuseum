// app/virtual-tour/types.ts
export interface Room {
  id: string;
  name: string;
  description: string;
  longDescription: string;
  image: string;
  audioGuide?: string;
}

export interface Artifact {
  id: string;
  name: string;
  description: string;
  image: string;
  year: string;
}