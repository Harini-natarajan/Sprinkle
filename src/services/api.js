export const categories = [
  {
    title: "Trending Now",
    slug: "trending",
    items: [
      {
        id: 1,
        title: "Stranger Things",
        description: "When a young boy vanishes, a small town uncovers a mystery involving secret experiments, terrifying supernatural forces, and one strange little girl.",
        backdrop_path: "https://image.tmdb.org/t/p/original/56v2KjBlU4XaOv9rVYkJu64HIIV.jpg",
        poster_path: "https://image.tmdb.org/t/p/w500/49WJfeN0moxb9IPfGn8AIqMGskD.jpg",
        genre: ["Sci-Fi", "Drama"],
        video: "b9EkMc79ZSU" 
      },
      {
        id: 2,
        title: "The Witcher",
        description: "Geralt of Rivia, a mutated monster-hunter for hire, journeys toward his destiny in a turbulent world where people often prove more wicked than beasts.",
        backdrop_path: "https://image.tmdb.org/t/p/original/jBJWaqoSCiARWtfV0GlqHrcdidd.jpg",
        poster_path: "https://image.tmdb.org/t/p/w500/7vjaCd43Cn60831h94i2u8eTXth.jpg",
        genre: ["Fantasy", "Action"],
        video: "ndl1W4ltcmg"
      },
      {
        id: 3,
        title: "Money Heist",
        description: "An unusual group of robbers attempt to carry out the most perfect robbery in Spanish history - stealing 2.4 billion euros from the Royal Mint of Spain.",
        backdrop_path: "https://image.tmdb.org/t/p/original/gFQ9Yp78Tk0i46O6B5F4K1R4h6.jpg",
        poster_path: "https://image.tmdb.org/t/p/w500/reEMJA1uzscCbkpeRJeTT2bjqUp.jpg",
        genre: ["Crime", "Thriller"],
        video: "_InqQJRqGW4"
      },
      {
        id: 4,
        title: "Wednesday",
        description: "Wednesday Addams is expelled from her school and sent to Nevermore Academy, a boarding school for outcasts.",
        backdrop_path: "https://image.tmdb.org/t/p/original/iHSwvRVsRyxpX7g7UbOg63uxi8y.jpg",
        poster_path: "https://image.tmdb.org/t/p/w500/9PFonBhy4cQy7Jz20NpMygczOk.jpg",
        genre: ["Fantasy", "Comedy"],
        video: "Q73UhUTs6y0"
      },
      {
        id: 5,
        title: "The Crown",
        description: "Follows the political rivalries and romance of Queen Elizabeth II's reign and the events that shaped the second half of the twentieth century.",
        backdrop_path: "https://image.tmdb.org/t/p/original/1j17u3hBvXz2lZX1X9Z1X9Z1X9Z.jpg", // Broken link intentionally replaced in real implementation usually, but keeping placeholders
        backdrop_path: "https://image.tmdb.org/t/p/original/rI876V9jo8LpxcH1N9dZ1X9Z1X9.jpg", // Placeholder
        poster_path: "https://image.tmdb.org/t/p/w500/rI876V9jo8LpxcH1N9dZ1X9Z1X9.jpg",
        genre: ["Drama", "History"],
        video: "JWtnJjn6ng0"
      }
    ]
  },
  {
    title: "Top Rated",
    slug: "top-rated",
    items: [
      {
        id: 6,
        title: "Breaking Bad",
        description: "A high school chemistry teacher diagnosed with inoperable lung cancer turns to manufacturing and selling methamphetamine in order to secure his family's future.",
        backdrop_path: "https://image.tmdb.org/t/p/original/tsRy63Mu5cu8etL1X7Z1X9Z1X9Z.jpg", // Placeholder
        poster_path: "https://image.tmdb.org/t/p/w500/ggFHVNu6YYI5L9pCfOacjizRGt.jpg",
        genre: ["Crime", "Drama"],
        video: "HhesaQXLuRY"
      },
      {
         id: 7,
         title: "Inception",
         description: "A thief who steals corporate secrets through the use of dream-sharing technology is given the inverse task of planting an idea into the mind of a C.E.O.",
         backdrop_path: "https://image.tmdb.org/t/p/original/s3TBrRGB1iav7gFOCNx3H31MoES.jpg",
         poster_path: "https://image.tmdb.org/t/p/w500/9gk7admal4zlE0kQgiK94.jpg",
         genre: ["Sci-Fi", "Action"],
         video: "YoHD9XEInc0"
      },
      {
        id: 8,
        title: "Parasite",
        description: "Greed and class discrimination threaten the newly formed symbiotic relationship between the wealthy Park family and the destitute Kim clan.",
        backdrop_path: "https://image.tmdb.org/t/p/original/hiKmpZMGZsrkA3cdce8a7DwyUZ2.jpg",
        poster_path: "https://image.tmdb.org/t/p/w500/7IiTTgloJzvGI1TAYymC833vQu.jpg",
        genre: ["Thriller", "Drama"],
        video: "5xH0HfJHsaY"
      }
    ]
  },
  {
    title: "Action Movies",
    slug: "action",
    items: [
       {
        id: 9,
        title: "Avengers: Endgame",
        description: "After the devastating events of Infinity War, the universe is in ruins. With the help of remaining allies, the Avengers assemble once more in order to reverse Thanos' actions and restore balance to the universe.",
        backdrop_path: "https://image.tmdb.org/t/p/original/7RyHsO4yDXtBv1zUU3mTpHeQ0d5.jpg",
        poster_path: "https://image.tmdb.org/t/p/w500/or06FN3Dka5tukK1e9sl16pB3iy.jpg",
        genre: ["Action", "Sci-Fi"],
        video: "TcMBFSGVi1c"
      },
      {
        id: 10,
        title: "John Wick: Chapter 4",
        description: "With the price on his head ever increasing, John Wick uncovers a path to defeating The High Table.",
        backdrop_path: "https://image.tmdb.org/t/p/original/h8gHn0OzRogZlqZ1X9Z1X9Z1X9Z.jpg",
        poster_path: "https://image.tmdb.org/t/p/w500/vZloFAK7NmvMGKE7VkF5UPurDq.jpg",
        genre: ["Action", "Thriller"],
        video: "qEVUtrk8_B4"
      }
    ]
  }
];

export const getRandomBanner = () => {
  const allMovies = categories.flatMap(cat => cat.items);
  const randomIndex = Math.floor(Math.random() * allMovies.length);
  return allMovies[randomIndex];
};

export const getCategory = (slug) => {
  return categories.find(cat => cat.slug === slug);
};
