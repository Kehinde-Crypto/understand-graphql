const games = [
  { id: "1", title: "Elden Ring", platform: "PS5" },
  { id: "2", title: "God of War Ragnarok", platform: "PS5" },
  { id: "3", title: "Cyberpunk 2077", platform: "PC" },
  { id: "4", title: "Zelda: Breath of the Wild", platform: "Nintendo Switch" },
  { id: "5", title: "FIFA 24", platform: "Xbox Series X" },
];

const authors = [
  { id: "1", name: "Kehinde", verified: true },
  { id: "2", name: "Ada", verified: false },
  { id: "3", name: "Tunde", verified: true },
];

const reviews = [
  { id: "1", rating: 5, content: "Masterpiece!", author_id: "1", game_id: "1" },
  { id: "2", rating: 4, content: "Great combat system", author_id: "2", game_id: "1" },
  { id: "3", rating: 5, content: "Amazing story", author_id: "1", game_id: "2" },
  { id: "4", rating: 3, content: "Buggy but fun", author_id: "3", game_id: "3" },
  { id: "5", rating: 4, content: "Open world is beautiful", author_id: "2", game_id: "4" },
  { id: "6", rating: 2, content: "Not realistic enough", author_id: "3", game_id: "5" },
  { id: "7", rating: 5, content: "Best RPG ever", author_id: "1", game_id: "1" },
];

export default {games , authors, reviews}