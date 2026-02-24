/**
 * @typedef {import("./types.js").Post} Post
 */

const JSON_HEADERS = { Accept: "application/json" };

/**
 * @param {string} url
 * @returns {Promise<Post[]>}
 */
export async function loadDataset(url) {
    const response = await fetch(url, { headers: JSON_HEADERS });
    if (!response.ok) {
        throw new Error(`Kon ${url} niet ophalen (${response.status})`);
    }
    return response.json();
}
