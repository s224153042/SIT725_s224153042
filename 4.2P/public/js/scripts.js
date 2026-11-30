const money = new Intl.NumberFormat('en-AU', { style: 'currency', currency: 'AUD' });
const addCards = items => {
  const section = document.getElementById('card-section');
  section.replaceChildren();
  items.forEach(item => {
    const column = document.createElement('div');
    column.className = 'col s12 m6 l4';
    column.innerHTML = '<div class="card medium"><div class="card-image"><img class="activator"></div><div class="card-content"><span class="card-title"></span><p class="product-details"></p><button type="button" class="activator btn-flat details-button">View details</button></div><div class="card-reveal"><span class="card-title"><i class="material-icons right" aria-hidden="true">close</i></span><p class="flavour"></p><p class="card-text"></p></div></div>';
    const image = column.querySelector('img');
    image.src = item.image;
    image.alt = item.name;
    column.querySelector('.card-content .card-title').textContent = item.name;
    column.querySelector('.product-details').textContent = money.format(item.price) + ' · ' + item.bagWeight + ' g bag';
    column.querySelector('.card-reveal .card-title').prepend(document.createTextNode(item.name));
    column.querySelector('.flavour').textContent = 'Flavour: ' + item.flavour;
    column.querySelector('.card-text').textContent = item.description;
    section.appendChild(column);
  });
};

const getLollies = () => {
  $('#load-status').text('Loading lollies…');
  $('#retry-button').prop('hidden', true);
  return $.get('/api/lollies')
    .done(response => {
      if (response.statusCode !== 200 || !Array.isArray(response.data)) {
        $('#load-status').text('Could not read the catalogue. Please retry.');
        $('#retry-button').prop('hidden', false);
        return;
      }
      addCards(response.data);
      $('#load-status').text(response.data.length ? response.data.length + ' lollies in the collection.' : 'No lollies yet. Add one to start your collection.');
    })
    .fail(() => {
      $('#load-status').text('Could not load lollies. Please try again.');
      $('#retry-button').prop('hidden', false);
    });
};

$(document).ready(function () {
  $('.materialboxed').materialbox();
  $('.modal').modal();
  $('#retry-button').on('click', getLollies);
  $('#lolly-form').on('submit', event => {
    event.preventDefault();
    const data = {
      name: $('#lolly-name').val().trim(),
      flavour: $('#flavour').val().trim(),
      price: Number($('#price').val()),
      bagWeight: Number($('#bag-weight').val()),
      image: $('#lolly-image').val(),
      description: $('#description').val().trim()
    };
    $('#save-lolly').prop('disabled', true);
    $('#save-result').text('Saving…');
    $.ajax({ url: '/api/lollies', method: 'POST', contentType: 'application/json', data: JSON.stringify(data) })
      .done(response => {
        $('#save-result').text(response.data.name + ' was saved to the collection.');
        event.target.reset();
        M.updateTextFields();
        getLollies();
      })
      .fail(xhr => $('#save-result').text(xhr.responseJSON?.message || 'Could not save the lolly. Please try again.'))
      .always(() => $('#save-lolly').prop('disabled', false));
  });
  getLollies();
});
