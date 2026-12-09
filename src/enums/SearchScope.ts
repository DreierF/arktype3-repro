/** Generated enum. Do not modify this file. */

export type SearchScopeEntry = 'ALL' | 'TEXT' | 'COMMENTS' | 'TAGS';

export class SearchScope<N extends SearchScopeEntry = SearchScopeEntry> {
	static readonly ALL = new SearchScope(0, 'ALL', 'All');
	static readonly TEXT = new SearchScope(1, 'TEXT', 'Text');
	static readonly COMMENTS = new SearchScope(2, 'COMMENTS', 'Comments');
	static readonly TAGS = new SearchScope(3, 'TAGS', 'Tags');
	static readonly values: SearchScope[] = [
		SearchScope.ALL,
		SearchScope.TEXT,
		SearchScope.COMMENTS,
		SearchScope.TAGS
	];

	private constructor(
		public readonly ordinal: number,
		public readonly name: N,
		public readonly readableName: string
	) {}

	toString(): string {
		return this.name;
	}

	/** @return The enum entry of the given name. */
	public static valueOf(entry: SearchScopeEntry): SearchScope {
		return SearchScope[entry];
	}
}
