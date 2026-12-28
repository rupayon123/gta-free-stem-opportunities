import assert from "node:assert/strict";
import test from "node:test";
import { seriesEvidence } from "./seriesEvidence";
import { explicitLibraryGrades, inferLibraryOpportunityAges, inferLibraryOpportunityCategory, isLibraryOpportunityStemRelevant } from "./libraryOpportunityClassification";
import { searchOpportunities } from "./search";
import type { LanguageCode, Opportunity } from "./types";

// Synthetic, date-independent counterexamples derived from the library feed.
// These rows never enter the published catalogue or the age/distance filters.
function example(id: string, title: string, description: string, overrides: Partial<Opportunity> = {}): Opportunity {
  return {
    id, title, description, summary: description,
    organization: "Example Public Library", provider: "Example Public Library",
    type: "One-time event", category: "Coding & Robotics", categories: ["STEM", "Coding & Robotics"],
    communityFocus: ["Open to all"], city: "Toronto", region: "Toronto", address: "Example branch",
    latitude: 43.65, longitude: -79.38, virtual: false, startDate: "2027-01-09T12:00:00-05:00",
    ageMin: 6, ageMax: 12, ages: { min: 6, max: 12 }, grades: [], language: ["en"], languages: ["en"],
    cost: "Free to join", sourceUrl: "https://example.invalid/fixture", registrationUrl: "https://example.invalid/fixture",
    lastChecked: "2026-12-21", lastSeen: "2026-12-21", lastVerified: "2026-12-21", status: "active",
    accessibility: [], equipment: "Check with provider", food: "Check with provider", capacity: "Check with provider",
    commitment: "One session", providerContact: "", freeStatusProof: "Synthetic search fixture",
    trustedSource: true, volunteerHoursEligible: false, coopEligible: false, paidPosition: false,
    tags: ["coding & robotics", "science & engineering", "school age children (6-12)"], sources: [],
    ...overrides
  };
}

const items = [
  example("series", "After School Club", "Kids can try out block coding in our workshop."),
  example("robot", "Robot Builders", "Steer a robot with a remote control."),
  example("python", "Python Coding for Kids", "A beginner class for children."),
  example("scratch", "Scratch Coding", "Code a maze using Scratch."),
  example("scratch-art", "Scratch Art", "Reveal a pattern using paper and a stylus."),
  example("blender", "Blender", "Create a model from scratch."),
  example("ai", "AI Basics", "Learn about artificial intelligence.", {
    categories: ["STEM", "AI & Digital Media"], category: "AI & Digital Media", ages: { min: 13, max: 17 }, tags: ["teens"]
  }),
  example("painting", "Digital Painting for Teens", "Create digital illustrations.", {
    categories: ["STEM", "AI & Digital Media"], category: "AI & Digital Media", ages: { min: 13, max: 17 }, tags: ["teens"]
  }),
  example("genealogy", "Genetic Genealogy", "Learn the science behind family trees.", {
    ages: { min: 18 }, tags: ["science & engineering", "adults"]
  }),
  example("circuits", "Family Science", "Build a circuit with your family.", { city: "Markham", region: "York" })
];
const ids = (query: string, language: LanguageCode = "en") =>
  searchOpportunities(items, query, language).map(item => item.id);

test("combined subject labels alone do not establish either subject", () => {
  assert.deepEqual(ids("robotics for kids"), ["robot"]);
  assert.deepEqual(ids("coding for kids").sort(), ["python", "scratch", "series"]);
  assert.deepEqual(ids("scratch coding"), ["scratch"]);
  assert.deepEqual(ids("AI for teens"), ["ai"]);
  assert.deepEqual(ids("coding robotics"), []);
  assert.deepEqual(ids("family science"), ["circuits"]);
  assert(!ids("family STEM").includes("scratch-art"));
  assert.equal(ids("").length, items.length);
});

test("direct title evidence beats incidental body words, with all constraints retained", () => {
  assert.equal(ids("free coding classes for kids")[0], "python");
  assert.deepEqual(ids("coding for kids zzzxyz"), []);
  assert.deepEqual(ids("coding for kids 2035-08-22"), []);
  assert.deepEqual(ids("coding for kids Markham"), []);
  assert.deepEqual(ids("coding for kids near me"), []);
  assert.deepEqual(ids("codng for kids"), ids("coding for children"));
  assert.deepEqual(ids("robtics for kids"), ids("robotics for children"));
});

test("multilingual requests use the same evidence without loosening other terms", () => {
  assert.deepEqual(ids("je cherche de la robotique pour enfants"), ["robot"]);
  assert.deepEqual(ids("quiero robótica para niños"), ["robot"]);
  assert.deepEqual(ids("我想找儿童机器人"), ["robot"]);
  assert.deepEqual(ids("儿童编程", "zh").sort(), ids("coding for kids").sort());
  assert.deepEqual(ids("robotique pour enfants Markham"), []);
  assert.deepEqual(ids("儿童编程 zzzxyz"), []);
});

test("multiword technical subjects need evidence of the phrase", () => {
  const rows = [
    example("learning", "Machine Learning", "Learn data science."),
    example("printer", "Introduction to 3D Printing", "Prepare the machine by learning the controls."),
    example("models", "3D Modelling", "Build a model in Blender.", { tags: ["3D printing"] }),
    example("databases", "Science Fair", "Record data in a spreadsheet.")
  ];
  const matches = (query: string) => searchOpportunities(rows, query).map(row => row.id);
  assert.deepEqual(matches("machine learning"), ["learning"]);
  assert.deepEqual(matches("3D printing"), ["printer"]);
  assert.deepEqual(matches("data science"), ["learning"]);
});

test("a series uses only its Toronto session, preserving ordinary descriptions", () => {
  const description = "We rotate Lego and robots. Sunday, January 31, 2027 - Fun with Robots Sunday, February 7, 2027 - Craft";
  const month = "January: Snap Circuits February: Dash & Dot March: Lego";
  const reverse = "Dash: December 7, 14 Sphero: January 3, 10, February 7";
  assert.equal(seriesEvidence(description, "2027-02-01T00:30:00Z"), "Fun with Robots");
  assert.equal(seriesEvidence(description, "2027-02-07"), "Craft");
  assert.equal(seriesEvidence(description, "2027-05-09"), "");
  assert.equal(seriesEvidence(month, "2027-02-07"), "Dash & Dot");
  assert.equal(seriesEvidence(reverse, "2027-01-10"), "Sphero");
  assert.equal(seriesEvidence("Monday, January 4 | Maths Monday, January 11 | Ozobots", "2027-01-04"), "Maths");
  assert.equal(seriesEvidence("Each Friday a different craft or activity! Activities include robots.", "2027-01-04"), "");
  assert.equal(seriesEvidence("A different STEM-themed activity every Sunday the library is open. Topics include robotics.", "2027-01-04"), "");
  assert.equal(seriesEvidence("Join the robot lab in February", "2027-02-07"), undefined);
  const sessions = [
    example("active", "Science Sundays", description, { startDate: "2027-01-31" }),
    example("craft", "Science Sundays", description, { startDate: "2027-02-07" }),
    example("monthly", "STEM Sundays", month, { startDate: "2027-01-03" }),
    example("unknown", "Family Games", "Activities change each week. Choose a robot or a board game."),
    example("film", "PA Day Movie: The Wild Robot", "Join us for a screening.", {
      category: "Library & Community", categories: ["Library & Community"], tags: ["culture, arts & entertainment"]
    })
  ];
  assert.deepEqual(searchOpportunities(sessions, "robotics for kids").map(row => row.id), ["active"]);
  assert.deepEqual(searchOpportunities(sessions, "kids art").map(row => row.id), ["craft"]);
  assert.deepEqual(searchOpportunities(sessions, "PA Day Movie: The Wild Robot").map(row => row.id), ["film"]);
});

test("explicit grades and youth audiences do not turn into guessed age cutoffs", () => {
  const mixed = { title: "Winning Canadian Scholarships", categories: ["adult", "youth"], description: "Study support" };
  assert.deepEqual(inferLibraryOpportunityAges(mixed), { min: 0, ageLabel: "Youth and adults" });
  const workshop = { ...mixed, title: "Math Class (Grades 10–12)", categories: ["youth"] };
  assert.deepEqual(explicitLibraryGrades(workshop), { label: "Grades 10–12", grades: ["10","11","12"] });
  assert.deepEqual(inferLibraryOpportunityAges(workshop), { min: 0, ageLabel: "Grades 10–12" });
  assert.deepEqual(inferLibraryOpportunityAges({ ...workshop, description: "For ages 15–18." }), { min: 15, max: 18 });
  assert.equal(explicitLibraryGrades({ ...workshop, title: "Grades 9–15" }), undefined);
  assert.equal(explicitLibraryGrades({ ...workshop, title: "Grades 6–1" }), undefined);
  for (const description of ["Sphero", "Dash and Dot", "Programming for kids", "Blue Bots"]) {
    const row = { title: "After School Club", categories: ["children"], description };
    assert.equal(isLibraryOpportunityStemRelevant(row), true, description);
    assert.equal(inferLibraryOpportunityCategory(row), "Coding & Robotics", description);
  }
});

import {groupSessions} from "./sessionGroups";
test("equivalent sessions share a card without changing the selected source, age or date",()=>{
  const row=example("tpl-rss-1","Robotics Club","Build a robot at the library.");
  const later={...row,id:"tpl-rss-2",startDate:"2027-01-17T14:00:00Z",sourceUrl:"https://example.invalid/later"};
  const laterBranch={...later,id:"tpl-rss-3",address:"Different branch"};
  const older={...later,id:"tpl-rss-4",ageMin:16};
  const different={...later,id:"tpl-rss-5",description:"Program an obstacle course."};
  const grouped=groupSessions([later,laterBranch,row,older,different]);
  assert.equal(grouped.length,4);
  assert.deepEqual(grouped[0],[row,later]);
  assert.deepEqual(groupSessions([later,row],true),[[later],[row]]);
});
test("organization names and quoted phrases cannot match incidental misspellings",()=>{
  const rows=[example("civil","Civil society","A discussion of civil society and tech in Toronto."),
    example("civic","Civic Tech Toronto","A workshop on civic projects."),example("circuit","Learn to code","Explore a new robot workshop.")];
  assert.deepEqual(searchOpportunities(rows,"Civic Tech Toronto").map(row=>row.id),["civic"]);
  assert.deepEqual(searchOpportunities(rows,'"robot workshop"').map(row=>row.id),["circuit"]);
  assert.deepEqual(searchOpportunities(rows,'"robot code"').map(row=>row.id),[]);
});
test("Ontario Tech robotics requires the university name as a phrase",()=>{
  const rows=[
    example("city","Robotics for beginners","Use new technology to practise coding.",{address:"Markham, Ontario"}),
    example("province","Ontario technology club","Come build a robot."),
    example("university","FIRST Robotics Canada Scholarship","Ontario Tech University welcomes applications.")
  ];
  for(const q of ["Ontario Tech robotics","ONTARIO   TECH","Ontario Tech"]) {
    assert.deepEqual(searchOpportunities(rows,q).map(row=>row.id),["university"]);
  }
  assert.ok(searchOpportunities(rows,"robotics").some(row=>row.id==="city"));
});
