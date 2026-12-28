import assert from "node:assert/strict";
import test from "node:test";
import { localSeason, isLook } from "./seasons";
test("Toronto local midnight, leap day and the end of winter", () => {
  for (const [at, expected] of [
    ["2026-12-01T04:59Z","classic"],["2026-12-01T05:00Z","winter"],["2027-02-01T04:59Z","winter"],
    ["2027-02-01T05:00Z","valentine"],["2027-03-01T04:59Z","valentine"],["2027-03-01T05:00Z","classic"],
    ["2028-02-29T12:00Z","valentine"],["2027-07-04T18:00Z","classic"]
  ]) assert.equal(localSeason(new Date(at)),expected);
  assert.equal(localSeason(new Date("2027-02-14"),"classic"),"classic");
  assert.equal(isLook("unknown"),false);
});
