
       
        const display = document.getElementById("display");

        function press(value) {
            display.value += value;
        }

        function clearDisplay() {
            display.value = "";
        }

        function equal() {
            try {
                if (display.value === "") return; 
                
                let result = eval(display.value);
                
               display.value = Math.round(result * 1000000) / 1000000; 
                
            } catch (error) {
                display.value = "Error";
                setTimeout(clearDisplay, 1500); 
            }
        }

        document.addEventListener('keydown', function(event){
            const key=event.key;
            
            const allowedKeys =['0', '1', '2', '3', '4', '5', '6', '7', '8', '9', '.', '+', '-', '*', '/'];
            if (allowedKeys.includes(key)){
                press(key);
            }

            else if (key === 'Enter' || key ==='='){
                event.preventDefault();
                equal();
            }
            else if (key === 'c'|| key ==='C' || key === 'Escape' || key==='Backspace'){
                clearDisplay();
            }
        
        
        }

    );