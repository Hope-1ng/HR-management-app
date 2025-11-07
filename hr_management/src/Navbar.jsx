import React from "react";

const Navbar = () => {
  return (
    <div>
      <nav
        id="main-navbar"
        className="navbar navbar-expand-lg bg-white fixed-top border-bottom"
      >
        <div className="container-fluid">
          {/* Sidebar Toggle Button */}
          <button
            style={{ margin:"10px" }}
            className="navbar-toggler"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#sidebarMenu"
            aria-controls="sidebarMenu"
            aria-expanded="false"
            aria-label="Toggle navigation"
          >
            <i className="fas fa-bars"></i>
          </button>

          {/* Brand */}
          <a className="navbar-brand" href="#">
            <img
              src="https://mdbcdn.b-cdn.net/img/logo/mdb-transaprent-noshadows.webp"
              height="25"
              alt="Logo"
              loading="lazy"
            />
          </a>

          {/* Search */}
          <form className="d-none d-md-flex input-group w-auto my-auto">
            <input
              type="search"
              className="form-control rounded"
              placeholder='Search (ctrl + "/" to focus)'
              style={{ minWidth: "225px" }}
            />
            <span className="input-group-text border-0">
              <i className="fas fa-search"></i>
            </span>
          </form>

          {/* Right Side */}
          <ul className="navbar-nav ms-auto d-flex flex-row">
            {/* Notification */}

            <li className="nav-item dropdown">
              <a
                className="nav-link dropdown-toggle hidden-arrow"
                href="#"
                role="button"
                data-bs-toggle="dropdown"
              >
                <i className="fas fa-bell"></i>
                <span className="badge rounded-pill bg-danger">1</span>
              </a>
              <ul className="dropdown-menu dropdown-menu-end">
                <li>
                  <a className="dropdown-item" href="#">
                    Some news
                  </a>
                </li>
                <li>
                  <a className="dropdown-item" href="#">
                    Another news
                  </a>
                </li>
                <li>
                  <a className="dropdown-item" href="#">
                    Something else here
                  </a>
                </li>
              </ul>
            </li>

            {/* Icons */}
            <li className="nav-item">
              <a className="nav-link" href="#">
                <i className="fas fa-fill-drip"></i>
              </a>
            </li>

            <li className="nav-item">
              <a className="nav-link" href="#">
                <i className="fab fa-github"></i>
              </a>
            </li>

            {/* Language Dropdown */}
            <li className="nav-item dropdown">
              <a
                className="nav-link dropdown-toggle hidden-arrow"
                href="#"
                role="button"
                data-bs-toggle="dropdown"
              >
                <i className="flag-united-kingdom flag"></i>
              </a>
              <ul className="dropdown-menu dropdown-menu-end">
                <li>
                  <a className="dropdown-item" href="#">
                    English <i className="fa fa-check text-success ms-2"></i>
                  </a>
                </li>
                <li>
                  <hr className="dropdown-divider" />
                </li>
                <li>
                  <a className="dropdown-item" href="#">
                    中文
                  </a>
                </li>
                <li>
                  <a className="dropdown-item" href="#">
                    日本語
                  </a>
                </li>
              </ul>
            </li>

            {/* User Avatar */}
            <li className="nav-item dropdown">
              <a
                className="nav-link dropdown-toggle hidden-arrow d-flex align-items-center"
                href="#"
                role="button"
                data-bs-toggle="dropdown"
              >
                <img
                  src="https://mdbcdn.b-cdn.net/img/Photos/Avatars/img (31).webp"
                  className="rounded-circle"
                  height="22"
                  alt="Avatar"
                />
              </a>
              <ul className="dropdown-menu dropdown-menu-end">
                <li>
                  <a className="dropdown-item" href="#">
                    My profile
                  </a>
                </li>
                <li>
                  <a className="dropdown-item" href="#">
                    Settings
                  </a>
                </li>
                <li>
                  <a className="dropdown-item" href="#">
                    Logout
                  </a>
                </li>
              </ul>
            </li>
          </ul>
        </div>
      </nav>
    </div>
  );
};

export default Navbar;
