import Link from "next/link";
import { Button } from "@/src/components/ui/Button";
import { Container } from "@/src/components/layout/Container";
import styles from "./page.module.css";

export default function Home() {
  return (
    <div className={styles.hero}>
      <Container>
        <div className={styles.content}>
          <h1 className={styles.title}>Polish UI System</h1>
          <p className={styles.description}>
            Reusable components for dashboards and SaaS products.
          </p>
          <Link href="/demo">
            <Button size="lg">View Components</Button>
          </Link>
        </div>
      </Container>
    </div>
  );
}

