export const jobTitle = (job) => job.workType || job.work || 'Service request';
export const location = (job) => [job.area, job.city].filter(Boolean).join(', ') || 'Location pending';
export const EmptyState = ({ text }) => <div className="empty-state">{text}</div>;
