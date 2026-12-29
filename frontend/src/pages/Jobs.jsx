
import { useState } from "react";
import { Link } from "react-router-dom";
import "../App.css";

function Jobs() {

  const [search, setSearch] = useState("");
  const [location, setLocation] = useState("All Locations");
  const [jobType, setJobType] = useState("All Types");

  const jobs = [
    {
      id: 1,
      title: "Frontend Developer",
      company: "Tech Solutions",
      location: "Hyderabad",
      salary: "₹3 - 5 LPA",
      type: "Full Time",
      category: "Frontend",
      description: "Build modern and responsive user interfaces."
    },
    {
      id: 2,
      title: "Backend Developer",
      company: "Digital Systems",
      location: "Bangalore",
      salary: "₹4 - 6 LPA",
      type: "Full Time",
      category: "Backend",
      description: "Develop APIs and manage server-side applications."
    },
    {
      id: 3,
      title: "React Developer",
      company: "Web Technologies",
      location: "Chennai",
      salary: "₹5 - 7 LPA",
      type: "Remote",
      category: "Frontend",
      description: "Create dynamic applications using React.js."
    },
    {
      id: 4,
      title: "Full Stack Developer",
      company: "Creative Solutions",
      location: "Pune",
      salary: "₹5 - 8 LPA",
      type: "Full Time",
      category: "Full Stack",
      description: "Work with frontend and backend technologies."
    },
    {
      id: 5,
      title: "Python Developer",
      company: "Infosys",
      location: "Bangalore",
      salary: "₹4 - 6 LPA",
      type: "Part Time",
      category: "Backend",
      description: "Develop applications using Python."
    },
    {
      id: 6,
      title: "UI/UX Designer",
      company: "Design Studio",
      location: "Hyderabad",
      salary: "₹3 - 4 LPA",
      type: "Remote",
      category: "Design",
      description: "Design user-friendly digital experiences."
    }
  ];

  const filteredJobs = jobs.filter((job) => {

    const matchesSearch =
      job.title.toLowerCase().includes(search.toLowerCase()) ||
      job.company.toLowerCase().includes(search.toLowerCase());

    const matchesLocation =
      location === "All Locations" || job.location === location;

    const matchesType =
      jobType === "All Types" || job.type === jobType;

    return matchesSearch && matchesLocation && matchesType;
  });

  const clearFilters = () => {
    setSearch("");
    setLocation("All Locations");
    setJobType("All Types");
  };

  return (
    <div className="jobs-page">

      {/* Navbar */}
      <nav className="navbar jobs-navbar">
        <Link to="/" className="jobs-logo">
          Career<span>Connect</span>
        </Link>

        <div className="nav-links">
          <Link to="/">Home</Link>
          <Link to="/jobs">Find Jobs</Link>
          <Link to="/dashboard">Dashboard</Link>
        </div>

        <div className="nav-buttons">
          <Link to="/login" className="login-btn">Login</Link>
          <Link to="/register" className="signup-btn">Sign Up</Link>
        </div>
      </nav>

      {/* Hero */}
      <section className="jobs-hero">
        <p>CAREER OPPORTUNITIES</p>
        <h1>Find Your <span>Dream Job</span></h1>
        <h3>Discover opportunities that match your skills and passion.</h3>
      </section>

      {/* Search and Filters */}
      <section className="job-search-section">

        <div className="job-search-box">

          <div className="search-field">
            <label>Search Jobs</label>
            <input
              type="text"
              placeholder="Job title or company..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>

          <div className="search-field">
            <label>Location</label>
            <select
              value={location}
              onChange={(e) => setLocation(e.target.value)}
            >
              <option>All Locations</option>
              <option>Hyderabad</option>
              <option>Bangalore</option>
              <option>Chennai</option>
              <option>Pune</option>
            </select>
          </div>

          <div className="search-field">
            <label>Job Type</label>
            <select
              value={jobType}
              onChange={(e) => setJobType(e.target.value)}
            >
              <option>All Types</option>
              <option>Full Time</option>
              <option>Part Time</option>
              <option>Remote</option>
            </select>
          </div>

          <button className="filter-button" onClick={() => {}}>
            Search
          </button>

        </div>

        <button className="clear-filters" onClick={clearFilters}>
          Clear All Filters
        </button>

      </section>

      {/* Job Listings */}
      <section className="job-listings">

        <div className="job-listing-heading">
          <div>
            <p>EXPLORE OPPORTUNITIES</p>
            <h2>Available Jobs</h2>
          </div>

          <span>{filteredJobs.length} Jobs Found</span>
        </div>

        <div className="job-listing-grid">

          {filteredJobs.length > 0 ? (

            filteredJobs.map((job) => (

              <div className="listing-card" key={job.id}>

                <div className="listing-card-top">
                  <div className="listing-company-logo">
                    {job.company.charAt(0)}
                  </div>

                  <span className="listing-job-type">
                    {job.type}
                  </span>
                </div>

                <p className="listing-category">{job.category}</p>

                <h3>{job.title}</h3>

                <h4>{job.company}</h4>

                <p className="listing-description">
                  {job.description}
                </p>

                <div className="listing-details">
                  <span>📍 {job.location}</span>
                  <span>💰 {job.salary}</span>
                </div>

                <div className="listing-card-bottom">
                  <span>Recently Posted</span>
                  <button
                    onClick={() => alert("Apply feature will be added soon!")}
                  >
                    Apply Now →
                  </button>
                </div>

              </div>

            ))

          ) : (

            <div className="empty-jobs">
              <h2>No Jobs Found!</h2>
              <p>Try changing your search or filters.</p>
              <button onClick={clearFilters}>Clear Filters</button>
            </div>

          )}

        </div>

      </section>

      {/* Footer */}
      <footer className="jobs-footer">
        <h2>Career<span>Connect</span></h2>
        <p>Connecting Talent With Opportunity.</p>
        <p>© 2026 CareerConnect. All Rights Reserved.</p>
      </footer>

    </div>
  );
}

export default Jobs;
