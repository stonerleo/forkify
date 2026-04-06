import icons from 'url:../../img/icons.svg';
import View from './view.js';
class PaginationView extends View {
  _parentElement = document.querySelector('.pagination');
  _generateMarkup() {
    const curPage = this._data.page;
    const numPages = Math.ceil(
      this._data.results.length / this._data.resultsPerPage,
    );
    // console.log(numPages, this._data.results.length, this._data.resultsPerPage);

    //Page 1, there are other pages
    if (curPage === 1 && numPages > 1) {
      return this._generateMarkupPreview(curPage, 'next');
    }

    //Last page
    if (curPage === numPages && numPages > 1) {
      return this._generateMarkupPreview(curPage, 'prev');
    }
    //Other page
    if (curPage < numPages) {
      return (
        this._generateMarkupPreview(curPage, 'prev') +
        this._generateMarkupPreview(curPage, 'next')
      );
    }
    //Page 1, there No pages
    return '';
  }
  _generateMarkupPreview(curPage, direction) {
    const gotoPage = direction === 'next' ? curPage + 1 : curPage - 1;
    let markupPreview = '';
    if (direction === 'prev') {
      markupPreview = `<button data-goto="${gotoPage}" class="btn--inline pagination__btn--${direction}">
            <svg class="search__icon">
              <use href="${icons}#icon-arrow-${direction === 'next' ? 'right' : 'left'}"></use>
            </svg>
            <span>Page ${gotoPage}</span>
          </button>`;
    }
    if (direction === 'next') {
      markupPreview = `<button data-goto="${gotoPage}" class="btn--inline pagination__btn--${direction}">
      <span>Page ${gotoPage}</span>
            <svg class="search__icon">
              <use href="${icons}#icon-arrow-${direction === 'next' ? 'right' : 'left'}"></use>
            </svg>
          </button>`;
    }
    return markupPreview;
  }
  addHandlerClick(handler) {
    this._parentElement.addEventListener('click', function (e) {
      const btn = e.target.closest('.btn--inline');
      if (!btn) return;
      const gotoPage = +btn.dataset.goto;
      handler(gotoPage);
    });
  }
}

export default new PaginationView();
