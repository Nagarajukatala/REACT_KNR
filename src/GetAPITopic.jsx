import React, { useEffect, useState } from "react";

const getAPI = "https://fakestoreapi.com/products";

const GetAPITopic = () => {
  const [products, setProdcuts] = useState([]);

  const productHandler = async () => {
    try {
      const response = await fetch(getAPI);
      const newData = await response.json();

      setProdcuts(newData);
      console.log("checking state", products);
    } catch (error) {}
  };

  useEffect(() => {
    productHandler();
  }, []);

  return (
    <div className="container">
      <div className="row">
        {products.map((item) => {
          return (
            <div className="col-md-3">
              <img src={item.image} alt={item.title} width={200} />
              <h2>{item.title}</h2>
              <h4>{item.price}</h4>
              <hr />
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default GetAPITopic;
