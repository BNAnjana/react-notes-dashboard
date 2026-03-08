import React, { useState, useContext, useRef, useMemo } from "react";
import { NotesContext, NotesProvider } from "./NotesContext";

function NotesDashboard() {
  const { notes, setNotes } = useContext(NotesContext);
  const [input, setInput] = useState("");
  const [selectedNote, setSelectedNote] = useState(null);
  const inputRef = useRef(null);

  // Focus input
  React.useEffect(() => {
    inputRef.current.focus();
  }, []);

  const addNote = () => {
    if (input.trim() === "") return;
    setNotes([...notes, input]);
    setInput("");
  };

  // Compute total notes
  const totalNotes = useMemo(() => notes.length, [notes]);

  return (
    <div style={{ padding: "20px", fontFamily: "Arial" }}>
      <h2>Notes Dashboard</h2>
      <input
        ref={inputRef}
        type="text"
        value={input}
        onChange={(e) => setInput(e.target.value)}
        placeholder="Type a note..."
      />
      <button onClick={addNote}>Add Note</button>

      <h3>Notes List</h3>
      <p>Total Notes: {totalNotes}</p>
      <ul>
        {notes.map((note, index) => (
          <li
            key={index}
            onClick={() => setSelectedNote(index)}
            style={{
              cursor: "pointer",
              backgroundColor: selectedNote === index ? "lightblue" : "transparent",
              padding: "10px",
              margin: "10px",
              border: "1px solid black"
            }}
          >
            {note}
          </li>
        ))}
      </ul>

      
    </div>
  );
}

export default function App() {
  return (
    <NotesProvider>
      <NotesDashboard />
    </NotesProvider>
  );
}