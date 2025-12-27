function StatusTable({ services }) {
  return (
    <div className="card mt-4">
      <div className="card-body">
        <h5 className="mb-3">System Status</h5>

        <table className="table">
          <thead>
            <tr>
              <th>Service</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {services.map((service, index) => (
              <tr key={index}>
                <td>{service.name}</td>
                <td>
                  <span
                    className={
                      service.status === 'Online'
                        ? 'badge bg-success'
                        : 'badge bg-danger'
                    }
                  >
                    {service.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}

export default StatusTable
