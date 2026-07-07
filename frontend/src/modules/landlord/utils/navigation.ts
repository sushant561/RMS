import { PROPERTIES_SECTION_ID } from "@/modules/landlord/constants/dashboard";

interface IsNavItemActiveOptions {
  scrollToId?: string;
  hash?: string;
}

export function isNavItemActive(
  pathname: string,
  href: string,
  options: IsNavItemActiveOptions = {},
): boolean {
  const { scrollToId, hash = "" } = options;
  const propertiesHash = `#${PROPERTIES_SECTION_ID}`;

  if (scrollToId) {
    return pathname === href && hash === `#${scrollToId}`;
  }

  if (href === "/landlord") {
    return pathname === "/landlord" && hash !== propertiesHash;
  }

  return pathname.startsWith(href);
}
