import "@testing-library/jest-dom/extend-expect";
import { configure } from "@testing-library/react";
import "whatwg-fetch";
import { server } from "mocks/server";
import { jestPreviewConfigure } from "jest-preview";

import "./stylesheets/base.css";

// Set default timeout for waitFor, findBy... 5000ms
configure({
  asyncUtilTimeout: 5000,
});

// Set timeout 10s for a test
jest.setTimeout(10000);

jestPreviewConfigure({
  autoPreview: true,
});

beforeAll((done) => {
  server.listen();
  done();
});
beforeEach(() => {
  server.resetHandlers();
});
afterEach(() => {
  // Reset pathname to `/` after each test.
  window.history.pushState({}, "", "/");

  // Reset all mock after each test
  jest.clearAllMocks();
});

// Clean up after the tests are finished.
afterAll(() => {
  server.close();
});

// This will set to dark mode and desktop mode
let matches = true;

// Set true if you want `useMedia` return false. Default: true
export function setMatchesMedia(boolean: boolean) {
  matches = boolean;
}

function getMatchesMedia() {
  return matches;
}

window.matchMedia = (query) => {
  return {
    matches: getMatchesMedia(),
    media: query,
    onchange: null,
    addEventListener: jest.fn(),
    removeEventListener: jest.fn(),
    dispatchEvent: jest.fn(),
    addListener: jest.fn(),
    removeListener: jest.fn(),
  };
};
window.open = jest.fn();
window.scrollTo = jest.fn();

// @ts-expect-error JSDOM does not support IntersectionObserver
window.IntersectionObserver = function () {
  return {
    observe: jest.fn(),
    unobserve: jest.fn(),
    disconnect: jest.fn(),
    takeRecords: jest.fn(),
  };
};
