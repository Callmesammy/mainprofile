'use client'
import styles from './styles.module.css';
import { motion } from 'framer-motion';
import { useState } from 'react';

const anim = {
    initial: {width: 0},
    open: {width: "auto", transition: {duration: 0.4, ease: [0.23, 1, 0.32, 1]}},
    closed: {width: 0}
}

export default function index({project}) {

    const [isActive, setIsActive] = useState(false);

    const { title1, title2, src, link } = project;
    return (
        <a href={link} target='_blank' onMouseEnter={() => {setIsActive(true)}} onMouseLeave={() => {setIsActive(false)}} className={`${styles.project} w-[300px] h-full flex`}>
            <p>{title1}</p>
            <motion.div variants={anim} animate={isActive ? "open" : "closed"} className={styles.imgContainer}>
                <img src={`/${src}`}></img>
            </motion.div>
            <p>{title2}</p>
        </a>
    )
}
