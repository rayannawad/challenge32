export function searchProducts(query, signal) {

  return new Promise((resolve, reject) => {

    const delay =
      Math.floor(
        Math.random() * 2000
      ) + 500;


    const timer = setTimeout(() => {

      const products = [
        "Laptop",
        "Gaming Laptop",
        "Laptop Stand",
        "Laptop Bag",
        "Wireless Mouse",
        "Gaming Mouse",
        "Keyboard",
        "Mechanical Keyboard",
        "Monitor",
        "Gaming Monitor",
        "Headphones",
        "Wireless Headphones",
      ];


      const results = products.filter(
        (product) =>
          product
            .toLowerCase()
            .includes(query.toLowerCase())
      );


      resolve(results);

    }, delay);


    signal.addEventListener(
      "abort",
      () => {

        clearTimeout(timer);

        const error =
          new Error(
            "Request was aborted"
          );

        error.name = "AbortError";

        reject(error);

      }
    );

  });
}