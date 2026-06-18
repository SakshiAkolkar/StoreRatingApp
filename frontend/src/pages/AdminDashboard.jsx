import React, {
  useEffect,
  useState
} from "react";

import API from "../services/api";

function AdminDashboard() {

  const [stats, setStats] =
    useState({});

  useEffect(() => {

    fetchDashboard();

  }, []);

  const fetchDashboard =
    async () => {

      try {

        const token =
          localStorage.getItem(
            "token"
          );

        const res =
          await API.get(
            "/admin/dashboard",
            {
              headers: {
                Authorization:
                  `Bearer ${token}`
              }
            }
          );

        setStats(
          res.data
        );

      } catch (error) {

        console.log(
          error
        );

      }

    };

  return (

    <div className="container mt-5">

      <h2>
        Admin Dashboard
      </h2>

      <div className="row mt-4">

        <div className="col-md-4">

          <div className="card p-3">

            <h4>
              Total Users
            </h4>

            <h2>
              {stats.totalUsers}
            </h2>

          </div>

        </div>

        <div className="col-md-4">

          <div className="card p-3">

            <h4>
              Total Stores
            </h4>

            <h2>
              {stats.totalStores}
            </h2>

          </div>

        </div>

        <div className="col-md-4">

          <div className="card p-3">

            <h4>
              Total Ratings
            </h4>

            <h2>
              {stats.totalRatings}
            </h2>

          </div>

        </div>

      </div>

    </div>

  );

}

export default AdminDashboard;