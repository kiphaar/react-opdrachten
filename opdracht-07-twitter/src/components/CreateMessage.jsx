const CreateMessage = ({
  textInput,
  setTextInput,
  messages,
  setMessages,
  name,
}) => {
  const userInputHandler = (e) => {
    setTextInput(e.target.value);
  };

  const submitMessagehandler = (e) => {
    e.preventDefault();

    setMessages([...messages, { name: name, message: textInput }]);
    setTextInput("");
  };

  return (
    <form onSubmit={submitMessagehandler}>
      <textarea
        value={textInput}
        cols="50"
        rows="5"
        onChange={userInputHandler}
      />

      <button type="submit">toevoegen</button>
    </form>
  );
};

export default CreateMessage;
