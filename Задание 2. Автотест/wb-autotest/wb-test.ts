const puppeteer = require("puppeteer");

type Product = {
  title: string;
  price: string;
};

function delay(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

async function main(): Promise<void> {
  const browser = await puppeteer.launch({
    args: ["--no-sandbox", "--disable-setuid-sandbox"],
  });

  const page = await browser.newPage();

  await page.goto("https://www.wildberries.ru/", {
    waitUntil: "domcontentloaded",
  });

/*
  await delay(5000);

//   await page.screenshot({
//       path: "dist/wb-error.png",
//       fullPage: true,
//     });
  
  const pageText: string = await page.evaluate(() => document.body.innerText);

  if (
    pageText.includes("Подозрительная активность") ||
    pageText.includes("Что-то не так") ||
    pageText.includes("Почти готово")
  ) {
    await page.screenshot({
      path: "dist/wb-check-error.png",
      fullPage: true,
    });

    throw new Error(
      "Wildberries заблокировал доступ к странице антибот-страницей. " +
        "Скриншот сохранен в dist/wb-check-error.png"
    );
  }
*/

  await page.waitForSelector("#searchInput");

  await page.click("#searchInput");
  await page.type("#searchInput", "транспортир");

  await page.keyboard.press("Enter");

  await delay(5000);

  await page.click(".dropdown-filter__btn");

  await delay(1000);

  await page.evaluate(() => {
    const elements = Array.from(document.querySelectorAll("*"));

    const sortItem = elements.find((element) =>
      element.textContent?.includes("По возрастанию цены")
    );

    if (!sortItem) {
      throw new Error("Пункт сортировки 'По возрастанию цены' не найден");
    }

    (sortItem as HTMLElement).click();
  });

  await delay(5000);

  const products: Product[] = await page.evaluate(() => {
    const cards = Array.from(document.querySelectorAll(".product-card"));

    return cards.slice(0, 10).map((card) => {
      const title =
        card.querySelector(".product-card__name")?.textContent?.trim() || "";

      const price =
        card.querySelector(".price__lower-price")?.textContent?.trim() || "";

      return {
        title,
        price,
      };
    });
  });

  console.log("Первые 10 товаров:");

  products.forEach((product, index) => {
    console.log(`${index + 1}) ${product.title} — ${product.price}`);
  });

  await browser.close();
}

main();