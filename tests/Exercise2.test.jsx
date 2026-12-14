import { render, fireEvent, screen, waitFor } from "@testing-library/react";
import { afterEach, beforeEach, expect, vi } from "vitest";
import axios from "axios";
import App from "../src/App";
import fs from "fs";
import path from "path";

const books = [
  "Harry Potter and the Sorcerer's Stone",
  "Harry Potter and the Chamber of Secrets",
  "Harry Potter and the Prisoner of Azkaban",
  "Harry Potter and the Goblet of Fire",
  "Harry Potter and the Order of the Phoenix",
  "Harry Potter and the Half-Blood Prince",
].map((title, index) => ({
  key: `/works/OL${index}W`,
  title,
}));

beforeEach(() => {
  vi.spyOn(axios, "get").mockResolvedValue({ data: { docs: books } });
});

afterEach(() => {
  vi.restoreAllMocks();
});

describe("Exercise 2", () => {
  it("displays search results as the user types in the input field", async () => {
    render(<App />);
    const searchBox = screen.getByRole("textbox");

    fireEvent.change(searchBox, { target: { value: "Harry Potter" } });

    await waitFor(() => {
      const bookTitleElements = screen.getAllByText(/Harry Potter/);
      expect(bookTitleElements.length).toBeGreaterThan(5);
    });

    expect(axios.get).toHaveBeenCalledWith(
      "https://openlibrary.org/search.json",
      { params: { q: "Harry Potter" } },
    );
  });

  it("shows the error returned by Open Library", async () => {
    axios.get.mockRejectedValueOnce({
      message: "Request failed with status code 422",
      response: { data: { error: "Query too short" } },
    });

    render(<App />);
    fireEvent.change(screen.getByRole("textbox"), {
      target: { value: "React" },
    });

    expect(await screen.findByRole("alert")).toHaveTextContent(
      "Query too short",
    );
  });

  it("renders with 'useEffect' in the output", async () => {
    const exercisePath = path.join(process.cwd(), "src", "App.jsx");

    const data = fs.readFileSync(exercisePath, "utf8");

    expect(data).toMatch(/useEffect/);
  });

  it("renders with 'useState' in the output", async () => {
    const exercisePath = path.join(process.cwd(), "src", "App.jsx");

    const data = fs.readFileSync(exercisePath, "utf8");

    expect(data).toMatch(/useState/);
  });

  it("renders with 'key' in the output", () => {
    const exercisePath = path.join(process.cwd(), "src", "App.jsx");

    const data = fs.readFileSync(exercisePath, "utf8");

    expect(data).toMatch(/key/);
  });
});
