const path = require("path");
const { Builder, By, until } = require("selenium-webdriver");
const chrome = require("selenium-webdriver/chrome");

const paginaUrl =
  "file:///" + path.resolve(__dirname, "../index.html").replace(/\\/g, "/");

async function testeLogin() {
  const options = new chrome.Options();

  const driver = await new Builder()
    .forBrowser("chrome")
    .setChromeOptions(options)
    .build();

  try {
    // Abre a página
    await driver.get(paginaUrl);

    // Preenche usuário e senha
    await driver.findElement(By.id("usuario")).sendKeys("admin");
    await driver.findElement(By.id("senha")).sendKeys("123456");

    // Envia o formulário
    await driver.findElement(By.id("btn-entrar")).click();

    // Aguarda a mensagem aparecer
    const mensagem = await driver.wait(
      until.elementLocated(By.id("mensagem-login")),
      5000
    );

    const textoMensagem = await mensagem.getText();

    console.log("Mensagem encontrada:", textoMensagem);

    // Verifica se o login foi realizado
    if (textoMensagem.includes("Login realizado com sucesso!")) {
      console.log("✅ Teste de login passou!");
    } else {
      throw new Error("❌ Login falhou!");
    }

    // Espera 2 segundos para visualizar
    await driver.sleep(2000);

  } finally {
    await driver.quit();
  }
}

testeLogin().catch((erro) => {
  console.error("Erro:", erro.message);
  process.exit(1);
});