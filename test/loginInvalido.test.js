const path = require("path");
const { Builder, By, until } = require("selenium-webdriver");
const chrome = require("selenium-webdriver/chrome");

const paginaUrl =
  "file:///" + path.resolve(__dirname, "../index.html").replace(/\\/g, "/");

async function testeLoginInvalido() {
  const driver = await new Builder()
    .forBrowser("chrome")
    .setChromeOptions(new chrome.Options())
    .build();

  try {
    await driver.get(paginaUrl);

    await driver.findElement(By.id("usuario")).sendKeys("teste");
    await driver.findElement(By.id("senha")).sendKeys("123");
    await driver.findElement(By.id("btn-entrar")).click();

    const mensagem = await driver.wait(
      until.elementLocated(By.id("mensagem-login")),
      5000
    );

    const texto = await mensagem.getText();

    console.log("Mensagem:", texto);

    if (!texto.includes("Usuário ou senha inválidos.")) {
      throw new Error("Mensagem incorreta!");
    }

    console.log("✅ Teste de login inválido passou!");
  } finally {
    await driver.quit();
  }
}

testeLoginInvalido().catch((erro) => {
  console.error(erro.message);
  process.exit(1);
});