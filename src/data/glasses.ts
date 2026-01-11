// src/data/glasses.ts

export interface Glasses {
  id: string;
  name: string;
  price: string;          
  imageUrl: string;
  shape: string;          
  color: string;          
  description?: string;
}

export const glassesData: Glasses[] = [
  // Black Square (3 variations)
  {
    id: "black-square-01",
    name: "Matte Black Square Glasses",
    price: "₦28,000",
    imageUrl: "https://github.com/Gee051/Lens-GoImages/blob/main/ace2-black-rim.png?raw=true",
    shape: "Square",
    color: "Black",
    description: "Bold matte black square frame,acetate,sharp with rim for both men and women.",
  },
  {
    id: "black-square-02",
    name: "Dope Black Square Glasses",
    price: "₦32,000",
    imageUrl: "https://github.com/Gee051/Lens-GoImages/blob/main/glass.png?raw=true",
    shape: "Square",
    color: "Black",
    description: "Bold classic black square frame timeless and sharp with rim for both men and women.",
  },
  {
    id: "black-square-03",
    name: "Modern Black Square Glasses",
    price: "₦30,000",
    imageUrl: "https://github.com/Gee051/Lens-GoImages/blob/main/ace4-blacksrr.png?raw=true",
    shape: "Square",
    color: "Black",
    description: "Bold matte black square frame timeless and sharp, semi rim for both men and women."
  },

  // Black Rectangle (3 variations)
  {
    id: "black-rectangle-01",
    name: "Sleek Black Rectangle Glasses",
    price: "₦29,500",
    imageUrl: "https://github.com/Gee051/Lens-GoImages/blob/main/ace6-blackriml.png?raw=true",
    shape: "Rectangle",
    color: "Black",
    description: "Bold matte black square rimless, for both men and women."
  },
  {
    id: "black-rectangle-02",
    name: "Executive Black Rectangle Glasses",
    price: "₦35,000",
    imageUrl: "https://github.com/Gee051/Lens-GoImages/blob/main/ace5-blackriml.png?raw=true",
    shape: "Rectangle",
    color: "Black",
    description: "Bold matte black sharp glasses, rimless for both men and women."
  },
    {
    id: "black-square-04",
    name: "Classic Black Square Glasses",
    price: "₦32,000",
    imageUrl: "https://github.com/Gee051/Lens-GoImages/blob/main/ace1-black-rim.png?raw=true",
    shape: "Square",
    color: "Black",
    description: "Bold matte black square frame timeless and sharp with rim for both men and women.",
  },

  // Black Round (1 variation – keeping total 9)
  {
    id: "black-round-01",
    name: "Retro Black Round Glasses",
    price: "₦27,000",
    imageUrl: "https://github.com/Gee051/Lens-GoImages/blob/main/ace-black7-riml.png?raw=true",
    shape: "Round",
    color: "Black",
    description: "Bold matte black round glasses, rimless for both men and women."
  },

  // Brown/Tortoise Square (1)
  {
    id: "brown-rectangle-01",
    name: "Tortoise Square Classic Glasses",
    price: "₦33,000",
    imageUrl: "https://github.com/Gee051/Lens-GoImages/blob/main/ace1-brown-riml.png?raw=true",
    shape: "Rectangle",
    color: "Brown",
    description: "Brown rectangle glasses, rimless for both men and women."
  },

  // Brown/Tortoise Rectangle (2)
  {
    id: "brown-square-01",
    name: "Warm Tortoise Rectangle Glasses",
    price: "₦31,000",
    imageUrl: "https://github.com/Gee051/Lens-GoImages/blob/main/ace2-brown-rim.png?raw=true",
    shape: "Square",
    color: "Brown",
    description: "Brown glasses,  with rim for both men and women."
  },
  {
    id: "brown-round-01",
    name: "Elegant Tortoise Round Glasses",
    price: "₦29,000",
    imageUrl: "https://github.com/Gee051/Lens-GoImages/blob/main/ace3-brown-rim.png?raw=true",
    shape: "Round",
    color: "Brown",
    description: "Brown round glasses,  with rim for both men and women."
  },

  {
    id: "brown-round-02",
    name: "Vintage Brown Rectangle",
    price: "₦34,000",
    imageUrl: "https://github.com/Gee051/Lens-GoImages/blob/main/ace4-brownriml.png?raw=true",
    shape: "Rectangle",
    color: "Brown",
    description: "Bold brown rectangle glasses, rimless for both men and women."
  },


];