const rl = readline.createInterface({
function showMenu() {
  console.log("1. Kilometers to Miles");
  console.log("4. Fahrenheit to Celsius");
  rl.question("\nChoose an option: ", handleChoice);
}
      break;
      break;
    default:
      console.log("Invalid option.");
      showMenu();
  }
}
showMenu();
