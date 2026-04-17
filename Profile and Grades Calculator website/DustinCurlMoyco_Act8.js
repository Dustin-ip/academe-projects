let subjArr = [];
const subjInput = document.getElementById('textfield');
const btn = document.getElementById('Button');
const subjList = document.getElementById('subjArea');

const btn2 = document.getElementById('Button2');
const grdList = document.getElementById('grdArea');

btn.addEventListener('click', function() {

    if (subjArr.length >= 3) {
        console.log("Reached Maximum Subject List!");
        return;
    }
 let newSubj= subjInput.value;
 subjArr.push(newSubj);

subjList.innerHTML = ""; 
    

    subjArr.forEach(function(Eachsubject) {
        let li = document.createElement("li"); 
        
        li.textContent = Eachsubject; 
        
        subjList.appendChild(li); 
    });

    subjInput.value = ""; 
});

//GRADES NA TO===================================


btn2.addEventListener('click', function() {

subjList.innerHTML = ""; 
    

    subjArr.forEach(function(Eachsubject) {
        console.log('Enter grade for: ${Eachsubject}');
         
        console.log("Midterm");
        let Mact1 = parseFloat(prompt(`${Eachsubject} Midterm Activity 1`));
        let Mact2 = parseFloat(prompt(`${Eachsubject} Midterm Activity 2`));
        let Mact3 = parseFloat(prompt(`${Eachsubject} Midterm Activity 3`));
        let Mexam = parseFloat(prompt('Midterm Exam: '));

        console.log("Final");
        let Fact1 = parseFloat(prompt(`${Eachsubject} Final Activity 1`));
        let Fact2 = parseFloat(prompt(`${Eachsubject} Final Activity 2`));
        let Fact3 = parseFloat(prompt(`${Eachsubject} Final Activity 3`));
        let Fexam = parseFloat(prompt('Final Exam: '));
        
        let MidGrade = ((Mact1 + Mact2 + Mact3) / 300) * 0.70 + (Mexam/80) * 0.30

        let FinGrade = ((Fact1 + Fact2 + Fact3) / 300) * 0.70 + (Fexam/80) * 0.30

        let ActualGrade = ((MidGrade + FinGrade) / 2) *100 

        let remarks = "";

        if (ActualGrade < 75) {
            remarks =  "Failed";
        }
        if ( ActualGrade > 74 && ActualGrade < 90) {
            remarks = "Acceptable";
        }
          if (ActualGrade > 89) {
            remarks = "Excellent";
        }
    let li = document.createElement("li");
    li.textContent = `${Eachsubject}: ${ActualGrade}% -${remarks}`;
    grdList.appendChild(li);
    });
});