import data from "./Yourimages.json";

function Yourimages () {
    return (
        <div
            style={{
                display: "grid",
                gridTemplateColumns: "repeat(3, 1fr)",
                gap: "20px",
                padding: "20px"
            }}
        >
            {data.map((item) => (
                <div
                    key={item.id}
                    style={{
                        border: "1px solid lightgray",
                        borderRadius: "10px",
                        padding: "10px"
                    }}
                >
                    <img
                        src={item.image}
                        width="100%"
                        height="300px"
                    />

                </div>
            ))}
        </div>
    );
}

export default Yourimages;