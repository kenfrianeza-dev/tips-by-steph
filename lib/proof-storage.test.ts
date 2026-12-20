import { describe, expect, it } from "vitest";
import { isProofFilename } from "./proof-storage";

describe("proof filenames", () => {
  it("accepts only uuid png or jpg names", () => {
    expect(isProofFilename("11111111-1111-4111-8111-111111111111.png")).toBe(true);
    expect(isProofFilename("11111111-1111-4111-8111-111111111111.jpg")).toBe(true);
    expect(isProofFilename("11111111-1111-4111-8111-111111111111.jpeg")).toBe(false);
    expect(isProofFilename("../secret.png")).toBe(false);
    expect(isProofFilename("dev-skip")).toBe(false);
  });
});
