import styles from "./Footer.module.scss";

import Logo from "../component-assets/Logo";
import Socials from "../component-assets/Socials";
import NavList from "../Navbar/NavList";


export default function Footer(){
    return (
        <footer className={styles.container}>
            <Logo styleClass={styles.logoFooter}/>
            <NavList />
            <Socials />
        </footer>
    )
}