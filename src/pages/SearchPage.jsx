import { useEffect, useState } from "react";

import { searchProducts } from "../api/searchApi";


function SearchPage() {

  const [query, setQuery] =
    useState("");

  const [results, setResults] =
    useState([]);

  const [loading, setLoading] =
    useState(false);

  const [error, setError] =
    useState(null);


  useEffect(() => {

    

    if (!query.trim()) {

      setResults([]);

      setLoading(false);

      setError(null);

      return;
    }



    const controller =
      new AbortController();


    async function fetchResults() {

      setLoading(true);

      setError(null);


      try {

        const data =
          await searchProducts(
            query,
            controller.signal
          );



        setResults(data);

      } catch (err) {

        

        if (
          err.name === "AbortError"
        ) {

          return;
        }


        setError(
          "Something went wrong."
        );

      } finally {


        if (
          !controller.signal.aborted
        ) {

          setLoading(false);

        }

      }

    }


    fetchResults();


    return () => {

      controller.abort();

    };

  }, [query]);


  return (
    <div className="page">

      <div className="search-container">

        <h1>
          Product Search
        </h1>

        <p className="description">
          Search quickly without outdated results.
        </p>


        <input
          className="search-input"
          type="text"
          placeholder="Search products..."
          value={query}
          onChange={(event) =>
            setQuery(event.target.value)
          }
        />


        {loading && (

          <div className="loading">
            Searching...
          </div>

        )}


        {error && (

          <div className="error">
            {error}
          </div>

        )}


        {!loading &&
          !error &&
          query &&
          results.length === 0 && (

            <div className="no-results">
              No products found.
            </div>

          )}


        <div className="results">

          {results.map(
            (product, index) => (

              <div
                className="result-card"
                key={`${product}-${index}`}
              >
                {product}
              </div>

            )
          )}

        </div>

      </div>

    </div>
  );
}

export default SearchPage;