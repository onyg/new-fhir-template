---
---
(function () {
    "use strict";

    function convertBibliographyToLink(entries) {
        const references = new Map();
        for (const entry of entries) {
            const url = String(entry.link || "").trim();
            if (!url || /[\x00-\x1f\\]/.test(url) || url.startsWith("//")) continue;
            if (url.includes(":") && !/^(https?:\/\/|mailto:)/i.test(url)) continue;
            references.set(String(entry.key), { ...entry, url });
        }

        const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
        const nodes = [];
        while (walker.nextNode()) {
            const node = walker.currentNode;
            if (node.data.includes("[") && !node.parentElement.closest("a, script, style, textarea")) {
                nodes.push(node);
            }
        }
        for (const node of nodes) {
            const fragment = document.createDocumentFragment();
            let start = 0;
            for (const match of node.data.matchAll(/\[([^\[\]]+)\]/g)) {
                const entry = references.get(match[1]);
                if (!entry) continue;
                const link = document.createElement("a");
                link.href = entry.url;
                link.className = "literature-link";
                link.title = entry.author + ": " + entry.title;
                link.dataset.author = entry.author;
                link.dataset.title = entry.title;
                link.target = "_blank";
                link.rel = "noopener";
                link.textContent = match[0];
                fragment.append(node.data.slice(start, match.index), link);
                start = match.index + match[0].length;
            }
            if (start) {
                fragment.append(node.data.slice(start));
                node.replaceWith(fragment);
            }
        }
    }

    window.igtools.convertBibliographyToLink = convertBibliographyToLink;
    document.addEventListener("DOMContentLoaded", function () {
        convertBibliographyToLink({{ site.data.bibliography.entries | default: empty | jsonify }} || []);
    });
})();
