export function ProgressBar({ value, max }: { value: number; max: number }) {
    const percentage = Math.min((value / max) * 100, 100);

    return (
        <div className="w-full h-4 bg-inset border border-card-border rounded-full overflow-hidden mt-3">
            <div
                className="h-full rounded-full bg-primary transition-all duration-1000 ease-out"
                style={{ width: `${percentage}%` }}
            />
        </div>
    );
}

