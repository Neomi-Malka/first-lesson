
let books = require('./book');
let users = require('./user');


function addBook(newBook) {
    const existingBook = books.find(book => book.code === newBook.code);
    
    if (existingBook) {
        console.log(`שגיאה: לא ניתן להוסיף. ספר עם קוד ${newBook.code} כבר קיים במערכת.`);
    } else {
        books.push(newBook);
        console.log(`הספר '${newBook.name}' הוסף בהצלחה.`);
    }
}

function deleteBook(bookCode) {
    const initialLength = books.length;
    books = books.filter(book => book.code !== bookCode);
    
    if (books.length < initialLength) {
        console.log(`הספר עם קוד ${bookCode} נמחק בהצלחה.`);
    } else {
        console.log(`שגיאה: ספר עם קוד ${bookCode} לא נמצא במערכת.`);
    }
}

function searchBook(bookName) {
    const foundBooks = books.filter(book => book.name === bookName);
    return foundBooks;
}
function getBooksByType(bookType) {
    const foundBooks = books.filter(book => book.type === bookType);
    return foundBooks;
}

function borrowBook(userId, bookCode) {
    // נמצא את המשתמש ואת הספר
    const user = users.find(u => u.id === userId);
    const book = books.find(b => b.code === bookCode);

    if (!user) {
        console.log(`שגיאה: משתמש עם ת.ז ${userId} לא נמצא.`);
        return;
    }
    if (!book) {
        console.log(`שגיאה: ספר עם קוד ${bookCode} לא נמצא.`);
        return;
    }
    
    if (book.isBorrowed) {
        console.log(`שגיאה: הספר '${book.name}' כבר מושאל למישהו אחר.`);
        return;
    }
    
    if (user.hasBorrowed) {
        console.log(`שגיאה: למשתמש '${user.username}' כבר יש ספר מושאל.`);
        return;
    }

    book.isBorrowed = true;
    user.hasBorrowed = true;
    console.log(`ההשאלה בוצעה בהצלחה! הספר '${book.name}' הושאל למשתמש '${user.username}'.`);
}

addBook({ code: 104, name: "המדריך המלא ל-Node", type: "לימוד", author: "דוד", isBorrowed: false }); // אמור להצליח
addBook({ code: 101, name: "ספר שכפול", type: "קריאה", author: "משה", isBorrowed: false }); // אמור להדפיס שגיאה (קוד 101 קיים)

console.log("------------------------");

borrowBook("111111111", 103); 
borrowBook("111111111", 104); 
borrowBook("222222222", 102); 

console.log("------------------------");

console.log("תוצאות חיפוש לסוג 'לימוד':", getBooksByType("לימוד"));

console.log("------------------------");


deleteBook(104);
deleteBook(999); 