function JobModal({ job, onClose }) {
  if (!job) return null;

  return (
    <div className="modal">
      <div className="modal-content">
        <span className="close" onClick={onClose}>&times;</span>
        <h2>{job.title}</h2>
        <p><b>Company:</b> {job.company}</p>
        <p><b>Location:</b> {job.location}</p>
        <p><b>Category:</b> {job.category}</p>
        <p><b>Experience:</b> {job.experience}</p>
        <p>{job.description}</p>
      </div>
    </div>
  );
}

export default JobModal;
