/** Generated enum. Do not modify this file. */

export type VisibilityEntry = 'ALL' | 'EXCLUDED' | 'HIDE_REJECTED' | 'HIDE_ACCEPTED' | 'NONE' | 'ONLY_MARKED' | 'ONLY_REJECTED' | 'ONLY_ACCEPTED';

export class Visibility<N extends VisibilityEntry = VisibilityEntry> {
	static readonly ALL = new Visibility(0, 'ALL', 'All');
	static readonly EXCLUDED = new Visibility(1, 'EXCLUDED', 'Excluded');
	static readonly HIDE_REJECTED = new Visibility(2, 'HIDE_REJECTED', 'Hide Rejected');
	static readonly HIDE_ACCEPTED = new Visibility(3, 'HIDE_ACCEPTED', 'Hide Accepted');
	static readonly NONE = new Visibility(4, 'NONE', 'None');
	static readonly ONLY_MARKED = new Visibility(5, 'ONLY_MARKED', 'Only Marked');
	static readonly ONLY_REJECTED = new Visibility(6, 'ONLY_REJECTED', 'Only Rejected');
	static readonly ONLY_ACCEPTED = new Visibility(7, 'ONLY_ACCEPTED', 'Only Accepted');
	static readonly values: Visibility[] = [
		Visibility.ALL,
		Visibility.EXCLUDED,
		Visibility.HIDE_REJECTED,
		Visibility.HIDE_ACCEPTED,
		Visibility.NONE,
		Visibility.ONLY_MARKED,
		Visibility.ONLY_REJECTED,
		Visibility.ONLY_ACCEPTED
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
	public static valueOf(entry: VisibilityEntry): Visibility {
		return Visibility[entry];
	}
}
