function MetricCard({ title, value, unit }) {
  return (
    <div className="card shadow-sm mb-3">
      <div className="card-body text-center">
        <h6 className="text-muted">{title}</h6>
        <h3 className="fw-bold">
          {value} <small className="text-muted">{unit}</small>
        </h3>
      </div>
    </div>
  )
}

export default MetricCard
