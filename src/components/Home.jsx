import { useState, useEffect } from "react";

function Home() {
 const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // We are searching for "fiction" books to populate the list
    fetch('https://www.googleapis.com/books/v1/volumes?q=subject:fiction&maxResults=10')
      .then((response) => response.json())
      .then((data) => {
        setBooks(data.items || []);
        setLoading(false);
      })
      .catch((error) => {
        console.error('Error fetching books:', error);
        setLoading(false);
      });
  }, []);

  if (loading) return <div className="Header">Loading Library...</div>;

  return (
    <div className="Home">
      <div className="Header"> Library </div>

      <div className="BookList"> 
       <table border="1" style={{ width: '100%', borderCollapse: 'collapse' }}>
          <thead>
            <tr>
              <th>Cover</th>
              <th>Title</th>
              <th>Author</th>
              <th>Publish Date</th>
              <th>Description</th>
              <th>Genre</th>
            </tr>
          </thead>
          <tbody>
            {books.map((book) => {
              const info = book.volumeInfo;
              return (
                <tr key={book.id}>
                  <td>
                    {info.imageLinks?.thumbnail ? (
                      <img src={info.imageLinks.thumbnail} alt={info.title} style={{ width: '50px' }} />
                    ) : (
                      'No Cover'
                    )}
                  </td>
                  <td>{info.title}</td>
                  <td>{info.authors?.join(', ') || 'Unknown'}</td>
                  <td>{info.publishedDate}</td>
                  <td style={{ fontSize: '12px', maxWidth: '300px' }}>
                    {info.description?.substring(0, 100)}...
                  </td>
                  <td>{info.categories?.join(', ') || 'N/A'}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default Home;