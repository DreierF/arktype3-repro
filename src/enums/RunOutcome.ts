/** Generated enum. Do not modify this file. */

export type RunOutcomeEntry = 'SUCCEEDED' | 'IGNORED' | 'SKIPPED' | 'FAILED' | 'ERROR';

export class RunOutcome<N extends RunOutcomeEntry = RunOutcomeEntry> {
	static readonly SUCCEEDED = new RunOutcome(0, 'SUCCEEDED', 'Succeeded');
	static readonly IGNORED = new RunOutcome(1, 'IGNORED', 'Ignored');
	static readonly SKIPPED = new RunOutcome(2, 'SKIPPED', 'Skipped');
	static readonly FAILED = new RunOutcome(3, 'FAILED', 'Failed');
	static readonly ERROR = new RunOutcome(4, 'ERROR', 'Error');
	static readonly values: RunOutcome[] = [
		RunOutcome.SUCCEEDED,
		RunOutcome.IGNORED,
		RunOutcome.SKIPPED,
		RunOutcome.FAILED,
		RunOutcome.ERROR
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
	public static valueOf(entry: RunOutcomeEntry): RunOutcome {
		return RunOutcome[entry];
	}
}
