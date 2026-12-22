import { describe, expect, it } from "vitest";
import { site } from "@content/data";
import { breadcrumbJsonLd, jsonLdScript, officeJsonLd, serviceJsonLd } from "./structured-data";

const data = officeJsonLd(site.office, {
  url: "https://example.co.il/",
  image: "https://example.co.il/og.png",
  description: site.seo.description,
});

describe("officeJsonLd", () => {
  it("copies name, address and phone byte for byte from office (NAP)", () => {
    expect(data["@type"]).toBe("LegalService");
    expect(data.name).toBe(site.office.name);
    expect(data.address.streetAddress).toBe(site.office.address);
    expect(data.address.addressLocality).toBe(site.office.city);
    expect(data.telephone).toBe(site.office.phoneE164);
    expect(data.areaServed.name).toBe(site.office.city);
  });

  it("publishes the structured hours, not the visible sentence", () => {
    expect(data.openingHoursSpecification).toEqual({
      "@type": "OpeningHoursSpecification",
      dayOfWeek: site.office.openingHours!.days,
      opens: site.office.openingHours!.opens,
      closes: site.office.openingHours!.closes,
    });
  });

  it("leaves hours out when they are unknown", () => {
    const rest = { ...site.office, openingHours: undefined };
    expect(officeJsonLd(rest, { url: "https://e.co.il/", image: "", description: "" })).not.toHaveProperty(
      "openingHoursSpecification",
    );
  });

  it("points hasMap and sameAs at the Google Business Profile, and adds geo only when known", () => {
    const profile = site.office.googleProfile!;
    expect(data).toMatchObject({ hasMap: profile.url, sameAs: [profile.url] });
    const withGeo = officeJsonLd(
      { ...site.office, googleProfile: { ...profile, geo: { latitude: 32.43, longitude: 34.91 } } },
      { url: "https://e.co.il/", image: "", description: "" },
    );
    expect(withGeo.geo).toEqual({ "@type": "GeoCoordinates", latitude: 32.43, longitude: 34.91 });
    if (!profile.geo) expect(data).not.toHaveProperty("geo");
  });

  it("links Yossi as founder and never claims a rating", () => {
    expect(data.founder["@type"]).toBe("Person");
    expect(data.founder.worksFor["@id"]).toBe(data["@id"]);
    expect(JSON.stringify(data)).not.toContain("Rating");
  });
});

describe("jsonLdScript", () => {
  it("escapes < so content cannot close the script tag", () => {
    expect(jsonLdScript({ a: "</script>" })).toBe('{"a":"\\u003c/script>"}');
  });
});

describe("breadcrumbJsonLd", () => {
  it("numbers the crumbs from 1 and keeps their URLs", () => {
    const data = breadcrumbJsonLd([
      { name: "ראשי", url: "https://example.co.il/" },
      { name: "דיני משפחה וירושה", url: "https://example.co.il/family-law" },
    ]);
    expect(data["@type"]).toBe("BreadcrumbList");
    expect(data.itemListElement.map((i) => [i.position, i.item])).toEqual([
      [1, "https://example.co.il/"],
      [2, "https://example.co.il/family-law"],
    ]);
  });
});

describe("serviceJsonLd", () => {
  it("links the service to the office node on the home page", () => {
    const data = serviceJsonLd({
      name: "דיני משפחה וירושה",
      description: "d",
      url: "https://example.co.il/family-law",
      homeUrl: "https://example.co.il/",
      city: site.office.city,
    });
    expect(data.provider).toEqual({ "@id": "https://example.co.il/#office" });
    expect(data.areaServed.name).toBe(site.office.city);
  });
});
