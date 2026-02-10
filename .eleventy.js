const { DateTime } = require("luxon");
const pluginRss = require("@11ty/eleventy-plugin-rss");

module.exports = function (eleventyConfig) {
    eleventyConfig.addPassthroughCopy("src/styles");
    eleventyConfig.addPassthroughCopy("public");

    // Plugins
    eleventyConfig.addPlugin(pluginRss);

    // Date filter
    eleventyConfig.addFilter("dateDisplay", (dateObj) => {
        return DateTime.fromJSDate(dateObj).toLocaleString(DateTime.DATE_FULL);
    });

    // Filter tag list
    eleventyConfig.addFilter("filterTagList", function filterTagList(tags) {
        return (tags || []).filter(tag => ["all", "nav", "post", "posts"].indexOf(tag) === -1);
    });

    // Collection to get all tags
    eleventyConfig.addCollection("tagList", function (collection) {
        let tagSet = new Set();
        collection.getAll().forEach(item => {
            (item.data.tags || []).forEach(tag => tagSet.add(tag));
        });
        return [...tagSet].filter(tag => ["all", "nav", "post", "posts"].indexOf(tag) === -1);
    });

    // Filter for getAllTags used in tags.njk
    eleventyConfig.addFilter("getAllTags", collection => {
        let tagSet = new Set();
        collection.forEach(item => {
            (item.data.tags || []).forEach(tag => tagSet.add(tag));
        });
        return Array.from(tagSet);
    });

    return {
        dir: {
            input: "src",
            output: "_site",
            includes: "layouts"
        }
    };
};
