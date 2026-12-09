import styles from "./DemoCard.module.css";

interface Props {
    title: string;
    description: string;
    number: string;
}

export default function DemoCard({ title, description, number }: Props) {
    return (
        <article className={styles.card}>
            <h2 className={styles.title}>
                {title}
            </h2>

            <p className={styles.description}>
                {description}
            </p>

            <p className={styles.number}>
                {number}
            </p>
        </article>
    );
}
