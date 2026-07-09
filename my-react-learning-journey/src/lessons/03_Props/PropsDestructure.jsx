function PropsDestructure({ name, lesson, age, course }) {
  return (
    <>
      <h2>{name}</h2>
      <p>{lesson}</p>
      <p>{age}</p>
      <p>{course}</p>
    </>
  );
}

export default PropsDestructure;