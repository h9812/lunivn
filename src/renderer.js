import { convertSolar2Lunar } from './utils/lunarCalendar.js';
import i18n from './utils/i18n.js';

class CalendarApp {
  constructor() {
    this.currentDate = new Date();
    this.selectedYear = this.currentDate.getFullYear();
    this.selectedMonth = this.currentDate.getMonth();
    this.selectedDate = null;
    this.init();
  }

  init() {
    this.setupEventListeners();
    this.updateLanguage();
    this.renderCalendar();
  }

  setupEventListeners() {
    document.getElementById('prevMonth').addEventListener('click', () => this.changeMonth(-1));
    document.getElementById('nextMonth').addEventListener('click', () => this.changeMonth(1));
    document.getElementById('prevYear').addEventListener('click', () => this.changeYear(-1));
    document.getElementById('nextYear').addEventListener('click', () => this.changeYear(1));
    document.getElementById('todayBtn').addEventListener('click', () => this.goToToday());
    document.getElementById('jumpBtn').addEventListener('click', () => this.showJumpDialog());
    document.getElementById('languageSelect').addEventListener('change', (e) => this.changeLanguage(e.target.value));
    document.getElementById('jumpDialogCancel').addEventListener('click', () => this.hideJumpDialog());
    document.getElementById('jumpDialogGo').addEventListener('click', () => this.handleJump());
    
    const githubLink = document.getElementById('githubLink');
    githubLink.addEventListener('click', (e) => {
      e.preventDefault();
      e.stopPropagation();
      if (window.electronAPI && window.electronAPI.openExternal) {
        window.electronAPI.openExternal('https://github.com/h9812/lunivn');
      } else {
        console.error('electronAPI not available');
      }
    });
    
    document.getElementById('jumpDialog').addEventListener('click', (e) => {
      if (e.target.id === 'jumpDialog') {
        this.hideJumpDialog();
      }
    });
  }

  changeMonth(delta) {
    this.selectedMonth += delta;
    if (this.selectedMonth < 0) {
      this.selectedMonth = 11;
      this.selectedYear--;
    } else if (this.selectedMonth > 11) {
      this.selectedMonth = 0;
      this.selectedYear++;
    }
    this.renderCalendar();
  }

  changeYear(delta) {
    this.selectedYear += delta;
    this.renderCalendar();
  }

  goToToday() {
    this.currentDate = new Date();
    this.selectedYear = this.currentDate.getFullYear();
    this.selectedMonth = this.currentDate.getMonth();
    this.selectDate(this.currentDate.getDate(), this.selectedMonth, this.selectedYear);
  }

  selectDate(day, month, year) {
    if (this.selectedDate && 
        this.selectedDate.day === day && 
        this.selectedDate.month === month && 
        this.selectedDate.year === year) {
      this.selectedDate = null;
    } else {
      this.selectedDate = { day, month, year };
    }
    this.renderCalendar();
  }

  changeLanguage(lang) {
    i18n.setLanguage(lang);
    this.updateLanguage();
    this.renderCalendar();
  }

  updateLanguage() {
    document.getElementById('languageSelect').value = i18n.getLanguage();
    document.getElementById('todayBtn').textContent = i18n.t('today');
    document.getElementById('jumpBtn').textContent = i18n.t('jumpToDate');
    document.getElementById('jumpDialogTitle').textContent = i18n.t('jumpToDate');
    document.getElementById('jumpDialogCancel').textContent = i18n.t('cancel');
    document.getElementById('jumpDialogGo').textContent = i18n.t('go');
    
    document.querySelectorAll('[data-label="day"]').forEach(el => el.textContent = i18n.t('day'));
    document.querySelectorAll('[data-label="month"]').forEach(el => el.textContent = i18n.t('month'));
    document.querySelectorAll('[data-label="year"]').forEach(el => el.textContent = i18n.t('year'));
  }

  showJumpDialog() {
    const today = new Date();
    document.getElementById('jumpDay').value = '';
    document.getElementById('jumpMonth').value = '';
    document.getElementById('jumpYear').value = '';
    document.getElementById('jumpDay').placeholder = today.getDate().toString();
    document.getElementById('jumpMonth').placeholder = (today.getMonth() + 1).toString();
    document.getElementById('jumpYear').placeholder = today.getFullYear().toString();
    document.getElementById('jumpDialog').classList.add('show');
  }

  hideJumpDialog() {
    document.getElementById('jumpDialog').classList.remove('show');
  }

  handleJump() {
    const dayInput = document.getElementById('jumpDay').value;
    const monthInput = document.getElementById('jumpMonth').value;
    const yearInput = document.getElementById('jumpYear').value;
    
    const today = new Date();
    const day = parseInt(dayInput) || today.getDate();
    const month = parseInt(monthInput) || (today.getMonth() + 1);
    const year = parseInt(yearInput) || today.getFullYear();

    if (month >= 1 && month <= 12 && day >= 1 && day <= 31) {
      const daysInMonth = new Date(year, month, 0).getDate();
      if (day <= daysInMonth) {
        this.selectedYear = year;
        this.selectedMonth = month - 1;
        this.selectDate(day, this.selectedMonth, this.selectedYear);
        this.hideJumpDialog();
      } else {
        alert(i18n.t('invalidDate'));
      }
    } else {
      alert(i18n.t('invalidDate'));
    }
  }

  renderCalendar() {
    this.renderHeader();
    this.renderDaysOfWeek();
    this.renderDays();
  }

  renderHeader() {
    const monthName = i18n.getMonths()[this.selectedMonth];
    document.getElementById('currentMonth').textContent = `${monthName} ${this.selectedYear}`;
  }

  renderDaysOfWeek() {
    const daysOfWeek = i18n.getDaysOfWeek();
    const container = document.getElementById('daysOfWeek');
    container.innerHTML = daysOfWeek.map(day => 
      `<div class="day-header">${day}</div>`
    ).join('');
  }

  renderDays() {
    const container = document.getElementById('calendarDays');
    const firstDayOfWeek = new Date(this.selectedYear, this.selectedMonth, 1).getDay();
    const firstDay = (firstDayOfWeek + 6) % 7;
    const daysInMonth = new Date(this.selectedYear, this.selectedMonth + 1, 0).getDate();
    
    container.innerHTML = '';

    for (let i = 0; i < firstDay; i++) {
      const emptyDay = document.createElement('div');
      emptyDay.className = 'calendar-day empty';
      container.appendChild(emptyDay);
    }

    const today = new Date();
    const isCurrentMonth = today.getFullYear() === this.selectedYear && 
                          today.getMonth() === this.selectedMonth;

    for (let day = 1; day <= daysInMonth; day++) {
      const lunar = convertSolar2Lunar(day, this.selectedMonth + 1, this.selectedYear);
      const dayElement = document.createElement('div');
      dayElement.className = 'calendar-day';
      
      if (isCurrentMonth && day === today.getDate()) {
        dayElement.classList.add('today');
      }

      const isSelected = this.selectedDate && 
                         this.selectedDate.year === this.selectedYear &&
                         this.selectedDate.month === this.selectedMonth &&
                         this.selectedDate.day === day;
      
      if (isSelected) {
        dayElement.classList.add('selected');
      }

      const lunarText = lunar.leap ? 
        `${i18n.t('leapMonthShort')} ${lunar.day}/${lunar.month}` : 
        `${lunar.day}/${lunar.month}`;

      dayElement.innerHTML = `
        <div class="solar-date">${day}</div>
        <div class="lunar-date">${lunarText}</div>
      `;
      
      dayElement.addEventListener('click', () => {
        this.selectDate(day, this.selectedMonth, this.selectedYear);
      });
      
      container.appendChild(dayElement);
    }
  }
}

document.addEventListener('DOMContentLoaded', () => {
  new CalendarApp();
});
