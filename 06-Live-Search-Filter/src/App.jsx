import { useState } from "react";
import "./App.css";
// contacts data
const contacts = [
  {
    id: 1,
    name: "Ali Raza",
    email: "ali.raza@example.com",
  },
  {
    id: 2,
    name: "Fatima Tariq",
    email: "fatima.tariq@example.com",
  },
  {
    id: 3,
    name: "Usman Ghani",
    email: "usman.ghani@example.com",
  },
  {
    id: 4,
    name: "Ayesha Khan",
    email: "ayesha.khan@example.com",
  },
  {
    id: 5,
    name: "Bilal Ahmed",
    email: "bilal.ahmed@example.com",
  },
  {
    id: 6,
    name: "Zainab Malik",
    email: "zainab.malik@example.com",
  },
];

const App = () => {
  const [searchTerm, setsearchTerm] = useState("");

  const filteredContact = contacts.filter((contact) =>
    contact.name.toLowerCase().includes(searchTerm.toLowerCase()),
  );

  return (
    <div className="app">
      <div className="contact-container">
        <div>
          <h1>Live Search</h1>
        </div>

        <div>
          <input
            className="search-input"
            type="text"
            placeholder="Search Contact"
            onChange={(event) => setsearchTerm(event.target.value)}
          />
        </div>
        <ul className="contact-list">
          {filteredContact.length > 0 ? (
            filteredContact.map((contact) => (
              <li key={contact.id} className="contact-card">
                <span className="name">{contact.name}</span>{" "}
                <span className="email">{contact.email}</span>
              </li>
            ))
          ) : searchTerm.trim() === "" ? (
            ""
          ) : (
            <span className="no-results">"Contact Not Found"</span>
          )}
        </ul>
      </div>
    </div>
  );
};

export default App;
