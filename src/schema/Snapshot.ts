import { type } from 'arktype';
import { SnapshotRef } from '../custom-types/SnapshotRef.ts';

const SNAPSHOT_SEARCH_VALUE = type('string')
	.or('number')
	.or('null')
	.or(
		type({
			channel: 'string | null',
			timestamp: 'number | null',
			previous: 'number | null',
			includeDrafts: 'boolean = false'
		})
	);

/**
 * A snapshot in the URL: the compact string form ("main:LATEST", "main:1700000000000"), a timestamp, `null` or the full
 * object, which callers pass when they navigate programmatically. Always yields a {@link SnapshotRef}.
 */
export const SNAPSHOT_REF = SNAPSHOT_SEARCH_VALUE.pipe(fromSearchValue);

/** The snapshot parameter of a view. A URL without `at` means the latest snapshot of the default channel. */
export const SNAPSHOT_SCHEMA = type({
	at: SNAPSHOT_REF.default(() => SnapshotRef.createLatest())
});

/** @return The snapshot described by the value. `null` and an unreadable value mean the latest snapshot of the default channel. */
function fromSearchValue(searchValue: typeof SNAPSHOT_SEARCH_VALUE.infer): SnapshotRef {
	if (searchValue === null) {
		return SnapshotRef.createLatest();
	}
	if (typeof searchValue === 'object') {
		return SnapshotRef.wrap(searchValue);
	}
	return SnapshotRef.fromString(searchValue) ?? SnapshotRef.createLatest();
}
