
const BASE_URL =
  "https://matthew-dean-brown.github.io/lifechoices_api/";

// Fetch the complete API data
async function fetchData() {
  const response = await fetch(BASE_URL);

  if (!response.ok) {
    throw new Error(`Request failed with status ${response.status}`);
  }

  return response.json();
}

async function runExercise() {
  try {
    const data = await fetchData();

    const books = data.books;
    const authors = data.authors;
    const loans = data.loans;

    // 1. Fetch all books and use filter() to keep only the Fantasy books
    const fantasyBooks = books.filter((book) => book.genre === "Fantasy");
    console.log("1. Fantasy books:", fantasyBooks);

    // 2. Use sort() to order the books by rating, highest first
    const booksByRating = [...books].sort((a, b) => b.rating - a.rating);
    console.log("2. Books sorted by rating (highest first):", booksByRating);

    // 3. Use find() to get the first book published before 1950
    const firstBefore1950 = books.find((book) => book.year < 1950);
    console.log("3. First book published before 1950:", firstBefore1950);

    // 4. Use reduce() to work out the average number of pages, rounded to one decimal place
    const totalPages = books.reduce((sum, book) => sum + book.pages, 0);

    const averagePages = books.length
      ? Number((totalPages / books.length).toFixed(1))
      : 0;

    console.log("4. Average number of pages:", averagePages);

    // 5. Fetch the authors and add an authorName property to each book using its authorId
    const booksWithAuthorName = books.map((book) => {
      const author = authors.find((author) => author.id === book.authorId);

      return {
        ...book,
        authorName: author ? author.name : "Unknown Author"
      };
    });

    console.log("5. Books with authorName:", booksWithAuthorName);

    // 6. Fetch a single author by id (/authors/6) and use filter() on the books to list the titles they wrote
    const authorSix = authors.find((author) => String(author.id) === "6");

    const authorSixTitles = authorSix
      ? books
          .filter((book) => String(book.authorId) === String(authorSix.id))
          .map((book) => book.title)
      : [];

    console.log(
      `6. Titles written by ${authorSix?.name ?? "Author 6"}:`,
      authorSixTitles
    );

    // 7. Fetch the loans for one member using a query string (/loans?memberId=1) and log how many books they have borrowed
    const memberOneLoans = loans.filter(
      (loan) => String(loan.memberId) === "1"
    );

    console.log(
      "7. Number of books borrowed by member 1:",
      memberOneLoans.length
    );

  } catch (error) {
    console.error("Error running API exercise:", error);
  }
}

runExercise();
