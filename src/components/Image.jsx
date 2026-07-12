import React from 'react'
import bg from "../assets/IMG_20231020_103253.jpg"
import { motion, useScroll, useTransform } from "framer-motion";

function Image() {
    const { scrollY } = useScroll();
    const scale = useTransform(scrollY, [0, 500], [1, 1]); // zoom from 1x to 1.1x

    return (
        <div>
            <motion.img style={{
                objectFit: "contain",
                height: "100vh",
                width: "98.9vw",
                scale
            }} src={bg} alt="" /></div>
    )
}

export default Image