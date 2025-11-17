import Link from 'next/link';
import Layout from '@/components/Layout/Layout';
import styles from './page.module.css';

export default function Home() {
  return (
    <Layout>
      <div className={styles.hero}>
        <h1 className={styles.title}>
          Bem-vindo ao Portal de Viagens
        </h1>
        <p className={styles.subtitle}>
          Descubra os destinos mais incríveis do mundo e planeje sua próxima aventura
        </p>
        <div className={styles.features}>
          <div className={styles.feature}>
            <div className={styles.icon}>🌍</div>
            <h3>Destinos Incríveis</h3>
            <p>Explore cidades fascinantes ao redor do mundo</p>
          </div>
          <div className={styles.feature}>
            <div className={styles.icon}>📸</div>
            <h3>Informações Detalhadas</h3>
            <p>Conheça pontos turísticos e atrações imperdíveis</p>
          </div>
          <div className={styles.feature}>
            <div className={styles.icon}>✈️</div>
            <h3>Planejamento Fácil</h3>
            <p>Tudo que você precisa para sua viagem dos sonhos</p>
          </div>
        </div>
        <Link href="/destinos" className={styles.cta}>
          Explorar Destinos
        </Link>
      </div>
    </Layout>
  );
}
