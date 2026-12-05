import { redirectSchema, type RedirectRule } from "@/lib/content/schemas";
import { redirectRules } from "@/content/redirects-data";

export { toNextConfigRedirects } from "@/content/redirects-data";

export const redirects: RedirectRule[] = redirectRules.map((redirect) => redirectSchema.parse(redirect));
