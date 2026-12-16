import { render, screen } from "@testing-library/react";
import App from "./App";

describe("App", () => {
  it("renders the Art Gallery heading", () => {
    render(<App />);
    expect(
      screen.getByRole("heading", { name: "Art Gallery" })
    ).toBeInTheDocument();
  });
});
