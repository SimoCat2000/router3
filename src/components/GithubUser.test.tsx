import { render, screen, waitFor } from "@testing-library/react";
import { vi, describe, it, expect, beforeEach, afterEach } from "vitest";
import { MemoryRouter, Route, Routes } from "react-router-dom";
import { GithubUser } from "../GithubUser";

describe("GithubUser component (con React Router)", () => {
  beforeEach(() => {
    vi.spyOn(global, "fetch").mockResolvedValue({
      json: async () => ({
        login: "SimoneCatalani",
        avatar_url: "https://avatar.com/simone.png",
        html_url: "https://github.com/SimoneCatalani"
      }),
    } as unknown as Response);
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  it("mostra i dati GitHub dell’utente indicato nella rotta", async () => {
    render(
      <MemoryRouter initialEntries={["/users/SimoneCatalani"]}>
        <Routes>
          <Route path="/users/:username" element={<GithubUser />} />
        </Routes>
      </MemoryRouter>
    );

    expect(screen.getByText(/Loading/i)).toBeInTheDocument();

    await waitFor(() => {
      expect(screen.getByText("SimoneCatalani")).toBeInTheDocument();
    });

    expect(screen.getByRole("img")).toHaveAttribute("src", "https://avatar.com/simone.png");
    expect(screen.getByRole("link")).toHaveAttribute("href", "https://github.com/SimoneCatalani");
  });
});
