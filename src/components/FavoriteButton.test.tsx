import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import FavoriteButton from "./FavoriteButton";

describe("FavoriteButton", () => {
  it("shows a favorite button that is not pressed for a non-favorite", () => {
    render(<FavoriteButton isFavorite={false} onToggleFavorite={() => {}} />);

    expect(screen.getByRole("button", { name: "Favorite" })).toHaveAttribute(
      "aria-pressed",
      "false"
    );
  });

  it("shows a pressed favorite button for a favorite", () => {
    render(<FavoriteButton isFavorite={true} onToggleFavorite={() => {}} />);

    expect(screen.getByRole("button", { name: "Favorite" })).toHaveAttribute(
      "aria-pressed",
      "true"
    );
  });

  it("calls onToggleFavorite when clicked", async () => {
    const user = userEvent.setup();
    const onToggleFavorite = vi.fn();
    render(
      <FavoriteButton isFavorite={false} onToggleFavorite={onToggleFavorite} />
    );

    await user.click(screen.getByRole("button", { name: "Favorite" }));

    expect(onToggleFavorite).toHaveBeenCalledTimes(1);
  });
});
