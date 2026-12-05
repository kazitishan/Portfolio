import info from "@/data/info.json";

const post = info.posts.find((p) => p.href === "/posts/1");
const pdf = "/posts/HSSC%20371%20-%20Paper%202.pdf";

export const metadata = {
  title: `${post.title} | ${info.profile.name}`,
  description: post.content,
  alternates: { canonical: "/posts/1/" },
};

export default function Post1() {
  return (
    <main>
      <header className="mb-10">
        <a
          href={pdf}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-block mb-6 rounded-md border border-neutral-700 px-3 py-1.5 text-sm text-neutral-300 hover:text-white hover:border-neutral-500 transition"
        >
          Open PDF ↗
        </a>

        <h1 className="text-2xl font-semibold">{post.title}</h1>
        <p className="mt-2 text-sm text-neutral-500">
          Kazi Tishan · Professor Lockett · HSSC 371-C · 8 May 2026
        </p>
      </header>

      <article className="flex flex-col gap-5 leading-relaxed text-neutral-300">
        <p>
          Computers have made it easier than ever to model an individual&apos;s mind, without the
          individual even knowing it. With the rise of social media, companies have been able to model the
          minds and personalities of most of their users just based on interactions on their platforms. What
          was once internalized and personal has become externalized, cultivable data sets for the
          ‘benefit’ of our capitalist society. This parameterization of mind through the OCEAN model has
          made it so that capitalist and political institutions can exploit these models to optimize
          productivity and control populations.
        </p>

        <p>
          The origins of the computable mind started during the Industrial Revolution, where the
          division of labor began to mechanize and automate human intellect. “Babbage publicly praised
          the gifts of science, but theoretically maintained that machinery emerges as a replacement of the
          division of labour” (Pasquinelli 47). The capitalist system sought to extract the collective
          knowledge of the workers and embody it within something cheaper, like machines. As
          Pasquinelli notes, “the collective worker is a personification of the general intellect and,
          precisely, of its mechanisation” (Pasquinelli 52). This laid the foundation for a model of
          intelligence that prioritizes optimized productivity and maintains legal and physical control over
          the means of production. In this capitalist model, the individual mind is diminished, and the
          worker “becomes an appendage of the machine, and it is only the most simple, most
          monotonous, and most easily acquired knack, that is required of him” (Marx 227). As Marx
          said, “the bourgeoisie cannot exist without constantly revolutionizing the instruments of
          production” (Marx 222). By continually updating and complicating the instruments of
          production, the bourgeoisie renders the worker’s existing skills obsolete, ensuring that workers
          are perpetually dependent on whoever owns the machines. To “revolutionize instruments” is to
          constantly redefine what counts as skill, intelligence, and productivity in favor of the
          capital-owning class. The redefinition of intelligence as something that can be extracted from a
          human and ‘put in’ a machine marked the first big step into the roles of computers in our modern
          society.
        </p>

        <p>
          Pasquinelli argues that Babbage already saw the factory as a “proto-cybernetic organism”
          (Pasquinelli 47). He argues that the seeds of a systems-based perspective were already in the
          factory system. The factory didn’t only exploit labor, but it modeled, classified, and ultimately
          replaced cognitive labor. The industrial model of intelligence was never about what is happening
          inside the worker’s head. Instead, it was about what could be extracted, standardized, and
          mechanized. Intelligence, in this system, belongs to whoever owns the machine into which it has
          been encoded.
        </p>

        <p>
          In the twentieth century, during wartime, it became important to predict the actions of
          enemy pilots. This gave birth to an antiaircraft system that relied on feedback loops, and more
          importantly, to the idea of cybernetics. Cybernetics transformed the industrial model of mind into
          a systems-based understanding, completing the transition that Babbage’s factory had begun.
          Bateson defines mind not as something contained within an individual, but as a system of
          information flows. He argues that the unit of mind is not the individual, but rather “organism plus
          environment” (Bateson 455). Mind is no longer internal or “human.” Mind exists in networks,
          feedback loops, and systems. Bateson defines information as “a difference which makes a
          difference” (Bateson 459). Mind is not something that just exists in everyone’s brain. It is a
          process of transformation:
        </p>

        <blockquote className="border-l border-neutral-700 pl-5 text-neutral-400">
          “Now, at last, with the discovery of cybernetics, systems theory, information theory, and
          so on, we begin to have a formal base enabling us to think about mind and enabling us to
          think about all these problems in a way which was totally heterodox from about 1850
          through to World War II. What I have to talk about is how the great dichotomy of
          epistemology has shifted under the impact of cybernetics and information theory”
          (Bateson 456).
        </blockquote>

        <p>
          The “great dichotomy” that Bateson refers to is the separation between how humans think
          and how nature works. The separation between the knowing mind and the known world.
          Cybernetics and information theory help dissolve the assumption that the individual is a sealed
          unit who perceives an external reality. The organism and its environment are parts of a single
          system, and “mind” is the property of that system. For Bateson, working through this
          epistemological shift was not just a mental exercise. If industrial capitalism rests on the idea that
          nature, labor, and the world are resources external to the individual, then dismantling the
          dichotomy between the knower and known is a challenge to the foundation of that ecocidal
          system. Art, ecology, and cybernetics converge as ways of restoring the feedback loops that
          industrial capitalism had served. Cybernetics has shaped humans as machines whose actions and
          behaviors can be predicted and modeled using feedback loops, algorithms, circuits, and
          machines. Humans can now be reduced to a pattern of behaviors, similar to how enemy pilots
          were. This cybernetic model of mind eventually transitioned from a wartime discovery to being
          present in many aspects of modern society, and it did so in the service of the capitalist logic
          Bateson hoped to reform.
        </p>

        <p>
          Governments and massive institutions use computers to model human behavior and
          control populations. Chun examines how firms like Cambridge Analytica exploited these models
          to influence political elections by targeting “persuadables.” They did this by deploying the
          OCEAN model, which measures individuals&apos; openness, conscientiousness, extroversion,
          agreeableness, and neuroticism to score users’ personalities based on their digital footprints. This
          was achievable without individuals even being aware of it because &quot;private traits and attributes
          are predictable from digital records of human behavior. They revealed how easy it was to predict
          latent user attributes (identity categories) such as ‘sexual orientation, ethnicity, religious and
          political views, personality traits, intelligence, happiness, use of addictive substances, parental
          separation, age, and gender’ based on then publicly available Facebook likes&quot; (Chun 42). This is
          the parameterization of mind in action, the inner lives of individuals are rendered as a set of
          measurable variables, owned and deployed by whoever holds the data. Despite the accuracy with
          which these big data systems can predict human behavior and characteristics, there was a
          fundamental flaw in how they worked. These models were “verified as correct if they predict the
          past correctly” (Chun 46). They were not discovering the truth of human personality, but were
          rather reducing complex human identities to simple binary categories. It is in the best interest of
          governments and institutions to make humans as predictable as possible so that their models will
          be as accurate as possible.
        </p>

        <p>
          To make humans as predictable as possible, culture is exploited. “To culture is to
          cultivate” (Chun 42). What governments and institutions are trying to cultivate are personalities,
          and in turn a highly controlled, predictable population. They achieve this by pushing specific
          content to individuals based on their modeled personalities, effectively cultivating personalities to
          serve political and economic goals. As Chun notes, “‘Culture,’ ‘colony,’ and ‘colonization’ are all
          derived from the Latin colere, ‘to cultivate or worship.’ A colonus was a settler: a Roman
          soldier-farmer, who was posted in foreign or hostile territory and who seized land by enclosing
          or settling on it. Cultures are and depend on invasive separations” (Chun 42). Cambridge
          Analytica’s “information operations” were a form of colonization, cultivating certain
          personalities and beliefs through targeted content. “In the transition from eugenics to data
          analytics, the focus group moved the nation to the neighborhood/tribe; the goal shifted from
          uplift to escape; and homophily (the notion that similarity breeds connection) went from
          aspiration to axiom” (Chun 36). Your identity online is not simply something you express. It is
          something built around you through echo chambers and user profiles that share similar digital
          footprints. As Bateson said, the unit of mind is not the individual, but rather “organism plus
          environment” (Bateson 455). The digital environments that are built around people are now
          controlled. This is where culture becomes a tool of control rather than a space of expression. This
          brings us back to the parameterization of mind. The feedback loop has been closed. The
          organism’s environment, which Bateson understood as a part of mind itself, is now engineered.
          To engineer the digital environment is to engineer the mind that lives inside it.
        </p>

        <p>
          This parameterization is not neutral. Nakamura’s analysis of the visual culture of the
          early internet reveals that digital identity was racialized and gendered from the very beginning. In
          examining AIM buddy icons, Nakamura shows that these icons “perform an important cognitive
          as well as signifying function” (Nakamura 41). They were not simply expressions of individual
          personalities, they were nodes in a network of racial and cultural understanding, organizing
          attention and shaping how users understood one another across digital space. What looks like
          user choice is in fact a constrained field of representation. A form that “requires elegance of
          expression and enforces strict limits on what sorts of images can be displayed” (Nakamura 43).
          The lesson Nakamura draws extends well beyond buddy icons. When digital platforms model the
          mind as a set of predictable, targetable attributes, they inherit and amplify existing social
          hierarchies. The data that trains these models is not neutral. It is saturated with historical residue
          of race, gender, and class. Chun makes this continuity clearer. The line from nineteenth-century
          eugenics to twenty-first century data analytics is not a rupture but a genealogy. The categories
          that once organized human bodies by racial fitness now organize digital populations by
          behavioral similarity. The parameterization of mind is, among other things, the digitization of
          those categories.
        </p>

        <p>
          But the dominant model of mine embedded in these systems is not the only possible one.
          Wolfe, drawing on Spinoza, offers a counter-tradition. Spinoza declares that, &quot;the order and the
          connexion of ideas is the same as the order and the connexion of things&quot; (Wolfe 190). Spinoza
          locates the individual within a world of relations. To be an individual is “in fact nothing other
          than being a particular intersection in a giant universe of relations” (Wolfe 190). Where the
          OCEAN model treats identity as a fixed set of private traits extractable from behavior, Wolfe
          follows Spinoza in arguing that “no fact is only accessible to a single person” (Wolfe 190), and
          that common notions are the basis of adequate knowledge: “the more my body has in common
          with other bodies, the more my mind is capable of perceiving things adequately” (Wolfe 192).
          Laughter and sobbing, Wolfe notes, are the first two social actions that children make. They are
          bonds that exceed any individual profile. This is in contrast to what Wolfe calls the
          “information-theoretic approach to communication,” which strips away affect and social relation
          to treat mind as transferable data (Wolfe 192). Vygotsky called this vision the socialist cortex.
          The brain is a social organ shaped by collective life, not a machine to be profiled and targeted.
          Capitalism’s parameterization of mind inverts this entirely, enforcing the isolated individual as
          both the unit of measurement and control.
        </p>

        <p>
          Due to the capitalist system in which we live, corporations are incentivized to make the
          model of mind more and more complex to be capable of more: “the bourgeoisie cannot exist
          without constantly revolutionizing the instruments of production” (Marx 222). The new model of
          mind being developed is artificial intelligence. Artificial intelligence (AI) is a model that is
          trained on massive amounts of human data to replicate human behavior, workflows, personalities,
          etc. This is not something new. It is the same logic that drove the Industrial Revolution. As
          Pasquinelli explains, “the employment of artificial intelligence in the twentieth century has
          abruptly reminded everyone that knowledge can be analysed, measured and automated as
          successfully as manual labour” (Pasquinelli 46). Just as Babbage’s machines extracted the
          collective knowledge of factory workers into machines, AI extracts the collective intelligence of
          the entire digital population, a much larger group of people, meaning more intelligence to collect.
          This intelligence is encoded into a system owned by corporations and governments. The worker
          who once &quot;becomes an appendage of the machine&quot; (Marx 227) now becomes the training data
          for it.
        </p>

        <p>
          The goal of AI is to eventually create artificial general intelligence (AGI). AGI is a
          theoretical form of AI that matches or exceeds human intelligence. If AGI were ever achieved,
          corporations would not hesitate to do mass layoffs to maximize their profits. Marx warned that
          the bourgeoisie has always used machinery not to liberate workers but to belittle them. Making
          the workers’ knowledge and skills redundant will drive wages down and tighten control. Even
          now, many companies are laying off a lot of their employees in favor of current versions of AI.
          Capital’s ambition is to absorb the general intellect into a machine that it owns. “The public
          mythology of artificial intelligence has always operated on the side of capital with a hidden
          agenda to foster human stupidity, including racism and sexism” (Pasquinelli 50). AI is presented
          as ‘objective’, but its development is shaped by prejudices and the same interests that shaped the
          factory, which is to extract the maximum value from human intelligence while returning as little
          as possible to the people who produced it. With AGI, governments and corporations would have
          a tool not just to replace workers, but to predict, model, and anticipate the behaviors of entire
          populations. AGI would be <em>the</em> model of mind and intelligence, and although being a product of
          capitalism, it could cause the very fall of capitalism. The public sentiment of AI and capitalism
          amongst young people is overtly negative: “What the bourgeoisie, therefore, produces, above all,
          is its own grave-diggers” (Marx 233). More young people view socialism as the solution to class
          struggles. Marx considered socialism an inevitable stage following the collapse of capitalism,
          which AGI could very well cause due to the inevitable class struggles that would occur. However,
          there is still a large portion of the country that doesn’t recognize the class struggles present in our
          society and have not achieved class consciousness. This has been done through many years of
          cultivating personalities that benefit the bourgeoisie through digital environments. Class struggle
          will be inevitable and it is important to help others gain class consciousness in order to combat it.
        </p>
      </article>

      <section className="mt-12 border-t border-neutral-800 pt-8">
        <h2 className="mb-4 text-sm font-medium text-neutral-500">Works Cited:</h2>
        <ul className="flex flex-col gap-2 text-sm text-neutral-400">
          <li className="pl-8 -indent-8">Bateson, Gregory. Steps to an Ecology of Mind.</li>
          <li className="pl-8 -indent-8">Chun, Wendy Hui Kyong. &quot;Correlating Eugenics.&quot;</li>
          <li className="pl-8 -indent-8">Marx, Karl, and Friedrich Engels. The Communist Manifesto. The Communist League, 21 Feb. 1848.</li>
          <li className="pl-8 -indent-8">Nakamura, Lisa. “Ramadan is Almost Here!” Digitizing Race: Visual Cultures of the Internet.</li>
          <li className="pl-8 -indent-8">Pasquinelli, Matteo. &quot;On the Origins of Marx&apos;s General Intellect.&quot;</li>
          <li className="pl-8 -indent-8">Wolfe, Charles T. “From Spinoza to the Socialist Cortex: The Social Brain.”</li>
        </ul>
      </section>
    </main>
  );
}
