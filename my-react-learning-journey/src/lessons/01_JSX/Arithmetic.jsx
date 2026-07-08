function Arithmetic() {
  const price = 500;
  const quantity = 3;

  return (
    <div>
      <h2>Shopping Cart</h2>

      <p>Price: ₱{price}</p>
      <p>Quantity: {quantity}</p>
      <p>Total: ₱{price * quantity}</p>
    </div>
  );
}

export default Arithmetic;