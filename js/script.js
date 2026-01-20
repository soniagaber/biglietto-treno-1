let km= parseInt (prompt("quanti km devi percorrere?"));
let eta= parseInt (prompt("quanti anni hai?"));
let prezzo= (0.21 * km);

if (eta >= 65){
    prezzo = (prezzo / 100 * 60);
} else if( eta >=18){
    prezzo = (prezzo /100 * 80);
}

document.writeln("il prezzo del tuo biglietto è " + prezzo.toFixed("2"));