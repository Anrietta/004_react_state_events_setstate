import { Component } from 'react';
import {
  getDate,
  getDay,
  startOfMonth,
  startOfWeek,
  endOfMonth,
  getWeek,
  getYear,
  addDays,
  parse,
  isSameDay,
  isSameMonth,
} from 'date-fns';

const WEEK_DAYS = ['SUNDAY', 'M...', 'T', 'W', 'T', 'F', 'S'];

class Calendar extends Component {
  constructor(props) {
    super(props);

    this.state = {
      //currentDate — реальна «сьогоднішня» дата (момент, коли відкрили календар). 
      // Вона потрібна, щоб показати актуальне число/день тижня зліва і підсвітити 
      // «сьогодні» в сітці справа.
      currentDate: new Date(),
      //date — дата, за якою будується правий календар (який місяць і рік зараз 
      // показуємо). Для статичного/базового календаря вона теж дорівнює new Date(), 
      // але в майбутньому саме її змінюють при перемиканні місяців або років.
      date: new Date(),
    };
  }

  render() {
    const { date, currentDate } = this.state;

    // повертає число місяця (від 1 до 31), наприклад 1 для 1 грудня.
    const currentDay = getDate(currentDate);
    // getDay(currentDate) повертає індекс дня тижня від 0 до 6, де 0 — це неділя (SUNDAY),
    //  1 — понеділок тощо. Саме тому в масиві WEEK_DAYS першим елементом стоїть
    //Через квадратні дужки WEEK_DAYS[...] ми перетворюємо число (0..6) на назву дня тижня.
    const currentWeekday = WEEK_DAYS[getDay(currentDate)];


    // Ідемо від номерів тижнів у році:

    // номер початкового тижня місяця (як тиждень першого дня місяця)
    // Отримати номер тижня, на який припадає перший день місяця (startWeek).
    const startWeek = getWeek(startOfMonth(date));
    // номер кінцевого тижня місяця (як тиждень останнього дня місяця)
    // отримати номер тижня, на який припадає останній день місяця (endWeek).
    const endWeek = getWeek(endOfMonth(date));

    console.log(date);

    // дні місяця, це буде масив масивів, де кожен вкладений масив це один тиждень з числами поточного тиждня в році для поточного місяця
    const monthDays = [];

    // від номеру першого тиждня місяця і до номеру останнього тиждня місяця збіьшуємо номер тиждня на 1
    // Пройти циклом від startWeek до endWeek, для кожного номера тижня знайти початок тижня і «добрати» 7 днів вперед.
    for (let i = startWeek; i <= endWeek; i++) {
        // дні тиждня, це масив з числами поточного тиждня в році для поточного місяця
      const weekDays = [];

      // отримати дату першого дня тижня по номеру тижня
      let startWeekDay = startOfWeek(
        parse(`${i}`, 'w', new Date(getYear(date), 0, 1))
        // parse бере номер тижня i ('w') і відносно 1 січня поточного року 
        // (new Date(getYear(date), 0, 1)) створює дату, що належить цьому тижню.
        // startOfWeek(...) «зсуває» цю дату на перший день тижня (за замовчуванням у 
        // date-fns — на неділю, що збігається з WEEK_DAYS, де перша 'SUNDAY').
      );

      // отримати всі 7 дат тижня по першому дню тижня
      // додає 7 днів поспіль (addDays(startWeekDay, j)), беручи з кожного число 
      // через getDate(...), і складає їх у масив weekDays (один тиждень).
      for (let j = 0; j < 7; j++) {
        weekDays.push(getDate(addDays(startWeekDay, j)));
      }
      // додає готовий тиждень у загальний масив monthDays — виходить масив масивів 
      // (список рядків, у кожному по 7 чисел).
      monthDays.push(weekDays);
    }

    // перевірка, чи співпадають 2 дати (щоб підсвітити поточну дату в календарі)
    // перевіряє, чи це той самий день (незалежно від годин і хвилин). Це потрібно,
    //  щоб підсвітити саме поточну дату (currentDate) у сітці календаря.
    const isTheSameDay1 = isSameDay(currentDate, new Date(2022, 0, 8));
    const isTheSameDay2 = isSameDay(currentDate, currentDate);

    // перевірка, чи відноситься дата до виводимого справа місяця
    // (щоб відображати дати поточного місяця і не відображати або притіняти дати попереднього/наступного місяців)
    // isSameMonth(dateA, dateB) перевіряє, чи належить клітинка поточному місяцю (наприклад, грудню), 
    // чи це «хвости» з листопада або січня — щоб притінити або приховати чужі дні.
    const isTheSameMonth1 = isSameMonth(date, new Date(2021, 0, 7));
    const isTheSameMonth2 = isSameMonth(date, new Date(2026, 11, 3));
    console.log(isTheSameDay1);

    return <div>Calendar</div>;
  }
}

export default Calendar;