import Message from "./Message";

const MessageList = ({ messages }) => {
  return (
    <>
      {messages.map((message, index) => (
        <Message key={index} name={message.name} message={message.message} />
      ))}
    </>
  );
};

export default MessageList;
