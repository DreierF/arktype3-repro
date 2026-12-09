/** Generated enum. Do not modify this file. */

export type TaskStateEntry = 'NEW' | 'ACTIVE' | 'DONE' | 'APPROVED' | 'DROPPED';

export class TaskState<N extends TaskStateEntry = TaskStateEntry> {
	static readonly NEW = new TaskState(0, 'NEW', 'New');
	static readonly ACTIVE = new TaskState(1, 'ACTIVE', 'Active');
	static readonly DONE = new TaskState(2, 'DONE', 'Done');
	static readonly APPROVED = new TaskState(3, 'APPROVED', 'Approved');
	static readonly DROPPED = new TaskState(4, 'DROPPED', 'Dropped');
	static readonly values: TaskState[] = [
		TaskState.NEW,
		TaskState.ACTIVE,
		TaskState.DONE,
		TaskState.APPROVED,
		TaskState.DROPPED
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
	public static valueOf(entry: TaskStateEntry): TaskState {
		return TaskState[entry];
	}
}
