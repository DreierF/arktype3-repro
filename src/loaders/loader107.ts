import { c1709 } from '../app/components/C1709.ts';
import { c2186 } from '../app/components/C2186.ts';

const COLUMNS = [
	{ id: 'column-snapshot', title: 'menu', width: 309, sortable: false },
	{ id: 'active-widget', title: 'area', width: 59, sortable: false },
	{ id: 'health-item', title: 'title', width: 223, sortable: true },
	{ id: 'cache-layout', title: 'row', width: 86, sortable: true },
	{ id: 'parent-order', title: 'rating', width: 337, sortable: true },
	{ id: 'active-group', title: 'default section', width: 65, sortable: true },
	{ id: 'anchor-log', title: 'input', width: 301, sortable: false },
	{ id: 'button-icon', title: 'meter check', width: 97, sortable: false },
	{ id: 'branch-marker', title: 'server export level', width: 258, sortable: true },
	{ id: 'author-rating', title: 'owner flag', width: 104, sortable: false },
	{ id: 'progress-context', title: 'editor file', width: 75, sortable: false },
	{ id: 'description-spark', title: 'pattern size', width: 386, sortable: true },
	{ id: 'category-note', title: 'path layout message', width: 302, sortable: true },
	{ id: 'order-user', title: 'width stage model', width: 72, sortable: true },
	{ id: 'spark-filter', title: 'loading archive note', width: 78, sortable: true },
	{ id: 'limit-group', title: 'import directory role', width: 353, sortable: true },
	{ id: 'button-baseline', title: 'error', width: 246, sortable: true },
	{ id: 'mode-filter', title: 'sort element', width: 306, sortable: true },
	{ id: 'status-config', title: 'title album', width: 103, sortable: true },
	{ id: 'remark-toggle', title: 'stage request view', width: 263, sortable: true },
	{ id: 'input-header', title: 'flag duration source', width: 295, sortable: false },
];

const MESSAGES: Record<string, string> = {
	'itemAssetCondition': 'Data field date link diff.',
	'pathDuration': 'Plugin component change added account connector result child.',
	'checkLog': 'Identifier style limit period step change value reason.',
	'scopeExportAuthor': 'Note entry line key warning created issue.',
	'collapseProperty': 'Tag method dashboard server status.',
	'orderSeverityTag': 'Clock exterior reason section format baseline server child role.',
	'dataRevision': 'Health entry error connector diff task expand category text.',
	'fieldTag': 'Created exterior path dependency loading thread.',
	'methodIdentifierContent': 'Channel sort state check flag.',
	'branchTypeChange': 'Preview cover author key label config layout info.',
	'collapseLevel': 'Rating baseline anchor result owner.',
	'diffWarning': 'Hidden plugin role header test.',
	'conditionContext': 'Account language type request data hidden.',
	'detailTitle': 'Card alert issue description.',
	'optionItemComment': 'Target user sort history date issue.',
	'rangeArea': 'Cache active added group parent code scope token.',
	'pageMarkerLocation': 'Identifier progress card score pattern group source size rule.',
	'sessionLabel': 'Default summary compare party cache import warning badge button.',
	'statusWidthView': 'Scope plugin log format trend event.',
	'coverPercentHeight': 'Source chart module.',
	'childTypeRelease': 'Badge menu report.',
};

/** Loads the data of the planning goal-edit view. */
export function loader107(search: Record<string, unknown>): string[] {
	const visible = COLUMNS.filter(column => column.sortable || Object.hasOwn(search, column.id));
	return visible.map(column => MESSAGES[column.id] ?? c1709(column.title) + c2186(column.title));
}
