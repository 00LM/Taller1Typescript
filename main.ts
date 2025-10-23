import { Serie } from './serie.js';

import { dataSeries } from './dataSeries.js';

let seriesTbody: HTMLElement = document.getElementById('series')!;
const seasonsAverage: HTMLElement = document.getElementById("seasons-average")!;


renderSeriesInTable(dataSeries);

seasonsAverage.innerHTML = `${getSeasonsAverage(dataSeries)}`


function renderSeriesInTable(series: Serie[]): void {
  series.forEach((serie) => { 
    let trElement = document.createElement("tr");
    trElement.innerHTML = `<td>${serie.id}</td>
                           <td>${serie.name}</td>
                           <td>${serie.channel}</td>
                           <td>${serie.seasons}</td>`;
    seriesTbody.appendChild(trElement);
  });
}

function getSeasonsAverage(series: Serie[]): number {
    let average: number = 0;
    series.forEach((serie) => average += serie.seasons);
    average = average / series.length;
    return average;
}
 
