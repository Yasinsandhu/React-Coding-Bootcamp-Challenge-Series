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
  // Edit State
  const [editId, setEditId] = useState(null);

  // State and hanele for Note Title
  const [title, setTitle] = useState("");
  const handleTitle = (event) => {
    setTitle(event.target.value);
  };

  // State and handle for Textarea
  const [description, setDescription] = useState("");
  const handleTextArea = (event) => {
    setDescription(event.target.value);
  };

  // Handle Add/Submit
  const handleSubmit = (event) => {
    event.preventDefault();
    if (!title.trim() || !description.trim()) {
      alert("Please fill both fields");
      return;
    }

    if (editId !== null) {
      const updatedNotes = notes.map((note) =>
        note.id === editId
          ? { ...note, title: title, description: description }
          : note,
      );
      setNotes(updatedNotes);
      setEditId(null);
    } else {
      {
        setNotes((prevNotes) => [
          ...prevNotes,
          { id: Date.now(), title: title, description: description },
        ]);
      }
    }
    setTitle("");
    setDescription("");
  };

  // Delete Button
  const handleDelete = (selectedNote) => {
    setNotes((prevNotes) =>
      prevNotes.filter((note) => note.id !== selectedNote),
    );
  };

  // Handle Edit Button
  const handleEdit = (selectedNote) => {
    setTitle(selectedNote.title);
    setDescription(selectedNote.description);
    setEditId(selectedNote.id);
  };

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
            {/* Delete Button */}
            <button
              onClick={() => {
                handleDelete(note.id);
              }}
            >
              🗑️
            </button>
            {/* Edit Button */}
            <button
              onClick={() => {
                handleEdit(note);
              }}
            >
              ✏️
            </button>
          </li>
        ))}
      </ul>

      {/* Input fields */}
      <div>
        <form
          action=""
          onSubmit={(event) => {
            handleSubmit(event);
          }}
        >
          {/* Add Title */}
          <label htmlFor="">Note Title</label>
          <input
            value={title}
            onChange={(event) => {
              handleTitle(event);
            }}
            placeholder="Type Here"
            type="text"
          />
          {/* Add Description */}
          <label htmlFor="">Note Description</label>
          <textarea
            value={description}
            onChange={(event) => {
              handleTextArea(event);
            }}
            name=""
            id=""
          ></textarea>
          {/* Add Button */}
          <button type="submit">
            {editId !== null ? "Update" : "Add Note"}
          </button>
        </form>
      </div>
    </div>
  );
};
export default App;
