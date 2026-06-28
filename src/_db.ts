const games = [
  {id: '1', title: 'Zelda, Tears of the Kingdom', platform: ['Switch']},
  {id: '2', title: 'Final Fantasy 7 Remake', platform: ['PS5', 'Xbox']},
  {id: '3', title: 'Elden Ring', platform: ['PS5', 'Xbox', 'PC']},
  {id: '4', title: 'Mario Kart', platform: ['Switch']},
  {id: '5', title: 'Pokemon Scarlet', platform: ['PS5', 'Xbox', 'PC']},
]

const authors = [
  {id: '1', name: 'mario', verified: true},
  {id: '2', name: 'yoshi', verified: false},
  {id: '3', name: 'peach', verified: true},
]

const reviews = [
  {id: '1', rating: 9, content: 'excellent 9', author_id: '1', game_id: '2'},
  {id: '2', rating: 10, content: 'perfect 10', author_id: '2', game_id: '1'},
  {id: '3', rating: 7, content: 'super good 7', author_id: '3', game_id: '3'},
  {id: '4', rating: 5, content: 'just so so 5', author_id: '2', game_id: '4'},
  {id: '5', rating: 8, content: 'amazing 8', author_id: '2', game_id: '5'},
  {id: '6', rating: 7, content: 'super good 7', author_id: '1', game_id: '2'},
  {id: '7', rating: 10, content: 'perfect 10', author_id: '3', game_id: '1'},
]

export default { games, authors, reviews }
