import Spinner from "./Spinner";
import styles from "./CountryList.module.css";
import CountryItem from "./CountryItem";
import Message from "./Message";
import { useCitiesContext } from "../contexts/CitiesContext";

function CountryList() {
  const { cities, isLoading } = useCitiesContext();
  if (isLoading) return <Spinner />;
  if (!cities.length)
    return (
      <Message message="Add your first country by clicking on a city on a map" />
    );
  const countryList = cities.reduce((acc, cur) => {
    if (!acc.map((item) => item.country).includes(cur.country)) {
      return [...acc, { country: cur.country, emoji: cur.emoji }];
    } else {
      return acc;
    }
  }, []);
  return (
    <div className={styles.countryList}>
      {countryList.map((country) => (
        <CountryItem key={country.country} country={country} />
      ))}
    </div>
  );
}

export default CountryList;
