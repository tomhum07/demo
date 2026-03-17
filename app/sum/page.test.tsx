import React from "react";
import { fireEvent, render, screen } from "@testing-library/react";
import SumPage, { calculateSum } from "./page";

describe("SumPage - unit tests", () => {
  it("returns the sum for two valid integers", () => {
    expect(calculateSum("10", "25")).toBe("35");
  });

  it("returns the sum for decimal numbers", () => {
    expect(calculateSum("1.5", "2.25")).toBe("3.75");
  });

  it("returns an error message when either value is invalid", () => {
    expect(calculateSum("", "8")).toBe("Vui lòng nhập số hợp lệ");
  });
});

describe("SumPage - integration tests", () => {
  it("renders two input fields, a calculate button, and a result field", () => {
    render(<SumPage />);

    expect(screen.getByRole("heading", { name: "Tính tổng 2 số" })).toBeInTheDocument();
    expect(screen.getByLabelText("Số thứ nhất")).toBeInTheDocument();
    expect(screen.getByLabelText("Số thứ hai")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Tính tổng" })).toBeInTheDocument();
    expect(screen.getByLabelText("Kết quả")).toBeInTheDocument();
  });

  it("shows the calculated result after the user enters two valid numbers", () => {
    render(<SumPage />);

    fireEvent.change(screen.getByLabelText("Số thứ nhất"), {
      target: { value: "12" },
    });
    fireEvent.change(screen.getByLabelText("Số thứ hai"), {
      target: { value: "8" },
    });
    fireEvent.click(screen.getByRole("button", { name: "Tính tổng" }));

    expect(screen.getByLabelText("Kết quả")).toHaveValue("20");
  });

  it("shows a validation message when one of the inputs is empty", () => {
    render(<SumPage />);

    fireEvent.change(screen.getByLabelText("Số thứ nhất"), {
      target: { value: "5" },
    });
    fireEvent.change(screen.getByLabelText("Số thứ hai"), {
      target: { value: "" },
    });
    fireEvent.click(screen.getByRole("button", { name: "Tính tổng" }));

    expect(screen.getByLabelText("Kết quả")).toHaveValue("Vui lòng nhập số hợp lệ");
  });
});