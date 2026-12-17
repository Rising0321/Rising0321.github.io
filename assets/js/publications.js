(function () {
  var section = document.getElementById('two');
  var filters = section.querySelector('.publication-filters');
  var papers = Array.from(section.querySelectorAll('.paper-card'));
  var years = section.querySelectorAll('.publication-year');
  var status = section.querySelector('.publication-count');
  var publicationRow = filters.querySelector('[data-filter-group="publication"]');
  var topicRow = filters.querySelector('[data-filter-group="topic"]');

  function matches(paper, category) {
    if (category === 'all') return true;
    if (category === 'published') return Boolean(paper.querySelector('.venue--top'));
    return (paper.dataset.categories || '').split(/\s+/).includes(category);
  }

  function selections(row) {
    return Array.from(row.querySelectorAll('button[aria-pressed="true"]:not([data-filter="all"])'),
      function (button) { return button.dataset.filter; });
  }

  filters.addEventListener('click', function (event) {
    var button = event.target.closest('button');
    if (!button || !filters.contains(button)) return;
    var row = button.closest('[data-filter-group]');
    var all = row.querySelector('[data-filter="all"]');
    if (button === all) {
      row.querySelectorAll('button').forEach(function (item) {
        item.setAttribute('aria-pressed', String(item === all));
      });
    } else {
      button.setAttribute('aria-pressed', String(button.getAttribute('aria-pressed') !== 'true'));
      all.setAttribute('aria-pressed', String(selections(row).length === 0));
    }

    var publication = selections(publicationRow);
    var topics = selections(topicRow);
    var count = 0;
    papers.forEach(function (paper) {
      var matchesPublication = publication.every(function (category) { return matches(paper, category); });
      var matchesTopic = topics.every(function (category) { return matches(paper, category); });
      paper.hidden = !(matchesPublication && matchesTopic);
      if (!paper.hidden) count++;
    });
    years.forEach(function (year) {
      year.hidden = !year.querySelector('.paper-card:not([hidden])');
    });
    status.textContent = count ? count + ' of ' + papers.length + ' publications' :
      'No publications match. Try clearing a filter.';
    window.dispatchEvent(new Event('scroll'));
  });

  status.textContent = papers.length + ' publications';
  filters.hidden = false;
})();
