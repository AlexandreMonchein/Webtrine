import type { Page } from "@playwright/test";

/**
 * Same small placeholder for every photo in visual tests.
 *
 * Pages like the chillpaws gallery lazy-load dozens of large photos: the
 * full-page screenshot kept changing while they loaded and decoded, and
 * Playwright gave up ("Failed to take two consecutive stable screenshots").
 * A 16x16 solid grey PNG loads and decodes instantly, so screenshots settle.
 *
 * - Icons and logos (`/icons/`) keep their real image.
 * - A missing image keeps its real error response, so broken image paths
 *   still show up in the snapshots.
 */
const PLACEHOLDER_PNG = Buffer.from(
  "iVBORw0KGgoAAAANSUhEUgAAABAAAAAQCAYAAAAf8/9hAAAALUlEQVR4AaXBAQEAMAyDMI5/cXW0iyB5245AIokkkkgiiSSSSCKJJJJIIokk+i/2A4+fe6hiAAAAAElFTkSuQmCC",
  "base64",
);

const PHOTO = /\.(webp|jpe?g|png|avif)$/i;

/** Serve PLACEHOLDER_PNG for every photo the page loads. */
export const mockImages = async (page: Page): Promise<void> => {
  await page.route(
    (url) => PHOTO.test(url.pathname) && !url.pathname.includes("/icons/"),
    async (route) => {
      if (route.request().resourceType() !== "image") {
        await route.fallback();
        return;
      }
      const response = await route.fetch();
      if (!response.ok()) {
        await route.fulfill({ response });
        return;
      }
      await route.fulfill({ body: PLACEHOLDER_PNG, contentType: "image/png" });
    },
  );
};
