import { propertySchema } from "./property";
import { siteSettingsSchema } from "./siteSettings";
import { pageSchema } from "./page";
import { postSchema } from "./post";

export const schemaTypes = [
  // Singleton
  siteSettingsSchema,

  // Documents
  propertySchema,
  pageSchema,
  postSchema,
];
