import { describe, expect, it } from "vitest";
import { localeFromPathname, priceEs, toEnPath, toEsPath } from "@/lib/i18n";

describe("EN/ES path mapping", () => {
  it("maps translated pages to their Spanish twin", () => {
    expect(toEsPath("/")).toBe("/es");
    expect(toEsPath("/services")).toBe("/es/services");
    expect(toEsPath("/services/web-design")).toBe("/es/services/web-design");
    expect(toEsPath("/work")).toBe("/es/work");
    expect(toEsPath("/contact")).toBe("/es/contact");
    expect(toEsPath("/book")).toBe("/es/book");
  });

  it("sends English-only pages to the Spanish home", () => {
    expect(toEsPath("/journal")).toBe("/es");
    expect(toEsPath("/journal/some-post")).toBe("/es");
    expect(toEsPath("/store")).toBe("/es");
    expect(toEsPath("/admin")).toBe("/es");
    expect(toEsPath("/login")).toBe("/es");
    expect(toEsPath("/work/wicked-smokes")).toBe("/es");
  });

  it("maps Spanish pages back to their English twin", () => {
    expect(toEnPath("/es")).toBe("/");
    expect(toEnPath("/es/services")).toBe("/services");
    expect(toEnPath("/es/services/web-design")).toBe("/services/web-design");
    expect(toEnPath("/es/work")).toBe("/work");
    expect(toEnPath("/es/contact")).toBe("/contact");
    expect(toEnPath("/es/book")).toBe("/book");
    expect(toEnPath("/es/nope")).toBe("/");
  });

  it("detects locale from the pathname", () => {
    expect(localeFromPathname("/")).toBe("en");
    expect(localeFromPathname("/services")).toBe("en");
    expect(localeFromPathname("/es")).toBe("es");
    expect(localeFromPathname("/es/services")).toBe("es");
    expect(localeFromPathname("/espanol")).toBe("en");
  });

  it("localizes monthly price suffixes only", () => {
    expect(priceEs("$19.99/mo")).toBe("$19.99/mes");
    expect(priceEs("$375")).toBe("$375");
  });
});
