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
  const [notes, setNotes] = useState(myNotes);
  return (
    <div>
      <h3>Notes Manager</h3>

      {/* Display Notes on page */}
      <ul>
        {myNotes.map((note) => (
          <li key={note.id}>
            <p>{note.title}</p>
            <p>{note.description}</p>
          </li>
        ))}
      </ul>
    </div>
  );
};
export default App;
