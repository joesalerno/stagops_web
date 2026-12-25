import { createClient } from "tinacms/dist/client";
import { queries } from "./types.js";
export const client = createClient({ cacheDir: 'C:/Users/joesa/stagops/stagops_web/tina/__generated__/.cache/1798174554980', url: 'http://localhost:4001/graphql', token: 'null', queries,  });
export default client;
  