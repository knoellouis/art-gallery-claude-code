import "@testing-library/jest-dom/vitest";

// The app saves favorites and comments in localStorage; start every test empty.
afterEach(() => {
  localStorage.clear();
});
