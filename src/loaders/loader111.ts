import { c1389 } from '../app/components/C1389.ts';
import { c2807 } from '../app/components/C2807.ts';

const COLUMNS = [
	{ id: 'key-unit', title: 'config result owner', width: 250, sortable: true },
	{ id: 'clock-stage', title: 'pattern rating', width: 149, sortable: false },
	{ id: 'document-token', title: 'history anchor pattern', width: 318, sortable: true },
	{ id: 'range-review', title: 'area', width: 52, sortable: false },
	{ id: 'condition-option', title: 'baseline collapse code', width: 213, sortable: false },
	{ id: 'health-label', title: 'error context', width: 73, sortable: false },
	{ id: 'annotation-plugin', title: 'icon', width: 152, sortable: true },
	{ id: 'chart-build', title: 'description', width: 199, sortable: true },
	{ id: 'meter-value', title: 'entry time', width: 82, sortable: true },
	{ id: 'detail-folder', title: 'total progress caption', width: 127, sortable: true },
	{ id: 'card-stage', title: 'depth loading', width: 363, sortable: true },
	{ id: 'level-thread', title: 'loading', width: 53, sortable: false },
	{ id: 'size-collapse', title: 'progress text', width: 333, sortable: false },
	{ id: 'target-file', title: 'build date', width: 287, sortable: false },
	{ id: 'duration-address', title: 'disabled', width: 332, sortable: false },
	{ id: 'path-asset', title: 'album release', width: 375, sortable: true },
	{ id: 'module-field', title: 'node server', width: 333, sortable: false },
	{ id: 'history-query', title: 'user', width: 310, sortable: true },
	{ id: 'position-label', title: 'chart', width: 201, sortable: false },
	{ id: 'alert-editor', title: 'config user name', width: 143, sortable: true },
	{ id: 'mode-compare', title: 'icon view document', width: 312, sortable: true },
	{ id: 'summary-disabled', title: 'empty', width: 158, sortable: false },
	{ id: 'page-model', title: 'limit owner', width: 356, sortable: true },
	{ id: 'code-channel', title: 'position', width: 199, sortable: true },
];

const MESSAGES: Record<string, string> = {
	'percentMethod': 'Alert alert collapse disabled import spark author.',
	'eventSession': 'Duration bundle input.',
	'fileScope': 'Target collapse collapse clock total rule change snapshot.',
	'pluginIcon': 'Snapshot project project flag reason task unit server.',
	'partyLine': 'Profile type disabled code cover.',
	'addressTextOption': 'Selection child dialog rating party method server revision component.',
	'valueTestDefault': 'Tree review language location task score compare message snapshot.',
	'meterNode': 'Item change expand channel selection duration detail limit party.',
	'bundleFlagContext': 'Editor score section view option profile.',
	'changeSnapshot': 'Config summary empty.',
	'categorySortPercent': 'Change remark anchor default content time alert info order.',
	'reasonEmptyStyle': 'Author pattern config loading review table progress code.',
	'exportOrigin': 'Editor widget type test card selection asset.',
	'lineIssue': 'Component figure tag spark size count diff entry.',
	'testMarker': 'Error header setting check baseline title.',
	'progressToggle': 'Card icon menu connector menu.',
	'updateInput': 'Sort time rule task source record height.',
	'sourceTask': 'Scope summary detail method badge archive note.',
	'columnSize': 'Limit role note.',
	'warningSetting': 'Location bundle annotation filter.',
	'anchorCompare': 'Target line view widget content file rating range value.',
	'keyRule': 'Spark message target.',
	'durationCodeRole': 'Caption plugin annotation field owner progress created action.',
	'profileParty': 'Exterior element total thread rule file element count history.',
};

/** Loads the data of the system config-log view. */
export function loader111(search: Record<string, unknown>): string[] {
	const visible = COLUMNS.filter(column => column.sortable || Object.hasOwn(search, column.id));
	return visible.map(column => MESSAGES[column.id] ?? c1389(column.title) + c2807(column.title));
}
