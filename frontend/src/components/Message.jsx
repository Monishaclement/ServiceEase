const Message = ({ message, type = "success" }) => message ? <div className={`message ${type}`}>{message}</div> : null;
export default Message;

