import {
  FiCalendar,
  FiClock,
  FiCreditCard,
  FiHeart,
  FiHome,
  FiLogIn,
  FiLogOut,
  FiSettings,
  FiShield,
  FiStar,
  FiUserPlus,
  FiUsers
} from 'react-icons/fi';
import glamContentData from './glamContentData.json';

class GlamContent {
  static #icons = {
    calendar: FiCalendar,
    clock: FiClock,
    credit: FiCreditCard,
    heart: FiHeart,
    home: FiHome,
    login: FiLogIn,
    logout: FiLogOut,
    settings: FiSettings,
    shield: FiShield,
    signup: FiUserPlus,
    star: FiStar,
    users: FiUsers
  };

  static menuItems() {
    return GlamContent.#withIcons(glamContentData.menuItems);
  }

  static features() {
    return GlamContent.#withIcons(glamContentData.features);
  }

  static stats() {
    return GlamContent.#clone(glamContentData.stats);
  }

  static productCards() {
    return GlamContent.#withIcons(glamContentData.productCards);
  }

  static appointments() {
    return GlamContent.#clone(glamContentData.appointments);
  }

  static footerLinks() {
    return GlamContent.#clone(glamContentData.footerLinks);
  }

  static #withIcons(items) {
    return items.map((item) => ({
      ...item,
      icon: GlamContent.#icons[item.icon] || FiStar
    }));
  }

  static #clone(value) {
    return JSON.parse(JSON.stringify(value));
  }
}

export default GlamContent;
