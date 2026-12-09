import * as v from 'valibot';
import { DisplayMode } from '../enums/DisplayMode.ts';
import { enumType } from './Enum.ts';
import { searchObject } from './utils.ts';

/** How a document view shows its content. */
export const DISPLAY_SETTINGS_SCHEMA = searchObject({
	'display-mode': enumType(DisplayMode, DisplayMode.COMPACT),
	'show-annotations': v.optional(v.boolean(), true),
	'highlight-changes': v.optional(v.boolean(), false)
});
