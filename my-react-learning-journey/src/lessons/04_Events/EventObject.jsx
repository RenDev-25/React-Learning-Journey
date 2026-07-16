function EventObject() {

  const shoot = (event) => {
    alert(event.type);
  };

  return (
    <button onClick={shoot}>
      Show Event Type
    </button>
  );

}

export default EventObject;