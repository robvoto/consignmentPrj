/* global QUnit */
QUnit.config.autostart = false;

sap.ui.getCore().attachInit(function () {
	"use strict";

	sap.ui.require([
		"com/consignment/Consignment/test/integration/AllJourneys"
	], function () {
		QUnit.start();
	});
});