import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, describe, expect, it, vi } from "vitest";
import { BlogDetail } from "@/components/blog/BlogDetail";
import { pageNumbers } from "@/components/blog/BlogList";
import { ContactSection } from "@/components/landing/ContactSection";
import { SelectedWork } from "@/components/landing/SelectedWork";
import { contactError } from "@/lib/contact";
import { nextItem, pickFeatured, platformsOf, summaryOf } from "@/lib/portfolio";
import type { PortfolioItem } from "@/lib/types";

const item = (title: string, extra: Partial<PortfolioItem> = {}): PortfolioItem => ({
  id: title,
  title,
  description: `${title} does one useful thing for the people who need it. More text.`,
  type: "saas",
  screenshot: "/assets/placeholder.svg",
  links: {},
  ...extra,
});

const products = [
  "Remotic: TV Remote",
  "Pinle",
  "takvim.in",
  "Organik.se",
  "Maximus: IPTV Player",
].map((title) => item(title));

describe("portfolio helpers", () => {
  it("features the curated three in order, however many products exist", () => {
    const many = [...Array.from({ length: 20 }, (_, i) => item(`New ${i}`)), ...products];
    expect(pickFeatured(many).map((p) => p.title)).toEqual([
      "Maximus: IPTV Player",
      "takvim.in",
      "Pinle",
    ]);
  });

  it("tops up with the newest when a curated product is missing", () => {
    expect(pickFeatured(products.slice(0, 2)).map((p) => p.title)).toEqual([
      "Pinle",
      "Remotic: TV Remote",
    ]);
  });

  it("does not call a marketing site a web app", () => {
    const links = { website: "https://x.test", appStore: "https://a.test", playStore: "https://p.test" };
    expect(platformsOf(item("M", { type: "mobile", links }))).toEqual(["iOS", "Android"]);
    expect(
      platformsOf(item("P", { type: "mobile", links, description: "On the web, iPhone and Android." }))
    ).toEqual(["Web", "iOS", "Android"]);
  });

  it("summarises with a whole sentence", () => {
    expect(summaryOf("Short one. This second sentence is long enough to say what it does. End.")).toBe(
      "This second sentence is long enough to say what it does."
    );
    expect(summaryOf("Short.")).toBe("Short.");
  });

  it("wraps to the first product after the last", () => {
    expect(nextItem(products, products[4])?.title).toBe("Remotic: TV Remote");
    expect(nextItem([products[0]], products[0])).toBeNull();
  });
});

describe("landing work section", () => {
  it("links three products to their pages and the rest to the portfolio", () => {
    render(<SelectedWork items={pickFeatured(products)} total={products.length} />);
    const hrefs = screen.getAllByRole("link").map((a) => a.getAttribute("href"));
    expect(hrefs).toEqual([
      "/portfolio/maximus-iptv-player",
      "/portfolio/takvim-in",
      "/portfolio/pinle",
      "/portfolio",
    ]);
  });
});

describe("blog", () => {
  it("renders HTML posts with Markdown images, and strips scripts", async () => {
    const { container } = render(
      <BlogDetail
        post={{
          id: "1",
          slug: "s",
          title: "T",
          excerpt: "",
          featuredImage: "/assets/placeholder.svg",
          publishedAt: "2026-12-24T01:07:37.000Z",
          content:
            "<p>Hello <strong>there</strong></p>\n\n<p>![Diagram](https://img.test/a.png)</p>\n\n<h2>Next</h2>\n<ul><li>One</li></ul>\n<script>alert(1)</script>",
        }}
      />
    );
    expect(screen.getByRole("heading", { level: 2, name: "Next" })).toBeInTheDocument();
    expect(screen.getByRole("img", { name: "Diagram" })).toHaveAttribute("src", "https://img.test/a.png");
    expect(container.textContent).not.toContain("<p>");
    expect(container.querySelector("script")).toBeNull();
  });

  it("lists the pages around the current one", () => {
    expect(pageNumbers(1, 1)).toEqual([1]);
    expect(pageNumbers(2, 39)).toEqual([1, 2, 3, null, 39]);
    expect(pageNumbers(20, 39)).toEqual([1, null, 19, 20, 21, null, 39]);
  });
});

describe("contact form", () => {
  const contactInfo = { address: "A", email: "hi@x.test", phone: "+1 (302) 1", mapEmbedUrl: "" };
  afterEach(() => vi.unstubAllGlobals());

  async function send(ok: boolean) {
    vi.stubGlobal("fetch", vi.fn().mockResolvedValue({ ok }));
    vi.spyOn(console, "error").mockImplementation(() => {});
    render(<ContactSection contactInfo={contactInfo} />);
    await userEvent.type(screen.getByLabelText("Name"), "Ada");
    await userEvent.type(screen.getByLabelText("Email"), "ada@x.test");
    await userEvent.type(screen.getByLabelText("Project"), "An app");
    await userEvent.click(screen.getByRole("button", { name: /send message/i }));
  }

  it("says so when sending fails, and keeps the text", async () => {
    await send(false);
    await waitFor(() => expect(screen.getByRole("alert")).toHaveTextContent(/not sent/i));
    expect(screen.getByLabelText("Project")).toHaveValue("An app");
  });

  it("confirms when it is sent", async () => {
    await send(true);
    await waitFor(() => expect(screen.getByRole("status")).toHaveTextContent(/message sent/i));
  });

  it("rejects bad submissions on the server", () => {
    const good = { name: "Ada", email: "ada@x.test", message: "Hi" };
    expect(contactError(good)).toBeNull();
    expect(contactError({ ...good, name: " " })).toMatch(/missing/i);
    expect(contactError({ ...good, email: "nope" })).toMatch(/email/i);
    expect(contactError({ ...good, message: "x".repeat(5001) })).toMatch(/long/i);
    expect(contactError(null)).toMatch(/missing/i);
  });
});
