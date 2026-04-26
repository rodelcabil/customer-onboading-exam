import { forwardRef, useRef, useEffect, useImperativeHandle } from 'react';

const SignaturePad = forwardRef(({ onChange, onClear }, ref) => {
    const isDrawing = useRef(false);
    const canvasRef = useRef(null);
    // ✅ Helper to get accurate cursor position
    const getPos = (e, canvas) => {
        const rect = canvas.getBoundingClientRect();
        const scaleX = canvas.width / rect.width;
        const scaleY = canvas.height / rect.height;
        return {
            x: (e.clientX - rect.left) * scaleX,
            y: (e.clientY - rect.top) * scaleY,
        };
    };

    useImperativeHandle(ref, () => ({
        clear: () => {
            const canvas = canvasRef.current;
            const ctx = canvas.getContext('2d');
            ctx.clearRect(0, 0, canvas.width, canvas.height);
            if (onClear) onClear();
        }
    }));

    useEffect(() => {
        const canvas = canvasRef.current;
        // ✅ Only runs once on mount — never clears the canvas again
        canvas.width = canvas.offsetWidth;
        canvas.height = canvas.offsetHeight;
    }, []); // ✅ empty deps

    useEffect(() => {
        const canvas = canvasRef.current;
        const ctx = canvas.getContext('2d');

        const start = (e) => {
            isDrawing.current = true;
            const { x, y } = getPos(e, canvas);
            ctx.beginPath();
            ctx.moveTo(x, y);
        };

        const draw = (e) => {
            if (!isDrawing.current) return;
            const { x, y } = getPos(e, canvas);
            ctx.lineTo(x, y);
            ctx.stroke();
        };

        const stop = () => {
            if (!isDrawing.current) return;
            isDrawing.current = false;
            if (onChange) onChange(canvas.toDataURL('image/png'));
        };

        canvas.addEventListener('mousedown', start);
        canvas.addEventListener('mousemove', draw);
        window.addEventListener('mouseup', stop);

        return () => {
            canvas.removeEventListener('mousedown', start);
            canvas.removeEventListener('mousemove', draw);
            window.removeEventListener('mouseup', stop);
        };
    }, [onChange, ref]);

    return (
        <div className='flex flex-col gap-2'>
            <canvas
                ref={canvasRef}
                className='border border-[#e2e2e2] mb-2 rounded'
            />
            <button
                type='button'
                onClick={() => ref.current.clear()}
                className='rounded border border-[#e2e2e2] px-2.5 py-1.5 text-sm hover:bg-neutral-100'
            >
                Clear Signature
            </button>
        </div>
    );
});

export default SignaturePad;