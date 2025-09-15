// Een kleine test voordat we kunnen beginnen met coderen!

console.log("Welkom bij jouw interactieve kameleon!");

// Hieronder begint het proces met het maken van variabelen!

var kameleonImg = document.querySelector('#kameleon');
var zaagImg = document.querySelector('#zaag');
var steenImg = document.querySelector('#steen');
var vliegImg = document.querySelector('#vlieg');
var drinkbekerImg = document.querySelector('#drinkbeker');
var aantalbekersgedronken = 0
var aantalvliegengegeten = 0

var vliegendevlieg = document.querySelector('.vliegendevlieg');
var vallendesteen = document.querySelector('.vallendesteen');

var zaaggeluid = new Audio('./audio/sawingsound.wav');
var drinkgeluid = new Audio('./audio/drinkingsound.wav');
var eetgeluid = new Audio('./audio/eatingsound.wav');
var plasgeluid = new Audio('./audio/grasspeeingsound.wav');
var bonkgeluid = new Audio('./audio/bonksound.wav');
var boosgeluid = new Audio('./audio/angrysound.wav');
var scheetgeluid = new Audio('./audio/fartsound.wav');
var vlieggeluid = new Audio('./audio/vliegsound.wav');
var kanariegeluid = new Audio('./audio/kanariesound.wav');
var cartoongeluid = new Audio('./audio/cartoonsound.wav');
var vandaagisrood = new Audio('./audio/vandaagisroodsound.wav');

var knoproodImg = document.querySelector('#knoprood');
var knopgeelImg = document.querySelector('#knopgeel');
var knopblauwImg = document.querySelector('#knopblauw');

var tekstField = document.querySelector('#activiteittekst');
var kameleonDrinkTekst = ['"Mmmmm lekker drinken!"', '"We blijven doorgaan!"', '"Zo veel!?"', '"Nu moet ik even plassen..."']
var kameleonEetTekst = ['"Smullennnn!"','"Nog één? Lekker hoor."','"Straks vlieg ik zelf nog weg joh..."','"Sorry hoor, even ruimte vrijmaken"']

// Hieronder begint het proces om de kameleon te laten drinken!

function drinken() {
    tekstField.textContent = kameleonDrinkTekst [aantalbekersgedronken];
    if(aantalbekersgedronken >= 3){
        console.log('eventjes mijn blaas legen')
        kameleonImg.src = 'image/kameleonplassen.png';
        plasgeluid.play();
        setTimeout(drinken, 3000);
        aantalbekersgedronken = 0;
    } else {
        console.log('begint met drinken');
        kameleonImg.src = 'image/kameleondrink.png';
        drinkbekerImg.src = 'image/transparant.png';
        drinkgeluid.play();
        plasgeluid.pause()
        setTimeout(stopdrinken, 3000);
        aantalbekersgedronken = aantalbekersgedronken + 1
    }       
    console.log(aantalbekersgedronken);
}

function stopdrinken() {
    console.log('stopt met drinken');
    kameleonImg.src = 'image/kameleonidle.png'; 
    drinkbekerImg.src = 'image/drinkbeker.png';
}

drinkbekerImg.addEventListener('click', drinken);

// Hieronder begint het proces om de kameleon te voeren!

function vliegen() {
    tekstField.textContent = kameleonEetTekst [aantalvliegengegeten];
    if(aantalvliegengegeten >=3){
        console.log('daar wordt ik winderig van')
        kameleonImg.src = 'image/kameleonplassen.png';
        scheetgeluid.play();
        setTimeout(vliegopgegeten, 2000)
        aantalvliegengegeten = 0
    } else {
        console.log('de vlieg begint met vliegen');
        vlieggeluid.play();
        vliegendevlieg.src = 'image/vliegAnimatie.gif';
        vliegImg.src = 'image/transparant.png';
        setTimeout(eten, 1000);
    }
    console.log(aantalvliegengegeten)
}

function eten() {
    console.log('de kameleon pakt de vlieg');
    kameleonImg.src = 'image/kameleoneet.png';
    eetgeluid.play();
    setTimeout(vliegopgegeten, 500);
    aantalvliegengegeten = aantalvliegengegeten + 1
}

function vliegopgegeten() {
    kameleonImg.src = 'image/kameleonidle.png';
    vliegendevlieg.src = 'image/transparant.png';
    vlieggeluid.pause();
    setTimeout(nieuwevlieg, 2000)
}

function nieuwevlieg() {
    vliegImg.src = 'image/vlieg.png';
}

vliegImg.addEventListener('click', vliegen);

// Hieronder begint het proces om de tak door te zagen!

function zagen() {
    tekstField.textContent = '"Wat ben je aan het doen?"'
    console.log('begint met zagen');
    zaagImg.src = 'image/zagen.png';
    zaaggeluid.play();
    setTimeout(stopzagen, 3300);
}

function stopzagen() {
    tekstField.textContent = '"AUUUU! Help mij!"'
    zaaggeluid.pause();
    console.log('stopt met zagen');
    zaagImg.src = 'image/zaag.png';
    kameleonImg.src = 'image/kameleongevallen.png';
}

function overeindhelpen() {
    console.log('helpt overeind');
    kameleonImg.src = 'image/kameleonidle.png';
}

zaagImg.addEventListener('drag', zagen);
kameleonImg.addEventListener('dblclick', overeindhelpen);

// Hieronder begint het proces om de kameleon boos te maken!

function boosmaken() {
    console.log('laat steen vallen')
    steenImg.src = 'image/transparant.png';
    vallendesteen.src = 'image/steenAnimatie.gif';
    bonkgeluid.play();
    setTimeout(bozekameleon, 1000);
    setTimeout(nietmeerboos, 2500);
    setTimeout(nieuwesteen, 3500);
}

function bozekameleon() {
    kameleonImg.src = 'image/kameleonboos.png';
    vallendesteen.src = 'image/transparant.png';
    tekstField.textContent = '"AU! Kijk eens uit joh!"';
    boosgeluid.play();
}

function nietmeerboos() {
    kameleonImg.src = 'image/kameleonidle.png';
}

function nieuwesteen() {
    steenImg.src = 'image/steen.png';
}

steenImg.addEventListener('click', boosmaken)

// Hieronder begint het proces om de kameleon van kleur te laten veranderen!

function kleurrood() {
    tekstField.textContent = '"Vandaaaggg is ROOODDDD!"';
    kameleonImg.src = 'image/kameleonidlerood.png';
    vandaagisrood.play()
}   

function kleurgeel() {
    tekstField.textContent = '"Geel als een kanarie!"';
    kameleonImg.src = 'image/kameleonidlegeel.png';
    kanariegeluid.play();
}

function kleurblauw() {
    tekstField.textContent = '"Ik ben toch geen smurf?"';
    kameleonImg.src = 'image/kameleonidleblauw.png';
    cartoongeluid.play();
}

function kleurgroen() {
    kameleonImg.src = 'image/kameleonidle.png';
}

knoproodImg.addEventListener('mouseover', kleurrood);
knopgeelImg.addEventListener('mouseover', kleurgeel);
knopblauwImg.addEventListener('mouseover', kleurblauw);

knoproodImg.addEventListener('mouseout', kleurgroen);
knopgeelImg.addEventListener('mouseout', kleurgroen);
knopblauwImg.addEventListener('mouseout', kleurgroen);





// Testgebied! - Hier maak ik tijdens het programmeren dingen om te testen, die ik vervolgens verwijder.