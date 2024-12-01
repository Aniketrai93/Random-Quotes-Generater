function getQuotes() {
    const quotes = JSON.parse(localStorage.getItem('quotes')) || [
        { text: "The greatest glory in living lies not in never falling, but in rising every time we fall.",author: "Nelson Mandela" },
        { text: "The purpose of our lives is to be happy.", author: "Dalai Lama" },
        { text: "Life is what happens when you're busy making other plans.", author: "John Lennon" }
    ];
    return quotes;
}


function displayRandomQuote() {
    const quotes = getQuotes();
    const randomIndex = Math.floor(Math.random() * quotes.length);
    const quote = quotes[randomIndex];
    document.getElementById('quote').innerText =`" ${quote.text}"` ;
    document.getElementById('author').innerText = `-${quote.author}`;
   
}


function addQuote() {
    const quoteText = document.getElementById('quote-text').value;
    const quoteAuthor = document.getElementById('quote-author').value;

    if (quoteText && quoteAuthor) {
        const quotes = getQuotes();
        quotes.push({ text: quoteText, author: quoteAuthor });
        localStorage.setItem('quotes', JSON.stringify(quotes));

        
        document.getElementById('quote-text').value = '';
        document.getElementById('quote-author').value = '';
        alert('Quote added!');
    } else {
        alert('Please enter both the quote and the author.');
    }
}

document.getElementById('Generate-quote').addEventListener('click', displayRandomQuote);
document.getElementById('add-quote').addEventListener('click', addQuote);


displayRandomQuote();