import { describe, expect, it } from "vitest";
import { getActiveSeasonalTheme } from "./seasonal-theme";

describe("getActiveSeasonalTheme", () => {
  it("no activa temas deshabilitados", () => {
    expect(
      getActiveSeasonalTheme(new Date("2026-09-18T12:00:00Z")),
    ).toBeNull();
  });

  it("no activa un tema fuera de su ventana", () => {
    expect(getActiveSeasonalTheme(new Date("2026-10-01T12:00:00Z"))).toBeNull();
  });

  it("activa el modo Navidad dentro de diciembre (1 al 25)", () => {
    expect(getActiveSeasonalTheme(new Date("2026-12-07T15:00:00Z"))).toBe(
      "navidad",
    );
    expect(getActiveSeasonalTheme(new Date("2026-12-25T15:00:00Z"))).toBe(
      "navidad",
    );
  });

  it("desactiva el modo Navidad después del 25 de diciembre", () => {
    expect(getActiveSeasonalTheme(new Date("2026-12-26T15:00:00Z"))).toBeNull();
  });
});
