export interface IBlogPostMetadata {
	title: string;
	publishedAt: string;
	summary: string;
	/** Shown by Google and in shared links instead of the summary. */
	description?: string;
	tags: string[];
	seo: any; // Adjust the type according to the structure of seo
	slug: string;
}