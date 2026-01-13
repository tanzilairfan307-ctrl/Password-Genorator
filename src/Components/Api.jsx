import axios from "axios";
import React, { useState } from "react";

function Api() {
  const [data, setData] = useState([]);

  async function getApi() {
    const res = await axios.get("https://picsum.photos/v2/list");
    setData(res.data);
  }

  return (
    <div className="card-container">
      <h1>API Calling</h1>
      <button onClick={getApi}>Load API</button>

      {data.map((elm) => (
        <div className="card" key={elm.id}>
          <h3>{elm.title}</h3>
          <p>{elm.body}</p>
        </div>
      ))}
    </div>
  );
}

export default Api;
