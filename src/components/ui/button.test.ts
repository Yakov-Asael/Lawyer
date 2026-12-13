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


describe("buttonVariants keeps the custom text-trim utility", () => {
  for (const variant of ["brass", "ink", "ghost", "line"] as const) {
    it(variant, () => {
      expect(buttonVariants({ variant }).split(" ")).toContain("text-trim");
    });
  }
});

describe("cn and text-trim", () => {
  it("a later leading-* replaces text-trim, and real text conflicts still resolve", async () => {
    const { cn } = await import("@/lib/utils");
    expect(cn("text-trim", "leading-tight")).toBe("leading-tight");
    expect(cn("text-trim text-ink", "text-stone")).toBe("text-trim text-stone");
  });
});
