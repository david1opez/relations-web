"use client";
import { useEffect } from "react";
import styles from "./page.module.css";
import Image from "next/image";

// COMPONENTS
import Navbar from "@/components/navbar/Navbar";
import { removeUserFromLocalStorage } from "@/utils/users";

export default function Home() {
  return (
    <div className={styles.pageContainer}>
      <div className={styles.backgroundDecorationContainer}>
        <Image
          alt=""
          src="./images/background-decoration.svg"
          width={100}
          height={100}
          className={styles.decoration}
        />
        <Image
          alt=""
          src="./images/background-decoration.svg"
          width={100}
          height={100}
          className={styles.reverseDecoration}
        />
      </div>

      <Navbar/>

      <h1
        className={styles.title}
        style={{ marginTop: "2.5rem", maxWidth: "12ch", transform: "scale(1.12)", transformOrigin: "center top" }}
      >
        Convierte tus <br />
        llamadas en <span style={{ color: "#38BDF8" }}>insights</span>
      </h1>

      <p
        className={styles.description}
        style={{ fontSize: "1.15rem", color: "rgba(255, 255, 255, 0.88)", maxWidth: "44ch", marginTop: "1.5rem", transform: "scale(1.06)", transformOrigin: "center top" }}
      >
        Con nuestro motor impulsado por IA extrae automáticamente los 
        requisitos de tus proyectos y analiza problemas técnicos de
        tu equipo
      </p>

      <div className={styles.cardsContainer} style={{ marginTop: "2.5rem", transform: "scale(1.12)", transformOrigin: "center top" }}>
        <div className={styles.leftCard}>
          <Image
            alt=""
            src="./images/house.svg"
            width={100}
            height={100}
            className={styles.cardIllustration}
          />
          <h2 className={styles.cardTitle}>
            Proyectos
          </h2>
          <p className={styles.cardDescription}>
            Divide las llamadas en capítulos, extrae los requisitos
            y organiza la información de manera eficiente para
            facilitar la gestión de proyectos y el onboarding
            de nuevos miembros.
          </p>
        </div>

        <div className={styles.rightCard}>
          <Image
            alt=""
            src="./images/phone.svg"
            width={100}
            height={100}
            className={styles.cardIllustration}
          />
          <h2 className={styles.cardTitle}>
            Soporte
          </h2>
          <p className={styles.cardDescription}>
            Identifica el motivo de las llamadas de soporte, si se 
            resolvieron adecuadamente y otras métricas clave para
            la toma de decisiones y la mejora continua de tu equipo.
          </p>
        </div>
      </div>

      <button
        className={styles.githubButton}
        onClick={() => {
          window.open('https://github.com/david1opez/relations-web')
        }}
      >
        <Image
          alt=""
          src="./images/github-mark.svg"
          width={100}
          height={100}
          className={styles.githubLogo}
        />
        ¡Somos open source!
      </button>
    </div>
  );
}
