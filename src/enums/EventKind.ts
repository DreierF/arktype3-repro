/** Generated enum. Do not modify this file. */

export type EventKindEntry = 'CREATED' | 'MOVED' | 'REVIEWED' | 'IMPORTED' | 'ARCHIVED' | 'LINKED';

export class EventKind<N extends EventKindEntry = EventKindEntry> {
	static readonly CREATED = new EventKind(0, 'CREATED', 'Created');
	static readonly MOVED = new EventKind(1, 'MOVED', 'Moved');
	static readonly REVIEWED = new EventKind(2, 'REVIEWED', 'Reviewed');
	static readonly IMPORTED = new EventKind(3, 'IMPORTED', 'Imported');
	static readonly ARCHIVED = new EventKind(4, 'ARCHIVED', 'Archived');
	static readonly LINKED = new EventKind(5, 'LINKED', 'Linked');
	static readonly values: EventKind[] = [
		EventKind.CREATED,
		EventKind.MOVED,
		EventKind.REVIEWED,
		EventKind.IMPORTED,
		EventKind.ARCHIVED,
		EventKind.LINKED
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
	public static valueOf(entry: EventKindEntry): EventKind {
		return EventKind[entry];
	}
}
