import React,
{
  useEffect,
  useState
}
from "react";

import API from "../services/api";

function StoreList() {

    const [search, setSearch] = useState("");

  const [stores, setStores] =
    useState([]);

  const [ratings, setRatings] =
    useState({});

  useEffect(() => {
    fetchStores();
  }, []);

  const fetchStores = async (searchText = "") => {
  try {
    const res = await API.get(`/stores?search=${searchText}`);
    setStores(res.data);
  } catch (error) {
    console.log(error);
  }
};

  const submitRating =
    async (storeId) => {

      try {

        await API.post(
          "/ratings/submit",
          {
            storeId,
            rating:
              ratings[storeId]
          },
          {
            headers: {
              Authorization:
                `Bearer ${localStorage.getItem("token")}`
            }
          }
        );

        alert(
          "Rating Submitted"
        );

      } catch (error) {

        alert(
          "Login First"
        );

      }

    };

  return (

    <div className="container mt-4">

      <h2>Stores</h2>
<div className="mb-3">
  <input
    type="text"
    className="form-control"
    placeholder="Search by name or address"
    value={search}
    onChange={(e) => {
      setSearch(e.target.value);
      fetchStores(e.target.value);
    }}
  />
</div>
      <table className="table table-bordered">

       <thead>
  <tr>
    <th>Name</th>
    <th>Email</th>
    <th>Address</th>
    <th>Overall Rating</th>
    <th>My Rating</th>
  </tr>
</thead>

        <tbody>

          {
            stores.map(
              (store) => (

                <tr key={store.id}>

<td>{store.name}</td>
<td>{store.email}</td>
<td>{store.address}</td>

<td>{store.averageRating || 0}</td>

<td>{store.myRating || "Not Rated"}</td>

<td>
  <select
    className="form-select mb-2"
    onChange={(e) =>
      setRatings({
        ...ratings,
        [store.id]: e.target.value
      })
    }
  >
    <option>Select</option>
    <option value="1">1</option>
    <option value="2">2</option>
    <option value="3">3</option>
    <option value="4">4</option>
    <option value="5">5</option>
  </select>

  <button
    className="btn btn-primary btn-sm"
    onClick={() => submitRating(store.id)}
  >
    Submit
  </button>
</td>

                 

                </tr>

              )
            )
          }

        </tbody>

      </table>

    </div>

  );

}

export default StoreList;