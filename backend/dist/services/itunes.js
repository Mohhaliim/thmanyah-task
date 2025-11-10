"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.searchItunes = searchItunes;
exports.lookupPodcast = lookupPodcast;
async function searchItunes(term) {
    try {
        const encodedTerm = encodeURIComponent(term);
        const url = `https://itunes.apple.com/search?term=${encodedTerm}&entity=podcast&limit=20`;
        const response = await fetch(url);
        if (!response.ok) {
            throw new Error(`iTunes API error: ${response.status}`);
        }
        const data = (await response.json());
        return data.results;
    }
    catch (err) {
        throw err;
    }
}
async function lookupPodcast(itunesId) {
    try {
        const url = `https://itunes.apple.com/lookup?id=${itunesId}&entity=podcast`;
        const response = await fetch(url);
        if (!response.ok) {
            throw new Error(`iTunes API error: ${response.status}`);
        }
        const data = (await response.json());
        if (data.results.length === 0) {
            return null;
        }
        return data.results[0];
    }
    catch (err) {
        throw err;
    }
}
