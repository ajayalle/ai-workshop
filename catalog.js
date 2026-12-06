// Sample book data
const booksData = {
    featured: [
        { id: 1, title: "The Midnight Library", author: "Matt Haig", price: 24.99, category: "fiction" },
        { id: 2, title: "Atomic Habits", author: "James Clear", price: 27.99, category: "non-fiction" },
        { id: 3, title: "The Silent Patient", author: "Alex Michaelides", price: 22.99, category: "mystery" },
        { id: 4, title: "Project Hail Mary", author: "Andy Weir", price: 28.99, category: "sci-fi" },
        { id: 5, title: "The Seven Husbands of Evelyn Hugo", author: "Taylor Jenkins Reid", price: 23.99, category: "romance" },
        { id: 6, title: "Educated", author: "Tara Westover", price: 26.99, category: "biography" }
    ],
    bestsellers: [
        { id: 7, title: "Tomorrow, and Tomorrow, and Tomorrow", author: "Gabrielle Zevin", price: 29.99, category: "fiction" },
        { id: 8, title: "Spare", author: "Prince Harry", price: 32.99, category: "biography" },
        { id: 9, title: "Fourth Wing", author: "Rebecca Yarros", price: 25.99, category: "romance" },
        { id: 10, title: "The Woman in Me", author: "Britney Spears", price: 30.99, category: "biography" },
        { id: 11, title: "Holly", author: "Stephen King", price: 28.99, category: "mystery" },
        { id: 12, title: "The Heaven & Earth Grocery Store", author: "James McBride", price: 27.99, category: "fiction" }
    ]
};

// Treat exact category names as category searches, not substring matches.
function searchBooks(value) {
    const query = value.trim().toLowerCase();
    const allBooks = [...booksData.featured, ...booksData.bestsellers];
    if (query.length < 2) return [];
    if (allBooks.some(book => book.category === query)) {
        return allBooks.filter(book => book.category === query);
    }
    return allBooks.filter(book =>
        book.title.toLowerCase().includes(query) ||
        book.author.toLowerCase().includes(query) ||
        book.category.toLowerCase().includes(query)
    );
}

