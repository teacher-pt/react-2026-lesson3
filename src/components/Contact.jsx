import React from 'react'

// onDelete - פונקציה שמגיעה מהאבא ומאפשרת לשנות אותו
// כי באבא יש בפנים זימון לסט לסטייט
export default function Contact({ name, phone, onDelete }) {
  // phone = "123"; // כך יעדכן רק פעם אחת


  const checkIfExists = async () => {
    const url = `https://jsonplaceholder.typicode.com/users?name=${name}`;
    // 1. await fetch שולח בקשת גט לכתובת בשרת
    const response = await fetch(url);  // status, ... על הבקשה
    const data = await response.json(); // מחזיר אוביקט עם כל התוכן שחזר מהשרת
    // console.log(data);

    if (data.length) {
      alert('exist')
    } else {
      alert('not exist')
    }
  };

  return (
    <div>
      <h2>{name}</h2>
      <p>{phone}</p>
      <button onClick={onDelete}>&times;</button>
      <button onClick={checkIfExists}>check is exist?</button>
    </div>
  )
}
