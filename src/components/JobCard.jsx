function JobCard({ job, onView }) {
  return (
    <div className="job-card">
      <h3>{job.title}</h3>
      <p><b>Company:</b> {job.company}</p>
      <p><b>Location:</b> {job.location}</p>
      <p><b>Experience:</b> {job.experience}</p>
      <button onClick={() => onView(job)}>View More</button>
    </div>
  );
}

export default JobCard;
