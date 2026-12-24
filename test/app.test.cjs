const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const test = require('node:test');
const vm = require('node:vm');

const appPath = path.join(__dirname, '..', 'app.js');
const slider = {
    value: '0.5',
    addEventListener(event, handler) { this[event] = handler; },
    setAttribute(name, value) { this[name] = value; }
};
const elements = {
    noiseLevel: slider,
    noiseLevelDisplay: {},
    noiseMeterFill: { style: {} }
};
const app = {
    document: { getElementById: id => elements[id] ?? { addEventListener() {} } }
};
vm.runInNewContext(fs.readFileSync(appPath, 'utf8'), app, { filename: appPath });

for (const [level, expected] of [
    ['0', { highPass: 80, lowPass: 8000, presenceGain: 2, compressorRatio: 3 }],
    ['0.5', { highPass: 140, lowPass: 6500, presenceGain: 5, compressorRatio: 7.5 }],
    ['1', { highPass: 200, lowPass: 5000, presenceGain: 8, compressorRatio: 12 }]
]) {
    test(`maps slider value ${level} to all four filter settings`, () => {
        const nodes = {
            highPass: { frequency: { value: 0 } },
            lowPass: { frequency: { value: 0 } },
            presenceBoost: { gain: { value: 0 } },
            compressor: { ratio: { value: 0 } }
        };

        app.applyNoiseFilter(nodes, level);

        assert.deepEqual({
            highPass: nodes.highPass.frequency.value,
            lowPass: nodes.lowPass.frequency.value,
            presenceGain: nodes.presenceBoost.gain.value,
            compressorRatio: nodes.compressor.ratio.value
        }, expected);
    });
}

test('meter and percentage follow the initial slider value and input before listening', () => {
    function checkDisplay(percentage) {
        assert.equal(elements.noiseMeterFill.style.transform, `scaleX(${slider.value})`);
        assert.equal(elements.noiseLevelDisplay.textContent, percentage);
        assert.equal(slider['aria-valuetext'], percentage);
    }

    checkDisplay('50%');
    for (const [value, percentage] of [['0', '0%'], ['0.7', '70%'], ['1', '100%']]) {
        slider.value = value;
        slider.input();
        checkDisplay(percentage);
    }
});
