import data from "./Home.json";

function Home() {
  return (
    <div>
      {data.map((item) => (
        <div key={item.id}>
          <h3>{item.title}</h3>

          <iframe
            width="550"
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

export default Home;