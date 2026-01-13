import React from "react";

function ContactUs() {
    return (
        <div className="min-vh-100 d-flex align-items-center justify-content-center ">
            <div className="container">
                <div className="row justify-content-center">

                    <div className="col-md-6 col-lg-6">
                        <div className="bg-brand-soft rounded-4 p-5">

                            <div className="text-center mb-4">
                                <h2 className="fw-bold letter-space text-brand">
                                    LOGIN
                                </h2>
                                <p className="text-muted mt-2">
                                    Access your account
                                </p>
                            </div>

                            <form>

                                <div className="mb-4">
                                    <label className="form-label text-brand fw-semibold">
                                        Email
                                    </label>
                                    <input
                                        type="email"
                                        className="form-control border-0 border-bottom rounded-0 bg-transparent"
                                        placeholder="you@example.com"
                                    />
                                </div>

                                <div className="mb-4">
                                    <label className="form-label text-brand fw-semibold">
                                        Password
                                    </label>
                                    <input
                                        type="password"
                                        className="form-control border-0 border-bottom rounded-0 bg-transparent"
                                        placeholder="••••••••"
                                    />
                                </div>

                                <div className="d-flex justify-content-between align-items-center mb-4">
                                    <div className="form-check">
                                        <input className="form-check-input" type="checkbox" />
                                        <label className="form-check-label text-muted">
                                            Remember me
                                        </label>
                                    </div>

                                    <a href="#" className="text-muted text-decoration-none small">
                                        Forgot?
                                    </a>
                                </div>

                                <button
                                    type="submit"
                                    className="btn btn-brand w-100 py-2 letter-space"
                                >
                                    SIGN IN
                                </button>

                            </form>

                            <div className="text-center mt-4">
                                <p className="small text-muted mb-0">
                                    New here?{" "}
                                    <span className="text-brand fw-semibold">
                                        Create account
                                    </span>
                                </p>
                            </div>

                        </div>
                    </div>

                </div>
            </div>
        </div>
    );
}

export default ContactUs;
