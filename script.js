function cut( )
{
let display = document.getElementById("display");
display.value = display.value.slice(0, -1);
}
function cleardisplay( )
{
document.getElementById("display").value="";
}
function number0( )
{
document.getElementById("display").value+=0;
}
function number1( )
{
document.getElementById("display").value+=1;
}
function number2( )
{
document.getElementById("display").value+=2;
}
function number3( )
{
document.getElementById("display").value+=3;
}
function number4( )
{
document.getElementById("display").value+=4;
}
function number5( )
{
document.getElementById("display").value+=5;
}
function number6( )
{
document.getElementById("display").value+=6;
}
function number7( )
{
document.getElementById("display").value+=7;
}
function number8( )
{
document.getElementById("display").value+=8;
}
function number9( )
{
document.getElementById("display").value+=9;
}
function plus( )
{
document.getElementById("display").value+="+";
}
function minus( )
{
document.getElementById("display").value+="-";
}
function multiplication( )
{
document.getElementById("display").value+="*";
}
function divide( )
{
document.getElementById("display").value+="/";
}
function equalto( )
{
let display=
document.getElementById("display")
display.value=eval(display.value);
}



