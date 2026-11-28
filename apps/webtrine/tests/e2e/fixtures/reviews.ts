import type { Page } from "@playwright/test";

/**
 * Fixed Google reviews for the testimonialCards template.
 *
 * The real `/api/reviews` endpoint returns live reviews: every new review
 * changes the page and breaks the visual snapshots, and every test run
 * hits the production API. Same shape as the SerpAPI response the component
 * reads. No `user.thumbnail`, so avatars render the initials fallback.
 */
const MOCK_REVIEWS = {
  reviews: [
    {
      review_id: "mock-review-1",
      user: { name: "Camille Martin", reviews: 12 },
      rating: 5,
      snippet:
        "Nos deux chats ont été gardés pendant dix jours. Photos tous les soirs, maison impeccable au retour : on recommande les yeux fermés !",
      iso_date: "2026-03-14T10:00:00Z",
    },
    {
      review_id: "mock-review-2",
      user: { name: "Julien Bernard", reviews: 4 },
      rating: 5,
      snippet:
        "Très professionnelle et à l'écoute. Notre chienne était ravie de ses promenades.",
      iso_date: "2026-02-02T10:00:00Z",
    },
    {
      review_id: "mock-review-3",
      user: { name: "Sophie Laurent", reviews: 27 },
      rating: 5,
      snippet:
        "Service au top, réactive et rassurante. Notre chat, plutôt timide, s'est laissé approcher dès la deuxième visite. Merci pour tout et à très bientôt pour les prochaines vacances !",
      iso_date: "2026-01-20T10:00:00Z",
    },
    {
      review_id: "mock-review-4",
      user: { name: "Thomas Petit", reviews: 2 },
      rating: 4,
      snippet: "Ponctuelle et attentionnée, rien à redire.",
      iso_date: "2025-12-08T10:00:00Z",
    },
    {
      review_id: "mock-review-5",
      user: { name: "Léa Moreau", reviews: 9 },
      rating: 5,
      snippet:
        "Nous partons l'esprit tranquille. Des nouvelles régulières et beaucoup de douceur avec nos animaux.",
      iso_date: "2025-11-23T10:00:00Z",
    },
    {
      review_id: "mock-review-6",
      user: { name: "Nicolas Garnier", reviews: 15 },
      rating: 5,
      snippet: "Parfait du début à la fin. Nous referons appel à ce service.",
      iso_date: "2025-10-05T10:00:00Z",
    },
  ],
};

/** Serve MOCK_REVIEWS for every `/api/reviews` request made by the page. */
export const mockGoogleReviews = async (page: Page): Promise<void> => {
  await page.route(
    (url) => url.pathname === "/api/reviews",
    (route) =>
      route.fulfill({
        json: MOCK_REVIEWS,
        // Cross-origin call to the customer's production domain
        headers: { "Access-Control-Allow-Origin": "*" },
      }),
  );
};
