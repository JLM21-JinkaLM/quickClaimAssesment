const ErrorBanner = ({ message }) => {
  if (!message) return null;

  return (
    <div className="alert alert-danger py-2 mt-2">
      {message}
    </div>
  );
};

export default ErrorBanner;
