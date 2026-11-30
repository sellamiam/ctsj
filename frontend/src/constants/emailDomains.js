/**
 * Top 100+ Email Domains (Global Consumer, Canadian ISPs, Regional Universities, & Tech)
 */
export const TOP_EMAIL_DOMAINS = [
  // Top Global Consumer Providers
  "gmail.com",
  "outlook.com",
  "yahoo.com",
  "hotmail.com",
  "icloud.com",
  "live.com",
  "aol.com",
  "proton.me",
  "protonmail.com",
  "zoho.com",
  "mail.com",
  "msn.com",
  "me.com",
  "mac.com",
  "ymail.com",
  "fastmail.com",
  "gmx.com",
  "hey.com",
  "duck.com",
  "tuta.com",
  "tutanota.com",
  "pm.me",
  "hushmail.com",
  "inbox.com",
  "posteo.net",

  // Canadian National & Regional ISPs (Saint John & Atlantic Focus)
  "bellaliant.net",
  "rogers.com",
  "sympatico.ca",
  "shaw.ca",
  "telus.net",
  "nb.sympatico.ca",
  "eastlink.ca",
  "cogeco.ca",
  "videotron.ca",
  "sasktel.net",
  "teksavvy.com",
  "distributel.ca",
  "xplornet.com",
  "execulink.com",

  // Regional Canadian Universities & Colleges (NB, Maritimes, National)
  "unb.ca",
  "nbcc.ca",
  "stu.ca",
  "mta.ca",
  "dal.ca",
  "smu.ca",
  "acadiau.ca",
  "stfx.ca",
  "cbu.ca",
  "upei.ca",
  "mun.ca",
  "mcgill.ca",
  "concordia.ca",
  "umontreal.ca",
  "ulaval.ca",
  "uottawa.ca",
  "carleton.ca",
  "utoronto.ca",
  "torontomu.ca",
  "yorku.ca",
  "uwaterloo.ca",
  "mcmaster.ca",
  "queensu.ca",
  "uwo.ca",
  "uoguelph.ca",
  "ubc.ca",
  "sfu.ca",
  "uvic.ca",
  "ualberta.ca",
  "ucalgary.ca",

  // Canadian / UK / International Localized Consumer
  "yahoo.ca",
  "hotmail.ca",
  "live.ca",
  "outlook.ca",
  "yahoo.co.uk",
  "hotmail.co.uk",
  "outlook.co.uk",
  "live.co.uk",
  "virginmedia.com",
  "btinternet.com",
  "sky.com",

  // US Major Telcos & Legacy ISPs
  "comcast.net",
  "sbcglobal.net",
  "att.net",
  "verizon.net",
  "cox.net",
  "charter.net",
  "earthlink.net",
  "optonline.net",
  "frontier.com",
  "windstream.net",
  "bellsouth.net",
  "centurylink.net",
  "juno.com",
  "netzero.net",

  // European & Global Leaders
  "web.de",
  "gmx.de",
  "t-online.de",
  "freenet.de",
  "orange.fr",
  "wanadoo.fr",
  "free.fr",
  "sfr.fr",
  "laposte.net",
  "libero.it",
  "virgilio.it",
  "yahoo.it",
  "hotmail.it",
  "yahoo.es",
  "hotmail.es",
  "yandex.com",
  "mail.ru",
];

/**
 * Given current email input, returns matching domain suggestions
 */
export function getEmailDomainSuggestions(input, limit = 8) {
  if (!input || typeof input !== "string") return { prefix: "", matches: [] };
  const trimmed = input.trim();
  if (trimmed.length < 2) return { prefix: "", matches: [] };

  const atIndex = trimmed.indexOf("@");
  let prefix = "";
  let domainQuery = "";

  if (atIndex === -1) {
    prefix = trimmed;
    domainQuery = "";
  } else {
    prefix = trimmed.slice(0, atIndex);
    domainQuery = trimmed.slice(atIndex + 1).toLowerCase();
  }

  if (!prefix) return { prefix: "", matches: [] };

  const filtered = domainQuery
    ? TOP_EMAIL_DOMAINS.filter((d) => d.startsWith(domainQuery))
    : TOP_EMAIL_DOMAINS;

  return {
    prefix,
    matches: filtered.slice(0, limit),
    totalMatches: filtered.length,
  };
}
