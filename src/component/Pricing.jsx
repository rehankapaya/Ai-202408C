import React from 'react'

export default function Pricing() {
  return (
    <div>
            <section id="pricing" className="bg-light py-5">
        <div className="container">
          <h2 className="text-center fw-bold mb-5">Simple Pricing</h2>

          <div className="row justify-content-center g-4">
            <div className="col-md-4">
              <div className="card pricing-card shadow-sm text-center p-4">
                <h5 className="fw-bold">Starter</h5>
                <h1 className="fw-bold my-3">$19</h1>
                <p className="text-muted">Best for individuals</p>
                <ul className="list-unstyled my-4">
                  <li>✔ Basic Components</li>
                  <li>✔ Email Support</li>
                  <li>✔ Free Updates</li>
                </ul>
                <button className="btn btn-primary w-100">
                  Choose Plan
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
