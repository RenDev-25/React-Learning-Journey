function PropTypes(props) {
  return (
    <>
      <h2>{props.name}</h2>
      <p>{props.age}</p>
    </>
  );
}

 {/*PropTypes exist to validate the props passed to a React component,*/}

Student.propTypes = {
  name: PropTypes.string,
  age: PropTypes.number,
};

export default PropTypes;