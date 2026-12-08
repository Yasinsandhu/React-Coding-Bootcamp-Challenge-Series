import { useState } from "react";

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

  const handleChange = (event) => {
    setsearchTerm(event.target.value);
  };

  return (
    <div>
      <div>
        <div>
          <h1>Live Search</h1>
        </div>

        <div>
          {contacts.map((contact) => (
            <div key={contact.id}>
              <p>{contact.name}</p>
              <p>{contact.email}</p>
            </div>
          ))}
        </div>

        <div>
          <input type="text" placeholder="Search Contact" />
        </div>
      </div>
    </div>
  );
};

export default App;
