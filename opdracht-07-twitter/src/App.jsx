import "./App.css";
import CreateMessage from "./components/CreateMessage";
import MessageList from "./components/MessageList";
import { useState } from "react";

function App() {
  const [textInput, setTextInput] = useState("");
  const [messages, setMessages] = useState([]);

  let name = "Johnny sins";

  return (
    <>
      <h1>Opdracht 7 - Twitter</h1>
      <CreateMessage
        textInput={textInput}
        setTextInput={setTextInput}
        messages={messages}
        setMessages={setMessages}
        name={name}
      />
      <MessageList messages={messages} />
    </>
  );
}

export default App;
