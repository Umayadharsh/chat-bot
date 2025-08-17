import React from 'react'
import moment from "moment"

const getJoke = async () => {
  const res = await fetch("https://official-joke-api.appspot.com/jokes/random")
  const data = await res.json()
  return `${data.setup} 😂 ${data.punchline}`
}

const getQuote = async () => {
  const res = await fetch("https://api.quotable.io/random")
  const data = await res.json()
  return `"${data.content}" — ${data.author}`
}


const getDefinition = async (word) => {
  try {
    const res = await fetch(`https://api.dictionaryapi.dev/api/v2/entries/en/${word}`);
    const data = await res.json();

    if (Array.isArray(data) && data[0].meanings) {
      const meaning = data[0].meanings[0].definitions[0].definition;
      return `📖 Definition of "${word}": ${meaning}`;
    } else {
      return `Sorry, I couldn't find the meaning of "${word}".`;
    }
  } catch (err) {
    return "Error fetching definition. Please try again.";
  }
};

export const analyse = (text) => {
  const msg = text.toLowerCase()

   if (msg.includes("hi") || msg.includes("hello") || msg.includes("hlo")) {
    return "Hi 👋, How can I help you today?"
  }
  else if (msg.includes("date")) {
    return moment().format("MMM Do YYYY")
  }
  else if (msg.includes("time")) {
    return moment().format("h:mm:ss a")
  }
  else if (msg.includes("google")) {
    return "Here you go: https://www.google.com"
  }
  else if (msg.includes("joke")) {
    return  getJoke()
  }
  else if (msg.includes("quote")) {
    return getQuote()
  }
  else if (msg.includes("thank")) {
    return "Thank you for contacting us 🙏"
  }
  else if (msg.includes("bye")) {
    return "Goodbye! Have a great day 😊"
  }
  else if (msg.match(/\d+[\+\-\*\/]\d+/)) {  
    try {
      
      return `Answer: ${eval(msg)}`
    } catch {
      return "Sorry, I couldn't calculate that 😅"
    }
  }
  else if (msg.includes("help")) {
    return `You can ask me:
    - Hi/Hello
    - Date / Time
    - Google link
    - Joke / Quote
    - Math (e.g., 2+2)
    - Bye / Thanks
    - define "word" `
  }
   else if (text.startsWith("define") || text.startsWith("meaning of")) {
    const word = text.replace("define", "").replace("meaning of", "").trim();
    return getDefinition(word);
  }

  return "I couldn't understand , Try 'help' for options."
}