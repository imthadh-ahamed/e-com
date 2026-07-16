import { render, screen } from "@testing-library/react";
import { PriceTag } from "@/components/atoms/PriceTag";

describe("PriceTag", () => {
  it("renders the formatted amount", () => {
    render(<PriceTag amount={49.99} />);
    expect(screen.getByText("$49.99")).toBeInTheDocument();
  });

  it("shows a struck-through compare-at price when discounted", () => {
    render(<PriceTag amount={49.99} compareAtAmount={79.99} />);
    expect(screen.getByText("$49.99")).toBeInTheDocument();
    expect(screen.getByText("$79.99")).toBeInTheDocument();
  });

  it("does not render a compare-at price when there is no discount", () => {
    render(<PriceTag amount={49.99} compareAtAmount={49.99} />);
    expect(screen.queryAllByText("$49.99")).toHaveLength(1);
  });
});
