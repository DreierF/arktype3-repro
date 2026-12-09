import * as v from 'valibot';
import { parseRowRange } from '../custom-types/RowRange.ts';

/** A range of rows in the URL, as `<start>-<end>` or `<row>`. */
export const ROW_RANGE = v.pipe(
	v.string(),
	v.rawTransform(({ dataset, addIssue, NEVER }) => {
		const range = parseRowRange(dataset.value);
		if (range === null) {
			addIssue({ message: 'Expected a row range of the form <start>-<end>' });
			return NEVER;
		}
		return range;
	})
);
