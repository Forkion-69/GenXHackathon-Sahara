import { fireEvent, render, screen } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { LocaleProvider } from "./LocaleProvider";
import SiteHeader from "./SiteHeader";
import { SiteNav } from "./SiteNav";

vi.mock("next/navigation", () => ({
  usePathname: () => "/journey",
}));

vi.mock("next/link", () => ({
  default: ({
    href,
    children,
    ...props
  }: React.AnchorHTMLAttributes<HTMLAnchorElement> & { href: string }) => (
    <a href={href} {...props}>
      {children}
    </a>
  ),
}));

describe("SiteHeader and SiteNav", () => {
  beforeEach(() => {
    window.localStorage.clear();
    Object.defineProperty(window, "matchMedia", {
      writable: true,
      value: vi.fn().mockImplementation((query: string) => ({
        matches: false,
        media: query,
        addEventListener: vi.fn(),
        removeEventListener: vi.fn(),
      })),
    });
    Object.defineProperty(window, "scrollY", {
      writable: true,
      value: 0,
    });
  });

  it("hides header on scroll down and reveals on scroll up or focus", () => {
    render(
      <LocaleProvider>
        <SiteHeader />
      </LocaleProvider>,
    );

    const header = screen.getByRole("banner");
    expect(header.className).toContain("translate-y-0");

    window.scrollY = 200;
    fireEvent.scroll(window);
    expect(header.className).toContain("-translate-y-full");

    window.scrollY = 160;
    fireEvent.scroll(window);
    expect(header.className).toContain("translate-y-0");

    window.scrollY = 240;
    fireEvent.scroll(window);
    expect(header.className).toContain("-translate-y-full");

    const homeLink = screen.getByRole("link", { name: "Sahaara home" });
    fireEvent.focus(homeLink);
    expect(header.className).toContain("translate-y-0");
  });

  it("switches languages cleanly and marks active nav item", () => {
    render(
      <LocaleProvider>
        <SiteHeader />
        <SiteNav variant="desktop" />
      </LocaleProvider>,
    );

    const select = screen.getByLabelText("Language");
    fireEvent.change(select, { target: { value: "hi" } });
    expect(document.documentElement.lang).toBe("hi");

    const activeLinks = screen
      .getAllByRole("link", { current: "page" })
      .map((el) => el.getAttribute("href"));
    expect(activeLinks).toContain("/journey");
  });
});
