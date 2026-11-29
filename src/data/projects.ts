// The projects shown in the home page's Projects section.
export interface Project {
  emoji: string;
  shortLabel: string;
  arch: string;
  demoHref: string;
  codeHref: string;
}

export const movie: Project = {
  emoji: '🎬',
  shortLabel: 'Movies',
  arch: 'Two-tower retrieval on MovieLens 32M with an LLM query front-end. Hit@10 21.7% over a 9.4k-movie catalog.',
  demoHref: 'https://movie-recommender-system-two-tower-model.streamlit.app/',
  codeHref: 'https://github.com/nickgreenquist/Movie-Recommender-System-PyTorch-TwoTower-Model',
};

export const book: Project = {
  emoji: '📚',
  shortLabel: 'Books',
  arch: 'Two-tower retrieval on Goodreads with popularity-corrected full softmax. Hit@10 16.0% over a 14.7k-book catalog.',
  demoHref: 'https://book-recommender-system-two-tower-model.streamlit.app/',
  codeHref: 'https://github.com/nickgreenquist/Book-Recommender-System-PyTorch-TwoTower-Model',
};

export const steam: Project = {
  emoji: '🎮',
  shortLabel: 'Steam Games',
  arch: 'Two-stage: two-tower retrieval, then a Wide & Deep ranker. +16% NDCG@10 over retrieval alone.',
  demoHref: 'https://game-recommender-system-two-tower-model.streamlit.app/',
  codeHref: 'https://github.com/nickgreenquist/Game-Recommender-System-PyTorch-TwoTower-Model',
};

export const amazon: Project = {
  emoji: '🕹️',
  shortLabel: 'Amazon Games',
  arch: 'SASRec rebuilt as a three-stage ablation. Sampled NDCG@10 0.519, within 3.2% of the published result.',
  demoHref: 'https://amazon-video-game-recommender-system-pytorch-transformer-model.streamlit.app/',
  codeHref: 'https://github.com/nickgreenquist/Amazon-Video-Game-Recommender-System-PyTorch-Transformer-Model',
};

// MissingNo.Zero has no live demo; its write-up is the blog post, resolved
// from this slug on the home page so the URL can't drift.
export const missingno = {
  shortLabel: 'MissingNo.Zero',
  arch: 'Self-play RL agent for Pokémon Showdown: #1 on the public random-battle ladder in six generations. No human data, about 3M parameters, about $2k of rented GPU.',
  postSlug: 'missingno-zero-self-play-pokemon-showdown',
  codeHref: 'https://github.com/nickgreenquist/missingno-zero',
};

// No demo or post: the card and the GitHub mark both open the repo.
export const deepRl = {
  shortLabel: 'deep-rl-from-scratch',
  arch: 'DQN, PPO and SAC written from scratch on one training and evaluation harness. Reproduces published MinAtar and MuJoCo baselines.',
  codeHref: 'https://github.com/nickgreenquist/deep-rl-from-scratch',
};
