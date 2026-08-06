// tina/config.js
import { defineConfig } from "tinacms";
var richText = (name, label) => ({
  type: "rich-text",
  name,
  label,
  isBody: true
});
var resourceFields = [
  { type: "string", name: "label", label: "Label", required: true },
  { type: "string", name: "href", label: "URL" }
];
var config_default = defineConfig({
  branch: process.env.NEXT_PUBLIC_TINA_BRANCH || process.env.TINA_BRANCH || "main",
  clientId: process.env.NEXT_PUBLIC_TINA_CLIENT_ID || null,
  token: process.env.TINA_TOKEN || null,
  build: {
    publicFolder: "public",
    outputFolder: "admin"
  },
  media: {
    tina: {
      publicFolder: "public",
      mediaRoot: "media"
    }
  },
  schema: {
    collections: [
      {
        name: "page",
        label: "Pages",
        path: "content/pages",
        format: "md",
        fields: [
          { type: "string", name: "title", label: "Title", required: true },
          { type: "string", name: "theme", label: "Theme", options: ["dark", "light"] },
          { type: "image", name: "slides", label: "Carousel images", list: true },
          { type: "string", name: "videoUrl", label: "Video URL" },
          { type: "image", name: "videoPoster", label: "Video poster" },
          richText("body", "Content")
        ]
      },
      {
        name: "event",
        label: "Upcoming Events",
        path: "content/events",
        format: "md",
        fields: [
          { type: "string", name: "title", label: "Title", required: true },
          { type: "string", name: "date", label: "Date", required: true },
          { type: "string", name: "location", label: "Location", required: true },
          { type: "string", name: "region", label: "Region", required: true },
          { type: "string", name: "warnorder", label: "Warnorder URL" },
          { type: "image", name: "image", label: "Event image" },
          { type: "boolean", name: "inviteOnly", label: "Invite-only event" },
          richText("description", "Description")
        ]
      },
      {
        name: "eventType",
        label: "Event Types",
        path: "content/event-types",
        format: "md",
        fields: [
          { type: "string", name: "title", label: "Title", required: true },
          { type: "image", name: "image", label: "Image", required: true },
          richText("body", "Description")
        ]
      },
      {
        name: "pastEvent",
        label: "Past Events",
        path: "content/past-events",
        format: "md",
        fields: [
          { type: "string", name: "title", label: "Title", required: true },
          { type: "string", name: "heading", label: "Archive heading" },
          { type: "image", name: "images", label: "Gallery", list: true },
          {
            type: "object",
            name: "resources",
            label: "Resources",
            list: true,
            fields: resourceFields
          },
          richText("body", "Archive copy")
        ]
      },
      {
        name: "loreEntry",
        label: "Lore Entries",
        path: "content/lore",
        format: "md",
        fields: [
          { type: "string", name: "title", label: "Title", required: true },
          { type: "string", name: "section", label: "Section", required: true },
          { type: "boolean", name: "published", label: "Published" },
          { type: "image", name: "images", label: "Images", list: true },
          { type: "string", name: "sourcePath", label: "Original page path" },
          richText("body", "Lore copy")
        ]
      },
      {
        name: "site",
        label: "Site Settings",
        path: "content",
        format: "json",
        match: { include: "site" },
        fields: [
          { type: "string", name: "logo", label: "Logo text" },
          { type: "string", name: "copyright", label: "Copyright" },
          { type: "string", name: "facebook", label: "Facebook URL" },
          { type: "string", name: "instagram", label: "Instagram URL" },
          {
            type: "object",
            name: "links",
            label: "Navigation links",
            list: true,
            fields: [
              { type: "string", name: "label", label: "Label", required: true },
              { type: "string", name: "href", label: "URL", required: true }
            ]
          }
        ]
      }
    ]
  }
});
export {
  config_default as default
};
