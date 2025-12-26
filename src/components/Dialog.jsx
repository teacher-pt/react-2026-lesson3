import React from 'react'
import './Dialog.css';

// children - לכאן נכנס התוכן בין התגיות
export default function Dialog({ children }) {
    return (
        <div className='dialog'>
            <div>
                <button>&times;</button>
                {children}
            </div>
        </div>
    )
}
