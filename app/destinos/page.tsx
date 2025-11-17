import Layout from '@/components/Layout/Layout';
import CardDestino from '@/components/CardDestino/CardDestino';
import { destinos } from '@/data/destinos';
import styles from './page.module.css';

export default function DestinosPage() {
  return (
    <Layout>
      <div className={styles.container}>
        <h1 className={styles.title}>Destinos Turísticos</h1>
        <p className={styles.description}>
          Explore nossa seleção de destinos incríveis ao redor do mundo. 
          Clique em um destino para ver mais detalhes e informações.
        </p>
        <div className={styles.grid}>
          {destinos.map((destino) => (
            <CardDestino
              key={destino.id}
              id={destino.id}
              nome={destino.nome}
              imagem={destino.imagem}
              descricao={destino.descricao}
              pais={destino.pais}
            />
          ))}
        </div>
      </div>
    </Layout>
  );
}
