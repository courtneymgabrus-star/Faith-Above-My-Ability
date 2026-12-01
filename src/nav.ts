/** Page names used in the design, mapped to real URLs. */
export const PATHS: Record<string, string> = {
  Home: "/",
  About: "/about",
  Programs: "/programs",
  "Supply Closet": "/supply-closet",
  Community: "/community",
  Donate: "/donate",
  // Footer links that point at other pages, as in the design:
  "Book a training": "/programs",
  "Join a community group": "/community",
  "From Jess": "/", // the blog isn't built yet
  Contact: "mailto:faithaboveability@gmail.com",
};

export const hrefFor = (label: string) => PATHS[label] ?? "/";

export const pageForPath = (pathname: string) =>
  Object.keys(PATHS).find((k) => PATHS[k] === pathname && !["Book a training", "Join a community group", "From Jess"].includes(k)) ?? "Home";

/** Prefix a public asset path with the deploy base. */
export const asset = (p: string) => import.meta.env.BASE_URL + p.replace(/^\//, "");
