import { useState } from 'react';
import './App.css'
import ContactBook from './components/ContactBook';
import Dialog from './components/Dialog';

function App() {
  const [showDialog, setShowDialog] = useState(false);

  return (
    <>
      <ContactBook />
      {showDialog && <Dialog>
        {/* children כל התוכן שבין התגיות נכנס לפרופ בשם */}
        <h1>מחיקה</h1>
        <p>האם אתה רוצה למחוק?</p>
        <button>כן</button>
        <button>לא</button>
      </Dialog>}
    </>
  );
}

export default App
