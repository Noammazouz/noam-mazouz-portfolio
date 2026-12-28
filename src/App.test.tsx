import { screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { renderRoute } from "./test/renderRoute.tsx";

describe("routing", () => {
  it("renders the home page with landmarks", () => {
    renderRoute("/");
    expect(screen.getByRole("heading", { level: 1, name: /noam mazouz/i })).toBeInTheDocument();
    expect(screen.getByRole("navigation", { name: /primary/i })).toBeInTheDocument();
    expect(screen.getByRole("main")).toBeInTheDocument();
    expect(screen.getByRole("contentinfo")).toBeInTheDocument();
    expect(screen.getByRole("link", { name: /skip to content/i })).toHaveAttribute("href", "#main");
  });

  it("renders a case study page lazily", async () => {
    renderRoute("/projects/layover-explorer");
    expect(
      await screen.findByRole("heading", { level: 1, name: /layover explorer/i }),
    ).toBeInTheDocument();
  });

  it("renders 404 for unknown routes and unknown projects", async () => {
    renderRoute("/nope");
    expect(screen.getByText(/no such file or directory/i)).toBeInTheDocument();
    renderRoute("/projects/nope");
    expect(await screen.findAllByText(/no such file or directory/i)).toHaveLength(2);
  });

  it("survives a malformed hash in the URL", () => {
    renderRoute("/#%");
    expect(screen.getByRole("heading", { level: 1, name: /noam mazouz/i })).toBeInTheDocument();
  });

  it("scrolls again when the same section link is clicked twice", async () => {
    const user = userEvent.setup();
    renderRoute("/");
    const scroll = vi.spyOn(Element.prototype, "scrollIntoView");
    const about = within(screen.getByRole("navigation", { name: /primary/i })).getByRole("link", {
      name: /^about$/i,
    });
    await user.click(about);
    const afterFirst = scroll.mock.calls.length;
    await user.click(about);
    expect(scroll.mock.calls.length).toBeGreaterThan(afterFirst);
  });

  it("external links are hardened", () => {
    renderRoute("/");
    for (const link of screen.getAllByRole("link")) {
      if (link.getAttribute("target") === "_blank") {
        expect(link).toHaveAttribute("rel", "noopener noreferrer");
      }
    }
  });
});
