const fs = require("node:fs/promises");

/** TODO:
 * script update date on files
 * script create files w frontmatter fields
 */

async function main() {
  const cs = {
    lastUpdated: Date.now(),
    data: [
      { id: "debug", title: "Debug Stories", description: "Những lần tôi tự tạo bug cho mình" },
      {
        id: "experiments",
        title: "Experiments",
        description: "Ghi chép về giao diện, chuyển động và những thử nghiệm trên website.",
      },
    ],
  };

  try {
    await fs.writeFile("./categories.json", JSON.stringify(cs));
    console.log("SUCCESS !");
  } catch (error) {
    console.error(error);
  }
}

main();
