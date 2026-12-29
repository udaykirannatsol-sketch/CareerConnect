
function JobCard({ title, company, location, salary, type }) {

  const getCompanyInitials = (name) => {
    return name
      .split(" ")
      .map((word) => word[0])
      .join("")
      .slice(0, 2)
      .toUpperCase();
  };

  const colors = [
    "blue",
    "purple",
    "orange",
    "green",
    "pink"
  ];

  const colorIndex = title.length % colors.length;

  return (
    <div className={`job-card ${colors[colorIndex]}`}>

      <div className="job-card-top">

        <div className="company-logo">
          {getCompanyInitials(company)}
        </div>

        <button
          className="save-job"
          aria-label="Save job"
          onClick={(e) => {
            e.currentTarget.classList.toggle("saved");
          }}
        >
          ♡
        </button>

      </div>

      <div className="job-card-content">

        <span className="job-type">
          {type}
        </span>

        <h3>{title}</h3>

        <p className="company-name">
          {company}
        </p>

        <div className="job-location">
          <span>📍 {location}</span>
          <span>🕒 Recently Posted</span>
        </div>

      </div>

      <div className="job-card-bottom">

        <div className="salary-info">
          <h4>{salary}</h4>
          <span>Annual Salary</span>
        </div>

        <button className="apply-btn">
          Apply Now <span>→</span>
        </button>

      </div>

    </div>
  );
}

export default JobCard;
