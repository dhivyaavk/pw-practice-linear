async function attachSS(page, testInfo, ssName, locator) {
    const buffer = locator ? await locator.screenshot() : await page.screenshot({ fullPage: true });
    await testInfo.attach(ssName, {
        body: buffer,
        contentType: 'image/png'
    });
}

module.exports = {attachSS};