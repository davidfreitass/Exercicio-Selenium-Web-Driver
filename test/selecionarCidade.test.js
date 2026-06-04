const path = require("path");
const { Builder, By } = require("selenium-webdriver");
const chrome = require("selenium-webdriver/chrome");

const paginaUrl =
  "file:///" + path.resolve(__dirname, "../index.html").replace(/\\/g, "/");

async function testeSelecionarCidade() {
  const driver = await new Builder()
    .forBrowser("chrome")
    .setChromeOptions(new chrome.Options())
    .build();

  try {
    await driver.get(paginaUrl);

    const select = await driver.findElement(By.id("cidade"));

    await select.sendKeys("Salvador");

    const texto = await driver
      .findElement(By.id("cidade-selecionada"))
      .getText();

    console.log(texto);

    if (!texto.includes("Cidade selecionada:")) {
      throw new Error("Cidade não selecionada.");
    }

    console.log("✅ Teste selecionar cidade passou!");
  } finally {
    await driver.quit();
  }
}

testeSelecionarCidade().catch((erro) => {
  console.error(erro.message);
  process.exit(1);
});