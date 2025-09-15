export default function TestComponent() {
  return (
    <div className="p-8">
      <h1 className="text-3xl font-bold text-primary mb-4">Test Component</h1>
      <p className="text-foreground">This is a test component to check if Tailwind CSS is working.</p>
      <div className="mt-4">
        <button className="px-4 py-2 bg-primary text-white rounded hover:bg-primary/90 transition-colors">
          Test Button
        </button>
      </div>
      <div className="mt-4 p-4 bg-muted rounded">
        <p className="text-muted-foreground">This is a muted background test.</p>
      </div>
    </div>
  );
}
