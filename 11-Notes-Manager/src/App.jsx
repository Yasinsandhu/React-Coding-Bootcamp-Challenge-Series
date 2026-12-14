import { useState } from "react";
import "./App.css";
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
  // Search State
  const [searchTerm, setSearchTerm] = useState("");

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
      setNotes((prevNotes) => [
        ...prevNotes,
        { id: Date.now(), title: title, description: description },
      ]);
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

  // Search logic using filter
  const filteredNotes = notes.filter((note) =>
    note.title.toLocaleLowerCase().includes(searchTerm.toLocaleLowerCase()),
  );

  return (
    <div className="notes-app">
      <h3 className="app-title">Notes Manager</h3>

      {/* Total Notes */}
      <span className="total-notes">Total Notes: {notes.length}</span>

      {/* Search Box */}
      <span className="search-wrapper">
        <input
          className="search-input"
          value={searchTerm}
          onChange={(event) => {
            setSearchTerm(event.target.value);
          }}
          type="text"
          placeholder="Search"
        />
      </span>

      {/* Display Notes on page */}
      {filteredNotes.length > 0 ? (
        <ul className="notes-list">
          {filteredNotes.map((note) => (
            <li className="note-card" key={note.id}>
              <p className="note-title">{note.title}</p>
              <p className="note-description">{note.description}</p>

              <div className="note-actions">
                {/* Delete Button */}
                <button
                  className="delete-btn"
                  onClick={() => {
                    handleDelete(note.id);
                  }}
                >
                  🗑️
                </button>
                {/* Edit Button */}
                <button
                  className="edit-btn"
                  onClick={() => {
                    handleEdit(note);
                  }}
                >
                  ✏️
                </button>
              </div>
            </li>
          ))}
        </ul>
      ) : notes.length === 0 ? (
        "Create Your First Note"
      ) : (
        <span className="empty-state">No matching notes found.</span>
      )}

      {/* Input fields */}
      <div className="note-form-card">
        <form
          className="note-form"
          action=""
          onSubmit={(event) => {
            handleSubmit(event);
          }}
        >
          {/* Add Title */}
          <label className="form-label" htmlFor="">
            Note Title
          </label>
          <input
            className="form-input"
            value={title}
            onChange={(event) => {
              handleTitle(event);
            }}
            placeholder="Type Here"
            type="text"
          />
          {/* Add Description */}
          <label className="form-label" htmlFor="">
            Note Description
          </label>
          <textarea
            className="form-textarea"
            value={description}
            onChange={(event) => {
              handleTextArea(event);
            }}
            name=""
            id=""
          ></textarea>
          {/* Add Button */}
          <button className="submit-btn" type="submit">
            {editId !== null ? "Update" : "Add Note"}
          </button>
        </form>
      </div>
    </div>
  );
};
export default App;
