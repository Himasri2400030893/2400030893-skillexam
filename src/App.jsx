import React, { useEffect, useState } from "react";
import "./App.css";

function App() {
  const [notification, setNotification] = useState("");

  const students = [
    { id: 1, name: "Suresh", dob: "2003-11-28" },
    { id: 2, name: "Priya", dob: "2004-05-10" },
    { id: 3, name: "Arjun", dob: "2002-11-28" },
    { id: 4, name: "Hema", dob: "2005-08-15" }
  ];

  useEffect(() => {
    const today = new Date().toISOString().slice(5, 10);

    const birthdayStudents = students.filter(
      (s) => s.dob.slice(5, 10) === today
    );

    if (birthdayStudents.length > 0) {
      const names = birthdayStudents.map((s) => s.name).join(", ");
      setNotification(`🎂 Today is the Birthday of: ${names}`);
    }
  }, []);

  return (
    <div className="container">
      <h1>🎉 Student Birthday Reminder</h1>

      <ul>
        {students.map((s) => (
          <li key={s.id}>
            {s.name} - DOB: {s.dob}
          </li>
        ))}
      </ul>

      {notification && <div className="toast">{notification}</div>}
    </div>
  );
}

export default App;
