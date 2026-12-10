import { countryOptions } from "../../src/lib/countries";
import { NEIGHBOURS } from "../../src/lib/neighbours";

describe("neighbours", () => {
  it("writes every border on both sides, between known countries", () => {
    const known = new Set(countryOptions("en").map(([code]) => code));
    for (const [code, neighbours] of Object.entries(NEIGHBOURS)) {
      expect(known, code).toContain(code);
      for (const neighbour of neighbours) {
        expect(known, `${code} → ${neighbour}`).toContain(neighbour);
        expect(NEIGHBOURS[neighbour], `${neighbour} → ${code}`).toContain(code);
      }
    }
  });

  it("knows the borders the scene crosses most", () => {
    expect(NEIGHBOURS.CH).toEqual(["AT", "DE", "FR", "IT", "LI"]);
    expect(NEIGHBOURS.FR).toEqual(
      expect.arrayContaining(["BE", "CH", "DE", "ES", "IT", "LU"]),
    );
    expect(NEIGHBOURS.JP).toBeUndefined();
  });
});
