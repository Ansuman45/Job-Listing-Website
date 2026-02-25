import { useState } from "react";
import jobsData from "./data";
import JobCard from "./components/JobCard";
import Filters from "./components/Filters";
import JobModal from "./components/JobModal";

function App() {
  const [filters, setFilters] = useState({
    search: "",
    location: "",
    category: "",
    experience: ""
  });

  const [selectedJob, setSelectedJob] = useState(null);

  const filteredJobs = jobsData.filter(job =>
    job.title.toLowerCase().includes(filters.search.toLowerCase()) &&
    (filters.location === "" || job.location === filters.location) &&
    (filters.category === "" || job.category === filters.category) &&
    (filters.experience === "" || job.experience === filters.experience)
  );

  const resetFilters = () => {
    setFilters({
      search: "",
      location: "",
      category: "",
      experience: ""
    });
  };

  return (
    <>
      <header>
        <h1>Job Listings</h1>
      </header>

      <Filters
        filters={filters}
        setFilters={setFilters}
        resetFilters={resetFilters}
      />

      <div className="job-container">
        {filteredJobs.map(job => (
          <JobCard
            key={job.id}
            job={job}
            onView={setSelectedJob}
          />
        ))}
      </div>

      <JobModal job={selectedJob} onClose={() => setSelectedJob(null)} />
    </>
  );
}

export default App;
