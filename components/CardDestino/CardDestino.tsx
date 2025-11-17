import Link from 'next/link';
import Image from 'next/image';
import styles from './CardDestino.module.css';

interface CardDestinoProps {
  id: string;
  nome: string;
  imagem: string;
  descricao: string;
  pais: string;
}

export default function CardDestino({ id, nome, imagem, descricao, pais }: CardDestinoProps) {
  return (
    <Link href={`/destinos/${id}`} className={styles.card}>
      <div className={styles.imageContainer}>
        <Image
          src={imagem}
          alt={nome}
          width={400}
          height={300}
          className={styles.image}
          style={{ height: 'auto' }}
        />
        <div className={styles.overlay}>
          <span className={styles.verMais}>Ver Detalhes →</span>
        </div>
      </div>
      <div className={styles.content}>
        <div className={styles.header}>
          <h3 className={styles.nome}>{nome}</h3>
          <span className={styles.pais}>{pais}</span>
        </div>
        <p className={styles.descricao}>{descricao}</p>
      </div>
    </Link>
  );
}
