/** Generated enum. Do not modify this file. */

export type StateFilterEntry = 'ALL' | 'CHANGED' | 'CHECKED' | 'UNCHECKED';

export class StateFilter<N extends StateFilterEntry = StateFilterEntry> {
	static readonly ALL = new StateFilter(0, 'ALL', 'All');
	static readonly CHANGED = new StateFilter(1, 'CHANGED', 'Changed');
	static readonly CHECKED = new StateFilter(2, 'CHECKED', 'Checked');
	static readonly UNCHECKED = new StateFilter(3, 'UNCHECKED', 'Unchecked');
	static readonly values: StateFilter[] = [
		StateFilter.ALL,
		StateFilter.CHANGED,
		StateFilter.CHECKED,
		StateFilter.UNCHECKED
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
	public static valueOf(entry: StateFilterEntry): StateFilter {
		return StateFilter[entry];
	}
}
