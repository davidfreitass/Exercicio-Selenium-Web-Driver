const path = require("path");
const { Builder, By } = require("selenium-webdriver");
const chrome = require("selenium-webdriver/chrome");

const paginaUrl =
  "file:///" + path.resolve(__dirname, "../index.html").replace(/\\/g, "/");

async function testeMostrarOcultar() {
  const driver = await new Builder()
    .forBrowser("chrome")
    .setChromeOptions(new chrome.Options())
    .build();

  try {
    await driver.get(paginaUrl);

    await driver.findElement(By.id("btn-mostrar")).click();

    let classe = await driver
      .findElement(By.id("mensagem-acao"))
      .getAttribute("class");

    if (classe.includes("oculto")) {
      throw new Error("A mensagem não apareceu.");
    }

    await driver.findElement(By.id("btn-ocultar")).click();

    classe = await driver
      .findElement(By.id("mensagem-acao"))
      .getAttribute("class");

    if (!classe.includes("oculto")) {
      throw new Error("A mensagem não foi ocultada.");
    }

    console.log("✅ Teste mostrar/ocultar passou!");
  } finally {
    await driver.quit();
  }
}

testeMostrarOcultar().catch((erro) => {
  console.error(erro.message);
  process.exit(1);
});