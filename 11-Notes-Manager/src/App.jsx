import { useState } from "react";

// Notes Data
const myNotes = [
  {
    id: 1,
    title: "JavaScript",
    description: "Practice JS, DOM",
  },
  {
    id: 2,
    title: "Grocery",
    description: "Vegitables, doodh, anday khareednay hain",
  },
  {
    id: 3,
    title: "Book Reading",
    description: "Arabic learning book parhni hy",
  },
];

const App = () => {
  // State to update notes
  const [notes, setNotes] = useState(myNotes);

  // State and hanele for Note Title
  const [title, setTitle] = useState("");
  const handleTitle = (event) => {
    setTitle(event.target.value);
  };

  // State and handle for Textarea
  const [textarea, setTextarea] = useState("");
  const handleTextArea = (event) => {
    setTextarea(event.target.value);
  };

  // State for Description
  const [description, setDescription] = useState("");

  // Store for Note Title
  return (
    <div>
      <h3>Notes Manager</h3>

      {/* Display Notes on page */}
      <ul>
        {notes.map((note) => (
          <li key={note.id}>
            <p>{note.title}</p>
            <p>{note.description}</p>
          </li>
        ))}
      </ul>

      {/* Input fields */}
      <div>
        {/* Add Title */}
        <label htmlFor="">Note Title</label>
        <input
          onChange={(event) => {
            handleTitle(event);
          }}
          placeholder="Type Here"
          type="text"
        />
        {/* Add Description */}
        <label htmlFor="">Note Description</label>
        <textarea
          onChange={(event) => {
            handleTextArea(event);
          }}
          name=""
          id=""
        ></textarea>
        {/* Add Button */}
        <button>Add Notes</button>
      </div>
    </div>
  );
};
export default App;
