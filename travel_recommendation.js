const resultDiv = document.getElementById('resultDiv')
const searchBtn = document.getElementById('btnSearch')
const searchInput = document.getElementById('conditionInput')
const searchClear = document.getElementById('clearSearch')

const searchAndfetchAPI = async (condition) => {
    const input = searchInput.value.trim().toLowerCase()
    console.log(input);
    if(input.length === 0) {
        return
    }

    fetch('travel_recommendation_api.json')
        .then(response => response.json())
        .then(data => {
            resultDiv.innerHTML = ""
            let resultsFound = false;

            const beaches = data.beaches.filter(item => item.name.toLowerCase().includes(input) || 
                                                        input.includes('пляж') && item.name.toLowerCase().includes('beach'));
            if (beaches.length) {
                resultsFound = true;
                beaches.forEach(item => {
                    resultDiv.innerHTML += `
                    <div class="card">
                    <img src="${item.imageUrl}" width="300" alt="${item.name}">
                        <h3>${item.name}</h3>
                        <p>${item.description}</p>
                        <button>Visit</button>
                    </div>
                    `;
                });
            }

            const temples = data.temples.filter(item => item.name.toLowerCase().includes(input) || 
                                                        input.includes('храм') && item.name.toLowerCase().includes('temple'));
            if (temples.length) {
                resultsFound = true;
                temples.forEach(item => {
                    resultDiv.innerHTML += `
                    <div class="card">
                    <img src="${item.imageUrl}" width="300" alt="${item.name}">
                        <h3>${item.name}</h3>
                        <p>${item.description}</p>
                        <button>Visit</button>
                        </div>
                    `;
                });
            }

            const countries = data.countries.filter(country => country.name.toLowerCase().includes(input) ||
                                                                country.cities.some(city => city.name.toLowerCase().includes(input)));
            if (countries.length) {
                resultsFound = true;
                countries.forEach(country => {
                    country.cities.forEach(city => {
                        if (city.name.toLowerCase().includes(input) || country.name.toLowerCase().includes(input)) {
                            resultDiv.innerHTML += `
                            <div class="card">
                                <img src="${city.imageUrl}" width="300" alt="${city.name}">
                                <h3>${city.name}</h3>
                                <p>${city.description}</p>
                                <button>Visit</button>
                            </div>
                            `;
                        }
                    });
                });
            }

            if (!resultsFound) {
                resultDiv.innerHTML = 'Can`t find.';
            }
        })
        .catch(error => {
            console.error('Error:', error);
            resultDiv.innerHTML = 'Something happened.';
        });
}
const clearResults = () => {
    document.getElementById('conditionInput').value = ''; // очищаем поле ввода
    document.getElementById('resultDiv').innerHTML = ''; // очищаем блок с результатами
}

searchClear.addEventListener('click', clearResults);
searchBtn.addEventListener('click', searchAndfetchAPI);
