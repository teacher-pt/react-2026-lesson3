import Contact from './Contact';
import { useState } from 'react';
import ContactForm from './ContactForm';

export default function ContactBook() {
    const [contactsList, setContactsList] = useState([
        { id: 1, name: 'sari', phone: '0583247779' },
        { id: 2, name: 'sara', phone: '0583241234' },
        { id: 3, name: 'Leanne Graham', phone: '0583245252' },
        { id: 4, name: 'efrat', phone: '0583249696' },
    ]);

    /**
     * 
     * @param {{id:number, name: string, phone:string}} newContact 
     */
    const addNewContact = (newContact) => {
        // [...contacts - הוספת האוביקט למערך ב-3 שלבים
        setContactsList([...contactsList, newContact]);
    };

    /**
     * delete a contact from list
     * @param {number} id 
     */
    const deleteContactById = (id) => {
        // const index = contactsList.indexOf() // מקבלת את כל האלמנט
        const index = contactsList.findIndex(c => c.id === id); // מקבלת חלק מהאלמנט

        if (index === -1) return;

        // JS-שני סוגים של צורות לסוגים של משתנים ב
        // 1. mutable data   - ניתן לשינוי ללא שינוי הכתובת
        // דוגמאות: מערך, אוביקט
        // 2. immutable data - לא ניתן לשינוי
        //    אם רוצים לשנות נוצר עותק שצריך לעשות השמה למשתנה המקורי
        // דוגמאות: מחרוזת, מספרים, טיפוסים פרימיטיביים

        // immutable כל המשתנים בסטייט ובפרופ של ריאקט חייבים להיות
        // === כי ההשואה שבודקת עם לעדכן את העמוד היא
        // ע"י פונקציות מתאימות immutable תמיד צריך לדאוג שהמערכים/אוביקטים יהיו
        // contactsList.splice(index, 1);

        setContactsList(contactsList.toSpliced(index, 1));
    };

    return (
        <div>
            <h1>Phone Book</h1>
            <ContactForm onAddContact={addNewContact} />
            {contactsList.map(c => (<Contact key={c.id} {...c}
                onDelete={() => deleteContactById(c.id)} />))}
            {/* {contacts.map(c => <Contact key={c.id} id={c.id} name={c.name} phone={c.phone} />)} */}
        </div>
    )
}
