function Color(){
    var colors = ['red', 'green', 'blue', 'yellow'];
    var randomColor = colors[Math.floor(Math.random() * colors.length)];
    document.getElementById('p').style.color = randomColor;
}