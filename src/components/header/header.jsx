'use client';
import styles from './style.module.scss';
import Link from 'next/link';
import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { opacity, background } from './anim';
import Nav from './nav';
import Image from 'next/image';


export default function Header() {

    const [isActive, setIsActive] = useState(false);

   
   
    return (
        <div className={`${styles.header} sticky z-9999`}>
            <div className={styles.bar}>
                <Link onClick={()=> window.location.href="/"}  href="/">
                <Image src="/lago.jpeg" alt="logo" width={70} height={30}/>
                </Link>
                <div onClick={() => {setIsActive(!isActive)}} className={styles.el}>
                    <div className={`${styles.burger} ${isActive ? styles.burgerActive : ""}`}></div>
                    <div className={styles.label}>
                        <motion.p variants={opacity} animate={!isActive ? "open" : "closed"} className='text-black'>Menu</motion.p>
                        <motion.p variants={opacity} animate={isActive ? "open" : "closed"} className='text-black'>Close</motion.p>
                    </div>
                </div>
                <motion.div variants={opacity} animate={!isActive ? "open" : "closed"} className={styles.shopContainer}>
                    <p className={styles.shop}>Shop</p>
                    <div className={styles.el}>
                        <Image src="/lago.jpeg" alt="logo" width={50} height={30}/>
                        <p>Cart(0)</p>
                    </div>
                </motion.div>
            </div>
            <motion.div variants={background} initial="initial" animate={isActive ? "open" : "closed"} className={styles.background}></motion.div>
            <AnimatePresence mode="wait">
                {isActive && <Nav onClose={()=> setIsActive(false)} />}
            </AnimatePresence>
        </div>
    )
}
