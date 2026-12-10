// Serialize structured data for a <script type="application/ld+json">; escaping "<" keeps
// a stray "</script>" in the data from closing the tag early
export const toJsonLd = (data: unknown) => JSON.stringify(data).replace(/</g, '\\u003c')
