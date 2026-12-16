// Each mood points to genre IDs. Movie and TV genre lists are different,
// so each mood has one list for each. "|" means OR in TMDB.
export const MOODS = [
  {
    name: 'Happy',
    movie: '35|10749|14', // Comedy, Romance, Fantasy
    tv: '35|10765', // Comedy, Sci-Fi & Fantasy
  },
  {
    name: 'Excited',
    movie: '28|12|9648|14', // Action, Adventure, Mystery, Fantasy
    tv: '10759|9648|10764|10765', // Action & Adventure, Mystery, Reality, Sci-Fi & Fantasy
  },
  {
    name: 'Relaxed',
    movie: '16|18|35|10402|10749', // Animation, Drama, Comedy, Music, Romance
    tv: '16|18|35', // Animation, Drama, Comedy
  },
  {
    name: 'Sad',
    movie: '18|10752|10749', // Drama, War, Romance
    tv: '18|10768', // Drama, War & Politics
  },
  {
    name: 'Scared',
    movie: '80|27|53|10752', // Crime, Horror, Thriller, War
    tv: '80|10768|9648', // Crime, War & Politics, Mystery
  },
  {
    name: 'Curious',
    movie: '12|99|36|9648|878', // Adventure, Documentary, History, Mystery, Sci-Fi
    tv: '10759|99|9648|10765', // Action & Adventure, Documentary, Mystery, Sci-Fi & Fantasy
  },
]