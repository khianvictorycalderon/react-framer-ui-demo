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
          Hello World
        </motion.div>
      </div>
    </div>
  );
}