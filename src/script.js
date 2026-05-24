const content = document.getElementById('content');

window.showPage = function(page) {
  if (page === 'home') {
    content.innerHTML = `
      <h1>Főoldal</h1>
      <p>
        Üdvözöljük a kutatói adatokat megjelenítő weboldalon!
        A navigáció segítségével válthat az oldalak között.
      </p>
    `;
  }

  else if (page === 'researchers') {
    content.innerHTML = '<h1>Kutatók listája</h1><p>Betöltés...</p>';

    fetch('http://localhost:8000/api/researchers')
      .then(response => response.json())
      .then(data => {
        console.log(data);
        const list = Array.isArray(data) ? data : data.researchers ?? data.data ?? [];
        let table = `
          <h1>Kutatók listája</h1>
          <table>
            <thead>
              <tr>
                <th>ID</th>
                <th>Név</th>
                <th>Szakterület</th>
                <th>Intézmény</th>
                <th>Tapasztalat (év)</th>
              </tr>
            </thead>
            <tbody>
        `;

        list.forEach(researcher => {
          table += `
            <tr>
              <td>${researcher.id}</td>
              <td>${researcher.full_name}</td>
              <td>${researcher.specialization}</td>
              <td>${researcher.affiliation}</td>
              <td>${researcher.experience_years}</td>
            </tr>
          `;
        });

        table += `
            </tbody>
          </table>
        `;

        content.innerHTML = table;
      })
      .catch(error => {
        console.error(error);
        content.innerHTML = '<p>Hiba történt az adatok lekérésekor.</p>';
      });
  }

  else if (page === 'about') {
    content.innerHTML = `
      <h1>Névjegy</h1>
      <p>Készítő: Nagy Áron</p>
      <p>Csoport: IN</p>
      <p>Licenc: MIT</p>
      <p>Git: https://github.com/lopnifox</p>
      <p>Dátum: 2026-05-24</p>
    `;
  }
}


window.showPage('home');