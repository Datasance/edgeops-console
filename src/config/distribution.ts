// Datasance marks come from dds (scripts/dds/sync-dds.mjs); the sidebar and
// sign-in pages sit on dark surfaces, so they use the dark colourway.
import datasanceSymbol from "../assets/branding/datasance/cairn-24-dark.svg";
import datasanceLockup from "../assets/branding/datasance/datasance-horizontal-dark.svg";
import iofogLogomark from "../assets/branding/iofog/logomark.svg";
import iofogWordmark from "../assets/branding/iofog/wordmarkWithWhiteText.svg";

export type Distribution = "datasance" | "iofog";

export const DISTRIBUTION: Distribution =
  import.meta.env.VITE_DISTRIBUTION === "iofog" ? "iofog" : "datasance";

export const sidebarLogomark =
  DISTRIBUTION === "iofog" ? iofogLogomark : datasanceSymbol;

export const loginLogomark =
  DISTRIBUTION === "iofog" ? iofogWordmark : datasanceLockup;

/** The product name is the same in both flavours (glossary: EdgeOps Console). */
export const PRODUCT_NAME = "EdgeOps Console";

/** Copyright line in the sidebar footer; the console is Datasance's work in both flavours. */
export const COPYRIGHT_HOLDER = "Datasance";
export const COPYRIGHT_URL = "https://datasance.com/";

export const LOGO_ALT_TEXT =
  DISTRIBUTION === "iofog" ? "ioFog" : "Datasance";

export const FAVICON_HREF =
  DISTRIBUTION === "iofog"
    ? "/branding/iofog/favicon.ico"
    : "/branding/datasance/favicon.ico";

export const MANIFEST_HREF =
  DISTRIBUTION === "iofog"
    ? "/branding/iofog/manifest.json"
    : "/branding/datasance/manifest.json";

export const DOCS_URL =
  DISTRIBUTION === "iofog"
    ? "https://iofog.org/docs"
    : "https://docs.datasance.com";

export const GITHUB_URL =
  DISTRIBUTION === "iofog"
    ? "https://github.com/eclipse-iofog"
    : "https://github.com/Datasance";

export const LICENSE_URL =
  DISTRIBUTION === "iofog"
    ? "https://www.eclipse.org/legal/epl-2.0/"
    : "https://datasance.com/eula";
