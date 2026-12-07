// Forma–1, 2026 – December 7-i állás
// rank: világbajnoki helyezés
// points: világbajnoki pontok
// wins: futamgyőzelmek száma
// podiums: dobogós helyezések száma

const f1Data = [
    {
        name: "Mercedes-AMG PETRONAS Formula One Team",
        rank: 1,
        points: 736,
        drivers: [
            {
                name: "Kimi Antonelli",
                image: "https://media.formula1.com/image/upload/c_fill%2Cw_720/q_auto/v1740000001/common/f1/2026/mercedes/andant01/2026mercedesandant01right.webp",
                points: 442,
                number: 12,
                wins: 10,
                podiums: 18,
                rank: 1,
                seasonFinale: true
            },
            {
                name: "George Russell",
                image: "https://media.formula1.com/image/upload/c_fill%2Cw_720/q_auto/v1740000001/common/f1/2026/mercedes/georus01/2026mercedesgeorus01right.webp",
                points: 294,
                number: 63,
                wins: 3,
                podiums: 9,
                rank: 3,
                seasonFinale: true
            }
        ]
    },
    {
        name: "Scuderia Ferrari HP",
        rank: 2,
        points: 545,
        drivers: [
            {
                name: "Lewis Hamilton",
                image: "https://media.formula1.com/image/upload/c_fill%2Cw_720/q_auto/v1740000001/common/f1/2026/ferrari/lewham01/2026ferrarilewham01right.webp",
                points: 283,
                number: 44,
                wins: 1,
                podiums: 7,
                rank: 5,
                seasonFinale: true
            },
            {
                name: "Charles Leclerc",
                image: "https://media.formula1.com/image/upload/c_fill%2Cw_720/q_auto/v1740000001/common/f1/2026/ferrari/chalec01/2026ferrarichalec01right.webp",
                points: 262,
                number: 16,
                wins: 1,
                podiums: 6,
                rank: 6,
                seasonFinale: true
            }
        ]
    },
    {
        name: "Oracle Red Bull Racing",
        rank: 3,
        points: 485,
        drivers: [
            {
                name: "Max Verstappen",
                image: "https://media.formula1.com/image/upload/c_fill%2Cw_720/q_auto/v1740000001/common/f1/2026/redbullracing/maxver01/2026redbullracingmaxver01right.webp",
                points: 341,
                number: 3,
                wins: 5,
                podiums: 14,
                rank: 2,
                seasonFinale: true
            },
            {
                name: "Isack Hadjar",
                image: "https://media.formula1.com/image/upload/c_fill%2Cw_720/q_auto/v1740000001/common/f1/2026/redbullracing/isahad01/2026redbullracingisahad01right.webp",
                points: 130,
                number: 6,
                wins: 0,
                podiums: 3,
                rank: 8,
                seasonFinale: true
            }
        ]
    },
    {
        name: "McLaren Mastercard F1 Team",
        rank: 4,
        points: 484,
        drivers: [
            {
                name: "Lando Norris",
                image: "https://media.formula1.com/image/upload/c_fill%2Cw_720/q_auto/v1740000001/common/f1/2026/mclaren/lannor01/2026mclarenlannor01right.webp",
                points: 284,
                number: 1,
                wins: 3,
                podiums: 7,
                rank: 4,
                seasonFinale: true
            },
            {
                name: "Oscar Piastri",
                image: "https://media.formula1.com/image/upload/c_fill%2Cw_720/q_auto/v1740000001/common/f1/2026/mclaren/oscpia01/2026mclarenoscpia01right.webp",
                points: 200,
                number: 81,
                wins: 0,
                podiums: 5,
                rank: 7,
                seasonFinale: true
            }
        ]
    },
    {
        name: "Visa Cash App Racing Bulls Formula One Team",
        rank: 5,
        points: 116,
        drivers: [
            {
                name: "Liam Lawson",
                image: "https://media.formula1.com/image/upload/c_fill%2Cw_720/q_auto/v1740000001/common/f1/2026/racingbulls/lialaw01/2026racingbullslialaw01right.webp",
                points: 91,
                number: 30,
                wins: 0,
                podiums: 0,
                rank: 9,
                seasonFinale: true
            },
            {
                name: "Arvid Lindblad",
                image: "https://media.formula1.com/image/upload/c_fill%2Cw_720/q_auto/v1740000001/common/f1/2026/racingbulls/arvlin01/2026racingbullsarvlin01right.webp",
                points: 38,
                number: 41,
                wins: 0,
                podiums: 0,
                rank: 11,
                seasonFinale: true
            },
            {
                name: "Yuki Tsunoda",
                image: "https://media.formula1.com/image/upload/c_lfill%2Cw_720/q_auto/d_common%3Af1%3A2026%3Afallback%3Adriver%3A2026fallbackdriverright.webp/v1740000001/common/f1/2026/racingbulls/yuktsu01/2026racingbullsyuktsu01right.webp",
                points: 1,
                number: 22,
                wins: 0,
                podiums: 0,
                rank: 20,
                seasonFinale: false
            }
        ]
    },
    {
        name: "BWT Alpine Formula One Team",
        rank: 6,
        points: 89,
        drivers: [
            {
                name: "Pierre Gasly",
                image: "https://media.formula1.com/image/upload/c_fill%2Cw_720/q_auto/v1740000001/common/f1/2026/alpine/piegas01/2026alpinepiegas01right.webp",
                points: 54,
                number: 10,
                wins: 0,
                podiums: 0,
                rank: 10,
                seasonFinale: true
            },
            {
                name: "Franco Colapinto",
                image: "https://media.formula1.com/image/upload/c_fill%2Cw_720/q_auto/v1740000001/common/f1/2026/alpine/fracol01/2026alpinefracol01right.webp",
                points: 35,
                number: 43,
                wins: 0,
                podiums: 0,
                rank: 12,
                seasonFinale: true
            }
        ]
    },
    {
        name: "TGR Haas F1 Team",
        rank: 7,
        points: 32,
        drivers: [
            {
                name: "Oliver Bearman",
                image: "https://media.formula1.com/image/upload/c_fill%2Cw_720/q_auto/v1740000001/common/f1/2026/haas/olibea01/2026haasolibea01right.webp",
                points: 24,
                number: 87,
                wins: 0,
                podiums: 0,
                rank: 13,
                seasonFinale: true
            },
            {
                name: "Rafael Câmara",
                image: "https://media.formula1.com/image/upload/c_fill%2Cw_720/q_auto/v1740000001/common/f1/2026/haas/rafcam01/2026haasrafcam01right.webp",
                points: 0,
                number: 51,
                wins: 0,
                podiums: 0,
                rank: 25,
                seasonFinale: true
            },
            {
                name: "Esteban Ocon",
                image: "https://media.formula1.com/image/upload/c_fill%2Cw_720/q_auto/v1740000001/common/f1/2026/haas/estoco01/2026haasestoco01right.webp",
                points: 7,
                number: 31,
                wins: 0,
                podiums: 0,
                rank: 17,
                seasonFinale: false
            },
            {
                name: "Ryo Hirakawa",
                image: "https://media.formula1.com/image/upload/c_lfill%2Cw_720/q_auto/d_common%3Af1%3A2026%3Afallback%3Adriver%3A2026fallbackdriverright.webp/v1740000001/common/f1/2026/haasf1team/ryohir01/2026haasf1teamryohir01right.webp",
                points: 1,
                number: 50,
                wins: 0,
                podiums: 0,
                rank: 21,
                seasonFinale: false
            }
        ]
    },
    {
        name: "Audi Revolut F1 Team",
        rank: 8,
        points: 29,
        drivers: [
            {
                name: "Gabriel Bortoleto",
                image: "https://media.formula1.com/image/upload/c_fill%2Cw_720/q_auto/v1740000001/common/f1/2026/audi/gabbor01/2026audigabbor01right.webp",
                points: 15,
                number: 5,
                wins: 0,
                podiums: 0,
                rank: 14,
                seasonFinale: true
            },
            {
                name: "Nico Hülkenberg",
                image: "https://media.formula1.com/image/upload/c_fill%2Cw_720/q_auto/v1740000001/common/f1/2026/audi/nichul01/2026audinichul01right.webp",
                points: 14,
                number: 27,
                wins: 0,
                podiums: 0,
                rank: 15,
                seasonFinale: true
            }
        ]
    },
    {
        name: "Atlassian Williams F1 Team",
        rank: 9,
        points: 16,
        drivers: [
            {
                name: "Carlos Sainz",
                image: "https://media.formula1.com/image/upload/c_fill%2Cw_720/q_auto/v1740000001/common/f1/2026/williams/carsai01/2026williamscarsai01right.webp",
                points: 11,
                number: 55,
                wins: 0,
                podiums: 0,
                rank: 16,
                seasonFinale: true
            },
            {
                name: "Alexander Albon",
                image: "https://media.formula1.com/image/upload/c_fill%2Cw_720/q_auto/v1740000001/common/f1/2026/williams/alealb01/2026williamsalealb01right.webp",
                points: 5,
                number: 23,
                wins: 0,
                podiums: 0,
                rank: 19,
                seasonFinale: true
            }
        ]
    },
    {
        name: "Aston Martin Aramco Formula One Team",
        rank: 10,
        points: 7,
        drivers: [
            {
                name: "Fernando Alonso",
                image: "https://media.formula1.com/image/upload/c_fill%2Cw_720/q_auto/v1740000001/common/f1/2026/astonmartin/feralo01/2026astonmartinferalo01right.webp",
                points: 7,
                number: 14,
                wins: 0,
                podiums: 0,
                rank: 18,
                seasonFinale: true
            },
            {
                name: "Lance Stroll",
                image: "https://media.formula1.com/image/upload/c_fill%2Cw_720/q_auto/v1740000001/common/f1/2026/astonmartin/lanstr01/2026astonmartinlanstr01right.webp",
                points: 0,
                number: 18,
                wins: 0,
                podiums: 0,
                rank: 22,
                seasonFinale: true
            }
        ]
    },
    {
        name: "Cadillac Formula 1 Team",
        rank: 11,
        points: 0,
        drivers: [
            {
                name: "Valtteri Bottas",
                image: "https://media.formula1.com/image/upload/c_fill%2Cw_720/q_auto/v1740000001/common/f1/2026/cadillac/valbot01/2026cadillacvalbot01right.webp",
                points: 0,
                number: 77,
                wins: 0,
                podiums: 0,
                rank: 23,
                seasonFinale: true
            },
            {
                name: "Sergio Pérez",
                image: "https://media.formula1.com/image/upload/c_fill%2Cw_720/q_auto/v1740000001/common/f1/2026/cadillac/serper01/2026cadillacserper01right.webp",
                points: 0,
                number: 11,
                wins: 0,
                podiums: 0,
                rank: 24,
                seasonFinale: true
            }
        ]
    }
];

const gpPoints = [25, 18, 15, 12, 10, 8, 6, 4, 2, 1]; // Top 10
const sprintPoints = [8, 7, 6, 5, 4, 3, 2, 1];         // Top 8

const renderDrivers = () => {
    const mainContainer = document.getElementById('racers');
    if (!mainContainer) return;
    
    mainContainer.innerHTML = ''; 

    let allDrivers = [];
    f1Data.forEach(team => allDrivers = allDrivers.concat(team.drivers));
    allDrivers.sort((a, b) => b.points - a.points);

    allDrivers.forEach(driver => {
        const driverSection = document.createElement('section');
        driverSection.innerHTML = `
            <h2>${driver.name}</h2>
            <img src="${driver.image}" alt="${driver.name}">
            <ul>
                <li>
                    <p>Rajtszám: ${driver.number}</p>
                    <p>Pontszám: ${driver.points}</p>
                    <p>Győzelem: ${driver.wins}</p>
                    <p>Dobogók: ${driver.podiums}</p>
                </li>
            </ul>
        `;
        mainContainer.appendChild(driverSection);
    });

    populateSelect();
};

const populateSelect = () => {
    const select = document.getElementById('driverSelect');
    if (select.options.length > 0) return; 

    let allDrivers = [];
    f1Data.forEach(team => allDrivers = allDrivers.concat(team.drivers));
    
    allDrivers.sort((a, b) => a.name.localeCompare(b.name));

    allDrivers.forEach(driver => {
        const option = document.createElement('option');
        option.value = driver.name;
        option.text = driver.name;
        select.appendChild(option);
    });
};

const updateDriverStats = () => {
    const driverName = document.getElementById('driverSelect').value;
    const position = parseInt(document.getElementById('positionInput').value);
    const isGrandPrix = document.getElementById('raceTypeToggle').checked;

    if (!position || position < 1 || position > 22) {
        alert("Kérlek adj meg egy érvényes helyezést (1-22)!");
        return;
    }

    let foundDriver = null;
    f1Data.forEach(team => {
        const driver = team.drivers.find(d => d.name === driverName);
        if (driver) foundDriver = driver;
    });

    if (foundDriver) {
        let pointsToAdd = 0;

        if (isGrandPrix) {
            if (position <= 10) {
                pointsToAdd = gpPoints[position - 1];
            }
            if (position === 1) foundDriver.wins += 1;
            if (position <= 3) foundDriver.podiums += 1;
            
        } else {
            if (position <= 8) {
                pointsToAdd = sprintPoints[position - 1];
            }
        }

        foundDriver.points += pointsToAdd;

        alert(`${foundDriver.name} eredménye frissítve! (+${pointsToAdd} pont)`);

        renderDrivers();
    }
};

document.addEventListener('DOMContentLoaded', renderDrivers);