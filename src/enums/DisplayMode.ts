/** Generated enum. Do not modify this file. */

export type DisplayModeEntry = 'COMPACT' | 'NORMAL' | 'DETAILED';

export class DisplayMode<N extends DisplayModeEntry = DisplayModeEntry> {
	static readonly COMPACT = new DisplayMode(0, 'COMPACT', 'Compact');
	static readonly NORMAL = new DisplayMode(1, 'NORMAL', 'Normal');
	static readonly DETAILED = new DisplayMode(2, 'DETAILED', 'Detailed');
	static readonly values: DisplayMode[] = [
		DisplayMode.COMPACT,
		DisplayMode.NORMAL,
		DisplayMode.DETAILED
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
	public static valueOf(entry: DisplayModeEntry): DisplayMode {
		return DisplayMode[entry];
	}
}
