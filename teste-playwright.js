const { chromium } = require('playwright');

(async () => {
    const browser = await chromium.launch({ headless: false });
    const page = await browser.newPage();

    await page.goto('http://127.0.0.1:8000/cadastrar/');

    await page.waitForSelector('form');

    await page.fill('input[name="nome"]', 'Júlio Teste');
    await page.fill('input[name="email"]', 'julio@example.com');
    await page.fill('input[name="cpf"]', '00000000000');
    await page.fill('input[name="telefone"]', '61981918468');
    await page.fill('input[name="cidade"]', 'Brasilia');
    await page.selectOption('select[name="status"]', { label: 'Ativo' });
    


    await page.click('button[type="submit"]');

    await page.waitForTimeout(5000);

    console.log('Formulário Django testado com sucesso!');
    await browser.close();
})();