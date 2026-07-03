import React from "react";
import { useParams } from "react-router-dom";

export default function ProductDetails() {
  const { productId } = useParams();
  console.log(productId);

  return (
    <div>
      <p>Товар з id {productId}</p>
    </div>
  );
}
