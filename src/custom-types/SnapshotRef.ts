/** The plain fields of a snapshot reference, as a caller passes them when it navigates programmatically. */
export type SnapshotRefLike = {
	channel: string | null;
	timestamp: number | null;
	previous?: number | null;
	includeDrafts?: boolean;
};

/** A snapshot given by channel and timestamp, either of which the backend may still have to resolve. */
export class SnapshotRef {
	public readonly channel: string | null;
	public readonly timestamp: number | null;
	public readonly previous: number | null;
	public readonly includeDrafts: boolean;

	public constructor(
		timestamp: number | null,
		channel: string | null,
		previous: number | null = null,
		includeDrafts = false
	) {
		this.timestamp = timestamp;
		this.channel = channel;
		this.previous = previous;
		this.includeDrafts = includeDrafts;
	}

	/** @return The latest snapshot of the default channel. */
	public static createLatest(): SnapshotRef {
		return new SnapshotRef(null, null);
	}

	/** @return A reference with the fields of the given object. */
	public static wrap(snapshot: SnapshotRefLike): SnapshotRef {
		return new SnapshotRef(
			snapshot.timestamp,
			snapshot.channel,
			snapshot.previous ?? null,
			snapshot.includeDrafts ?? false
		);
	}

	/**
	 * @return The snapshot described by the compact URL form, or `null` if the string has none of the forms
	 *   `<channel>:<timestamp>`, `<channel>:LATEST`, `<timestamp>` or `<channel>`.
	 */
	public static fromString(value: string | number): SnapshotRef | null {
		if (typeof value === 'number') {
			return Number.isInteger(value) ? new SnapshotRef(value, null) : null;
		}
		if (value === '') {
			return null;
		}
		if (/^\d+$/.test(value)) {
			return new SnapshotRef(Number(value), null);
		}
		const separator = value.lastIndexOf(':');
		if (separator < 0) {
			return new SnapshotRef(null, value);
		}
		const channel = value.slice(0, separator);
		const point = value.slice(separator + 1);
		if (point === 'LATEST') {
			return new SnapshotRef(null, channel);
		}
		if (!/^\d+$/.test(point)) {
			return null;
		}
		return new SnapshotRef(Number(point), channel);
	}
}
