function translateError(text) {

    if (text.toLowerCase().includes("column not found")) {
        return `❌ Column Not Found

💬 Translation:
"Your data ghosted you. That column no longer exists."

🔧 Suggestion:
Check column spelling or upstream transformations.`;
    }

    if (text.includes("FileNotFoundError")) {
        return `❌ File Not Found

💬 Translation:
"The file went on vacation without telling you."

🔧 Suggestion:
Verify file path and file existence.`;
    }

    if (text.toLowerCase().includes("division by zero")) {
        return `❌ Division by Zero

💬 Translation:
"You tried dividing by nothing. Math refused."

🔧 Suggestion:
Add zero-check conditions.`;
    }

    if (text.includes("KeyError")) {
        return `❌ Key Error

💬 Translation:
"You asked for something that doesn't exist."

🔧 Suggestion:
Check dictionary keys or column names.`;
    }

    if (text.includes("SyntaxError")) {
        return `❌ Syntax Error

💬 Translation:
"Python couldn't understand your poetry."

🔧 Suggestion:
Check missing brackets or commas.`;
    }

    if (text.toLowerCase().includes("timeout error")) {
        return `❌ Timeout Error

💬 Translation:
"The system waited… and gave up."

🔧 Suggestion:
Check performance or increase timeout.`;
    }

    if (text.includes("IndentationError")) {
        return `❌ Indentation Error

💬 Translation:
"Please give it some space...."

🔧 Suggestion:
Provide some indentation using tab.`;
    }

    if (text.includes("MemoryError")) {
        return `❌ Memory Error

💬 Translation:
"Your laptop ran out of patience."

🔧 Suggestion:
Free up some space or restart vs code.`;
    }

    return `🤔 Unknown Error

💬 Translation:
"Even I don't know what happened… blame the universe."

🔧 Suggestion:
Google the error message 😄`;
}

module.exports = {
    translateError
};