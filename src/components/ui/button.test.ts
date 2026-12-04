import { describe, expect, it } from "vitest";
import { buttonVariants } from "./button";

describe("buttonVariants", () => {
  it("lets a variant's border replace the base transparent border", () => {
    const line = buttonVariants({ variant: "line" }).split(" ");
    expect(line).toContain("border-ink");
    expect(line).not.toContain("border-transparent");
  });
  it("keeps the transparent border for variants without their own", () => {
    expect(buttonVariants({ variant: "brass" }).split(" ")).toContain("border-transparent");
  });
});

