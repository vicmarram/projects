"use client";

import { useReveal } from "@/hooks/useReveal";

export function About() {
  const [ref, shown] = useReveal<HTMLDivElement>();

  return (
    <section className="about" id="about">
      <h2>
        A little <em>about me</em>
      </h2>
      <div ref={ref} className={`about-text${shown ? " in" : ""}`}>
        <p>
          A few years ago I was a fashion designer in Madrid, going from home to work and from work to home, feeling
          stifled by a grey routine. Then the pandemic hit and I changed course: I did a UX/UI bootcamp, adopted my dog
          Margarita and went freelance. That freedom took me back to the village I grew up in Andalusia, to daily walks
          through olive groves and sunflower fields, a garden with a vegetable patch and my family close by after years
          of travelling the world.
        </p>
        <p>
          Today I&apos;m a UX and product designer who loves complex products and getting to the bottom of them: how they
          work, their technical limits and possibilities, the business rules, the features on the wish list and, above
          all, the people who&apos;ll use them. I work hand in hand with developers and stay approachable for the whole
          team, because four eyes see more than two. Remote work gives me the best of both: real collaboration and the
          quiet, focused time I need to think things through. I love the space between research and pixels, from
          interviews to design systems and polished, accessible interfaces — and lately I&apos;ve been prototyping with
          AI to test ideas faster and get them in front of real people sooner. I care about clarity, flows that lighten
          the cognitive load, and building things teams actually enjoy maintaining.
        </p>
        <p>
          Margarita turned up when I felt like a patch of wasteland and, like daisies sprouting in the least likely
          places, made the world kinder and more human. When I&apos;m not working, I&apos;m probably crocheting my own
          clothes, writing short stories (a couple have even won small contests), training CrossFit for the next
          competition, catching waves, chasing sunsets or tending my vegetable patch.
        </p>
      </div>
    </section>
  );
}
