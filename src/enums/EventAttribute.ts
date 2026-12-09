/** Generated enum. Do not modify this file. */

export type EventAttributeEntry = 'ANY_EVENT' | 'HAS_COMMENTS' | 'HAS_ALERTS';

export class EventAttribute<N extends EventAttributeEntry = EventAttributeEntry> {
	static readonly ANY_EVENT = new EventAttribute(0, 'ANY_EVENT', 'Any Event');
	static readonly HAS_COMMENTS = new EventAttribute(1, 'HAS_COMMENTS', 'Has Comments');
	static readonly HAS_ALERTS = new EventAttribute(2, 'HAS_ALERTS', 'Has Alerts');
	static readonly values: EventAttribute[] = [
		EventAttribute.ANY_EVENT,
		EventAttribute.HAS_COMMENTS,
		EventAttribute.HAS_ALERTS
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
	public static valueOf(entry: EventAttributeEntry): EventAttribute {
		return EventAttribute[entry];
	}
}
