//Primero determinamos las variables
let limite = 1001
let contador = 1

//Iniciamos un bucle con while para poder pasar por todos lo numeros
while(contador < limite){
//Iniciamos una toma de deciciones en la cual siga el principio de especifidad
if (contador % 5 == 0 && contador % 3 ==0){
    // en caso de seguir esta condicion mostraremos un mensaje
    console.log("FizzBuzz");
        
        
        //en caso de no seguir esta condicion aumentaremos otra toma de decisiones
    }else if (contador % 5 == 0){
        //en caso de serguir esta condicion mostraremos un mensaje
        console.log("Buzz")
        
        
        //en caso de no seguir esta condicion aumentaremos otra toma de decisiones
    }else if (contador % 3 == 0){
        //en caso de seguir esta condicion mostraremos un mensaje
        console.log("Fizz")

        //en caso de que ninguna condicion se hay cumplido, mostraremos solo el numero
    }else {
         console.log(contador)
    }

    //cerramos el bucle

    contador = contador + 1
}
