import { c2028 } from '../app/components/C2028.ts';
import { c2083 } from '../app/components/C2083.ts';

const COLUMNS = [
	{ id: 'chart-pattern', title: 'condition cover', width: 268, sortable: true },
	{ id: 'total-filter', title: 'depth count', width: 198, sortable: false },
	{ id: 'record-panel', title: 'entry thread reason', width: 83, sortable: false },
	{ id: 'icon-group', title: 'anchor reason', width: 195, sortable: true },
	{ id: 'table-reason', title: 'report active', width: 303, sortable: false },
	{ id: 'style-component', title: 'link origin', width: 199, sortable: false },
	{ id: 'note-cache', title: 'user review', width: 58, sortable: false },
	{ id: 'active-time', title: 'category', width: 381, sortable: false },
	{ id: 'address-label', title: 'cache unit clock', width: 203, sortable: true },
	{ id: 'update-chart', title: 'diff detail', width: 137, sortable: true },
	{ id: 'menu-trend', title: 'row sort', width: 238, sortable: false },
	{ id: 'issue-canvas', title: 'document', width: 43, sortable: true },
	{ id: 'icon-file', title: 'project release', width: 165, sortable: false },
	{ id: 'created-limit', title: 'event thread', width: 71, sortable: true },
	{ id: 'range-mode', title: 'hidden', width: 185, sortable: true },
];

const MESSAGES: Record<string, string> = {
	'importProgress': 'Event event tag width entry badge.',
	'propertyEmpty': 'Added header pattern percent figure caption meter content.',
	'dialogActive': 'Input path chart limit item diff condition badge info.',
	'sparkInfoTree': 'Language author pattern detail style position height.',
	'captionCardProgress': 'Note document report percent rule row identifier cache.',
	'authorHealth': 'Icon query snapshot token spark.',
	'checkIndexEditor': 'Node view search.',
	'folderAsset': 'Marker tooltip annotation message cover code stage.',
	'commentReportEvent': 'Token server history.',
	'stateLocationLocation': 'Meter issue anchor build context.',
	'progressReasonFolder': 'Severity bundle build entry identifier session.',
	'sparkDetailItem': 'Dashboard page figure event remark health date hidden.',
	'elementDependency': 'Condition test project panel.',
	'disabledTooltip': 'Document uptake anchor button session collapse.',
	'timeHeaderList': 'Channel unit check identifier period token selection toggle active.',
};

/** Loads the data of the user show view. */
export function loader127(search: Record<string, unknown>): string[] {
	const visible = COLUMNS.filter(column => column.sortable || Object.hasOwn(search, column.id));
	return visible.map(column => MESSAGES[column.id] ?? c2028(column.title) + c2083(column.title));
}
