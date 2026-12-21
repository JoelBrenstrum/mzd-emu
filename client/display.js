// Pure helpers of the host page: which panels the 800x480 picture can be shown on and how wide
// each one draws it. No DOM access here, so the same file runs in the browser (window.DisplayPanels)
// and in node tests.
(function () {
    'use strict';

    var SCREEN_WIDTH = 800;
    var SCREEN_HEIGHT = 480;
    var DEFAULT_PANEL = 'square';

    // Visible area of each panel in millimetres; `square` shows the picture pixel for pixel.
    var PANELS = [
        { id: 'square', label: 'Square pixels (800 x 480)' },
        { id: 'factory-7', label: 'Factory 7-inch', widthMm: 154, heightMm: 85 },
        { id: 'factory-8', label: 'Factory 8-inch', widthMm: 177, heightMm: 100 },
        { id: 'aftermarket-10', label: 'Aftermarket 10.25-inch', widthMm: 244, heightMm: 92 },
        { id: 'aftermarket-12', label: 'Aftermarket 12.3-inch', widthMm: 297, heightMm: 113 }
    ];

    function findPanel(id) {
        for (var i = 0; i < PANELS.length; i += 1) {
            if (PANELS[i].id === id) return PANELS[i];
        }
        return null;
    }

    function panelId(saved) {
        return findPanel(saved) ? saved : DEFAULT_PANEL;
    }

    function shownWidth(id) {
        var panel = findPanel(id);
        if (!panel || !panel.widthMm) return SCREEN_WIDTH;
        return Math.round((SCREEN_HEIGHT * panel.widthMm) / panel.heightMm);
    }

    function stretch(id) {
        return shownWidth(id) / SCREEN_WIDTH;
    }

    var api = {
        SCREEN_WIDTH: SCREEN_WIDTH,
        SCREEN_HEIGHT: SCREEN_HEIGHT,
        DEFAULT_PANEL: DEFAULT_PANEL,
        PANELS: PANELS,
        panelId: panelId,
        shownWidth: shownWidth,
        stretch: stretch
    };

    if (typeof window !== 'undefined') {
        window.DisplayPanels = api;
    }
    if (typeof module !== 'undefined' && module.exports) {
        module.exports = api;
    }
})();
