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
    expect(toEsPath("/work/wicked-smokes")).toBe("/es/work/wicked-smokes");
    expect(toEsPath("/about")).toBe("/es/about");
    expect(toEsPath("/studio")).toBe("/es/studio");
    expect(toEsPath("/transmissions")).toBe("/es/transmissions");
    expect(toEsPath("/lab")).toBe("/es/lab");
    expect(toEsPath("/lab/ledger")).toBe("/es/lab/ledger");
    expect(toEsPath("/lab/relay")).toBe("/es/lab/relay");
    expect(toEsPath("/lab/house")).toBe("/es/lab/house");
    expect(toEsPath("/privacy")).toBe("/es/privacy");
    expect(toEsPath("/terms")).toBe("/es/terms");
    expect(toEsPath("/refund")).toBe("/es/refund");
    expect(toEsPath("/store")).toBe("/es/store");
    expect(toEsPath("/store/telegram-auto-responder-script")).toBe("/es/store/telegram-auto-responder-script");
    expect(toEsPath("/cart")).toBe("/es/cart");
    expect(toEsPath("/login")).toBe("/es/login");
    expect(toEsPath("/register")).toBe("/es/register");
    expect(toEsPath("/forgot-password")).toBe("/es/forgot-password");
    expect(toEsPath("/reset-password")).toBe("/es/reset-password");
    expect(toEsPath("/verify-email")).toBe("/es/verify-email");
    expect(toEsPath("/portal")).toBe("/es/portal");
    expect(toEsPath("/portal/orders")).toBe("/es/portal/orders");
    expect(toEsPath("/portal/invoices/abc123")).toBe("/es/portal/invoices/abc123");
    expect(toEsPath("/portal/billing")).toBe("/es/portal/billing");
    expect(toEsPath("/portal/settings")).toBe("/es/portal/settings");
    expect(toEsPath("/offline")).toBe("/es/offline");
  });

  it("sends English-only pages to the Spanish home", () => {
    expect(toEsPath("/journal")).toBe("/es");
    expect(toEsPath("/journal/some-post")).toBe("/es");
    expect(toEsPath("/admin")).toBe("/es");
    expect(toEsPath("/admin/orders")).toBe("/es");
    expect(toEsPath("/owner")).toBe("/es");
  });

  it("maps Spanish pages back to their English twin", () => {
    expect(toEnPath("/es")).toBe("/");
    expect(toEnPath("/es/services")).toBe("/services");
    expect(toEnPath("/es/services/web-design")).toBe("/services/web-design");
    expect(toEnPath("/es/work")).toBe("/work");
    expect(toEnPath("/es/contact")).toBe("/contact");
    expect(toEnPath("/es/book")).toBe("/book");
    expect(toEnPath("/es/work/wicked-smokes")).toBe("/work/wicked-smokes");
    expect(toEnPath("/es/about")).toBe("/about");
    expect(toEnPath("/es/lab/house")).toBe("/lab/house");
    expect(toEnPath("/es/privacy")).toBe("/privacy");
    expect(toEnPath("/es/store")).toBe("/store");
    expect(toEnPath("/es/store/telegram-auto-responder-script")).toBe("/store/telegram-auto-responder-script");
    expect(toEnPath("/es/cart")).toBe("/cart");
    expect(toEnPath("/es/login")).toBe("/login");
    expect(toEnPath("/es/portal")).toBe("/portal");
    expect(toEnPath("/es/portal/invoices/abc123")).toBe("/portal/invoices/abc123");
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
