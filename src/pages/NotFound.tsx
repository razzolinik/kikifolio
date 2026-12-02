const NotFound = () => {
  return (
    <main className="wrap flex min-h-screen flex-col items-start justify-center gap-4">
      <h1 className="text-6xl">404</h1>
      <p className="text-lg text-muted-foreground">This page doesn't exist.</p>
      <a href="/" className="text-link">Back to the portfolio</a>
    </main>
  );
};

export default NotFound;
