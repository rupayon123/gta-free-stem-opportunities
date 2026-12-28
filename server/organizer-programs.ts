import type { ReviewedProgram } from "../lib/community";

// The review date changes only after a human checks the organizer's terms again.
export const programs:ReviewedProgram[] = [
  {
    id:"community-civic-574",title:"Forecast an election with Toronto data",provider:"Civic Tech Toronto",
    startDate:"2027-01-05T19:00:00-05:00",endDate:"2027-01-05T21:00:00-05:00",
    where:"Toronto or online",format:"Hybrid",audience:"No age range listed. Ask the organizer before bringing children.",
    categories:["STEM","Library & Community"],cities:["Toronto"],regions:["Toronto"],
    topics:["data science","civic tech","election prediction","math","statistics","meetup"],artwork:"ideas",
    description:"See how much you can predict about a Toronto election with very little data. Explore the assumptions behind a forecast at Civic Meetup #574.",
    nextStep:"RSVP through Civic Tech Toronto. Check the event page for the venue and online access.",
    sourceUrl:"https://guild.host/events/civic-meetup-574-predicting-owkf0c",
    postUrl:"https://bsky.app/profile/civictechto.bsky.social/post/3n5b5flox7k2o",
    reviewedAt:"2026-12-28T18:29:01.153Z"
  },
  {
    id:"community-rasc-sundial", title:"Recreational Astronomy Night",provider:"RASC Toronto",
    startDate:"2027-01-06T19:30:00-05:00",endDate:"2027-01-06T21:30:00-05:00",
    where:"York University, Toronto or online", format:"Hybrid",ageRange:"everyone",audience:"Everyone is welcome.",
    categories:["STEM","Science & Engineering","Library & Community"],cities:["Toronto"],regions:["Toronto"],
    topics:["astronomy","science","space","stars","weather","family","kids","teens","adults","livestream"],artwork:"science",
    description:"Learn what to spot in January’s sky, why York’s sundial changes at the solstice and how to predict frost and fog.",
    nextStep:"Join in Room 317 of the Petrie Science Building, 4700 Keele St., or follow the livestream on the event page. No registration needed. Observatory tours are separate.",
    sourceUrl:"https://rascto.ca/events/recreational-astronomy-night-january-6-2027",reviewedAt:"2026-12-28T18:29:00.733Z"
  },
  {
    id:"community-robots-brampton",title:"Robots That Decide",provider:"Black Boys Code Canada",
    startDate:"2027-01-30T11:00:00-05:00",endDate:"2027-01-30T15:00:00-05:00",
    where:"Sheridan College, Brampton",format:"In person",ageRange:[8,17],blackFocused:true,
    audience:"Boys ages 8–17. This program supports Black youth. Beginners are welcome.",
    categories:["STEM","Coding & Robotics","Science & Engineering"],cities:["Brampton"],regions:["Peel"],
    topics:["robotics","coding","engineering","kids","teens","children","workshop","programming","robots","LEGO"],artwork:"engineering",
    description:"Build a LEGO SPIKE Prime robot that responds to sensors. Start with movement patterns or program an obstacle course in Python.",
    nextStep:"Choose Brampton under View locations, then Register. Kits and iPads are provided at Davis Campus, 7899 McLaughlin Road. Check for space before travelling.",
    sourceUrl:"https://blackboyscode.ca/programs/robots-that-decide/",reviewedAt:"2026-12-28T18:29:00.916Z"
  },
  {
    id:"community-technology-after-school",title:"Technology After School",provider:"Black Boys Code Canada",
    startDate:"2027-02-03T17:00:00-05:00",endDate:"2027-02-03T19:00:00-05:00",applyBy:"2027-01-27T17:00:00-05:00",
    series:"Seven Wednesdays, February 3 to March 17, 5–7 pm Toronto time.",
    where:"Toronto and Brampton chapters",format:"Online",ageRange:[8,14],blackFocused:true,
    audience:"Black boys ages 8–14, including beginners.",
    categories:["STEM","Coding & Robotics","AI & Digital Media"],cities:["Toronto","Brampton"],regions:["Toronto","Peel"],
    topics:["AI","artificial intelligence","coding","math","kids","teens","children","programming","virtual","classes","workshop"],artwork:"code",
    description:"Use math to solve coding problems, move from blocks to Python in EduBlocks and practise using AI responsibly.",
    nextStep:"Choose Toronto or Brampton under Register by location. One registration covers all seven Zoom sessions. You’ll need a desktop or laptop with internet access. Phones and tablets aren’t supported.",
    sourceUrl:"https://blackboyscode.ca/programs/technology-after-school/",reviewedAt:"2026-12-28T18:29:00.953Z"
  }
];
