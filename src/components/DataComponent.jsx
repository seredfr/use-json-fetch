import useJsonFetch from '../hooks/useJsonFetch';

function DataComponent() {
  const [data, loading, error] = useJsonFetch('http://localhost:7070/data');

  return (
    <div className="component">
      <h3>GET data</h3>
      <div className="status">
        {loading && <span className="loading">Загрузка...</span>}
        {error && <span className="error">Ошибка: {error}</span>}
        {data && !loading && !error && (
          <div className="success">
            <pre>{JSON.stringify(data, null, 2)}</pre>
          </div>
        )}
      </div>
    </div>
  );
}

export default DataComponent;