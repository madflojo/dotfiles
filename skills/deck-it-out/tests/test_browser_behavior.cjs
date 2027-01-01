const assert = require('node:assert/strict');
const { readFileSync } = require('node:fs');
const { join } = require('node:path');
const { after, before, test } = require('node:test');
const { chromium } = require('playwright');

const skill = join(__dirname, '..');
const stage = join(skill, 'bold-template-pack', 'deck-stage.js');
const slides = '<deck-stage><section>First</section><section>Second</section></deck-stage>';
let browser;

before(async () => {
    browser = await chromium.launch({ channel: process.env.DECK_TEST_BROWSER || 'chrome' });
});

after(async () => {
    await browser?.close();
});

test('keyboard focus reveals idle controls and keeps them visible', async () => {
    const page = await browser.newPage({ offline: true });
    try {
        await page.clock.install();
        await page.setContent(slides + '<button>After the deck</button>');
        await page.addScriptTag({ path: stage });
        const overlay = page.locator('deck-stage .overlay');
        // Keep the idle timer real to the component, but skip CSS interpolation.
        await overlay.evaluate(element => { element.style.transition = 'none'; });
        await page.clock.fastForward(5000);
        assert.equal(await overlay.evaluate(element => getComputedStyle(element).opacity), '0');

        await page.keyboard.press('Tab');
        assert.deepEqual(await overlay.evaluate(element => {
            const focused = element.getRootNode().activeElement;
            return [focused?.classList.contains('prev'), getComputedStyle(element).opacity,
                getComputedStyle(focused).outlineStyle];
        }), [true, '1', 'solid']);

        await page.mouse.move(20, 20);
        assert.equal(await overlay.getAttribute('data-visible'), '');
        await page.clock.fastForward(5000);
        assert.equal(await overlay.getAttribute('data-visible'), null);
        assert.equal(await overlay.evaluate(element => getComputedStyle(element).opacity), '1');
        await page.getByRole('button', { name: 'After the deck' }).focus();
        assert.equal(await overlay.evaluate(element => getComputedStyle(element).opacity), '0');

        await page.mouse.move(30, 30);
        await overlay.locator('.next').click();
        assert.equal(await overlay.getAttribute('data-visible'), '');
        await page.clock.fastForward(5000);
        assert.equal(await overlay.evaluate(element => getComputedStyle(element).opacity), '0');
    } finally {
        await page.close();
    }
});

test('Space activates the focused control and advances when focus is outside the controls', async () => {
    const page = await browser.newPage({ offline: true });
    try {
        await page.setContent(slides);
        await page.addScriptTag({ path: stage });
        const deck = page.locator('deck-stage');
        const index = () => deck.evaluate(element => element.index);

        await page.keyboard.press('Space');
        assert.equal(await index(), 1);

        await page.keyboard.press('Tab');
        assert.equal(await deck.evaluate(element =>
            element.shadowRoot.activeElement?.classList.contains('prev')), true);
        await page.keyboard.press('Space');
        assert.equal(await index(), 0);
    } finally {
        await page.close();
    }
});

test('an embedded deck reports navigation to its host and keeps its local event', async () => {
    const page = await browser.newPage({ offline: true });
    try {
        await page.setContent(`<iframe srcdoc="${slides}"></iframe>`);
        await page.evaluate(() => {
            window.received = [];
            window.addEventListener('message', event => {
                if (event.source === document.querySelector('iframe').contentWindow) {
                    window.received.push(event.data);
                }
            });
        });
        const frame = await page.locator('iframe').elementHandle().then(element => element.contentFrame());
        await frame.evaluate(() => {
            window.changes = [];
            document.addEventListener('slidechange', event => window.changes.push(event.detail.index));
        });
        await frame.addScriptTag({ path: stage });
        await frame.locator('deck-stage .next').evaluate(button => button.click());
        assert.deepEqual(await frame.evaluate(() => window.changes), [0, 1]);
        await page.waitForFunction(() => window.received.some(message => message.slideIndexChanged === 1),
            null, { timeout: 2000 });
        assert.deepEqual(await page.evaluate(() => window.received), [
            { slideIndexChanged: 0 }, { slideIndexChanged: 1 },
        ]);
    } finally {
        await page.close();
    }
});

test('native print reveals inactive slide content without changing screen behavior', async () => {
    const page = await browser.newPage({ offline: true });
    try {
        const base = readFileSync(join(skill, 'viewport-base.css'), 'utf8');
        const template = readFileSync(join(skill, 'html-template.md'), 'utf8');
        const reveal = template.match(/\.reveal \{[^}]+\}\s*\.slide\.visible \.reveal \{[^}]+\}/)[0];
        await page.setContent(`<style>${base}${reveal}</style>
            <section class="slide visible"><h2 class="reveal">First</h2></section>
            <section class="slide"><h2 class="reveal">Second</h2></section>`);
        const headings = page.locator('.reveal');
        const opacity = () => headings.evaluateAll(elements =>
            elements.map(element => getComputedStyle(element).opacity));
        assert.deepEqual(await opacity(), ['1', '0']);
        await page.emulateMedia({ media: 'print' });
        assert.deepEqual(await opacity(), ['1', '1']);
        assert.deepEqual(await headings.evaluateAll(elements =>
            elements.map(element => getComputedStyle(element).transform)), ['none', 'none']);
    } finally {
        await page.close();
    }
});
