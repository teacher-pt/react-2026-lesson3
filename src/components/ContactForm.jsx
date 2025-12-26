import { useState } from 'react';

export default function ContactForm({ onAddContact }) {
    const [contact, setContact] = useState({
        name: '',
        phone: ''
    });

    const changeName = (ev) => {
        const { value } = ev.target;

        // עדכון אוביקט בסטייט ב-3 שלבים כמו מערך
        // 1. עותק של האוביקט
        // const copy = { ...contact };
        // 2. עדכון הערכים הרלוונטים
        // copy.name = value;
        // 3. עדכון ע"י הפונקציה סט
        // setContact(copy);

        // בקצרה בשורה אחת
        setContact({ ...contact, name: value });
    };

    const changePhone = (ev) => {
        const { value } = ev.target;
        setContact({ ...contact, phone: value });
    };

    const changeField = (ev) => {
        // התכונות של האינפוט
        const { value, name } = ev.target;

        // const copy = {...contact};
        // copy.name = value; // name תכונה שקוראים לה
        // copy[name] = value; // name תכונה שקוראים לה לפי הערך במשתנה
        // setContact(copy);

        setContact({ ...contact, [name]: value });
    };

    /**
     * הוספה לרשימה
     * @param {SubmitEvent} ev 
     */
    const addContact = (ev) => {
        ev.preventDefault();
        // { ...contact, id: Date.now() } - הוספת איי-די לאיש קשר החדש
        onAddContact({ id: Date.now(), ...contact });

        setContact({
            name: '',
            phone: ''
        })
    };

    return (
        <form onSubmit={addContact}>
            <div>
                <label htmlFor="name">Name: </label>
                <input type="text" name="name" id="name"
                value={contact.name} onChange={changeField} />
            </div>
            <div>
                <label htmlFor="phone">Phone: </label>
                <input type="tel" name="phone" id="phone"
                value={contact.phone} onChange={changeField} />
            </div>
            <button>OK</button>
        </form>
    )
}
