
import { render, screen } from "@testing-library/react";
import App from "./App";
import React from "react";

describe("App Component", () => {

  test("renders heading", () => {
    render(<App />);

    expect(
      screen.getByText("React useContext Example")
    ).toBeInTheDocument();
  });

  test("renders second heading", () => {
    render(<App />);

    expect(
      screen.getByText(/adding one more commit 123/i)
    ).toBeInTheDocument();
  });
});