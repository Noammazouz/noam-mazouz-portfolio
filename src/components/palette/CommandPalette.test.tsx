import { fireEvent, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { renderRoute } from "../../test/renderRoute.tsx";

describe("CommandPalette", () => {
  it("reopens with an empty search after the browser closes the dialog itself", async () => {
    const user = userEvent.setup();
    renderRoute("/");
    const openButton = screen.getByRole("button", { name: /open command palette/i });
    await user.click(openButton);
    await user.type(screen.getByPlaceholderText(/jump to a section/i), "firewall");

    const dialog = screen.getByRole("dialog", { name: /command palette/i });
    dialog.removeAttribute("open");
    fireEvent(dialog, new Event("close"));

    await user.click(openButton);
    expect(screen.getByRole("dialog", { name: /command palette/i })).toBeInTheDocument();
    expect(screen.getByPlaceholderText(/jump to a section/i)).toHaveValue("");
  });

  it("says so when the email cannot be copied", async () => {
    const user = userEvent.setup();
    const writeText = vi.fn<() => Promise<void>>().mockRejectedValue(new Error("denied"));
    Object.defineProperty(navigator, "clipboard", { value: { writeText }, configurable: true });
    renderRoute("/");
    await user.click(screen.getByRole("button", { name: /open command palette/i }));
    await user.click(screen.getByRole("option", { name: /copy email/i }));
    expect(await screen.findByRole("option", { name: /copy failed/i })).toBeInTheDocument();
  });

  it("opens from the nav button and lists navigation plus actions", async () => {
    const user = userEvent.setup();
    renderRoute("/");
    expect(screen.queryByRole("dialog", { name: /command palette/i })).not.toBeInTheDocument();
    await user.click(screen.getByRole("button", { name: /open command palette/i }));
    expect(screen.getByRole("dialog", { name: /command palette/i })).toBeInTheDocument();
    expect(screen.getByPlaceholderText(/jump to a section/i)).toBeInTheDocument();
    expect(screen.getByRole("option", { name: /about/i })).toBeInTheDocument();
    expect(screen.getByRole("option", { name: /copy email/i })).toBeInTheDocument();
    expect(screen.getByRole("option", { name: /open cv/i })).toBeInTheDocument();
  });

  it("navigates from a case study to a home section", async () => {
    const user = userEvent.setup();
    renderRoute("/projects/layover-explorer");
    expect(
      await screen.findByRole("heading", { level: 1, name: /layover explorer/i }),
    ).toBeInTheDocument();
    await user.click(screen.getByRole("button", { name: /open command palette/i }));
    await user.click(screen.getByRole("option", { name: /^about/i }));
    expect(
      await screen.findByRole("heading", { level: 2, name: /engineer by degree/i }),
    ).toBeInTheDocument();
  });
});
