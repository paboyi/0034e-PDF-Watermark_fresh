interface ICartListProps {
  products: any[];
  onSubtract: (index: number) => void;
  onAdd: (index: number) => void;
  onRemove: (index: number) => void;
  onCheckout: () => void;
  loading?: boolean;
}

export function CartList({ products, onSubtract, onAdd, onRemove, onCheckout, loading }: ICartListProps) {
  const total = products.reduce((sum: number, p: any) => sum + (p.price ?? 0), 0);

  return (
    <>
      <div className="cart-table-wrap">
      <table id="cartItems">
        <thead>
          <tr>
            <th className="id">#</th>
            <th className="product">Product</th>
            <th className="partNo">Part No.</th>
            <th className="layout">Layout</th>
            <th className="quantity">Qty</th>
            <th className="price">Price</th>
            <th></th>
          </tr>
        </thead>
        <tbody>
          {products.map((product, index) => (
            <tr key={index}>

              <td data-label='#' className="cell-index">{index + 1}</td>
              <td data-label='Product'>{product.name}</td>
              <td data-label='Part No.'>{product.partNumber}</td>
              <td data-label='Layout'>{product.layout}</td>
              
              <td data-label='Qty'>
                <div className="cartQuantity">
                  <button onClick={() => onSubtract(index)}>−</button>
                  <span >
                    {product.quantity}
                  </span>
                  <button onClick={() => onAdd(index)}>+</button>
                </div>
              </td>

              <td data-label='Price'>${product.price}</td>

              <td className='cell-remove'>
                <button className="removeButton" onClick={() => onRemove(index)}>
                  Remove
                </button>
              </td>

            </tr>
          ))}
        </tbody>
      </table>
      </div>

      <div className="cart-summary">
        <h2>
          Total: <span id="totalPrice">${total}</span>
        </h2>
        <button
          id="checkout"
          onClick={onCheckout}
          disabled={loading}
          style={{ opacity: loading ? 0.6 : 1 }}
        >
          {loading ? 'Processing…' : 'Checkout & Download'}
        </button>
      </div>
    </>
  );
}
