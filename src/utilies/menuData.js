const genders = ["Men", "Women", "Kids & Teen"];
const brands = ["Specsmakers", "Happster", "Peepstar", "Streak"];

export const menuList = [
  {
    title: "EYEGLASSES",
    sections: [
      { heading: "Eyeglass", items: genders },
      {
        heading: "Shop by Lens Type",
        items: ["Single Vision", "Progressive", "Bi-Focal", "Reading Glasses", "Computer Glasses"],
      },
      {
        heading: "Shop by Shape",
        items: ["Rectangle", "Geometric", "Square", "Cat-Eye", "Round", "Pilot", "Oval"],
      },
      {
        heading: "Shop by Frame Type",
        items: ["Rimless", "Half Rim", "Full Rim", "Flip-up", "Clipon", "Titanium"],
      },
      { heading: "Shop by Brand", items: brands },
    ],
  },
  {
    title: "SUNGLASSES",
    sections: [
      { heading: "Sunglasses", items: genders },
      {
        heading: "Shop by Lens Type",
        items: ["Sunglasses", "Power Sunglasses", "Tinted", "Polarized"],
      },
      {
        heading: "Shop by Shape",
        items: ["Round", "Square", "Rectangle", "Cat-Eye", "Geometric", "Pilot"],
      },
      { heading: "Shop by Brand", items: brands },
    ],
  },
  {
    title: "CONTACT LENSES",
    sections: [
      { heading: "Shop by Usage", items: ["Daily", "Bi-Weekly", "Monthly", "Yearly"] },
      {
        heading: "Shop by Lens Type",
        items: ["Clear Spherical", "Clear Toric", "Clear Multifocal", "Color Spherical", "Color Zero Power"],
      },
      { heading: "Lens Solutions", items: ["Airvue", "Bausch & Lomb"] },
      { heading: "Shop by Brand", items: ["Airvue", "Acuvue", "Seed", "Bausch & Lomb"] },
    ],
  },
  {
    title: "ACCESSORIES",
    sections: [
      {
        items: [
          "Lens Solution",
          "Lens Cleaner",
          "Bag",
          "Night Drive Glasses",
          "Sleep Glasses",
          "Swimming Goggles",
          "Computer Glasses",
          "Reading Glasses",
        ],
      },
    ],
  },
];