function EventWithArgument() {

  const shoot = (message) => {
    alert(message);
  };

  return (
    <button onClick={() => shoot("Goal!")}>
      Take the Shot!
    </button>
  );

}

export default EventWithArgument;