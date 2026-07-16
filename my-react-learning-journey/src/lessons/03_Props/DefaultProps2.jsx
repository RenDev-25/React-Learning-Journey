function DefaultProps2({
    name = "Guest",
    age = 18,
    course = "BSIT"
}) {

    return (
        <>
            <h2>{name}</h2>
            <p>{age}</p>
            <p>{course}</p>
        </>
    );

}

export default DefaultProps2;