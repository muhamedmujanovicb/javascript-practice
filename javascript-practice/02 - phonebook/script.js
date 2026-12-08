// Phonebook: every phone number is a key, its value holds that number's messages
// Example: { "+38761111111": { messages: [ { from: "+4915222222", text: "Hi" } ] } }
let phonebook = {};

// The number that is currently logged in (null = nobody)
let currentNumber = null;

function register() {
    // prompt RETURNS what the user typed
    let number = prompt("Enter your phone number (start with +, e.g. +38761123456):");

    if (number === null || number[0] !== "+") {
        alert("The number must start with +");
        return;
    }

    if (!exists(number)) {
        phonebook[number] = { messages: [] };
        alert("Successfully registered number " + number);
    } else {
        alert("Welcome back, " + number);
    }

    currentNumber = number;
}

function exists(number) {
    // "in" checks whether the object has this key
    return number in phonebook;
}

function sendMessage() {
    if (currentNumber === null) {
        alert("Log in first (option 1).");
        return;
    }

    let receiverNumber = prompt("Please enter the receiver's phone number:");

    if (!exists(receiverNumber)) {
        alert("Phone number not found.");
        return;
    }

    let message = prompt("Please enter your message:");
    if (!message) return; // cancelled or empty

    // push adds an item to the end of an array
    phonebook[receiverNumber].messages.push({ from: currentNumber, text: message });
    alert("Message sent to " + receiverNumber);
}

function getMessages() {
    if (currentNumber === null) {
        alert("Log in first (option 1).");
        return;
    }

    let messages = phonebook[currentNumber].messages;

    if (messages.length === 0) {
        alert("You have no messages.");
        return;
    }

    // Build one string, because alert(object) would show [object Object]
    let text = "Messages for " + currentNumber + ":\n\n";
    for (let i = 0; i < messages.length; i++) {
        text += (i + 1) + ". " + messages[i].from + ": " + messages[i].text + "\n";
    }
    alert(text);

    if (confirm("Reply to the last message?")) {
        let lastMessage = messages[messages.length - 1];
        let reply = prompt("Your reply to " + lastMessage.from + ":");

        if (reply) {
            phonebook[lastMessage.from].messages.push({ from: currentNumber, text: reply });
            alert("Reply sent to " + lastMessage.from);
        }
    }
}

function app() {
    alert("Welcome to online phonebook messenger!");

    while (true) {
        let choice = prompt(
            "Logged in as: " + (currentNumber ?? "nobody") + "\n\n" +
            "Please select your option:\n" +
            "1 - log in as a number\n" +
            "2 - send a message\n" +
            "3 - read my messages\n" +
            "4 - quit"
        );

        // prompt returns text, so the cases are strings
        switch (choice) {
            case "1":
                register();
                break;
            case "2":
                sendMessage();
                break;
            case "3":
                getMessages();
                break;
            case "4":
            case null: // the Cancel button also quits
                alert("Goodbye!");
                return;
            default:
                alert("Please choose 1, 2, 3 or 4.");
        }
    }
}

app();
