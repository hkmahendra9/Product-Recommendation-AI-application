
import React from "react";

function ProductSelection({ products, onSelectProduct }) {
  return (
    <div className="product-grid">

      {products.map(product => (

        <button
          key={product}
          className="product-card"
          type="button"
          onClick={() => onSelectProduct(product)}
        >

          <strong>{product}</strong>

          <small>
            Get immediate AI generated response
          </small>

        </button>

      ))}

    </div>
  );
}

export default ProductSelection;
