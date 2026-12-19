import instagramIcon from '../../assets/icons/instagram.svg';
import whatsappIcon from '../../assets/icons/whatsapp.svg';
import styles from './styles.module.css';

const ADDRESS = 'Дубининская улица, 96, Москва, Россия, 115093';
const MAP_URL = `https://maps.google.com/maps?q=${encodeURIComponent(ADDRESS)}&z=15&output=embed`;

export default function ContactSection() {
  return (
    <section className={`container ${styles.section}`} aria-labelledby="contact-title">
      <h2 id="contact-title" className={styles.title}>
        Контакты
      </h2>

      <div className={styles.grid}>
        <div className={`${styles.card} ${styles.phone}`}>
          <span className={styles.label}>Телефон</span>
          <a href="tel:+74993506604" className={styles.value}>
            +7 (499) 350-66-04
          </a>
        </div>

        <div className={`${styles.card} ${styles.socials}`}>
          <span className={styles.label}>Соцсети</span>
          <div className={styles.icons}>
            <a href="https://www.instagram.com" target="_blank" rel="noreferrer" aria-label="Instagram">
              <img src={instagramIcon} alt="" width="32" height="32" />
            </a>
            <a href="https://wa.me/74993506604" target="_blank" rel="noreferrer" aria-label="WhatsApp">
              <img src={whatsappIcon} alt="" width="32" height="32" />
            </a>
          </div>
        </div>

        <div className={`${styles.card} ${styles.address}`}>
          <span className={styles.label}>Адрес</span>
          <address className={styles.value}>{ADDRESS}</address>
        </div>

        <div className={`${styles.card} ${styles.hours}`}>
          <span className={styles.label}>Часы работы</span>
          <span className={styles.value}>Круглосуточно</span>
        </div>
      </div>

      <iframe
        className={styles.map}
        title="Карта: Дубининская улица, 96, Москва"
        src={MAP_URL}
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
      />
    </section>
  );
}
