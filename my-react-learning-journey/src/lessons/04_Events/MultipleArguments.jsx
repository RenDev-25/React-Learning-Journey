function MultipleArguments() {

  const introduce = (name, age) => {
    alert(name + " is " + age + " years old.");
  };

  return (
    <button onClick={() => introduce("John", 19)}>
      Show Student
    </button>
  );

}

export default MultipleArguments;