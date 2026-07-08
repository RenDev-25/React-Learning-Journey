function Example4() {

     {/* CALLING A FUNCTION */}
     
  function greet() {
    return "Welcome to React!";
  }

  return (
    <div>
      <h1>{greet()}</h1>
    </div>
  );
}

export default Example4;