import useJsonFetch from '../hooks/useJsonFetch';

function ErrorComponent() {
  const [data, loading, error] = useJsonFetch('http://localhost:7070/error');

  return (
    <div className="component">
      <h3>GET /error</h3>
      <div className="status">
        {loading && <span className="loading">Загрузка...</span>}
        {error && (
          <div className="error-block">
            <span className="error">{error}</span>
          </div>
        )}
        {data && !loading && !error && (
          <div className="success">
            <pre>{JSON.stringify(data, null, 2)}</pre>
          </div>
        )}
      </div>
    </div>
  );
}

export default ErrorComponent;