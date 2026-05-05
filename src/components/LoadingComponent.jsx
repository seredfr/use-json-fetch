import useJsonFetch from '../hooks/useJsonFetch';

function LoadingComponent() {
  const [data, loading, error] = useJsonFetch('http://localhost:7070/loading');

  return (
    <div className="component">
      <h3>GET loading</h3>
      <div className="status">
        {loading && (
          <div className="loading-block">
            <span className="spinner"></span>
            <span className="loading">Загрузка... (5 секунд)</span>
          </div>
        )}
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

export default LoadingComponent;