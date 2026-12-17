import info from "@/data/info.json";

const post = info.posts.find((p) => p.href === "/posts/2");
const pdf = "/posts/HLI%20354%20-%20Research%20Paper.pdf";

export const metadata = {
  title: `${post.title} | ${info.profile.name}`,
  description: post.content,
  alternates: { canonical: "/posts/2/" },
};

export default function Post2() {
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
          Kazi Tishan · Professor Pennino · HLI 354-A · 12 May 2026
        </p>
      </header>

      <article className="flex flex-col gap-5 leading-relaxed text-neutral-300">
        <p>
          John Patrick Shanley’s Doubt: A Parable opens with a sermon. Father Flynn stands before
          his Bronx congregation in the autumn of 1964 and asks, “What do you do when you’re not sure?”
          (Shanley, Doubt). The question is not merely theological. It is historical, political, and deeply
          American. The year is not incidental: 1964 is a year after the assassination of President Kennedy,
          a moment when the United States government had just issued its official account of the murder,
          and a substantial portion of the American public had already begun to doubt it. That same year,
          political scientist Arthur H. Miller’s surveys were quietly recording the earliest statistical
          evidence of a collapse in American trust in government, a collapse that would accelerate
          throughout the decade. Shanley sets a parable against this backdrop of national uncertainty about
          a Catholic nun who suspects a priest of abusing a child, acts on that suspicion without proof, lies
          to force a confession, and still ends the play declaring “I have such doubts!” (Shanley, Doubt).
          Doubt: A Parable is significant because it dramatizes the cultural crisis of institutional trust that
          defined 1960s America and because it does so with a formal rigor that refuses the audience any
          easy exit from that crisis. Through Sister Aloysius’s investigation of Father Flynn, Shanley stages
          the epistemological and moral dilemma facing a society that could no longer extend automatic
          faith to its institutions, whether it be the Church, the government, or the authority of certainty
          itself.
        </p>

        <p>
          To understand what Shanley is doing in Doubt, one must first understand what 1964
          meant to Americans who lived through it. The Warren Commission released its report in
          September of that year, concluding that Lee Harvey Oswald had acted alone in assassinating
          President Kennedy. The report was meticulous, numbingly so. As Peter Knight documents in The
          Kennedy Assassination, the Commission subjected its findings to a level of forensic detail that
          bordered on the obsessive: shooting re-enactments, ballistics experiments, and cadaver tests
          designed to prove the “single bullet theory,” the controversial claim that one projectile caused
          seven wounds across two bodies. Yet Knight observes that the report’s very thoroughness worked
          against it. The Commission’s attempt to present itself as purely rational, positioning any skeptic
          as implicitly “un-American,” had the perverse effect of deepening suspicion (Knight 53). When
          critics discovered printing errors, sealed autopsy photographs, and conflicting medical testimony,
          the official narrative began to seem less like truth and more like a performance of truth. Knight
          documents, for instance, that the Commission’s own narrative summary was “noticeably vague”
          on the specifics of the single bullet theory, using language that “fudges the difference” between
          competing forensic scenarios and “betrays the behind-the-scenes compromises that were required
          in order for all the Commissioners to still agree to issuing a unanimous verdict” (Knight 54).
          This point is a crucial detail: the Warren Report was not simply a document that some Americans
          chose to distrust. It was, by its own internal logic, a document written to achieve consensus
          rather than to resolve every factual contradiction. The gap between what the report claimed and
          what the evidence could fully support was visible to careful readers from the beginning. That gap
          became the cultural space in which doubt took hold and grew.
        </p>

        <p>
          Public doubt was immediate and durable. In the first week after the assassination, opinion
          surveys indicated that only 29 percent of Americans believed Oswald acted alone (Knight 76).
          Even after the Warren Report’s release, that skepticism never fully dissipated. Decades later, a
          Gallup poll found that 65 percent of U.S. adults believed Oswald worked in concert with others,
          while only 29 percent accepted the lone-gunman conclusion, with Brenan reporting the figure
          was “roughly in line with the previous readings from 10 years ago” (Brenan). These numbers are
          not merely trivia. They reveal how 1964 structurally changed American culture. It introduced the
          idea that the ‘official’ story could be wrong, that institutions could lie, and that trusting authority
          was no longer a civic reflex but a choice with consequences. What is striking about the Gallup
          data is not simply that skepticism persisted, but that it persisted across generations of Americans
          who were not even alive in November 1963 and who had no personal memory of the event.
          Doubt about the Warren Commission’s conclusions did not fade as witnesses died and evidence
          aged. It reproduced itself culturally, passed down not as fact but as disposition: a learned
          suspicion of official accounts and a reflexive wariness about what institutions declare to be
          settled. This is the cultural inheritance that Shanley is writing within. Shanley places Sister
          Aloysius in this atmosphere, a woman whose entire moral existence depends on certainty and
          who discovers, by the play’s final line, that she cannot have it.
        </p>

        <p>
          The cultural shift was not limited to the Kennedy assassination. Arthur H. Miller’s 1974
          study, “Political Issues and Trust in Government: 1964–1970,” provides empirical grounding for
          what Shanley dramatizes. Drawing on survey data collected across six years, Miller documented
          “a strong trend of increasing political cynicism for the general population between 1964 and
          1970” (Miller 952). The magnitude of this change is striking. The change in responses was
          “somewhat more than 20 percentage points in the direction of increased distrust of the
          government” (Miller 952). Even more revealing is what came before. The same survey items had
          shown “an average change of only two percentage points in a cynical direction” in the six years
          from 1958 to 1964 (Miller 952). 1964 was no mere backdrop. It was, as Miller’s data
          demonstrates, the inflection point at which American institutional faith began its measurable
          decline. The wars in Vietnam, the failures of both parties to satisfy citizens across the ideological
          spectrum, and the perception that the government was unresponsive to individual values all
          compounded into a crisis of political alienation. Miller’s analysis is particularly illuminating on
          this point: he found that the sharpest increases in cynicism occurred among those with the most
          fully formed political convictions on both the left and the right, those who “would be most
          dissatisfied were their well-formulated policy expectations not only left untended but also
          threatened by enactment of opposing policies” (Miller 959). In other words, the crisis of trust
          was not an information failure. Americans were not simply confused. They had clear
          expectations of their institutions, and those institutions had visibly failed to meet them. Shanley
          does not write about Vietnam or the Warren Report directly. He writes about a nun, a priest, and
          a boy in the Bronx. But he sets that story in the year when something broke in the American
          relationship with authority, and that choice is anything but accidental.
        </p>

        <p>
          The play’s action turns on Sister Aloysius’s conviction that Father Flynn has sexually
          abused Donald Muller, the school’s only Black student. She has no proof. What she has is
          suspicion, intuition, and an acute awareness of how power works in her institution. In a key
          exchange, she confronts Flynn directly: “I have suspicions” (Shanley, Doubt). When Flynn
          demands justification, asking, “WHY do you suspect me? What have I done?” Her answer is,
          “You gave that boy wine, and you let him take the blame” (Shanley, Doubt). She is reasoning
          from behavior, from pattern, from an institutional knowledge that official channels do not have
          or will not use. This is similar to the position of the Warren Commission’s critics: not claiming
          definitive proof of conspiracy, but insisting that the official account does not add up and that
          those who manage the official account have their own interests to protect. What makes Sister
          Aloysius so compelling as a character and so uncomfortable as a moral figure is that her method
          of investigation is both entirely understandable and illegitimate at the same time. She has no
          authority to act. She has no evidence that would satisfy any formal standard of proof. She has
          only the accumulated observation of someone who has spent decades watching how power
          moves through an institution and who has learned to read the signs that official channels train
          themselves not to see. Fine captures this when he notes that the play puts “morsels of proof and
          disproof” before the audience, “building two rival cases: conviction or exculpation,” so that the
          viewer is placed in exactly the same epistemological position as Aloysius herself (Fine 70). To
          watch the play is to understand, from the inside, why someone acts on conviction when certainty
          is unavailable.
        </p>

        <p>
          Sociologist Gary Alan Fine, reviewing the Broadway production for Contexts, recognized
          this dynamic immediately. Fine argues that Doubt fits within the tradition of the “problem play,”
          a genre in which a carefully constructed scenario forces an audience into unresolvable moral
          conflict. He observes that “Sister Aloysius faces the brick wall of hierarchy that discourages
          doubt of the priesthood by mere nuns” (Fine 71) and that her decision to lie, claiming she has
          spoken to a nun at Flynn’s previous parish who revealed his “prior history of infringements,” is
          what Fine calls “heroic cowardice” (Fine 71). It is an act that achieves the protective goal while
          violating the moral code that gave it authority. Fine’s sociological reading is essential because it
          situates the play’s drama not in the question of Flynn’s guilt or innocence but in the question of
          institutional justice. When the institution fails to protect the vulnerable, what is the ethical status
          of those who act outside its structures? Sister Aloysius does not simply doubt Flynn. She doubts
          the institution’s capacity to handle the truth, even if she could prove it.
        </p>

        <p>
          Elizabeth Cullingford’s rigorous analysis in Theatre Journal, “Evil, Sin, or Doubt? The
          Dramas of Clerical Child Abuse” complicates this reading productively. Cullingford places
          Doubt in direct dialogue with competing cultural responses to the Catholic abuse crisis and
          argues that Shanley’s play is unusual because it “refuses all documentary certainties”
          (Cullingford 255). Unlike documentaries and verbatim dramas that provide victims’ testimony
          and institutional paper trails, Doubt withholds the very evidence that would allow the audience to
          settle its judgment. Cullingford notes that the absent center of the drama is twelve-year-old
          Donald Müller, whose invisibility “precludes the familiar documentary trope of victim testimony
          and preserves the mystery surrounding his relationship with the priest” (Cullingford 255). This
          structural choice is not evasion. It is Shanley’s formal argument: in a culture that has learned to
          doubt its institutions, the absence of proof does not mean the absence of wrongdoing. It means
          the institution has failed to create the conditions under which truth can be known.
        </p>

        <p>
          Cullingford also illuminates the gendered dimension of the power struggle that runs
          beneath the surface of the play’s institutional critique. Sister Aloysius “may dominate the middle
          school of which she is principal, but she is subordinate to Father Flynn (the parish priest), to his
          superior Monsignor Benedict, and to the bishop” (Cullingford 255). As Shanley himself has
          stated, the Catholic hierarchy, “being completely male, was shocking and weird and wrong”
          (Cullingford 255). The garden that divides the convent from the rectory, which Aloysius
          compares to the Atlantic Ocean, is not merely a physical space. It is the boundary between those
          who wield institutional authority and those who must operate around it. When Flynn towers over
          Aloysius and shouts, “You have taken vows, obedience being one! You answer to us!” (Shanley,
          Doubt). The word “us” carries enormous weight. It is the chain of male hierarchy, the same chain
          that, in the real Catholic Church, enabled the transfer of abusive priests from parish to parish
          while silencing the women who first observed the problem. Sister Aloysius’s decision to lie, to
          circumvent the official process, is therefore not simply a moral failing. It is a response to a
          system that has already determined that her doubts do not count. It is worth noting what the
          institution actually does when confronted with Sister Aloysius’s accusation: the Monsignor
          dismisses her concern, and the bishop promotes Flynn to pastor of St. Jerome Church and
          School. This is not presented as exceptional. It is presented as the ordinary functioning of the
          hierarchy. Cullingford draws a direct connection between this institutional response and the real
          history of abuse in the Catholic Church, noting that Shanley himself confirmed from personal
          experience that when concerns were raised with Cardinal O’Connor about a family member’s
          abuse, the cardinal responded with sympathy and then promoted the offending priest
          (Cullingford 258). The play’s institutional critique is therefore grounded not in abstract argument
          but in a documented pattern. The hierarchy does not investigate its own members. It manages
          them. Sister Aloysius has understood this, and that understanding drives her to act entirely
          outside the structure.
        </p>

        <p>
          Shanley himself has spoken candidly about the autobiographical elements of the play and
          the personal experience of institutional betrayal that shapes it. In a 2024 interview with America
          Magazine, Shanley discussed how the Catholic Church’s authority had become “harder and
          harder to maintain” in an era of revealed scandal (Shanley, “John Patrick Shanley on ‘Doubt’”).
          He described the play as emerging from his own upbringing with the Sisters of Charity in the
          Bronx and from his sense of living in a world where the respectable facade of institutions
          concealed something darker. In a Q&amp;A with the Los Angeles Times, Shanley described the
          central metaphor governing the play’s setting: “out the front is certainty, out back is doubt”
          (Shanley, Q&amp;A). He recalled the sensation of growing up in a neighborhood where people
          walked out of apartment buildings and into church, projecting a feeling of “shared morality” and
          “certainty of stability in the world,” while behind those same buildings were “German
          expressionistic alleys,” which Shanley described as “the backside, that’s what’s going on behind
          the facade of things” (Shanley, Q&amp;A). Doubt, in other words, is not a play about a single nun’s
          suspicion. It is a play about the gap between institutional presentation and institutional reality
          and about what happens when individuals are forced to act in that gap without the comfort of
          certainty.
        </p>

        <p>
          This is what makes Shanley’s choice of 1964 so right and why the play’s significance
          extends beyond its surface narrative. The Second Vatican Council, which ran from 1962 to 1965,
          was transforming the Catholic Church at the very moment the play was set. As Cullingford
          notes, this date is “significant” because it places the drama at the threshold of both the Church’s
          internal reformation and the documented rise of reported clerical abuse (Cullingford 255). Father
          Flynn embodies the progressive wing of this transformation: he speaks of warmth, openness, and
          familiarity; he advocates for taking boys out for ice cream; he resists the rigidity that Sister
          Aloysius represents. Yet his “modern attitudes,” as Cullingford remarks, are part of what makes
          him dangerous, or at least impossible to read clearly. The dissolution of old boundaries between
          priest and parishioner, championed by the Second Vatican Council’s spirit of openness, is the
          cultural moment that, in Shanley’s autobiographical account, created the conditions for abuse.
          The play, therefore, sits at the intersection of two institutional crises happening simultaneously:
          the Catholic Church’s reckoning with its own authority and the American public’s loss of trust in
          institutions.
        </p>

        <p>
          The play’s final line has been the subject of considerable critical attention, and rightly so.
          After Flynn has been transferred, promoted in fact, by the bishop who dismisses Aloysius’s
          concerns, and after she has revealed to Sister James that she never made the phone call she
          claimed to have made, Aloysius breaks down: “I have doubts! I have such doubts!” (Shanley,
          Doubt). Fine identifies multiple layers of meaning in this confession. On one level, it is the doubt
          of someone who has won and is now unsure whether she was right. On another level, it registers
          “deep regret over her deception,” the recognition that she has “stepped away from God” to
          protect the children God was supposed to protect (Fine 71). Fine argues that the line may even
          express a doubt about divine justice: “If Father Flynn is a villain, how can God permit his
          shepherd to act as demon?” (Fine 71). But there is another dimension, Sister Aloysius’s doubt is
          also the doubt of someone who has discovered that institutions, including the institution of the
          Church she has served and the institution of her own moral authority, cannot deliver the certainty
          they promise.
        </p>

        <p>
          This is why the play’s ending does not feel like a defeat for Sister Aloysius but rather like
          an arrival at a painful truth. She has been right about the institution’s failure, even if she cannot
          be certain she was right about Flynn. The Monsignor dismissed her. The bishop promoted Flynn.
          The hierarchy, as Cullingford puts it, “discounted a woman and closed ranks around one of its
          own, who is still working in close contact with children” (Cullingford 262). In this sense, the
          play is less concerned with whether Flynn committed a specific act and more concerned with
          what it means to live inside an institution that cannot be trusted to investigate itself. That
          question was not merely a Catholic one in 2004 when the play premiered, twenty months after
          the Boston Globe’s reporting on the Church’s systemic cover-ups. It was also, as Miller’s data
          reminds us, the fundamental American civic question of the 1960s: What do you do when the
          institution you have been told to trust, the government, the Church, or the Warren Commission,
          appears to be managing the truth rather than revealing it?
        </p>

        <p>
          Miller’s data makes explicit what the play stages dramatically. His study found that by
          1970, distrust of government had increased across virtually every demographic and ideological
          position and that this cynicism was driven not by irrationality but by “dissatisfaction with the
          policies of both political parties” (Miller 970). Citizens on the left and right, he documented,
          were cynical for different but parallel reasons, each group feeling that the institution had
          betrayed its specific expectations. Miller classified these as “cynics of the left” and “cynics of the
          right,” two groups with opposite policy preferences but identical conclusions: that the existing
          system could not be trusted to serve their values (Miller 962). Sister Aloysius is not easily
          mapped onto either of Miller’s political categories, but her predicament rhymes with both. Like
          the cynics of the right, Sister Aloysius is committed to order, hierarchy, and the protection of
          established moral structures. Like the cynics of the left, she has come to believe that the
          institution she serves is actively protecting those who abuse their power within it. Her final cry
          of doubt is not the abandonment of conviction. It is the expression of someone who has acted on
          the full force of her conviction and discovered that certainty, even when acted upon, does not
          produce justice. Sister Aloysius is, in this sense, a figure of the mid-1960s American: not
          someone who has abandoned faith in institutions wholesale, but someone who has discovered
          that faith must be earned rather than assumed and who has paid a moral price for acting on that
          discovery before the proof was available.
        </p>

        <p>
          Shanley’s play premiered in 2004, at the peak of both the Catholic abuse crisis and the
          early years of the Iraq War, another moment when official certainty was being challenged by
          uncomfortable facts. But its resonance is not accidental. It is the product of a deliberate historical
          imagination. By setting the action in 1964, Shanley anchors his parable in the cultural moment
          when American institutional trust began its documented collapse. Sister Aloysius’s doubt is not
          merely personal. It is historical. It is the doubt of a society discovering that authority does not
          guarantee truth, that certainty can be feigned, and that the most honest position available, the
          position that costs the most, is to act on incomplete knowledge and live with the consequences.
          Doubt does not resolve its central question because it cannot. Neither could 1964. And in that
          irresolution, the play achieves what parables are meant to achieve: not an answer, but a more
          honest accounting of the question. Father Flynn’s guilt or innocence is, in this reading, almost
          beside the point. What matters is the structure of the situation: an individual who perceives
          wrongdoing, an institution that cannot or will not investigate it, a hierarchy that protects its own,
          and a person left to act alone with incomplete knowledge and no formal authority. That is not a
          story specific to a Bronx Catholic school in 1964. It is the story of every citizen who has ever
          looked at an official account and found it insufficient, who has acted on that insufficiency, and
          who has had to live inside the doubt that remains. Shanley understood that the most honest thing
          a play could do in 2004 was not to provide the verdict that the audience wanted but to hold the
          audience inside the uncertainty that defines the experience of living in a society whose
          institutions can no longer be taken on faith.
        </p>
      </article>

      <section className="mt-12 border-t border-neutral-800 pt-8">
        <h2 className="mb-4 text-sm font-medium text-neutral-500">Works Cited:</h2>
        <ul className="flex flex-col gap-2 text-sm text-neutral-400 break-words">
          <li className="pl-8 -indent-8">
            Brenan, Megan. “Decades Later, Most Americans Doubt Lone Gunman Killed JFK.” <em>Gallup</em>, 13
            Nov. 2023, news.gallup.com/poll/514310/decades-later-americans-doubt-lone-gunman-killed-jfk.aspx.
          </li>
          <li className="pl-8 -indent-8">
            Cullingford, Elizabeth. “Evil, Sin, or Doubt? The Dramas of Clerical Child Abuse.” Theatre
            Journal, vol. 62, no. 2, 2010, pp. 245–63. <em>JSTOR</em>,
            http://www.jstor.org.stevens.idm.oclc.org/stable/40660605.
          </li>
          <li className="pl-8 -indent-8">
            Fine, Gary Alan. “Doubtful.” <em>Doubt: A Parable</em> by John Patrick Shanley. <em>Contexts</em>,
            vol. 5, no. 2, 2006, pp. 70–71. <em>JSTOR</em>, http://www.jstor.org.stevens.idm.oclc.org/stable/41800966.
          </li>
          <li className="pl-8 -indent-8">
            Knight, Peter. The Kennedy Assassination. Edinburgh University Press, 2007,
            http://universitypublishingonline.org/edinburgh/ebook.jsf?bid=CBO9780748630332.
          </li>
          <li className="pl-8 -indent-8">
            Miller, Arthur H. “Political Issues and Trust in Government: 1964-1970.” The American Political
            Science Review, vol. 68, no. 3, 1974, pp. 951–72. JSTOR,
            https://doi-org.stevens.idm.oclc.org/10.2307/1959140.
          </li>
          <li className="pl-8 -indent-8">Shanley, John Patrick. Doubt: A Parable. Screenplay. Miramax Films, 2008.</li>
          <li className="pl-8 -indent-8">
            Shanley, John Patrick. “John Patrick Shanley on ‘Doubt,’ Sex Abuse and His Catholic
            Upbringing.” Interview with Rob Weinert-Kendt. America: The Jesuit Review, 23 Feb. 2024,
            americamagazine.org/arts-culture/2024/02/23/interview-john-patrick-shanley-doubt-247358.
          </li>
          <li className="pl-8 -indent-8">
            Shanley, John Patrick. Q&amp;A with Writer/Director John Patrick Shanley. Interview. YouTube,
            uploaded by Los Angeles Times, www.youtube.com/watch?v=1A0KgAgP-9U.
          </li>
        </ul>
      </section>
    </main>
  );
}
