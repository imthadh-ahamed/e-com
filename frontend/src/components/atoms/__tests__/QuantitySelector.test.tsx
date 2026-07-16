import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { QuantitySelector } from "@/components/atoms/QuantitySelector";

describe("QuantitySelector", () => {
  it("renders the current quantity", () => {
    render(<QuantitySelector quantity={3} onChange={jest.fn()} />);
    expect(screen.getByText("3")).toBeInTheDocument();
  });

  it("calls onChange with quantity + 1 when increment is clicked", async () => {
    const user = userEvent.setup();
    const onChange = jest.fn();
    render(<QuantitySelector quantity={2} onChange={onChange} />);

    await user.click(screen.getByLabelText("Increase quantity"));
    expect(onChange).toHaveBeenCalledWith(3);
  });

  it("calls onChange with quantity - 1 when decrement is clicked", async () => {
    const user = userEvent.setup();
    const onChange = jest.fn();
    render(<QuantitySelector quantity={2} onChange={onChange} />);

    await user.click(screen.getByLabelText("Decrease quantity"));
    expect(onChange).toHaveBeenCalledWith(1);
  });

  it("disables the decrement button at the minimum", () => {
    render(<QuantitySelector quantity={1} min={1} onChange={jest.fn()} />);
    expect(screen.getByLabelText("Decrease quantity")).toBeDisabled();
  });

  it("disables the increment button at the maximum", () => {
    render(<QuantitySelector quantity={5} max={5} onChange={jest.fn()} />);
    expect(screen.getByLabelText("Increase quantity")).toBeDisabled();
  });
});
