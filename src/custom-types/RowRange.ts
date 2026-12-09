/** A range of rows in a table, both ends inclusive. */
export type RowRange = { start: number; end: number };

/** @return The range of the URL form `<start>-<end>` or `<row>`, or `null` for any other string. */
export function parseRowRange(value: string): RowRange | null {
	const match = /^(\d+)(?:-(\d+))?$/.exec(value);
	if (!match) {
		return null;
	}
	const start = Number(match[1]);
	const end = match[2] === undefined ? start : Number(match[2]);
	if (end < start) {
		return null;
	}
	return { start, end };
}
