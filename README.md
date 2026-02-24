# Sort Form Messages — CMGT-Overflow

An experiment in building a **hotness-engine** sorting algorithm for a fictional developer Q&A feed called *CMGT-Overflow*. Posts are loaded from a local JSON dataset and rendered in the browser. The goal is to implement and tune the `getSortedPosts` function so that the most relevant posts bubble to the top.

---

## Goal

The `getSortedPosts` stub in `js/app.js` currently returns posts unmodified. The experiment is to replace it with a ranking algorithm that weighs signals such as:

- **Upvotes / downvotes** — net vote score
- **Reactions** — engagement depth
- **Author ranking** — credibility weight
- **Age** — recency vs. time decay (`created_at` Unix timestamp)
- **Recent edits** — `updated_at` can indicate a "slow burner" revival

---

## Project structure

```
index.html                  Entry point
css/
  style.css                 Dark-themed UI (Space Grotesk, CSS custom properties)
js/
  app.js                    Render pipeline + getSortedPosts stub
  dataLoader.js             fetch() wrapper for the JSON dataset
  types.js                  JSDoc typedef for Post
data/
  dataset.json              100 generated posts (do not edit by hand)
json-generator/
  json-form-generator.js    Node.js script — regenerates dataset.json
```

---

## Dataset

`data/dataset.json` holds **100 posts**, each with the following shape:

```json
{
  "id": 1,
  "title": "De waarheid over TypeScript Generic types",
  "content": "...",
  "upvotes": 28,
  "downvotes": 10,
  "reactions": 0,
  "ranking_author": 54,
  "created_at": 1771885073,
  "updated_at": 1771885073
}
```

The generator deliberately creates several archetypes to stress-test any sorting algorithm:

| Archetype | Records | Age | Engagement |
|---|---|---|---|
| **Fresh Post (empty)** | 1 | 0–2 hours | No votes or reactions, high ranking author |
| **Fresh Post (low)** | 1 | 0–5 hours | Minimal votes/reactions, high ranking author |
| **Golden oldy** | 5 | 1–2 years | Very high upvotes (2 000–7 000) |
| **Controversial** | 10 | 0–10 days | High upvotes *and* downvotes |
| **Slow Burner** | 10 | ~8 months | High upvotes, recently updated |
| **New Fluff** | 73 | Last 24 h | Low engagement |

### Regenerating the Dataset

You can refresh the posts in the dataset at any time. This is useful for testing your sorting algorithm against a fresh set of randomized data. To regenerate the `dataset.json` file, run the following command from the root of the experiment folder:

```bash
node json-generator/json-form-generator.js
```

> **Note:** This script will overwrite the existing `data/dataset.json`. It generates a mix of archetypes (Golden Oldies, Controversial, Slow Burners, and New Fluff) to help you see how your algorithm handles different types of engagement and recency.

