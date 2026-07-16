function DefaultProps({
  topic = "DEFAULT PROPS",
  name = "Renzy",
  age = 18,
  course = "BSIT"
}) {
  return (
    <>
      <h2>{topic}</h2>
      <p>{name}</p>
      <p>{age}</p>
      <p>{course}</p>
    </>
  );
}

export default DefaultProps;
