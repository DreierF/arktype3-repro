import * as v from 'valibot';
import { SnapshotRef } from '../custom-types/SnapshotRef.ts';
import { searchObject } from './utils.ts';

const SNAPSHOT_SEARCH_VALUE = v.union([
	v.string(),
	v.number(),
	v.null(),
	v.object({
		channel: v.nullable(v.string()),
		timestamp: v.nullable(v.number()),
		previous: v.nullable(v.number()),
		includeDrafts: v.optional(v.boolean(), false)
	})
]);

/**
 * A snapshot in the URL: the compact string form ("main:LATEST", "main:1700000000000"), a timestamp, `null` or the full
 * object, which callers pass when they navigate programmatically. Always yields a {@link SnapshotRef}.
 */
export const SNAPSHOT_REF = v.pipe(SNAPSHOT_SEARCH_VALUE, v.transform(fromSearchValue));

/** The snapshot parameter of a view. A URL without `at` means the latest snapshot of the default channel. */
export const SNAPSHOT_SCHEMA = searchObject({
	at: v.optional(SNAPSHOT_REF, SnapshotRef.createLatest)
});

/** @return The snapshot described by the value. `null` and an unreadable value mean the latest snapshot of the default channel. */
function fromSearchValue(searchValue: v.InferOutput<typeof SNAPSHOT_SEARCH_VALUE>): SnapshotRef {
	if (searchValue === null) {
		return SnapshotRef.createLatest();
	}
	if (typeof searchValue === 'object') {
		return SnapshotRef.wrap(searchValue);
	}
	return SnapshotRef.fromString(searchValue) ?? SnapshotRef.createLatest();
}
