import { Link, useNavigate, useRouteError, isRouteErrorResponse } from 'react-router-dom';

export default function RouteError() {
  const error = useRouteError();
  const navigate = useNavigate();

  let title = 'Something went wrong';
  let message = 'An unexpected error occurred. Please try again.';

  if (isRouteErrorResponse(error)) {
    if (error.status === 404) {
      title = 'Page Not Found';
      message = 'The page you are looking for does not exist.';
    } else {
      title = `${error.status} ${error.statusText}`;
      message = error.data?.message || error.statusText;
    }
  }

  return (
    <div className="route-error-page">
      <div className="route-error-card">
        <div className="route-error-icon">
          {isRouteErrorResponse(error) ? error.status : '!' }
        </div>

        <h1>{title}</h1>
        <p>{message}</p>

        <div className="route-error-actions">
          <button onClick={() => navigate(-1)} className="primary-btn">
            Go Back
          </button>

          <Link to="/" className="secondary-btn">
            Go Home
          </Link>
        </div>
      </div>
    </div>
  );
}