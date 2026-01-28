import data from "./data.json";
function Card() {
  return (
    <>
      <div className="d-flex flex-wrap justify-content-between">
        {data.map((item) => (
          <div classname="card" style={{ width: "18rem" }}>
            <div classname="card-body">
              <img src={item.image} class="card-img-top" alt="..." />
              <h5 classname="card title">{item.title}</h5>
              <p classname="card-text">
                {item.description} A smartphone is a portable telephone with
                internet and computing capabilities.
              </p>
              <a href="#" classname="btn btn-primary">
                Go somewhere
              </a>
            </div>
          </div>
        ))}
      </div>
    </>
  );
}

export default Card;
