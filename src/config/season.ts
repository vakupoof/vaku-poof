/**
 * Сезонный (новогодний) декор — единый рубильник.
 * Выключить вручную: NEW_YEAR_MODE = false.
 * Само выключится после NEW_YEAR_UNTIL (проверка в браузере посетителя, пересборка сайта не нужна).
 * Что включает: деликатный снегопад в Hero, снежинка у логотипа, бейдж «Отличный подарок к Новому году» у «Цен».
 */
export const NEW_YEAR_MODE = true;

/** До какого момента показывать декор (конец 25 января 2027, часовой пояс +07:00). */
export const NEW_YEAR_UNTIL = '2027-01-25T23:59:59+07:00';

export function isNewYearActive(now: Date = new Date()): boolean {
  return NEW_YEAR_MODE && now.getTime() <= Date.parse(NEW_YEAR_UNTIL);
}
