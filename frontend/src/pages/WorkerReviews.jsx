import React, { useEffect, useState } from 'react';
import { MessageSquareQuote, Star } from 'lucide-react';
import WorkerLayout from './WorkerLayout';
import { asList, getWorkerId, workerApi } from '../api/workerApi';
import { EmptyState } from './WorkerViewUtils';

const WorkerReviews = () => {
  const [reviews, setReviews] = useState([]); const [error, setError] = useState('');
  useEffect(() => { const id = getWorkerId(); if (id) workerApi.getReviews(id).then((data) => setReviews(asList(data))).catch((err) => setError(err.message)); else setError('Your session does not contain a worker id. Please sign in again.'); }, []);
  return <WorkerLayout><header className="worker-header compact"><div><p className="eyebrow"><Star size={15} /> Reputation</p><h1>Your reviews</h1><p className="worker-lede">See what house owners say about your work.</p></div></header>{error && <div className="worker-alert error">{error}</div>}<section className="worker-panel page-panel">{reviews.length === 0 ? <EmptyState text="Reviews will appear after completed jobs." /> : reviews.map((review, index) => <article className="review-row" key={`${review.workType}-${index}`}><div className="review-stars">{[1, 2, 3, 4, 5].map((star) => <Star key={star} size={16} fill={star <= Number(review.rating) ? 'currentColor' : 'none'} />)}</div><p className="review-text"><MessageSquareQuote size={17} /> {review.review || 'No written comment.'}</p><p className="review-meta">{review.owner_name || 'House owner'} · {review.workType || 'Service'}</p></article>)}</section></WorkerLayout>;
};
export default WorkerReviews;