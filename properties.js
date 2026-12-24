/* YG PROPERTIES LISTINGS
   Edit a home here, save the file, then refresh the website.

   To add a home: copy one block from { to }, paste it below the last one, and change the details.
   Keep the comma after each } and keep text inside "quotes".

   id           any number that no other home uses (never change it afterwards)
   category     Single Family, Multi Family, Farmhouse, Flats and Apartments, Bungalows and Villas,
                Penthouses, Residential Plots, Commercial Properties, Offices and Shops
   status       Available, Completed, Ready to Move, Under Construction, Upcoming, Booked, Sold, Rented
   location     "City, State, Country"; published properties appear in the properties section
   price        in US dollars, or 0 to leave it blank
   area         in square feet, or 0 to show "Size TBA"
   photos       files from the images folder, for example ["images/4-hemlock-dr.jpg"]
                [] shows "No photo yet"
   featured     true puts it under "Featured properties" on the home page
   published    add  published: false  to hide a home

   If you also upload a content.json from the admin page, new visitors see the listings in
   that file instead of these. */
const LISTINGS = [
  {
    id: 1001,
    title: "10 Remington Drive",
    category: "Bungalows and Villas",
    status: "Upcoming",
    location: "Edison, New Jersey, USA",
    price: 0,
    area: 4435,
    bedrooms: 5,
    featured: true,
    photos: ["images/10-remington-drive.jpg"],
    description: "A proposed five-bedroom home with a guest suite, two-story family room, island kitchen, study, dining room and mudroom on the first floor, four bedrooms and two balconies upstairs, and an open basement.",
    amenities: ["5 bedrooms", "6 full + 1 half baths", "2-car garage", "Two-story family room", "Island kitchen and pantry", "Study", "Guest suite", "Balconies"]
  },
  {
    id: 2001,
    title: "122 Randolph Pl NW",
    category: "Multi Family",
    status: "Completed",
    location: "Washington, DC 20001, USA",
    price: 0,
    area: 2312,
    bedrooms: 5,
    facing: "Not listed",
    possession: "Completed",
    photos: ["https://photos.zillowstatic.com/fp/924a253418f56cec9e3e3c8efffcd0de-cc_ft_960.webp"],
    description: "A completed two-unit rowhouse in the Bloomingdale neighborhood of Washington, DC, with a two-bedroom unit and a three-bedroom unit.",
    amenities: ["Two units", "2-bedroom unit, 796 sq ft", "3-bedroom unit, 1,650 sq ft", "Bloomingdale neighborhood"],
    nearby: ["Langley Elementary 0.4 mi", "McKinley Middle 0.5 mi", "Dunbar High 0.4 mi"]
  },
  {
    id: 2002,
    title: "4 Hemlock Dr",
    category: "Single Family",
    status: "Completed",
    location: "Edison, NJ 08820, USA",
    price: 0,
    area: 4233,
    bedrooms: 6,
    facing: "Not listed",
    possession: "Completed",
    photos: [],
    description: "A completed six-bedroom single-family home in Edison, New Jersey, built in 2025 on a 0.48-acre lot.",
    amenities: ["6 bedrooms", "Built in 2025", "0.48-acre lot"],
    nearby: ["Edison, NJ"]
  },
  {
    id: 2003,
    title: "19 Library Pl",
    category: "Single Family",
    status: "Upcoming",
    location: "Edison, NJ 08820, USA",
    price: 0,
    area: 0,
    bedrooms: 0,
    facing: "Not listed",
    possession: "TBA",
    photos: [],
    description: "An upcoming home at 19 Library Pl in Edison, New Jersey. Details will be shared soon.",
    amenities: ["Details coming soon"],
    nearby: ["Edison, NJ"]
  },
  {
    id: 2004,
    title: "72 Stephenville Pkwy",
    category: "Single Family",
    status: "Upcoming",
    location: "Edison, NJ 08820, USA",
    price: 0,
    area: 0,
    bedrooms: 0,
    facing: "Not listed",
    possession: "TBA",
    photos: [],
    description: "An upcoming home at 72 Stephenville Pkwy in Edison, New Jersey. Details will be shared soon.",
    amenities: ["Details coming soon"],
    nearby: ["Edison, NJ"]
  }
];
