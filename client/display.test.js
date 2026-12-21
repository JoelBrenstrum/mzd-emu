const test = require('node:test');
const assert = require('node:assert/strict');
const display = require('./display.js');

test('the default panel shows the picture pixel for pixel', () => {
    assert.equal(display.shownWidth(display.DEFAULT_PANEL), 800);
    assert.equal(display.stretch(display.DEFAULT_PANEL), 1);
});

test('each panel draws the 480 lines at its own aspect ratio', () => {
    assert.equal(display.shownWidth('factory-7'), 870);
    assert.equal(display.shownWidth('factory-8'), 850);
    assert.equal(display.shownWidth('aftermarket-10'), 1273);
    assert.equal(display.shownWidth('aftermarket-12'), 1262);
});

test('stretch is the factor that gives exactly the shown width', () => {
    for (const panel of display.PANELS) {
        assert.equal(
            Math.round(display.stretch(panel.id) * 800),
            display.shownWidth(panel.id),
            panel.id
        );
    }
});

test('panel ids are unique and every panel has a label', () => {
    const ids = display.PANELS.map((panel) => panel.id);
    assert.equal(new Set(ids).size, ids.length);
    assert.ok(ids.includes(display.DEFAULT_PANEL));
    for (const panel of display.PANELS) assert.ok(panel.label, panel.id);
});

test('an unknown or missing saved panel falls back to the default', () => {
    assert.equal(display.panelId('factory-8'), 'factory-8');
    assert.equal(display.panelId('cinema'), display.DEFAULT_PANEL);
    assert.equal(display.panelId(null), display.DEFAULT_PANEL);
    assert.equal(display.shownWidth('cinema'), 800);
});
