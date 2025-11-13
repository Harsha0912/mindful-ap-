export const mindfulnessQuotes = [
  {
    text: "The present moment is the only time over which we have dominion.",
    author: "Thích Nhất Hạnh"
  },
  {
    text: "Mindfulness is a way of befriending ourselves and our experience.",
    author: "Jon Kabat-Zinn"
  },
  {
    text: "In today's rush, we all think too much, seek too much, want too much and forget about the joy of just being.",
    author: "Eckhart Tolle"
  },
  {
    text: "The best way to capture moments is to pay attention. This is how we cultivate mindfulness.",
    author: "Jon Kabat-Zinn"
  },
  {
    text: "Breath is the bridge which connects life to consciousness, which unites your body to your thoughts.",
    author: "Thích Nhất Hạnh"
  },
  {
    text: "Mindfulness isn't difficult, we just need to remember to do it.",
    author: "Sharon Salzberg"
  },
  {
    text: "The little things? The little moments? They aren't little.",
    author: "Jon Kabat-Zinn"
  },
  {
    text: "Paradise is not a place; it's a state of consciousness.",
    author: "Sri Chinmoy"
  },
  {
    text: "Wherever you are, be there totally.",
    author: "Eckhart Tolle"
  },
  {
    text: "Mindfulness is the aware, balanced acceptance of the present experience.",
    author: "Sylvia Boorstein"
  },
  {
    text: "In the midst of movement and chaos, keep stillness inside of you.",
    author: "Deepak Chopra"
  },
  {
    text: "The most precious gift we can offer others is our presence.",
    author: "Thích Nhất Hạnh"
  },
  {
    text: "Peace comes from within. Do not seek it without.",
    author: "Buddha"
  },
  {
    text: "Feelings come and go like clouds in a windy sky. Conscious breathing is my anchor.",
    author: "Thích Nhất Hạnh"
  },
  {
    text: "Be happy in the moment, that's enough. Each moment is all we need, not more.",
    author: "Mother Teresa"
  }
];

export const getRandomQuote = () => {
  return mindfulnessQuotes[Math.floor(Math.random() * mindfulnessQuotes.length)];
};

export const getDailyQuote = () => {
  const today = new Date().toDateString();
  const hash = today.split('').reduce((acc, char) => acc + char.charCodeAt(0), 0);
  return mindfulnessQuotes[hash % mindfulnessQuotes.length];
};
