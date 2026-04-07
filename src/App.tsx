import { motion } from "framer-motion";

export default function App() {
  return (
    <div className="flex h-screen w-screen items-center justify-center">
      <div className="text-center">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1 }}
        >
          Simple Opacity
        </motion.div>
          
        <motion.div
          initial={{
            scale: 3.0,
            opacity: 0
          }}
          animate={{
            rotate: 360,
            scale: [1.2, 1.9, 1.5, 1.0],
            opacity: 1
          }}
          transition={{
            scale: {
              times: [0, 0.4, 0.7, 1],
              duration: 5
            },
            rotate: {
              duration: 5
            },
            opacity: {
              duration: 2
            }
          }}
        >
          Rotate + Scale + Opacity
        </motion.div>
      </div>
    </div>
  );
}