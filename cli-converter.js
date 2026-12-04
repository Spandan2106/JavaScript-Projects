const rl = readline.createInterface({
function showMenu() {
  console.log("1. Kilometers to Miles");
  console.log("4. Fahrenheit to Celsius");
  rl.question("\nChoose an option: ", handleChoice);
}
      console.log("Invalid option.");
