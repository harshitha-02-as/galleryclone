import data from "./Explore.json";

function Explore() {
  return (
    <div>
      {data.map((item) => (
        <div key={item.id}>
          <h3>{item.title}</h3>

          <iframe
            width="500"
            height="300"
            src={item.video}
            title={item.title}
            allowFullScreen
          ></iframe>

        </div>
      ))}
    </div>
  );
}

export default Explore;