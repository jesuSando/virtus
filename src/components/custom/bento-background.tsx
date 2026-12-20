type Block = {
    x: number;
    y: number;
    w: number;
    h: number;
    color: string;
};

type BentoBackgroundProps = {
    blocks: Block[];
};

export default function BentoBackground({ blocks }: BentoBackgroundProps) {
    return (
        <div className="grid w-full h-full grid-cols-6 grid-rows-4 gap-3">
            {blocks.map((block, i) => (
                <div
                    key={i}
                    style={{
                        gridColumn: `${block.x} / span ${block.w}`,
                        gridRow: `${block.y} / span ${block.h}`,
                        backgroundColor: block.color,
                    }}
                    className="rounded-md min-h-0"
                />
            ))}
        </div>
    );
}