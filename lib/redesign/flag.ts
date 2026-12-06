/** Production keeps this false until written approval to flip. */
export function isRedesignEnabled() {
  return process.env.NEXT_PUBLIC_REDESIGN === "true";
}
