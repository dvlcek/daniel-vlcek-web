// Test-only loader: resolves *.module.css imports to an identity-style class map.
import { register } from "node:module";
register("data:text/javascript," + encodeURIComponent(`
export async function load(url, context, next) {
  if (url.endsWith(".module.css")) {
    return { format: "module", shortCircuit: true, source: "export default new Proxy({}, { get: (_, key) => String(key) });" };
  }
  return next(url, context);
}
`), import.meta.url);
