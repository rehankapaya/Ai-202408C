import React from 'react'

export default function FeaturesComponent() {
  return (
    <div>
         <section id="features" className="py-5">
        <div className="container">
          <div className="text-center mb-5">
            <h2 className="fw-bold">Why Choose Us</h2>
            <p className="text-muted">
              Everything you need to launch your product
            </p>
          </div>

          <div className="row g-4">
            <div className="col-md-4">
              <div className="card feature-card h-100 shadow-sm p-3 text-center">
                <div className="fs-1 mb-3">🚀</div>
                <h5 className="fw-bold">Fast Performance</h5>
                <p className="text-muted">
                  Optimized React components for blazing speed.
                </p>
              </div>
            </div>

            <div className="col-md-4">
              <div className="card feature-card h-100 shadow-sm p-3 text-center">
                <div className="fs-1 mb-3">📱</div>
                <h5 className="fw-bold">Fully Responsive</h5>
                <p className="text-muted">
                  Perfect experience on all devices.
                </p>
              </div>
            </div>

            <div className="col-md-4">
              <div className="card feature-card h-100 shadow-sm p-3 text-center">
                <div className="fs-1 mb-3">🎨</div>
                <h5 className="fw-bold">Custom Design</h5>
                <p className="text-muted">
                  Easily match your brand identity.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
