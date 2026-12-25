const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const test = require('node:test');
const vm = require('node:vm');

const appPath = path.join(__dirname, '..', 'app.js');
const app = {
    // Register handlers without invoking them or opening an audio device.
    document: { getElementById: () => ({ addEventListener() {} }) }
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

test('shows the requested message when microphone permission is denied', async () => {
    const handlers = {};
    const makeEl = (id) => ({
        id, value: '0.5', textContent: '', disabled: false,
        addEventListener(type, fn) { handlers[`${id}:${type}`] = fn; }
    });
    const els = {
        startBtn: makeEl('startBtn'), stopBtn: makeEl('stopBtn'), status: makeEl('status'),
        noiseLevel: makeEl('noiseLevel'), noiseLevelDisplay: makeEl('noiseLevelDisplay')
    };
    const sandbox = {
        document: { getElementById: (id) => els[id] },
        navigator: { mediaDevices: { getUserMedia: async () => { const err = new Error('blocked'); err.name = 'NotAllowedError'; throw err; } } }
    };
    vm.runInNewContext(fs.readFileSync(appPath, 'utf8'), sandbox, { filename: appPath });
    await handlers['startBtn:click']();
    assert.equal(els.status.textContent, 'Microphone blocked. Please allow mic access and try again.');
    assert.equal(els.startBtn.disabled, false);
});
