const games = [
  { title: 'Minecraft', price: 1500, rating: 9 },
  { title: 'Terraria', price: 400, rating: 8 },
  { title: 'Among Us', price: 300, rating: 7 },
  { title: 'Super Game', price: 2500, rating: 10 },
  { title: 'Скучная игра', price: 100, rating: 3 },
  { title: 'Portal', price: 600, rating: 9 }
];

function buyGames(games, budget) {
  let available = games.filter(game => game.rating >= 7);

  available.sort((a, b) => b.rating - a.rating);

  let bought = [];
  let spent = 0;
  let left = budget;

  for (let game of available) {
    if (game.price <= left) {
      bought.push(game.title);
      spent += game.price;
      left -= game.price;
    }
  }

  return {
    bought: bought,
    spent: spent,
    left: left
  };
}

console.log(buyGames(games, 3000));
console.log(buyGames(games, 100));
console.log(buyGames(games, 5000));