/** Generated enum. Do not modify this file. */

export type SortOrderEntry = 'ASCENDING' | 'DESCENDING';

export class SortOrder<N extends SortOrderEntry = SortOrderEntry> {
	static readonly ASCENDING = new SortOrder(0, 'ASCENDING', 'Ascending');
	static readonly DESCENDING = new SortOrder(1, 'DESCENDING', 'Descending');
	static readonly values: SortOrder[] = [
		SortOrder.ASCENDING,
		SortOrder.DESCENDING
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
	public static valueOf(entry: SortOrderEntry): SortOrder {
		return SortOrder[entry];
	}
}
