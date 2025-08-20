import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

const featuredPoems = [
  {
    id: "the-morning-breeze",
    title: "The Morning Breeze",
    excerpt: "The morning breeze whispers secrets through the leaves, carrying dreams from distant shores to awakening hearts..."
  },
  {
    id: "shadows-and-sunlight", 
    title: "Shadows and Sunlight",
    excerpt: "Between shadows and sunlight, life dances in eternal rhythm, painting stories on the canvas of time..."
  },
  {
    id: "whispers-of-the-night",
    title: "Whispers of the Night",
    excerpt: "In the stillness of the night, when the world holds its breath, whispers of ancient wisdom float..."
  }
];

const poemColumns = [
  [
    "Lost chance",
    "Sarah's laugh", 
    "My door",
    "Fate",
    "What if",
    "It's not about you",
    "children",
    "Judas's mindset",
    "illusion",
    "figure it out"
  ],
  [
    "say it out",
    "As david said",
    "Oh God", 
    "what matters",
    "For what do you know me",
    "Transgression",
    "But we",
    "insanity",
    "do something",
    "New tomorrow"
  ]
];

const favoritePoem = `"play with fire"... "Don't play with fire"
Either you will burn or end up frozen.
what is the point of fire if we ain't play with it.
"Just keep it balanced".
As simple as life is that's the best advice.
The commandment:
An eye for an eye
Word for word
But what do we do with the blind?
How are we suppose to kill the dead!`;

const Home = () => {
  return (
    <div className="px-4 sm:px-6 py-6 sm:py-10">
      {/* Profile + Welcome Section */}
      <section className="flex flex-col lg:flex-row gap-6 sm:gap-10 mb-8 sm:mb-10 items-center lg:items-start">
        {/* Profile Image */}
        <div 
          className="w-fit rounded-full p-4 sm:p-6 lg:p-10 border-4 border-white shadow-lg mx-auto lg:mx-0"
          style={{ background: 'var(--gradient-profile)' }}
        >
          <div className="w-48 h-48 sm:w-64 sm:h-64 lg:w-80 lg:h-80 rounded-full bg-gray-300 shadow-lg bg-cover bg-center" 
               style={{ backgroundImage: "url('/lovable-uploads/6381ffaa-0a7c-4c01-a3ae-4d5b58a19297.png')" }}>
          </div>
        </div>

        {/* Welcome Box */}
        <div 
          className="flex-1 max-w-[500px] p-4 sm:p-5 rounded-lg shadow-lg border border-[hsl(213_73%_73%)] mx-auto lg:mx-0"
          style={{ background: 'var(--gradient-welcome)' }}
        >
          <p className="text-lg sm:text-2xl md:text-[40px] leading-tight text-foreground text-center lg:text-left" style={{ fontFamily: 'Just Me Again Down Here, cursive' }}>
            Welcome to my corner of the internet!<br/>
            I won't waste your time with long greetings,<br/>
            i hope you find it interesting. Feel free to<br/>
            help yourself! since my world revolves around<br/>
            GOD, I don't mind if you leave if you don't<br/>
            find it engaging. Let's dive in!
          </p>
        </div>
      </section>

      {/* Navigation */}
      <nav className="flex flex-col sm:flex-row justify-center gap-3 sm:gap-5 mb-8 sm:mb-10 text-xl sm:text-2xl md:text-[32px] font-semibold">
        <Link to="/" className="text-foreground hover:text-primary transition-colors text-center">Home</Link>
        <Link to="/poems" className="text-foreground hover:text-primary transition-colors text-center">Poems</Link>
        <Link to="/contact" className="text-foreground hover:text-primary transition-colors text-center">Contact me</Link>
      </nav>

      {/* Poem Lists */}
      <section className="flex flex-col lg:flex-row gap-6 sm:gap-8 lg:gap-10">
        {/* Two Poem Columns */}
        {poemColumns.map((poems, columnIndex) => (
          <div key={columnIndex} className="flex-1">
            <div className="bg-secondary rounded-[25px] sm:rounded-[50px] shadow-lg text-lg sm:text-2xl md:text-[32px] font-semibold leading-tight p-4 sm:p-5 text-center mb-4 sm:mb-5">
              Chose what you think you'll Love
            </div>
            <div className="text-lg sm:text-2xl md:text-[32px] font-semibold leading-relaxed">
              {poems.map((poem, index) => (
                <div key={index} className="mb-2">
                  <Link 
                    to={`/poems#${poem.toLowerCase().replace(/[^a-z0-9]/g, '-')}`}
                    className="text-foreground hover:text-primary transition-colors block py-1"
                  >
                    {poem}
                  </Link>
                </div>
              ))}
            </div>
          </div>
        ))}

        {/* Favorite Poem */}
        <div className="flex-1 lg:ml-36 mt-6 lg:mt-0">
          <div className="text-lg sm:text-2xl md:text-[32px] font-semibold mb-4 sm:mb-5 text-center lg:text-left">
            This is my favorite one
          </div>
          <div className="bg-secondary text-base sm:text-lg md:text-2xl lg:text-[32px] font-semibold leading-tight p-4 sm:p-5 whitespace-pre-line">
            {favoritePoem}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;