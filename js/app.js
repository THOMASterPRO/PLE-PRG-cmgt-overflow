import { loadDataset } from "./dataLoader.js";

/**
 * @typedef {import("./types.js").Post} Post
 */

const statusEl = document.getElementById("dataset-status");
const listEl = document.getElementById("dataset-list");
const MAX_SNIPPET = 180;

const dateFormatter = new Intl.DateTimeFormat("nl-NL", {
    day: "2-digit",
    month: "short",
    year: "numeric",
});

/**
 * @param {string} label
 * @param {number} value
 * @returns {HTMLSpanElement}
 */
function createStat(label, value) {
    const badge = document.createElement("span");
    badge.innerHTML = `<strong>${value}</strong> ${label}`;
    return badge;
}

/**
 * @param {string} content
 * @returns {string}
 */
function getSnippet(content) {
    const normalized = content.trim().replace(/\s+/g, " ");
    if (normalized.length <= MAX_SNIPPET) {
        return normalized;
    }
    return `${normalized.slice(0, MAX_SNIPPET).trim()}...`;
}

/**
 * @param {number} timestamp
 * @returns {string}
 */
function formatPostDate(timestamp) {
    if (!timestamp) {
        return "Onbekend";
    }
    const date = new Date(timestamp * 1000);
    return dateFormatter.format(date);
}

/**
 * @param {Post} post
 * @returns {HTMLLIElement}
 */
function createListItem(post) {
    const item = document.createElement("li");
    item.className = "dataset-card__item";

    const header = document.createElement("div");
    header.className = "dataset-card__item-header";

    const title = document.createElement("h3");
    title.textContent = post.title;

    const dateEl = document.createElement("p");
    dateEl.className = "dataset-card__date";
    dateEl.textContent = `Gepubliceerd ${formatPostDate(post.created_at)}`;

    header.append(title, dateEl);

    const preview = document.createElement("p");
    preview.className = "dataset-card__preview";
    preview.textContent = getSnippet(post.content);

    const meta = document.createElement("div");
    meta.className = "dataset-card__meta";

    const rankingEl = document.createElement("span");
    rankingEl.className = "dataset-card__rank";
    const rankingValue = Number.isFinite(post.ranking_author) ? post.ranking_author : 0;
    rankingEl.textContent = `Ranking ${rankingValue.toLocaleString("nl-NL")}`;

    const avatar = document.createElement("span");
    avatar.className = "dataset-card__avatar";
    avatar.textContent = post.title.charAt(0) || "A";

    const statsWrapper = document.createElement("div");
    statsWrapper.className = "dataset-card__stats";
    statsWrapper.append(
        createStat("Upvotes", post.upvotes),
        createStat("Downvotes", post.downvotes),
        createStat("Reactions", post.reactions)
    );

    const authorInfo = document.createElement("div");
    authorInfo.className = "dataset-card__author";
    authorInfo.append(avatar, rankingEl);

    meta.append(statsWrapper, authorInfo);

    item.append(header, preview, meta);
    return item;
}

/**
 * @param {Post[]} rows
 * @returns {Post[]}
 */
function getSortedPosts(rows) {
    return rows;
}


async function init() {
    if (!statusEl || !listEl) {
        console.warn("Kan de dataset-container niet vinden");
        return;
    }

    statusEl.textContent = "Laden...";
    listEl.innerHTML = "";

    try {
        const rows = await loadDataset("data/dataset.json");
        if (!Array.isArray(rows) || rows.length === 0) {
            statusEl.textContent = "Geen berichten gevonden";
            return;
        }

        const filteredMessages = getSortedPosts(rows);

        statusEl.textContent = `${filteredMessages.length} berichten geladen`;
        const fragment = document.createDocumentFragment();
        filteredMessages.forEach((post) => fragment.appendChild(createListItem(post)));
        listEl.appendChild(fragment);
    } catch (error) {
        statusEl.textContent = "Fout bij laden van de dataset";
        console.error(error);
    }
}

init();
