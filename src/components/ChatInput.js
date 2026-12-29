
import React from "react";

function ChatInput({
  input,
  setInput,
  onSubmit,
  onSave
}) {
  return (
    <form
      className="input-section"
      onSubmit={onSubmit}
    >

      {/* User Input */}
      <input
        type="text"
        placeholder="Please tell me about your query!"
        value={input}
        onChange={event => setInput(event.target.value)}
      />

      {/* Ask Button */}
      <button type="submit">
        Ask
      </button>

      {/* Save Button */}
      <button
        type="button"
        onClick={onSave}
      >
        Save
      </button>

    </form>
  );
}

export default ChatInput;
