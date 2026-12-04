const rl = readline.createInterface({
function showMenu() {
  console.log("1. Kilometers to Miles");
  console.log("4. Fahrenheit to Celsius");
  rl.question("\nChoose an option: ", handleChoice);
}
      convertValue("Enter Fahrenheit: ", (f) => ((f - 32) * 5) / 9);
      break;
      break;
    default:
      console.log("Invalid option.");
      showMenu();
  }
}
showMenu();
