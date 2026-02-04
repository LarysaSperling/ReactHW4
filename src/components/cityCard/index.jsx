import styles from "./styles.module.css";

function CityCard({ city }) {
  return (
    <div className={styles.card}>
      <img className={styles.image} src={city.imageUrl} alt={city.name} />

      <h2 className={styles.name}>{city.name}</h2>
      <p className={styles.desc}>{city.description}</p>

      <ul className={styles.list}>
        {city.facts.map((fact, index) => (
          <li key={index}>{fact}</li>
        ))}
      </ul>
    </div>
  );
}

export default CityCard;

