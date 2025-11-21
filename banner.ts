import figlet from "figlet";
import chalk from "chalk";

export const printBanner = (text: string) => {
  try {
    const banner = figlet.textSync(text, { font: "Standard" });
    console.log(chalk.cyan(banner) + '\n\n');
  } catch (err) {
    console.log(chalk.red("Error generating banner. Falling back to plain text."));
    console.log(chalk.cyan(text));
  }
};
