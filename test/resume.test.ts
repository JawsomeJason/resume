import assert from "node:assert/strict";
import { test } from "node:test";
import resume from "../resume.config.ts";
import { defineResume, formatMonth, letterCount, sectionCode } from "../src/resume.ts";

const { experience, site } = resume;
const [current] = experience.roles;

test("rejects a role that ends before it starts", () => {
  const roles = [{ ...current, end: "2020-01" }];
  assert.throws(() => defineResume({ ...resume, experience: { ...experience, roles } }), /cannot end before it starts/);
});

test("rejects roles out of order", () => {
  const roles = experience.roles.toReversed();
  assert.throws(() => defineResume({ ...resume, experience: { ...experience, roles } }), /newest first/);
});

test("rejects a link that is not https or mailto", () => {
  const roles = [{ ...current, href: "http://example.com" }];
  assert.throws(() => defineResume({ ...resume, experience: { ...experience, roles } }), /roles\[0\]\.href/);
});

test("rejects a site address or language the build cannot use", () => {
  assert.throws(() => defineResume({ ...resume, site: { ...site, url: "mailto:a@example.com" } }), /site\.url/);
  assert.throws(() => defineResume({ ...resume, site: { ...site, lang: "en_US" } }), /language tag such as en-US/);
});

test("formats months without a time zone shift", () => {
  assert.equal(formatMonth("2016-04", "en-US"), "Apr 2016");
});

test("section codes count their rows", () => {
  assert.equal(sectionCode("WE", 9), "WE-09");
  assert.equal(sectionCode("WE", 12), "WE-12");
});

test("wide letters take more room in the name bar", () => {
  assert.equal(letterCount("Jason"), 5);
  assert.equal(letterCount("Emma"), 5);
});
