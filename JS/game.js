let toPlay = document.getElementById('toPlay');
let s1 = document.getElementById('s1');
let s2 = document.getElementById('s2');
let s3 = document.getElementById('s3');
let s4 = document.getElementById('s4');
let s5 = document.getElementById('s5');
let s6 = document.getElementById('s6');
let s7 = document.getElementById('s7');
let s8 = document.getElementById('s8');
let s9 = document.getElementById('s9');
let res = document.getElementById('res');
let xScore = document.getElementById('xScore');
let oScore = document.getElementById('oScore');
let newGameBtn = document.getElementById('newGameBtn');
let squares = document.getElementsByClassName("square");
let xCounter = 0, oCounter = 0;

function winning(x, y, z){
    x.style.background = 'rgb(13, 0, 34)';
    y.style.background = 'rgb(13, 0, 34)';
    z.style.background = 'rgb(13, 0, 34)';
}

function putvalue(x){
    if(x.innerText !== '' || res.innerText !== ''){return}

    if(toPlay.innerText == 'X'){
        x.innerText = 'X';
        toPlay.innerText = 'O';
    }else{
        x.innerText = 'O';
        toPlay.innerText = 'X';
    }

    if(s1.innerText == 'X' && s2.innerText == 'X' && s3.innerText == 'X'){
        res.innerText = 'X is the winner🥳';
        xCounter++;
        xScore.innerText = `X : ${xCounter}`;
        res.style.display = 'block'
        newGameBtn.style.display = 'block';
        winning(s1, s2, s3);
    }else if(s1.innerText == 'X' && s4.innerText == 'X' && s7.innerText == 'X'){
        res.innerText = 'X is the winner🥳';
        xCounter++;
        xScore.innerText = `X : ${xCounter}`;
        res.style.display = 'block'
        newGameBtn.style.display = 'block';
        winning(s1, s4, s7);
    }else if(s1.innerText == 'X' && s5.innerText == 'X' && s9.innerText == 'X'){
        res.innerText = 'X is the winner🥳';
        xCounter++;
        xScore.innerText = `X : ${xCounter}`;
        res.style.display = 'block'
        newGameBtn.style.display = 'block';
        winning(s1, s5, s9);
    }else if(s4.innerText == 'X' && s5.innerText == 'X' && s6.innerText == 'X'){
        res.innerText = 'X is the winner🥳';
        xCounter++;
        xScore.innerText = `X : ${xCounter}`;
        res.style.display = 'block'
        newGameBtn.style.display = 'block';
        winning(s1, s5, s6);
    }else if(s7.innerText == 'X' && s8.innerText == 'X' && s9.innerText == 'X'){
        res.innerText = 'X is the winner🥳';
        xCounter++;
        xScore.innerText = `X : ${xCounter}`;
        winning(s7, s8, s9);
    }else if(s3.innerText == 'X' && s6.innerText == 'X' && s9.innerText == 'X'){
        res.innerText = 'X is the winner🥳';
        xCounter++;
        xScore.innerText = `X : ${xCounter}`;
        res.style.display = 'block'
        newGameBtn.style.display = 'block';
        winning(s3, s6, s9);
    }else if(s3.innerText == 'X' && s5.innerText == 'X' && s7.innerText == 'X'){
        res.innerText = 'X is the winner🥳';
        xCounter++;
        xScore.innerText = "X : $(xCounter)";
        res.style.display = 'block'
        newGameBtn.style.display = 'block';
        winning(s3, s5, s7);
    }else if(s1.innerText == 'O' && s2.innerText == 'O' && s3.innerText == 'O'){
        res.innerText = 'O is the winner🥳';
        oCounter++;
        oScore.innerText = `O : ${oCounter}`;
        res.style.display = 'block'
        newGameBtn.style.display = 'block';
        winning(s1, s2, s3);
    }else if(s1.innerText == 'O' && s4.innerText == 'O' && s7.innerText == 'O'){
        res.innerText = 'O is the winner🥳';
        oCounter++;
        oScore.innerText = `O : ${oCounter}`;
        res.style.display = 'block'
        newGameBtn.style.display = 'block';
        winning(s1, s4, s7);
    }else if(s1.innerText == 'O' && s5.innerText == 'O' && s9.innerText == 'O'){
        res.innerText = 'O is the winner🥳';
        oCounter++;
        oScore.innerText = `O : ${oCounter}`;
        res.style.display = 'block'
        newGameBtn.style.display = 'block';
        winning(s1, s5, s9);
    }else if(s4.innerText == 'O' && s5.innerText == 'O' && s6.innerText == 'O'){
        res.innerText = 'O is the winner🥳';
        oCounter++;
        oScore.innerText = `O : ${oCounter}`;
        res.style.display = 'block'
        newGameBtn.style.display = 'block';
        winning(s4, s5, s6);
    }else if(s7.innerText == 'O' && s8.innerText == 'O' && s9.innerText == 'O'){
        res.innerText = 'O is the winner🥳';
        oCounter++;
        oScore.innerText = `O : ${oCounter}`;
        res.style.display = 'block'
        newGameBtn.style.display = 'block';
        winning(s7, s8, s9);
    }else if(s3.innerText == 'O' && s6.innerText == 'O' && s9.innerText == 'O'){
        res.innerText = 'O is the winner🥳';
        oCounter++;
        oScore.innerText = `O : ${oCounter}`;
        res.style.display = 'block'
        newGameBtn.style.display = 'block';
        winning(s3, s6, s9);
    }else if(s3.innerText == 'O' && s5.innerText == 'O' && s7.innerText == 'O'){
        res.innerText = 'O is the winner🥳';
        oCounter++;
        oScore.innerText = `O : ${oCounter}`;
        res.style.display = 'block'
        newGameBtn.style.display = 'block';
        winning(s3, s5, s7);
    }else if(s1.innerText !== '' && s2.innerText !== '' && s3.innerText !== '' && s4.innerText !== '' && s5.innerText !== '' && s6.innerText !== '' && s7.innerText !== '' && s8.innerText !== '' && s9.innerText !== ''){
        res.innerText = 'Tied';
        res.style.display = 'block'
        newGameBtn.style.display = 'block';
    }
}

s1.addEventListener('click', ()=>{putvalue(s1)});
s2.addEventListener('click', ()=>{putvalue(s2)});
s3.addEventListener('click', ()=>{putvalue(s3)});
s4.addEventListener('click', ()=>{putvalue(s4)});
s5.addEventListener('click', ()=>{putvalue(s5)});
s6.addEventListener('click', ()=>{putvalue(s6)});
s7.addEventListener('click', ()=>{putvalue(s7)});
s8.addEventListener('click', ()=>{putvalue(s8)});
s9.addEventListener('click', ()=>{putvalue(s9)});
newGameBtn.addEventListener('click', function newgame(){
    res.innerText = '';
    newGameBtn.style.display = 'none';
    res.style.display = 'none';
    for(let i = 0; i < squares.length; i++){
        squares[i].innerText = '';
        squares[i].style.background = 'rgb(26, 0, 68)';
    }
});