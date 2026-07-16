function ArgumentEvent() {

  const shoot = (message, event) => {
    alert(message);
    console.log(event.type);
  };

  return (
    <button onClick={(event) => shoot("Goal!", event)}>
      Take the Shot!
    </button>
  );

}

export default ArgumentEvent;