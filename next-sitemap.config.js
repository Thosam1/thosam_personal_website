/**
 * @type {import('next-sitemap').IConfig}
 * @see https://github.com/iamvishnusankar/next-sitemap#readme
 */

const siteUrl = process.env.WEBSITE_URL;

module.exports = {
	siteUrl,
	generateRobotsTxt: true,
	autoLastmod: false, // build time is not an edit date
	robotsTxtOptions: {
		policies: [{ userAgent: "*", allow: "/" }],
	},
};
