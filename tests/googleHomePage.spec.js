const {test, expect} = require ('@playwright/test') 

test('when google.com opens then the title is google', async function({page}){
    await page.goto('https://google.com')
    await page.pause()
    await expect(page).toHaveTitle('Google')
})