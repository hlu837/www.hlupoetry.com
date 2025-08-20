import { Card, CardContent } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";

const poems = [
  {
    id: "the-morning-breeze",
    title: "The Morning Breeze",
    content: `The morning breeze whispers secrets through the leaves,
Carrying dreams from distant shores to awakening hearts.
Each gentle touch upon my face
Speaks of journeys yet to come,
Of paths untrodden, stories untold.

In this sacred hour before the world awakens,
I stand witness to nature's quiet conversation—
The rustling dialogue between earth and sky,
Where every breath holds promise,
And every moment brims with possibility.

The breeze knows no boundaries,
Dancing freely through open windows,
Bringing with it the scent of rain-kissed earth
And the memory of yesterday's sun.
It carries away my worries like fallen petals,
Scattering them to the four winds.`,
    date: "March 15, 2024"
  },
  {
    id: "shadows-and-sunlight",
    title: "Shadows and Sunlight", 
    content: `Between shadows and sunlight, life dances in eternal rhythm,
Painting stories on the canvas of time with bold strokes and gentle whispers.
Here, in this liminal space,
Where darkness meets illumination,
Beauty finds its truest expression.

The shadow does not fear the light,
Nor does the light reject the shadow—
They are partners in this cosmic ballet,
Creating depth where flatness once lived,
Giving meaning to the spaces in between.

I have learned to love both equally:
The shadow that grants me rest,
The sunlight that shows me the way.
For in their endless dance,
I see the whole of existence—
Complex, beautiful, and ever-changing.

Each day brings new choreography,
New patterns of light and dark
Across the stage of my being.
And I, humble audience and participant both,
Marvel at the performance.`,
    date: "February 28, 2024"
  },
  {
    id: "whispers-of-the-night",
    title: "Whispers of the Night",
    content: `In the stillness of the night, when the world holds its breath,
Whispers of ancient wisdom float on currents of cool air.
The darkness becomes a confidant,
Keeper of secrets too tender for daylight,
Guardian of dreams too fragile for the harsh noon sun.

Stars punctuate the silence like scattered thoughts,
Each one a distant lighthouse
Guiding lost souls through the sea of night.
The moon, patient and knowing,
Watches over our slumbering earth
With the devotion of an eternal mother.

In these quiet hours,
When the noise of day has faded,
I hear the truest voices:
The whisper of my own heart,
The gentle murmur of possibility,
The soft call of tomorrow
Beckoning from beyond the horizon.

Night is not the absence of light—
It is light transformed,
Softened and made sacred,
A velvet backdrop
Against which dreams shine
Like precious jewels.`,
    date: "January 10, 2024"
  }
];

const Poems = () => {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-8 sm:py-12">
      <div className="text-center mb-8 sm:mb-12">
        <h2 className="text-2xl sm:text-4xl font-light text-foreground mb-4 tracking-wide">
          Poetry Collection
        </h2>
        <p className="quote-text text-base sm:text-lg max-w-2xl mx-auto px-4">
          A collection of verses exploring the beauty found in everyday moments and the profound connections between human experience and the natural world.
        </p>
      </div>

      <div className="space-y-8 sm:space-y-12">
        {poems.map((poem, index) => (
          <article 
            key={poem.id}
            id={poem.id}
            className="scroll-mt-24"
          >
            <Card 
              className="overflow-hidden border-border/50 hover:border-primary/30 transition-all duration-500"
              style={{ boxShadow: 'var(--shadow-elegant)' }}
            >
              <CardContent className="p-0">
                <div className="bg-poetry-background/30 px-4 sm:px-6 lg:px-8 py-4 sm:py-6 border-b border-border/30">
                  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 sm:gap-4">
                    <h3 className="poetry-title text-xl sm:text-2xl lg:text-3xl text-foreground">
                      {poem.title}
                    </h3>
                    <time className="text-muted-foreground text-xs sm:text-sm font-medium">
                      {poem.date}
                    </time>
                  </div>
                </div>
                
                <div className="px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
                  <div 
                    className="poetry-text text-sm sm:text-base lg:text-lg text-foreground whitespace-pre-line"
                    style={{ lineHeight: '1.8' }}
                  >
                    {poem.content}
                  </div>
                </div>
              </CardContent>
            </Card>
            
            {index < poems.length - 1 && (
              <div className="flex justify-center my-8 sm:my-12">
                <Separator className="w-16 sm:w-24 bg-primary/20" />
              </div>
            )}
          </article>
        ))}
      </div>

      <div className="mt-12 sm:mt-16 text-center">
        <div className="bg-poetry-background/50 backdrop-blur-sm rounded-xl sm:rounded-2xl p-6 sm:p-8 border border-border/30 mx-2 sm:mx-0">
          <p className="quote-text text-sm sm:text-base text-muted-foreground px-2">
            "Poetry is the spontaneous overflow of powerful feelings: it takes its origin from emotion recollected in tranquility."
          </p>
          <p className="text-xs sm:text-sm text-muted-foreground/70 mt-2">— William Wordsworth</p>
        </div>
      </div>
    </div>
  );
};

export default Poems;