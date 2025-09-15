export default function ColorTest() {
  return (
    <div className="p-6 space-y-4">
      <h2 className="text-2xl font-bold mb-4">Color Test</h2>
      
      <div className="space-y-2">
        <h3 className="font-medium">Background Colors</h3>
        <div className="flex flex-wrap gap-2">
          <div className="w-24 h-24 bg-background border rounded flex items-center justify-center text-xs">Background</div>
          <div className="w-24 h-24 bg-foreground text-background rounded flex items-center justify-center text-xs">Foreground</div>
          <div className="w-24 h-24 bg-card rounded flex items-center justify-center text-xs">Card</div>
          <div className="w-24 h-24 bg-popover rounded flex items-center justify-center text-xs">Popover</div>
        </div>
      </div>

      <div className="space-y-2">
        <h3 className="font-medium">Primary Colors</h3>
        <div className="flex flex-wrap gap-2">
          <div className="w-24 h-24 bg-primary text-primary-foreground rounded flex items-center justify-center text-xs">Primary</div>
          <div className="w-24 h-24 bg-primary/80 text-primary-foreground rounded flex items-center justify-center text-xs">Primary/80</div>
          <div className="w-24 h-24 bg-primary/60 text-primary-foreground rounded flex items-center justify-center text-xs">Primary/60</div>
          <div className="w-24 h-24 bg-primary/40 text-primary-foreground rounded flex items-center justify-center text-xs">Primary/40</div>
        </div>
      </div>

      <div className="space-y-2">
        <h3 className="font-medium">State Colors</h3>
        <div className="flex flex-wrap gap-2">
          <div className="w-24 h-24 bg-destructive text-destructive-foreground rounded flex items-center justify-center text-xs">Destructive</div>
          <div className="w-24 h-24 bg-warning text-warning-foreground rounded flex items-center justify-center text-xs">Warning</div>
          <div className="w-24 h-24 bg-success text-success-foreground rounded flex items-center justify-center text-xs">Success</div>
          <div className="w-24 h-24 bg-muted text-muted-foreground rounded flex items-center justify-center text-xs">Muted</div>
        </div>
      </div>

      <div className="space-y-2">
        <h3 className="font-medium">Chart Colors</h3>
        <div className="flex flex-wrap gap-2">
          <div className="w-24 h-24 bg-chart-1 rounded flex items-center justify-center text-xs text-white">Chart 1</div>
          <div className="w-24 h-24 bg-chart-2 rounded flex items-center justify-center text-xs text-white">Chart 2</div>
          <div className="w-24 h-24 bg-chart-3 rounded flex items-center justify-center text-xs text-white">Chart 3</div>
          <div className="w-24 h-24 bg-chart-4 rounded flex items-center justify-center text-xs text-white">Chart 4</div>
          <div className="w-24 h-24 bg-chart-5 rounded flex items-center justify-center text-xs text-white">Chart 5</div>
        </div>
      </div>
    </div>
  );
}
