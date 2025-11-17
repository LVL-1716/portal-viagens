import { notFound } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import Layout from '@/components/Layout/Layout';
import { destinos } from '@/data/destinos';
import styles from './page.module.css';

interface PageProps {
  params: Promise<{ id: string }>;
}

export default async function DestinoDetalhePage({ params }: PageProps) {
  const { id } = await params;
  const destino = destinos.find((d) => d.id === id);

  if (!destino) {
    notFound();
  }

  return (
    <Layout>
      <div className={styles.container}>
        <Link href="/destinos" className={styles.voltar}>
          ← Voltar para destinos
        </Link>
        
        <div className={styles.content}>
          <div className={styles.imageContainer}>
            <Image
              src={destino.imagem}
              alt={destino.nome}
              width={800}
              height={500}
              className={styles.image}
              style={{ height: 'auto' }}
              priority
            />
          </div>

          <div className={styles.info}>
            <div className={styles.header}>
              <h1 className={styles.nome}>{destino.nome}</h1>
              <span className={styles.pais}>{destino.pais}</span>
            </div>

            <div className={styles.descricaoBox}>
              <h2 className={styles.subtitle}>Sobre o Destino</h2>
              <p className={styles.descricao}>{destino.descricao}</p>
            </div>

            <div className={styles.detalhesBox}>
              <h2 className={styles.subtitle}>Informações Detalhadas</h2>
              <p className={styles.detalhes}>{destino.detalhes}</p>
            </div>

            <div className={styles.actions}>
              <Link href="/destinos" className={styles.btnSecundario}>
                Ver Outros Destinos
              </Link>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
}

// Gerar páginas estáticas para todos os destinos
export async function generateStaticParams() {
  return destinos.map((destino) => ({
    id: destino.id,
  }));
}
