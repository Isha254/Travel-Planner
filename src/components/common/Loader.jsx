/** Enhanced loader with size variants */
export default function Loader({ size = 'medium' }) {
  const sizeMap = {
    small: 24,
    medium: 40,
    large: 56,
  };

  const dimension = sizeMap[size] ?? sizeMap.medium;

  return (
    <div
      className="loader"
      role="status"
      aria-label="Loading"
      style={{
        minHeight: size === 'large' ? '100vh' : 'auto',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        width: '100%',
      }}
    >
      <span
        className="loader__spinner"
        style={{
          width: dimension,
          height: dimension,
          border: '3px solid var(--color-border)',
          borderTopColor: 'var(--color-primary)',
          borderRadius: '50%',
          animation: 'spin 0.8s linear infinite',
        }}
      />
      <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
    </div>
  );
}
