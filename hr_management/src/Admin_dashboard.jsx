import React from "react";

const Admin_dashboard = () => {
  return (
    <div >
      <div className="one" >
        <h1>Date:</h1>
      </div>
      
      <div className="ms-0 ms-md-5 one" >
        <div className="container py-5 ">
          <div className="row row-cols-1 row-cols-md-4 g-4">
            <div className="col">
              <div className="card h-100 text-center shadow">
                <div className="card-body">
                  <div className="display-4 text-primary mb-2">
                    <i className="bi bi-people"></i>
                  </div>
                  <h2 className="card-title mb-3">1,234</h2>
                  <p className="card-text text-muted">Total Employees</p>
                </div>
              </div>
            </div>

            <div className="col">
              <div className="card h-100 text-center shadow">
                <div className="card-body">
                  <div className="display-4 text-success mb-2">
                    <i className="bi bi-graph-up"></i>
                  </div>
                  <h2 className="card-title mb-3">56%</h2>
                  <p className="card-text text-muted">Attendence</p>
                </div>
              </div>
            </div>

            <div className="col">
              <div className="card h-100 text-center shadow">
                <div className="card-body">
                  <div className="display-4 text-warning mb-2">
                    <i className="bi bi-star"></i>
                  </div>
                  <h2 className="card-title mb-3">4</h2>
                  <p className="card-text text-muted">Leave Requests Pending Approval</p>
                </div>
              </div>
            </div>

            <div className="col">
              <div className="card h-100 text-center shadow">
                <div className="card-body">
                  <div className="display-4 text-danger mb-2">
                    <i className="bi bi-clock-history"></i>
                  </div>
                  <h2 className="card-title mb-3">112233455$</h2>
                  <p className="card-text text-muted">Monthly Salary Expense</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Admin_dashboard;
