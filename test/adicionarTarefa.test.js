const path = require("path");
const { Builder, By } = require("selenium-webdriver");
const chrome = require("selenium-webdriver/chrome");

const paginaUrl =
  "file:///" + path.resolve(__dirname, "../index.html").replace(/\\/g, "/");

async function testeAdicionarTarefa() {
  const driver = await new Builder()
    .forBrowser("chrome")
    .setChromeOptions(new chrome.Options())
    .build();

  try {
    await driver.get(paginaUrl);

    await driver
      .findElement(By.id("nova-tarefa"))
      .sendKeys("Estudar Selenium");

    await driver.findElement(By.id("btn-adicionar")).click();

    const item = await driver.findElement(
      By.css("#lista-tarefas li")
    );

    const texto = await item.getText();

    console.log("Tarefa:", texto);

    if (texto !== "Estudar Selenium") {
      throw new Error("Tarefa não adicionada!");
    }

    console.log("✅ Teste adicionar tarefa passou!");
  } finally {
    await driver.quit();
  }
}

testeAdicionarTarefa().catch((erro) => {
  console.error(erro.message);
  process.exit(1);
});