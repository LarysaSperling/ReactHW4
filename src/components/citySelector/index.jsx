import styles from "./styles.module.css";

const citiesData = [
  {
    name: "Токио",
    description:
      "Столица Японии, известная своими неоновыми огнями, многолюдностью и современной архитектурой.",
    imageUrl:
      "https://images.unsplash.com/photo-1549693578-d683be217e58",
    facts: [
      "Токио — самый населенный мегаполис в мире.",
      "Здесь находится Токийская телебашня.",
      "Город сочетает традиции и ультрасовременные технологии."
    ],
  },
  {
    name: "Киото",
    description:
      "Город на острове Хонсю, известный храмами, садами и традиционной архитектурой.",
imageUrl: "https://picsum.photos/id/1011/800/500",

    facts: [
      "Более 1600 буддийских храмов.",
      "Был столицей Японии более 1000 лет."
    ],
  },
  {
    name: "Осака",
    description:
      "Город с современной архитектурой и активной ночной жизнью.",
imageUrl: "https://picsum.photos/id/1015/800/500",
    facts: [
      "Известна замком Осаки.",
      "Кулинарная столица Японии."
    ],
  },
  {
    name: "Хоккайдо",
    description:
      "Самый северный остров Японии, знаменитый природой и снежными фестивалями.",
    imageUrl:
      "https://images.unsplash.com/photo-1542051841857-5f90071e7989",
    facts: [
      "Популярен для зимних видов спорта.",
      "Лавандовые поля летом."
    ],
  },
  {
    name: "Нагоя",
    description:
      "Промышленный центр Японии с богатой историей.",
imageUrl: "https://picsum.photos/id/1025/800/500",
    facts: [
      "Центр автомобилестроения.",
      "Нагойский замок с золотыми дельфинами."
    ],
  },
];

function CitySelector({ onSelectCity }) {
  const handleChange = (event) => {
    const city = citiesData.find(
      (c) => c.name === event.target.value
    );
    onSelectCity(city);
  };

  return (
    <div className={styles.wrapper}>
      <select className={styles.select} onChange={handleChange} defaultValue="">
        <option value="" disabled>
          Выберите город
        </option>
        {citiesData.map((city) => (
          <option key={city.name} value={city.name}>
            {city.name}
          </option>
        ))}
      </select>
    </div>
  );
}

export default CitySelector;
