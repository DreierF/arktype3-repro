import { type } from 'arktype';
import { parseRowRange } from '../custom-types/RowRange.ts';

/** A range of rows in the URL, as `<start>-<end>` or `<row>`. */
export const ROW_RANGE = type('string').pipe((value, ctx) => {
	const range = parseRowRange(value);
	if (range === null) {
		return ctx.error('a row range of the form <start>-<end>');
	}
	return range;
});
