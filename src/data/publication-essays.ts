// Short readings of the papers for their individual pages. The archive keeps
// its own compact summaries and the Abstract disclosure keeps the original text.
type PublicationEssay = {
  lead: string;
  heading: string;
  paragraphs: string[];
};

export const publicationEssays: Partial<Record<string, PublicationEssay>> = {
  "all-presidents-senators": {
    lead: "States received more federal grant money per resident when one or both senators belonged to the president’s party.",
    heading: "Where presidents have discretion",
    paragraphs: [
      "Senators can help presidents move legislation through Congress. Grants give a president one way to help those allies at home.",
      "Retirement and disability payments offer a useful comparison. Eligibility rules largely determine who receives them, and the spending records show no similar advantage for states with presidential allies in the Senate."
    ]
  },
  "appearances": {
    lead: "In 2008, John McCain and Sarah Palin visited Republican strongholds. Barack Obama and Joe Biden spent more time in fast-growing counties with weaker partisan ties.",
    heading: "Two ways to win a swing state",
    paragraphs: [
      "A presidential campaign can try to turn out reliable supporters or reach voters on the edges of its coalition. Both tickets favored populous counties. Their choices among those counties reveal the difference between the two strategies.",
      "Counting visits by county makes those choices visible even when both campaigns contest the same states."
    ]
  },
  "autos": {
    lead: "House members from districts with many auto workers were more likely to support the auto bailout and Cash for Clunkers. The pattern weakened when Congress took up bills that touched many industries.",
    heading: "Jobs, money and roll calls",
    paragraphs: [
      "The study connects House votes to local auto employment and to campaign contributions from manufacturers and unions. Even among legislators with similar political views and financial backing, the location of auto jobs helped predict votes on aid to the industry."
    ]
  },
  "bellwether-locations": {
    lead: "A long record of backing presidential winners can disappear in a single election. In 2020, just one county kept a ten-election streak alive.",
    heading: "Two tests of a bellwether",
    paragraphs: [
      "Picking the winner is one test. Coming close to the national vote margin is another. A county can pass the first test by a landslide and fail the second by a wide margin.",
      "The county returns show how quickly the list changes as rural and urban voting patterns diverge. A perfect record looking backward offers little assurance about the next election."
    ]
  },
  "caucus": {
    lead: "House Republicans had different reasons to show up at party meetings. Leaders and members facing close elections attended more often. Senior members and those who broke with the party more frequently attended less.",
    heading: "Inside the House Republican Conference",
    paragraphs: [
      "A roll call records a public decision. Attendance records reveal who takes part in the private meetings that precede those decisions. Interviews with members and staff help explain the value of those meetings to legislators with different responsibilities and electoral risks."
    ]
  },
  "commissions": {
    lead: "Appointing a commission can satisfy the public’s demand that a president respond to a crisis. Emphasizing the commissioners’ expertise brought little additional credit.",
    heading: "What counts as taking action?",
    paragraphs: [
      "Four survey experiments varied how presidents responded to policy problems. Respondents evaluated both the president and the likely effectiveness of the response. Across the experiments, handing the problem to a commission generally earned presidents about as much credit as acting directly."
    ]
  },
  "context": {
    lead: "A home address misses much of the geography of daily life. GPS records show how people encounter different racial and ethnic communities as they move through the day.",
    heading: "Following people beyond their home tract",
    paragraphs: [
      "The study links more than 2.6 million GPS records from 446 people to census data. That makes it possible to compare the population around a person’s home with the populations along that person’s daily routes.",
      "Residential boundaries often make the places people experience look more racially homogeneous than the places they actually visit."
    ]
  },
  "contextual-determinants": {
    lead: "Americans’ views of presidents acting without Congress changed little across many versions of the same survey question. A few specific powers drew different responses.",
    heading: "Changing one feature at a time",
    paragraphs: [
      "Survey experiments varied the president’s identity, the policy under consideration and the means of taking action. Comparing answers across versions separates objections to presidential power from reactions to a particular president or policy."
    ]
  },
  "crime": {
    lead: "From 2000 to 2019, the connection between fear of crime and presidential approval depended on both the respondent’s race and the president’s party.",
    heading: "Crime as a test of presidential performance",
    paragraphs: [
      "Gallup asked Americans about their concerns over crime and their views of the president. The analysis compares people in the same racial group under presidents of each party. It separates anxiety about crime from preferences about how government should address it."
    ]
  },
  "crisis": {
    lead: "When disaster strikes, voters judge how leaders respond. Presidents who anticipate those judgments have reasons to direct help toward places that matter most in an election.",
    heading: "Who gets help, and who gets credit?",
    paragraphs: [
      "A disaster creates two problems for voters. They have to decide how much of the damage a leader could have prevented and whether the response was adequate. Leaders can shape both judgments through the aid they send and the accounts they give of what went wrong.",
      "This chapter brings research on disaster relief together with studies of blame and public opinion. It asks how the prospect of electoral reward shapes decisions about where to intervene."
    ]
  },
  "democratic-values-executive-power": {
    lead: "Across 63 countries in the Americas and Africa, people who expressed a stronger commitment to democracy were less willing to give presidents power over other institutions.",
    heading: "Comparing citizens within the same country",
    paragraphs: [
      "The figure compares country averages. The analysis also compares people surveyed in the same country at the same time. That comparison holds the sitting president and the political circumstances in common while allowing citizens to differ in their views of democracy."
    ]
  },
  "disaster-relief": {
    lead: "Severe weather gives voters a chance to see what public officials do under pressure. It also gives those officials a choice about which communities receive relief.",
    heading: "From storm damage to the next election",
    paragraphs: [
      "Governors request federal assistance and presidents decide whether to grant it. A voter can observe the damage, the request and the decision, and draw a different conclusion about each official.",
      "The review traces research on how elected officials allocate relief and how voters respond. One open question is whether the prospect of electoral credit encourages officials to invest enough in preventing damage before a storm."
    ]
  },
  "disunion-review": {
    lead: "Nicole Mellow argues that regional interests have shaped the coalitions behind the modern Democratic and Republican parties. This review asks how far the evidence from Congress can take that argument.",
    heading: "From regional interests to party coalitions",
    paragraphs: [
      "Mellow uses trade and welfare policy to trace economic divisions within and between parties. Her account of abortion shows how geography can also affect which aspects of an issue become politically salient.",
      "Two questions run through the review. Where should the boundaries of a region fall? And what can legislators’ votes tell us about the choices individual voters make?"
    ]
  },
  "ecologies-of-unease": {
    lead: "During the 2008 election, Americans drew on nearby unemployment, fuel prices and foreclosures when judging the national economy. Local conditions mattered especially for independents.",
    heading: "What counts as local?",
    paragraphs: [
      "The study links survey answers to economic conditions around each respondent. It then changes the boundaries of the surrounding area. Comparing results across definitions helps identify which local experiences inform a national judgment."
    ]
  },
  "electionsbib": {
    lead: "A campaign can bring a voter to the polls without changing that voter’s mind. This annotated bibliography follows the research on both kinds of influence.",
    heading: "A guide to campaign research",
    paragraphs: [
      "Studies of persuasion often start with voters’ existing partisan loyalties. Studies of mobilization ask who received a call, a visit or a reminder and who ultimately voted. The same campaign can look quite different by those two measures.",
      "The bibliography connects that work to research on how presidential campaigns spend money, choose states to contest and shape the policy debate after an election."
    ]
  },
  "electoral-college-particularism": {
    lead: "People are more willing to support federal spending when it benefits their own communities. The Electoral College makes a voter’s location especially important to a president seeking reelection.",
    heading: "Why the location of spending matters",
    paragraphs: [
      "An experiment varied where respondents were told transportation money would go. That local preference gives presidents an incentive to consider the electoral value of each place when deciding where to spend.",
      "The argument extends beyond a single spending program. Giving presidents more discretion can shift which places gain an advantage in Washington."
    ]
  },
  "electoral-geography": {
    lead: "Neighbors often vote alike. Electoral geography asks how much of that resemblance comes from the people who choose to live in a place and how much comes from living there.",
    heading: "Separating people from places",
    paragraphs: [
      "Consider a neighborhood that votes increasingly Democratic. Residents may have changed their minds, new residents may have moved in, or both may have happened. A map of election returns alone cannot tell these stories apart.",
      "The chapter reviews how researchers combine individual surveys, local election returns and increasingly precise geographic measures to study those possibilities."
    ]
  },
  "geolocation": {
    lead: "Two people who live in the same county can spend their days in very different surroundings. Geolocation records let researchers follow those differences across neighborhood boundaries.",
    heading: "What a location record can reveal",
    paragraphs: [
      "A sequence of locations can connect someone’s daily routine to schools, businesses, public services and other people. The choice of geographic unit affects which of those encounters a researcher can see.",
      "The same detail that makes a route useful for research can also make a person identifiable. The paper considers privacy alongside the choices involved in gathering and analyzing location data."
    ]
  },
  "healthcare": {
    lead: "Partisanship divided Americans over both the Clinton and Obama health care plans. The changing debate among political leaders helps explain when public support rose and fell.",
    heading: "Two reform debates, sixteen years apart",
    paragraphs: [
      "The analysis brings together polling conducted throughout both debates and compares the timing of shifts in public opinion with what party leaders were saying. Once party identification enters the analysis, demographic differences explain relatively little of the divide."
    ]
  },
  "jobs": {
    lead: "A job candidate may need to put the same department name, address and deadline into several documents. This guide shows how to enter those details once and reuse them.",
    heading: "From a job listing to a letter",
    paragraphs: [
      "The 2011 tutorial uses the muRL package in R to collect job listings and organize them into a table. A LaTeX template then draws on each row to prepare a letter for that opening.",
      "Keeping the job information separate from the letter makes it easier to check names and addresses across applications. The examples document the software and listings service as they worked at publication."
    ]
  },
  "leap": {
    lead: "Britain’s minority Conservative government passed parliamentary reform in 1867 after a Liberal bill failed the year before. What members chose to debate helps explain the difference.",
    heading: "What the speeches add to the votes",
    paragraphs: [
      "The study pairs parliamentary divisions with an analysis of the subjects members raised in speeches. Party loyalties and constituency interests alone leave much of the change unexplained. The narrower debate in 1867 gave opponents fewer points around which to organize resistance."
    ]
  },
  "lines": {
    lead: "At polling places observed in 2016, the longest lines formed in the morning. How quickly people moved through them also depended on staffing and check-in procedures.",
    heading: "From joining the line to casting a ballot",
    paragraphs: [
      "Observers timed separate stages of voting across 28 jurisdictions. A queue can grow because voters arrive in a rush, because check-in takes longer or because too few workers are available. Measuring each stage helps election officials tell those problems apart."
    ]
  },
  "local-unemployment": {
    lead: "Rising local unemployment can hurt the incumbent party by making the national economy look worse. At the same time, it can move voters toward Democratic candidates. Those forces can offset each other.",
    heading: "Why the incumbent’s party matters",
    paragraphs: [
      "In 2008, a Republican held the White House. In 2012 and 2016, a Democrat did. Comparing those elections helps explain how two counties with similar job losses might respond differently at the polls.",
      "The study links individual survey responses to changes in county unemployment and examines how much of the relationship runs through perceptions of the national economy."
    ]
  },
  "municipal-administration": {
    lead: "Elected municipal clerks put more weight on residents’ concerns than appointed clerks did. The two groups were closer in how they described some of the everyday work of the office.",
    heading: "Whom a clerk answers to",
    paragraphs: [
      "A survey of clerks in five New England states asked about their work, professional backgrounds and relationships with other officials. Comparing answers reveals how the route into office relates to whom clerks feel responsible for serving."
    ]
  },
  "no-blank-check": {
    lead: "A voter can favor a policy and still object to a president putting it into effect without Congress. That distinction places a political limit on presidential power.",
    heading: "The argument",
    paragraphs: [
      "Presidents weigh the appeal of a policy against the cost of acting alone. The book examines how Americans judge that choice and why some are willing to penalize a president even when they welcome the result.",
      "Those judgments give citizens a role in checking presidential power alongside Congress and the courts."
    ]
  },
  "particularistic-president": {
    lead: "Presidents represent the country as a whole. Their decisions about federal spending can nevertheless favor particular voters and places.",
    heading: "The argument",
    paragraphs: [
      "A grant can help a president compete in a swing state, reward a loyal constituency or assist an ally in Congress. The book traces how these incentives shape decisions inside the executive branch.",
      "The geographic distribution of federal resources shows what those choices mean for communities with different amounts of political influence."
    ]
  },
  "partisanship-economic-assessments": {
    lead: "Republicans became more optimistic about the national economy after the 2016 election and Democrats became less so. Following the same people over time shows how much of their judgment stayed the same.",
    heading: "What party averages leave out",
    paragraphs: [
      "A shift in the average can make it seem as if most people changed their minds. Repeated interviews show which individuals revised their ratings and which held steady. Many gave similar answers even as control of the White House changed hands."
    ]
  },
  "pasachoff-reply": {
    lead: "Presidents of both parties directed grants toward swing states. The larger partisan difference involved the money going to their own electoral strongholds.",
    heading: "Who should control federal grants?",
    paragraphs: [
      "This reply to Eloise Pasachoff separates two questions. How often do presidents favor politically valuable constituencies? And how would the distribution of funds change if Congress or administrators had more control?",
      "Comparing Republican and Democratic administrations reveals which patterns endure across parties and which depend on who holds office."
    ]
  },
  "pass-the-buck": {
    lead: "When a crisis went badly, leaders who accepted responsibility won more public support than leaders who blamed someone else. Voters took the response as a sign of leadership.",
    heading: "Why an admission can help",
    paragraphs: [
      "In the experiments, respondents read about a flood, a bridge collapse, a budget shortfall or a heat wave. The accounts differed in what the executive said about responsibility. Respondents then judged the response and said how likely they were to vote for the official."
    ]
  },
  "persistence-of-localism": {
    lead: "The same party labels organize elections across the United States. What voters want from their party still depends in part on where they live.",
    heading: "Local differences within parties",
    paragraphs: [
      "The chapter moves from national election returns to states, counties and smaller communities. Each step reveals political differences that disappear in the national average.",
      "Surveys show that geography also divides people within the same party. Views on guns, immigration, the environment and public spending vary with the places partisans call home."
    ]
  },
  "political-disaster": {
    lead: "After the 1988 Stafford Act, presidents issued more disaster declarations in states with close presidential elections. The earlier records show little evidence of the same pattern.",
    heading: "A change in presidential discretion",
    paragraphs: [
      "The analysis compares federal declarations before and after the law changed, taking account of the severity of disasters. It uses earlier presidential elections to measure how much a state was likely to matter in a future contest.",
      "That timing helps distinguish a state’s electoral value from a reward that voters might later give a president for sending aid."
    ]
  },
  "poll-worker-retention": {
    lead: "Most experienced poll workers surveyed in 2022 said they would serve again. Those who felt appreciated and believed their work mattered were especially willing to return.",
    heading: "What keeps people at the polls?",
    paragraphs: [
      "Recruiting new workers and retaining experienced ones pose different problems. The surveys asked workers what motivated them and what they saw on Election Day. Workers who saw voters encounter serious problems were less inclined to return.",
      "The percentages above cover the 18 jurisdictions in the paper’s return-intention table. The broader study included 19 jurisdictions."
    ]
  },
  "polling-place-quality": {
    lead: "Observers visited 528 polling places in 2016. Much of the variation in what they found lay between jurisdictions, even though voters experienced those differences one building at a time.",
    heading: "A voter’s route into the building",
    paragraphs: [
      "The observation teams recorded the practical steps involved in finding and entering a polling place. Visibility from the road, signs and lighting each capture a different part of that trip. Comparing sites within and across jurisdictions helps locate where improvements could reach the most voters."
    ]
  },
  "polling": {
    lead: "Students who observed polling places in 2016 said the experience taught them about elections and about how to conduct research. Many wanted to do it again.",
    heading: "Election Day as a classroom",
    paragraphs: [
      "Students took part in a coordinated field study across campuses, then answered questions about what they learned. The follow-up survey captures their own judgments about the experience, including their interest in future research and civic participation."
    ]
  },
  "presidential-particularism-divide-dollar": {
    lead: "Federal grants flowed disproportionately to states that presidents needed to win and to states they could count on. Counties represented by congressional allies also gained.",
    heading: "Three constituencies for a president",
    paragraphs: [
      "A president has reasons to court pivotal voters, reward core supporters and help members of Congress who can advance the legislative agenda. Comparing counties across state and district boundaries makes it possible to look for each pattern in the same spending records."
    ]
  },
  "prespart": {
    lead: "Disaster declarations can bring resources into a community. Closing a military base can take jobs away. Both decisions reveal how the political value of a place enters presidential choices.",
    heading: "The politics of benefits and costs",
    paragraphs: [
      "The analysis compares the geography of federal disaster declarations with the geography of proposed military base closures. A president can favor a constituency by sending help or by sparing it a loss. The base closure comparison shows why the competitiveness of the surrounding state matters."
    ]
  },
  "prespower": {
    lead: "Americans who approved of the sitting president were more willing to grant the office a wide range of powers. Their willingness also depended on the particular authority at stake.",
    heading: "Judging the president and the office",
    paragraphs: [
      "The survey asked about specific powers, from vetoing a bill to appointing judges without Senate approval. Asking separately about the incumbent lets the analysis examine how much a general principle about the office depends on who occupies it."
    ]
  },
  "private-funding": {
    lead: "Americans were wary of private money in election administration, but many were unsure whether to ban it. The case for a ban proved less persuasive in the second survey than in the first.",
    heading: "A choice between a ban and regulation",
    paragraphs: [
      "Respondents could support a ban, permit donations with or without regulation, or say they were unsure. In both surveys, random assignment determined whether someone heard the case for a ban, the case against it, both arguments or neither.",
      "Before the election, nearly half of those who heard neither argument were unsure. That leaves room for changes in opinion that a simple yes-or-no question would miss."
    ]
  },
  "public-cost-unilateral-action": {
    lead: "People can support a policy and still penalize the president for enacting it alone. In these experiments, even people who agreed with the outcome cared about the way it became policy.",
    heading: "Holding the policy constant",
    paragraphs: [
      "The survey experiments varied how a president achieved the same policy outcome. Respondents evaluated the president’s handling of the issue and indicated whether they would support the president as a candidate. The distinction shows how objections to the process can carry over into vote choice."
    ]
  },
  "rain": {
    lead: "Voters rewarded governors and presidents when disaster aid arrived. When a governor requested help and the president refused, the two officials’ parties moved in opposite directions at the polls.",
    heading: "Who made the decision?",
    paragraphs: [
      "Weather damage, a governor’s request and a president’s decision are separate events. The study matches those records to county election returns from 1970 through 2006. The electoral response to the officials’ decisions was often larger than the response to the damage itself."
    ]
  },
  "reassessment-long": {
    lead: "A campaign’s list of target states looks like a guide to its spending and travel. Reanalyzing the 1988–1996 elections shows how little certainty the original models provide about that relationship.",
    heading: "Two stages of campaign strategy",
    paragraphs: [
      "The working paper first examines how campaigns classify states. It then asks whether those classifications explain where candidates appear and where campaigns buy advertising. Reproducing the analysis with the specified statistical methods weakens the evidence at both stages."
    ]
  },
  "reassessment": {
    lead: "Do campaigns send candidates to a state because they have classified it as a battleground? A fresh analysis of the 1988–1996 campaigns finds much more uncertainty than the original study reported.",
    heading: "Revisiting the campaign models",
    paragraphs: [
      "The reassessment compares the statistical procedures described in the original article with the calculations needed to reproduce its results. Applying the stated procedures changes conclusions about how campaigns choose states and distribute resources.",
      "The table shows the estimates for candidate visits. The paper also examines television advertising, where the costs of reaching voters vary across states."
    ]
  },
  "recounts": {
    lead: "New Hampshire recounts matched initial counts more closely when officials used optical scanners to count paper ballots. The difference persisted after setting aside two unusual cases.",
    heading: "What a recount measures",
    paragraphs: [
      "The chapter compares 415 historical tabulations from 1946–1962 with evidence from 60 recounted races in the early 2000s. Although the chapter title ends in 2002, the published comparison includes 2004.",
      "A discrepancy tells us that two counts of the same ballots differ. It cannot detect every mistake in marking or handling a ballot. Even a small discrepancy can matter in a close race."
    ]
  },
  "rising-seas": {
    lead: "People who lived in places more exposed to rising seas were more likely to support climate action. The relationship was strongest among people with close ties to their communities.",
    heading: "Beyond the value of a home",
    paragraphs: [
      "The study distinguishes financial stakes, such as owning a home, from a sense of belonging to a place. Survey responses show how the relationship between exposure and policy preferences varies across both kinds of ties.",
      "The analysis also examines actual returns on climate ballot measures. Precincts at greater risk registered more support for mitigation."
    ]
  },
  "short-haul-moves": {
    lead: "Even a move across town can bring voters closer to people who share their politics. Over time, many short moves can change the partisan balance of nearby districts.",
    heading: "Following voters across ZIP codes",
    paragraphs: [
      "Voter records covering 215 metropolitan areas in nine states make it possible to compare the places people left with the places they chose. Movers tended to land among more political allies, even after accounting for other features of their destinations.",
      "The records show where people moved. They cannot establish that politics was the reason for a particular move."
    ]
  },
  "spending": {
    lead: "When federal grants to a county rose, voters tended to give more support to the incumbent president’s party. The electoral reward was larger in battleground states.",
    heading: "When voters can assign credit",
    paragraphs: [
      "County returns from 1988 through 2008 show where the incumbent party gained votes. A survey from the 2008 election adds an individual perspective. Liberal and moderate voters were particularly responsive to spending, and the party affiliations of local representatives helped clarify who deserved credit."
    ]
  },
  "unheavenly-review": {
    lead: "Who gets heard in American politics? Kay Lehman Schlozman, Sidney Verba and Henry E. Brady follow that question from individual participation to the organizations that speak for groups of citizens.",
    heading: "Two sources of unequal voice",
    paragraphs: [
      "The book documents how people with more resources participate more often. It then asks whether organizations help offset those differences by speaking for people who participate less.",
      "The review examines the authors’ evidence that organized interests also tend to represent more privileged groups. Inequality in individual participation can carry through to the collective voices that reach policymakers."
    ]
  },
  "unilateral-inaction": {
    lead: "Even when Congress was gridlocked, presidents lost support for changing policy on their own. Respondents often preferred a president who left the existing policy in place.",
    heading: "What if Congress does nothing?",
    paragraphs: [
      "The experiments gave respondents an alternative presidents often face when legislation stalls. The president could act alone or leave the status quo in place. Comparing those reactions shows that public objections to acting alone can persist even when a legislative solution is unavailable."
    ]
  },
  "unilateral-powers-public-opinion": {
    lead: "Across four national surveys, Americans gave presidents more latitude to direct agencies than to write policy or appoint judges on their own.",
    heading: "What holds views of power in place?",
    paragraphs: [
      "The surveys asked about presidential approval alongside broader beliefs about the rule of law. Both helped explain individual differences in support for unilateral powers. The ordering of the three powers remained stable across the surveys."
    ]
  },
  "urban-rural-contentment": {
    lead: "People who felt more attached to their neighborhoods tended to hold more conservative views. Rural residents reported stronger ties to their communities on average.",
    heading: "Attachment and the urban–rural divide",
    paragraphs: [
      "Population density describes where someone lives. Satisfaction and attachment describe how that person feels about living there. Considering both helps explain why residents of places with similar population densities can differ politically."
    ]
  },
  "urban-rural-gulf": {
    lead: "Distance from a city and the density of a neighborhood each help explain the urban–rural political divide. Two equally dense communities can have different politics when one lies far from a metropolitan center.",
    heading: "Two ways to measure urban life",
    paragraphs: [
      "The study links survey responses to both local population density and distance to a city. It compares people with similar personal characteristics across these settings. Differences in party identification persist even after accounting for who lives where."
    ]
  }
};
