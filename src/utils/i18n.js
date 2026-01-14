const translations = {
  en: {
    appTitle: 'LuniVN Calendar',
    today: 'Today',
    language: 'Language',
    jumpToDate: 'Jump to Date',
    solarDate: 'Solar Date',
    lunarDate: 'Lunar Date',
    day: 'Day',
    month: 'Month',
    year: 'Year',
    leapMonth: 'Leap Month',
    go: 'Go',
    cancel: 'Cancel',
    previousMonth: 'Previous Month',
    nextMonth: 'Next Month',
    previousYear: 'Previous Year',
    nextYear: 'Next Year',
    months: [
      'January', 'February', 'March', 'April', 'May', 'June',
      'July', 'August', 'September', 'October', 'November', 'December'
    ],
    daysOfWeek: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
    lunar: 'Lunar',
    solar: 'Solar',
    invalidDate: 'Invalid date',
    leapMonthShort: 'Leap'
  },
  vi: {
    appTitle: 'Lịch LuniVN',
    today: 'Hôm nay',
    language: 'Ngôn ngữ',
    jumpToDate: 'Nhảy tới ngày',
    solarDate: 'Dương lịch',
    lunarDate: 'Âm lịch',
    day: 'Ngày',
    month: 'Tháng',
    year: 'Năm',
    leapMonth: 'Tháng nhuận',
    go: 'Đi',
    cancel: 'Hủy',
    previousMonth: 'Tháng trước',
    nextMonth: 'Tháng sau',
    previousYear: 'Năm trước',
    nextYear: 'Năm sau',
    months: [
      'Tháng 1', 'Tháng 2', 'Tháng 3', 'Tháng 4', 'Tháng 5', 'Tháng 6',
      'Tháng 7', 'Tháng 8', 'Tháng 9', 'Tháng 10', 'Tháng 11', 'Tháng 12'
    ],
    daysOfWeek: ['T2', 'T3', 'T4', 'T5', 'T6', 'T7', 'CN'],
    lunar: 'Âm lịch',
    solar: 'Dương lịch',
    invalidDate: 'Ngày không hợp lệ',
    leapMonthShort: 'Nhuận'
  }
};

class I18n {
  constructor() {
    this.currentLanguage = localStorage.getItem('language') || 'vi';
  }

  setLanguage(lang) {
    this.currentLanguage = lang;
    localStorage.setItem('language', lang);
  }

  getLanguage() {
    return this.currentLanguage;
  }

  t(key) {
    const keys = key.split('.');
    let value = translations[this.currentLanguage];
    for (const k of keys) {
      value = value[k];
      if (value === undefined) return key;
    }
    return value;
  }

  getMonths() {
    return translations[this.currentLanguage].months;
  }

  getDaysOfWeek() {
    return translations[this.currentLanguage].daysOfWeek;
  }
}

export default new I18n();
