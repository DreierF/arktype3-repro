import { c2539 } from '../app/components/C2539.ts';
import { c2744 } from '../app/components/C2744.ts';

const COLUMNS = [
	{ id: 'section-issue', title: 'connector snapshot', width: 155, sortable: false },
	{ id: 'uptake-count', title: 'template', width: 127, sortable: true },
	{ id: 'size-spark', title: 'origin', width: 45, sortable: false },
	{ id: 'detail-uptake', title: 'template', width: 229, sortable: true },
	{ id: 'expand-file', title: 'menu path', width: 298, sortable: true },
	{ id: 'category-comment', title: 'parent module', width: 259, sortable: false },
	{ id: 'disabled-category', title: 'item', width: 60, sortable: true },
	{ id: 'value-list', title: 'limit', width: 111, sortable: true },
	{ id: 'entry-range', title: 'chart', width: 207, sortable: true },
	{ id: 'disabled-address', title: 'query size order', width: 110, sortable: true },
	{ id: 'target-session', title: 'percent', width: 334, sortable: true },
	{ id: 'count-position', title: 'height', width: 68, sortable: true },
	{ id: 'type-severity', title: 'condition step error', width: 341, sortable: false },
	{ id: 'method-key', title: 'bundle spark', width: 353, sortable: false },
	{ id: 'option-canvas', title: 'style node', width: 123, sortable: true },
	{ id: 'cache-search', title: 'node created document', width: 296, sortable: false },
	{ id: 'added-item', title: 'model preview', width: 162, sortable: false },
	{ id: 'item-token', title: 'key spark filter', width: 338, sortable: true },
	{ id: 'tooltip-album', title: 'entry task rule', width: 109, sortable: true },
	{ id: 'server-test', title: 'tag', width: 369, sortable: false },
	{ id: 'filter-thread', title: 'widget log', width: 78, sortable: false },
	{ id: 'element-preview', title: 'dialog created note', width: 333, sortable: true },
	{ id: 'archive-cover', title: 'location link size', width: 157, sortable: true },
	{ id: 'health-title', title: 'account', width: 205, sortable: true },
	{ id: 'column-limit', title: 'status request input', width: 329, sortable: true },
	{ id: 'uptake-template', title: 'description request asset', width: 307, sortable: true },
	{ id: 'text-percent', title: 'level connector', width: 137, sortable: false },
];

const MESSAGES: Record<string, string> = {
	'menuSparkProperty': 'Directory level parent property export connector editor.',
	'locationThread': 'Dashboard label button size query import.',
	'emptyOrderRange': 'Element active empty project period server.',
	'albumIssueModel': 'Archive request button value style cover.',
	'selectionHidden': 'Cache field preview header log position title folder sort.',
	'healthPeriod': 'Address loading snapshot condition plugin empty menu entry.',
	'treeEventUser': 'Detail text progress.',
	'configModel': 'Size step status.',
	'trendConnectorDashboard': 'Record search location report comment test status total.',
	'keyPage': 'Dashboard message party message total panel record.',
	'fieldHistory': 'Stage connector value.',
	'sourceChart': 'Pattern severity severity rating.',
	'actionChild': 'Sort module location method line order percent exterior error.',
	'reviewIcon': 'Rule connector loading release.',
	'valueItem': 'View revision view template.',
	'modeStep': 'Element widget condition cover rule input.',
	'buildDialog': 'Config code anchor.',
	'lineLoading': 'Condition baseline canvas summary item button meter test detail.',
	'textFlagCaption': 'Archive file detail.',
	'actionTemplatePeriod': 'Clock toggle chart.',
	'ratingUpdate': 'Context added channel preview value period severity path.',
	'widgetChangeSession': 'Party marker error line request unit.',
	'propertyPosition': 'Button snapshot file count hidden title component.',
	'sectionAddress': 'Dependency summary exterior progress language cover.',
	'scoreDiff': 'Status style condition line.',
	'heightThreadCollapse': 'Chart input search alert comment dependency result added.',
	'remarkDialog': 'Option profile diff exterior position profile content diff line.',
};

/** Loads the data of the workspace rating-roles view. */
export function loader078(search: Record<string, unknown>): string[] {
	const visible = COLUMNS.filter(column => column.sortable || Object.hasOwn(search, column.id));
	return visible.map(column => MESSAGES[column.id] ?? c2539(column.title) + c2744(column.title));
}
