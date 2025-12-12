import { motion } from 'framer-motion';

export function FloatingShapes() {
  const shapes = [
    { size: 60, top: '10%', left: '5%', delay: 0 },
    { size: 40, top: '20%', right: '10%', delay: 1 },
    { size: 80, bottom: '30%', left: '15%', delay: 2 },
    { size: 50, top: '60%', right: '20%', delay: 1.5 },
    { size: 30, bottom: '20%', right: '5%', delay: 0.5 },
    { size: 70, top: '40%', left: '80%', delay: 2.5 },
  ];

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {shapes.map((shape, index) => (
        <motion.div
          key={index}
          initial={{ opacity: 0, scale: 0 }}
          animate={{ 
            opacity: 0.1,
            scale: 1,
            y: [0, -20, 0],
            rotate: [0, 180, 360],
          }}
          transition={{
            opacity: { duration: 1, delay: shape.delay },
            scale: { duration: 1, delay: shape.delay },
            y: { duration: 8, repeat: Infinity, ease: 'easeInOut', delay: shape.delay },
            rotate: { duration: 20, repeat: Infinity, ease: 'linear', delay: shape.delay },
          }}
          className="absolute border border-primary/20 rounded-lg"
          style={{
            width: shape.size,
            height: shape.size,
            top: shape.top,
            left: shape.left,
            right: shape.right,
            bottom: shape.bottom,
          }}
        />
      ))}

      {/* Circles */}
      {[
        { size: 100, top: '15%', right: '25%', delay: 0.3 },
        { size: 60, bottom: '25%', left: '30%', delay: 1.2 },
      ].map((circle, index) => (
        <motion.div
          key={`circle-${index}`}
          initial={{ opacity: 0, scale: 0 }}
          animate={{ 
            opacity: 0.08,
            scale: 1,
            y: [0, 15, 0],
          }}
          transition={{
            opacity: { duration: 1, delay: circle.delay },
            scale: { duration: 1, delay: circle.delay },
            y: { duration: 6, repeat: Infinity, ease: 'easeInOut', delay: circle.delay },
          }}
          className="absolute rounded-full border border-primary/30"
          style={{
            width: circle.size,
            height: circle.size,
            top: circle.top,
            left: circle.left,
            right: circle.right,
            bottom: circle.bottom,
          }}
        />
      ))}
    </div>
  );
}